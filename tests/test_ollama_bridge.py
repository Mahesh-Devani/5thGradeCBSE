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

    def test_tts_voices_and_synthesis_endpoints(self):
        """Phase 1B: /api/tts/voices and /api/tts return audio/wav and enforce auth + validation."""
        import ollama_bridge

        calls = []

        def fake_synth(text, lang='en-IN', rate=1.0, voice=''):
            calls.append({'text': text, 'lang': lang, 'rate': rate, 'voice': voice})
            return b'RIFF\x24\x00\x00\x00WAVEfmt ', 'audio/wav'

        proxy = ollama_bridge.create_bridge_server(
            bind_host='127.0.0.1',
            port=0,
            ollama_url='http://127.0.0.1:59999',
            auth_token='audio-token',
            serve_static_dir=None,
            tts_synthesizer=fake_synth,
            tts_info_fn=lambda: {
                'available': True,
                'backend': 'say',
                'voices': [{'name': 'Aman', 'lang': 'en-IN', 'backend': 'say'}],
                'upgradeHint': 'Optional neural TTS ready',
            },
        )
        px_port = proxy.server_address[1]
        px_thread = threading.Thread(target=proxy.serve_forever, daemon=True)
        px_thread.start()

        try:
            # Unauthorized rejected
            with self.assertRaises(urllib.error.HTTPError) as ctx:
                urllib.request.urlopen(f'http://127.0.0.1:{px_port}/api/tts/voices')
            self.assertEqual(ctx.exception.code, 401)
            ctx.exception.close()

            # Authorized /api/tts/voices returns metadata
            req_v = urllib.request.Request(f'http://127.0.0.1:{px_port}/api/tts/voices')
            req_v.add_header('Authorization', 'Bearer audio-token')
            with urllib.request.urlopen(req_v) as resp:
                meta = json.loads(resp.read().decode('utf-8'))
                self.assertTrue(meta['available'])
                self.assertEqual(meta['backend'], 'say')
                self.assertEqual(meta['voices'][0]['name'], 'Aman')

            # Authorized POST /api/tts returns synthesized WAV bytes
            req_tts = urllib.request.Request(
                f'http://127.0.0.1:{px_port}/api/tts',
                data=json.dumps({'text': 'Good job!', 'lang': 'en-IN', 'rate': 0.95, 'voice': 'Aman'}).encode('utf-8'),
                method='POST',
            )
            req_tts.add_header('Authorization', 'Bearer audio-token')
            req_tts.add_header('Content-Type', 'application/json')
            with urllib.request.urlopen(req_tts) as resp:
                self.assertEqual(resp.status, 200)
                self.assertIn('audio/wav', resp.headers.get('Content-Type', ''))
                wav = resp.read()
                self.assertTrue(wav.startswith(b'RIFF'))
                self.assertEqual(calls[0]['voice'], 'Aman')

            # Empty text rejected with 400
            req_bad = urllib.request.Request(
                f'http://127.0.0.1:{px_port}/api/tts',
                data=json.dumps({'text': '   '}).encode('utf-8'),
                method='POST',
            )
            req_bad.add_header('Authorization', 'Bearer audio-token')
            req_bad.add_header('Content-Type', 'application/json')
            with self.assertRaises(urllib.error.HTTPError) as bad_ctx:
                urllib.request.urlopen(req_bad)
            self.assertEqual(bad_ctx.exception.code, 400)
            bad_ctx.exception.close()
        finally:
            proxy.shutdown()
            proxy.server_close()

    def test_remote_tunnel_helpers_and_auth_token_generation(self):
        """Option B remote helpers generate auth tokens when --remote is used and parse cloudflared/tailscale URLs."""
        import ollama_bridge

        # 1. Explicit token is preserved; --remote auto-generates strong token when omitted
        self.assertEqual(ollama_bridge.resolve_remote_auth_token('cloudflare', 'my-token'), 'my-token')
        self.assertIsNone(ollama_bridge.resolve_remote_auth_token('none', None))
        generated = ollama_bridge.resolve_remote_auth_token('auto', None)
        self.assertIsInstance(generated, str)
        self.assertGreaterEqual(len(generated), 20)

        # 2. Extract live trycloudflare HTTPS URL cleanly from stderr log line
        sample_log = '2026-12-12T01:35:00Z INF +------------------------------------------------------------+\n2026-12-12T01:35:00Z INF |  https://kind-panda-42a9.trycloudflare.com                 |'
        self.assertEqual(
            ollama_bridge.extract_trycloudflare_url(sample_log),
            'https://kind-panda-42a9.trycloudflare.com',
        )
        self.assertIsNone(ollama_bridge.extract_trycloudflare_url('starting tunnel...'))

        # 3. Verify cloudflared binary discovery works when installed on host
        detected = ollama_bridge.detect_remote_tunnel_tool('cloudflare')
        if ollama_bridge.find_tunnel_binary('cloudflared'):
            self.assertEqual(detected[0], 'cloudflare')

    def test_tts_cache_and_compressed_m4a_synthesis(self):
        """TTS endpoint caches repeated phrases in memory and supports compact m4a format when requested."""
        import ollama_bridge

        synth_calls = []

        def fake_synth(text, lang='en-IN', rate=1.0, voice='', audio_format='wav'):
            synth_calls.append((text, lang, rate, voice, audio_format))
            return b'ftypM4A_FAKE' if audio_format == 'm4a' else b'RIFF_FAKE', (
                'audio/mp4' if audio_format == 'm4a' else 'audio/wav'
            )

        cached_fn = ollama_bridge.make_cached_tts_synthesizer(fake_synth, max_items=16)
        b1, ct1 = cached_fn('Option A: Triangle.', 'en-IN', 1.0, 'Aman', 'm4a')
        b2, ct2 = cached_fn('Option A: Triangle.', 'en-IN', 1.0, 'Aman', 'm4a')
        self.assertEqual(len(synth_calls), 1, 'Expected LRU cache hit on repeated TTS text!')
        self.assertEqual(ct1, 'audio/mp4')
        self.assertEqual(b1, b2)

        # Also test real macOS m4a output when running on macOS with say + afconvert
        if ollama_bridge.shutil.which('say') and ollama_bridge.shutil.which('afconvert'):
            real_bytes, real_ct = ollama_bridge._default_tts_synthesize('Hello class five!', 'en-IN', 1.0, 'Aman', 'm4a')
            self.assertEqual(real_ct, 'audio/mp4')
            self.assertGreater(len(real_bytes), 1000)

    def test_dual_bridge_lan_and_loopback_tunnel_servers(self):
        """When using --https + --remote together, bridge serves LAN TLS and plain HTTP loopback sharing one TTS cache."""
        import ollama_bridge

        upstream = HTTPServer(('127.0.0.1', 0), FakeOllamaHandler)
        up_port = upstream.server_address[1]
        threading.Thread(target=upstream.serve_forever, daemon=True).start()

        synth_calls = []

        def fake_synth(text, lang='en-IN', rate=1.0, voice='', audio_format='wav'):
            synth_calls.append(text)
            return b'ftypM4A_DUAL', 'audio/mp4'

        shared_synth = ollama_bridge.make_cached_tts_synthesizer(fake_synth, max_items=32)

        dual = ollama_bridge.create_dual_bridge_pair(
            bind_host='127.0.0.1',
            lan_port=0,
            tunnel_port=0,
            ollama_url=f'http://127.0.0.1:{up_port}',
            auth_token='dual-secret',
            shared_tts_synthesizer=shared_synth,
            serve_static_dir=None,
        )
        lan_port = dual['primary'].server_address[1]
        tun_port = dual['tunnel'].server_address[1]
        threading.Thread(target=dual['primary'].serve_forever, daemon=True).start()
        threading.Thread(target=dual['tunnel'].serve_forever, daemon=True).start()

        try:
            self.assertNotEqual(lan_port, tun_port)
            # First hit via LAN server populates shared cache; second hit via Tunnel server hits cache!
            r1 = urllib.request.Request(
                f'http://127.0.0.1:{lan_port}/api/tts',
                data=json.dumps({'text': 'Dual check', 'format': 'm4a'}).encode('utf-8'),
                method='POST',
                headers={'Authorization': 'Bearer dual-secret', 'Content-Type': 'application/json'},
            )
            with urllib.request.urlopen(r1) as resp1:
                self.assertEqual(resp1.read(), b'ftypM4A_DUAL')

            r2 = urllib.request.Request(
                f'http://127.0.0.1:{tun_port}/api/tts',
                data=json.dumps({'text': 'Dual check', 'format': 'm4a'}).encode('utf-8'),
                method='POST',
                headers={'Authorization': 'Bearer dual-secret', 'Content-Type': 'application/json'},
            )
            with urllib.request.urlopen(r2) as resp2:
                self.assertEqual(resp2.read(), b'ftypM4A_DUAL')

            self.assertEqual(len(synth_calls), 1, 'Expected shared TTS cache hit across LAN + Tunnel servers!')
        finally:
            dual['shutdown']()
            upstream.shutdown()
            upstream.server_close()

    def test_quiet_connection_reset_handling(self):
        """Abrupt browser Keep-Alive / prefetch RST disconnects must not dump scary tracebacks."""
        import io
        import contextlib
        import socket
        import struct
        import time
        import ollama_bridge

        srv = ollama_bridge.create_bridge_server(
            bind_host='127.0.0.1',
            port=0,
            ollama_url='http://127.0.0.1:11434',
        )
        port = srv.server_address[1]
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        stderr_buf = io.StringIO()
        try:
            with contextlib.redirect_stderr(stderr_buf):
                s = socket.create_connection(('127.0.0.1', port), timeout=2)
                s.setsockopt(socket.SOL_SOCKET, socket.SO_LINGER, struct.pack('ii', 1, 0))
                s.close()
                time.sleep(0.15)
            self.assertNotIn('Traceback', stderr_buf.getvalue())
            self.assertNotIn('ConnectionResetError', stderr_buf.getvalue())
        finally:
            srv.shutdown()
            srv.server_close()


if __name__ == '__main__':
    unittest.main()
