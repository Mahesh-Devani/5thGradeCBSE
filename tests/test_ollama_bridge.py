#!/usr/bin/env python3
"""
tests/test_ollama_bridge.py — Tests for scripts/ollama_bridge.py
=================================================================
Verifies:
- CORS + Private Network Access preflight headers
- Proxying /api/tags & streaming /api/chat against a fake upstream server
- Optional Bearer auth protection for future remote/LAN usage
"""

import json
import threading
import unittest
import urllib.request
import urllib.error
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
import sys

PROJECT_ROOT = Path(__file__).resolve().parent.parent
SCRIPTS_DIR = PROJECT_ROOT / 'scripts'
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))


class FakeOllamaHandler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def do_GET(self):
        if self.path == '/api/tags':
            body = json.dumps({'models': [{'name': 'llama3.2:3b'}]}).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            self.send_response(404)
            self.end_headers()

    def do_POST(self):
        if self.path == '/api/chat':
            length = int(self.headers.get('Content-Length', 0))
            _ = self.rfile.read(length)
            chunks = (
                b'{"message":{"content":"VERDICT: correct\\n"},"done":false}\n'
                b'{"message":{"content":"SAY: Nicely done!"},"done":true}\n'
            )
            self.send_response(200)
            self.send_header('Content-Type', 'application/x-ndjson')
            self.end_headers()
            self.wfile.write(chunks)
            self.wfile.flush()
        else:
            self.send_response(404)
            self.end_headers()


class TestOllamaBridge(unittest.TestCase):

    def test_proxy_cors_pna_streaming_and_optional_auth(self):
        import ollama_bridge

        upstream = HTTPServer(('127.0.0.1', 0), FakeOllamaHandler)
        up_port = upstream.server_address[1]
        up_thread = threading.Thread(target=upstream.serve_forever, daemon=True)
        up_thread.start()

        proxy = ollama_bridge.create_bridge_server(
            bind_host='127.0.0.1',
            port=0,
            ollama_url=f'http://127.0.0.1:{up_port}',
            auth_token='test-secret-token',
            serve_static_dir=ollama_bridge.PROJECT_ROOT,
        )
        px_port = proxy.server_address[1]
        px_thread = threading.Thread(target=proxy.serve_forever, daemon=True)
        px_thread.start()

        try:
            # 1. Static root /index.html serves directly from same port (all-in-one LAN origin)
            with urllib.request.urlopen(f'http://127.0.0.1:{px_port}/index.html') as resp_html:
                self.assertEqual(resp_html.status, 200)
                self.assertIn('5th Grade CBSE', resp_html.read().decode('utf-8'))

            # 2. Preflight OPTIONS includes CORS + Private-Network Access headers
            req_opt = urllib.request.Request(f'http://127.0.0.1:{px_port}/api/tags', method='OPTIONS')
            req_opt.add_header('Origin', 'https://mahesh-devani.github.io')
            req_opt.add_header('Access-Control-Request-Private-Network', 'true')
            with urllib.request.urlopen(req_opt) as resp:
                self.assertEqual(resp.status, 204)
                self.assertEqual(resp.headers.get('Access-Control-Allow-Origin'), 'https://mahesh-devani.github.io')
                self.assertEqual(resp.headers.get('Access-Control-Allow-Private-Network'), 'true')

            # 3. Missing auth token rejected with 401 when --auth-token is configured
            with self.assertRaises(urllib.error.HTTPError) as ctx:
                urllib.request.urlopen(f'http://127.0.0.1:{px_port}/api/tags')
            self.assertEqual(ctx.exception.code, 401)
            ctx.exception.close()

            # 4. Authorized GET /api/tags succeeds and includes CORS header
            req_tags = urllib.request.Request(f'http://127.0.0.1:{px_port}/api/tags')
            req_tags.add_header('Authorization', 'Bearer test-secret-token')
            with urllib.request.urlopen(req_tags) as resp:
                data = json.loads(resp.read().decode('utf-8'))
                self.assertEqual(data['models'][0]['name'], 'llama3.2:3b')
                self.assertEqual(resp.headers.get('Access-Control-Allow-Origin'), '*')

            # 5. Authorized POST /api/chat proxies streaming NDJSON cleanly
            req_chat = urllib.request.Request(
                f'http://127.0.0.1:{px_port}/api/chat',
                data=json.dumps({'model': 'llama3.2:3b', 'messages': []}).encode('utf-8'),
                method='POST',
            )
            req_chat.add_header('Authorization', 'Bearer test-secret-token')
            req_chat.add_header('Content-Type', 'application/json')
            with urllib.request.urlopen(req_chat) as resp:
                body = resp.read().decode('utf-8')
                self.assertIn('VERDICT: correct', body)
                self.assertIn('SAY: Nicely done!', body)
        finally:
            proxy.shutdown()
            proxy.server_close()
            upstream.shutdown()
            upstream.server_close()


if __name__ == '__main__':
    unittest.main()
