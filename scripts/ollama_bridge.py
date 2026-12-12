#!/usr/bin/env python3
"""
5th Grade CBSE — Local & Wi-Fi LAN Ollama Bridge
================================================
Zero external dependencies (Python 3 standard library only).

Runs on a powerful host machine (such as a Mac Studio M-series) so any browser
on localhost or your local Wi-Fi network (iPad, phone, laptop) can connect
instantly to local Ollama models without waiting for WebLLM browser downloads.

Features:
  1. Ensures `ollama serve` is running (auto-starts on localhost if installed).
  2. Optionally verifies/pulls a target model (e.g., --model llama3.2:3b --pull).
  3. Starts a streaming CORS + Private-Network-Access proxy (default port 11435)
     forwarding /api/* and /v1/* to Ollama with real-time chunked streaming.
  4. Serves the 5thGradeCBSE static web app over LAN Wi-Fi (default port 8089)
     so tablets/phones avoid HTTPS Mixed-Content blocks when calling LAN HTTP.
  5. Optional --auth-token (Bearer) and --https (self-signed cert) for future
     remote / reverse-proxy setups.

Usage:
  python3 scripts/ollama_bridge.py
  python3 scripts/ollama_bridge.py --model qwen2.5:3b --pull
  python3 scripts/ollama_bridge.py --https --auth-token my-family-secret
  python3 scripts/ollama_bridge.py --remote
"""

import argparse
from collections import OrderedDict
import functools
import json
import os
import re
import secrets
import shutil
import socket
import ssl
import subprocess
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent


def get_lan_ip():
    """Detect local Wi-Fi/Ethernet IP address cleanly without external calls."""
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('8.8.8.8', 80))
        return s.getsockname()[0]
    except Exception:
        return '127.0.0.1'
    finally:
        s.close()


def _build_direct_opener():
    """Bypass OS HTTP proxies when talking to local/LAN Ollama upstreams."""
    return urllib.request.build_opener(urllib.request.ProxyHandler({}))


_DIRECT_OPENER = _build_direct_opener()


def find_ollama_binary():
    """Locate ollama executable across PATH, Homebrew, and macOS Ollama.app bundles."""
    found = shutil.which('ollama')
    if found:
        return found
    candidates = [
        '/opt/homebrew/bin/ollama',
        '/usr/local/bin/ollama',
        '/Applications/Ollama.app/Contents/Resources/ollama',
        str(Path.home() / 'Applications' / 'Ollama.app' / 'Contents' / 'Resources' / 'ollama'),
    ]
    for path in candidates:
        if os.path.isfile(path) and os.access(path, os.X_OK):
            return path
    return None


def check_ollama_tags(ollama_url, timeout=3):
    """Query Ollama /api/tags and return list of model names, or None if unreachable."""
    req = urllib.request.Request(ollama_url.rstrip('/') + '/api/tags')
    try:
        with _DIRECT_OPENER.open(req, timeout=timeout) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            return [m.get('name') for m in data.get('models', []) if m.get('name')]
    except Exception:
        return None


def ensure_ollama_ready(ollama_url, model=None, auto_pull=False):
    """Ensure local Ollama daemon is running and optionally verify/pull model."""
    ollama_bin = find_ollama_binary()
    models = check_ollama_tags(ollama_url)
    if models is None:
        is_local = '127.0.0.1' in ollama_url or 'localhost' in ollama_url
        if is_local and ollama_bin:
            print(f'[Ollama] Not running yet. Starting `{ollama_bin} serve`...')
            env = os.environ.copy()
            env.setdefault('OLLAMA_HOST', '0.0.0.0:11434')
            env.setdefault('OLLAMA_ORIGINS', '*')
            subprocess.Popen(
                [ollama_bin, 'serve'],
                env=env,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                start_new_session=True,
            )
            for _ in range(20):
                time.sleep(0.5)
                models = check_ollama_tags(ollama_url)
                if models is not None:
                    break
        if models is None:
            if not ollama_bin:
                print(
                    '\n[ERROR] `ollama` is NOT installed on this machine!\n'
                    '        Install Ollama first:\n'
                    '          macOS (Homebrew): brew install ollama\n'
                    '          Or download app : https://ollama.com/download\n'
                    f'        Then pull model: ollama pull {model or "llama3.2:3b"}\n'
                )
            else:
                print(
                    f'[Warning] Could not reach Ollama at {ollama_url}.\n'
                    f'          Try running manually: {ollama_bin} serve'
                )
            return []

    if model and model not in models:
        # Check prefix match (e.g. "llama3.2:latest" vs "llama3.2")
        has_prefix = any(m == model or m.startswith(model + ':') for m in models)
        if not has_prefix:
            if auto_pull and ollama_bin:
                print(f'[Ollama] Pulling model `{model}` (this runs once)...')
                subprocess.run([ollama_bin, 'pull', model], check=False)
                models = check_ollama_tags(ollama_url) or models
            else:
                print(f'[Note] Model `{model}` not yet pulled. Run: {ollama_bin or "ollama"} pull {model}')
    return models or []


def _discover_tts_backend():
    """Detect best available TTS backend on Mac Studio (neural Kokoro/Piper first, then macOS say+afconvert)."""
    try:
        import importlib.util
        for pkg in ('kokoro', 'piper'):
            if importlib.util.find_spec(pkg):
                return {
                    'available': True,
                    'backend': pkg,
                    'voices': [],
                    'upgradeHint': f'Neural TTS ({pkg}) active on host.',
                }
    except Exception:
        pass

    say_bin = shutil.which('say') or ('/usr/bin/say' if os.path.isfile('/usr/bin/say') else None)
    afconvert_bin = shutil.which('afconvert') or ('/usr/bin/afconvert' if os.path.isfile('/usr/bin/afconvert') else None)
    if say_bin and afconvert_bin:
        voices = []
        try:
            out = subprocess.run([say_bin, '-v', '?'], capture_output=True, text=True, timeout=4).stdout
            for line in out.splitlines():
                m = re.match(r'^([A-Za-z0-9 ._()\-]+?)\s+([a-z]{2}_[A-Z]{2})\s+#', line)
                if m:
                    vname = m.group(1).strip()
                    vlang = m.group(2).replace('_', '-')
                    if vlang.startswith(('en', 'hi')):
                        voices.append({'name': vname, 'lang': vlang, 'backend': 'say'})
        except Exception:
            pass
        # Sort Indian & Enhanced/Premium voices first
        voices.sort(
            key=lambda v: (
                0 if v['lang'] in ('en-IN', 'hi-IN') else 1,
                0 if re.search(r'premium|enhanced|siri|natural', v['name'], re.I) else 1,
                v['name'],
            )
        )
        return {
            'available': True,
            'backend': 'say',
            'voices': voices[:40],
            'upgradeHint': (
                'Using macOS built-in speech voices. For richer natural speech, download Enhanced/Premium '
                'India voices in System Settings -> Accessibility -> Spoken Content -> Voices, '
                'or install `pip install kokoro` / `piper-tts`.'
            ),
        }

    return {
        'available': False,
        'backend': 'none',
        'voices': [],
        'upgradeHint': 'No host TTS binary found; browsers will use native speechSynthesis.',
    }


def make_cached_tts_synthesizer(synth_fn, max_items=128):
    """Wrap a TTS synthesis function with a thread-safe in-memory LRU cache."""
    cache = OrderedDict()
    lock = threading.Lock()

    def _cached(text, lang='en-IN', rate=1.0, voice='', audio_format='wav'):
        clean = re.sub(r'\s+', ' ', str(text or '')).strip()
        fmt = 'm4a' if str(audio_format or '').lower() in ('m4a', 'mp4', 'aac') else 'wav'
        key = (clean, str(lang or 'en-IN'), round(float(rate or 1.0), 2), str(voice or '').strip(), fmt)
        with lock:
            if key in cache:
                cache.move_to_end(key)
                return cache[key]

        try:
            res = synth_fn(text=clean, lang=lang, rate=rate, voice=voice, audio_format=fmt)
        except TypeError:
            res = synth_fn(text=clean, lang=lang, rate=rate, voice=voice)

        with lock:
            cache[key] = res
            cache.move_to_end(key)
            while len(cache) > max_items:
                cache.popitem(last=False)
        return res

    return _cached


def _default_tts_synthesize(text, lang='en-IN', rate=1.0, voice='', audio_format='wav'):
    """Synthesize compact m4a/aac or mono 22kHz WAV audio using macOS say + afconvert."""
    clean_text = re.sub(r'\s+', ' ', str(text or '')).strip()
    if not clean_text or len(clean_text) > 1500:
        raise ValueError('Text must be 1..1500 characters.')

    say_bin = shutil.which('say') or ('/usr/bin/say' if os.path.isfile('/usr/bin/say') else None)
    afconvert_bin = shutil.which('afconvert') or ('/usr/bin/afconvert' if os.path.isfile('/usr/bin/afconvert') else None)
    if not say_bin or not afconvert_bin:
        raise RuntimeError('macOS `say` / `afconvert` TTS tools are unavailable on this host.')

    chosen_voice = str(voice or '').strip()
    if chosen_voice and not re.match(r'^[A-Za-z0-9 ._()\-]+$', chosen_voice):
        chosen_voice = ''
    if not chosen_voice:
        chosen_voice = 'Lekha' if str(lang or '').lower().startswith('hi') else 'Aman'

    wpm = max(110, min(260, int(175 * float(rate or 1.0))))
    want_m4a = str(audio_format or 'wav').lower() in ('m4a', 'mp4', 'aac')
    out_suffix = '.m4a' if want_m4a else '.wav'
    aiff_fd, aiff_path = tempfile.mkstemp(suffix='.aiff')
    out_fd, out_path = tempfile.mkstemp(suffix=out_suffix)
    os.close(aiff_fd)
    os.close(out_fd)

    try:
        subprocess.run(
            [say_bin, '-v', chosen_voice, '-r', str(wpm), '-o', aiff_path, '--', clean_text],
            check=True,
            capture_output=True,
            timeout=20,
        )
        if want_m4a:
            try:
                subprocess.run(
                    [afconvert_bin, '-f', 'm4af', '-d', 'aac', '-b', '32000', aiff_path, out_path],
                    check=True,
                    capture_output=True,
                    timeout=10,
                )
                return Path(out_path).read_bytes(), 'audio/mp4'
            except Exception:
                pass
        subprocess.run(
            [afconvert_bin, '-f', 'WAVE', '-d', 'LEI16@22050', aiff_path, out_path],
            check=True,
            capture_output=True,
            timeout=10,
        )
        return Path(out_path).read_bytes(), 'audio/wav'
    finally:
        Path(aiff_path).unlink(missing_ok=True)
        Path(out_path).unlink(missing_ok=True)


def create_bridge_server(
    bind_host='0.0.0.0',
    port=11435,
    ollama_url='http://127.0.0.1:11434',
    auth_token=None,
    serve_static_dir=None,
    tts_synthesizer=None,
    tts_info_fn=None,
):
    """Create a multi-threaded HTTP bridge server with CORS, PNA, streaming proxy, optional TTS & static files."""
    upstream_base = ollama_url.rstrip('/')
    static_root = str(serve_static_dir) if serve_static_dir else None
    synth_fn = tts_synthesizer or make_cached_tts_synthesizer(_default_tts_synthesize, max_items=128)
    info_fn = tts_info_fn or _discover_tts_backend

    class _QuietThreadingHTTPServer(ThreadingHTTPServer):
        allow_reuse_address = True
        daemon_threads = True

        def handle_error(self, request, client_address):
            exc = sys.exc_info()[1]
            if isinstance(exc, (ConnectionResetError, BrokenPipeError, ConnectionAbortedError, TimeoutError, ssl.SSLError)):
                return
            if isinstance(exc, OSError) and getattr(exc, 'errno', None) in (54, 32, 57, 104):
                return
            super().handle_error(request, client_address)

    class OllamaBridgeHandler(SimpleHTTPRequestHandler):
        protocol_version = 'HTTP/1.1'

        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=static_root, **kwargs)

        def setup(self):
            if isinstance(self.request, ssl.SSLSocket):
                self.request.do_handshake()
            super().setup()

        def log_message(self, format, *args):
            # Keep terminal output quiet on normal asset hits, log API errors
            if args and str(args[0]).startswith(('POST /api', 'GET /api')):
                print(f'[Ollama Proxy] {args[0]} -> {args[1]}')

        def _write_cors_headers(self):
            origin = self.headers.get('Origin')
            self.send_header('Access-Control-Allow-Origin', origin if origin else '*')
            if origin:
                self.send_header('Vary', 'Origin')
                self.send_header('Access-Control-Allow-Credentials', 'true')
            self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With')
            self.send_header('Access-Control-Allow-Private-Network', 'true')
            self.send_header('Cache-Control', 'no-store')

        def _check_auth(self):
            if not auth_token:
                return True
            hdr = self.headers.get('Authorization', '')
            if hdr == f'Bearer {auth_token}':
                return True
            msg = json.dumps({'error': 'Unauthorized: Invalid or missing Bearer token.'}).encode('utf-8')
            self.send_response(401)
            self._write_cors_headers()
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(msg)))
            self.end_headers()
            self.wfile.write(msg)
            return False

        def _is_ollama_path(self):
            return self.path.startswith('/api/') or self.path.startswith('/v1/')

        def _proxy_request(self, method):
            if not self._check_auth():
                return

            target_url = upstream_base + self.path
            req_body = None
            if method == 'POST':
                length = int(self.headers.get('Content-Length', 0))
                req_body = self.rfile.read(length) if length > 0 else b''

            headers = {}
            ctype = self.headers.get('Content-Type')
            if ctype:
                headers['Content-Type'] = ctype

            req = urllib.request.Request(target_url, data=req_body, headers=headers, method=method)
            try:
                resp = _DIRECT_OPENER.open(req, timeout=120)
                status = resp.status
                resp_ctype = resp.headers.get('Content-Type', 'application/json')
                upstream_len = resp.headers.get('Content-Length')

                self.send_response(status)
                self._write_cors_headers()
                self.send_header('Content-Type', resp_ctype)

                if upstream_len is not None:
                    data = resp.read()
                    self.send_header('Content-Length', str(len(data)))
                    self.end_headers()
                    self.wfile.write(data)
                    self.wfile.flush()
                else:
                    # Stream line-by-line / chunk-by-chunk cleanly using HTTP/1.1 chunked encoding
                    self.send_header('Transfer-Encoding', 'chunked')
                    self.end_headers()
                    while True:
                        chunk = resp.read(256)
                        if not chunk:
                            break
                        self.wfile.write(f'{len(chunk):X}\r\n'.encode('ascii'))
                        self.wfile.write(chunk)
                        self.wfile.write(b'\r\n')
                        self.wfile.flush()
                    self.wfile.write(b'0\r\n\r\n')
                    self.wfile.flush()
                resp.close()
            except urllib.error.HTTPError as e:
                err_bytes = e.read() or json.dumps({'error': str(e)}).encode('utf-8')
                self.send_response(e.code)
                self._write_cors_headers()
                self.send_header('Content-Type', 'application/json')
                self.send_header('Content-Length', str(len(err_bytes)))
                self.end_headers()
                self.wfile.write(err_bytes)
            except Exception as e:
                hint = (
                    f'Ollama is not running or not reachable at {upstream_base}. '
                    f'Start Ollama (`ollama serve` or open Ollama.app; install on macOS via `brew install ollama`). Detail: {e}'
                )
                err_bytes = json.dumps({'error': hint}).encode('utf-8')
                self.send_response(502)
                self._write_cors_headers()
                self.send_header('Content-Type', 'application/json')
                self.send_header('Content-Length', str(len(err_bytes)))
                self.end_headers()
                self.wfile.write(err_bytes)

        def do_OPTIONS(self):
            self.send_response(204)
            self._write_cors_headers()
            self.send_header('Content-Length', '0')
            self.end_headers()

        def do_GET(self):
            clean_path = self.path.split('?', 1)[0]
            if clean_path == '/api/tts/voices':
                if not self._check_auth():
                    return
                payload = json.dumps(info_fn()).encode('utf-8')
                self.send_response(200)
                self._write_cors_headers()
                self.send_header('Content-Type', 'application/json')
                self.send_header('Content-Length', str(len(payload)))
                self.end_headers()
                self.wfile.write(payload)
            elif self._is_ollama_path():
                self._proxy_request('GET')
            elif static_root:
                super().do_GET()
            else:
                self.send_response(404)
                self._write_cors_headers()
                self.send_header('Content-Length', '0')
                self.end_headers()

        def do_POST(self):
            clean_path = self.path.split('?', 1)[0]
            if clean_path == '/api/tts':
                if not self._check_auth():
                    return
                try:
                    length = int(self.headers.get('Content-Length', 0))
                    raw = self.rfile.read(length) if length > 0 else b'{}'
                    body = json.loads(raw.decode('utf-8'))
                    text = str(body.get('text') or '').strip()
                    if not text or len(text) > 1500:
                        err = json.dumps({'error': 'Invalid TTS text (must be 1..1500 chars).'}).encode('utf-8')
                        self.send_response(400)
                        self._write_cors_headers()
                        self.send_header('Content-Type', 'application/json')
                        self.send_header('Content-Length', str(len(err)))
                        self.end_headers()
                        self.wfile.write(err)
                        return
                    req_fmt = str(body.get('format') or 'wav').strip().lower()
                    try:
                        audio_bytes, ctype = synth_fn(
                            text=text,
                            lang=body.get('lang', 'en-IN'),
                            rate=body.get('rate', 1.0),
                            voice=body.get('voice', ''),
                            audio_format=req_fmt,
                        )
                    except TypeError:
                        audio_bytes, ctype = synth_fn(
                            text=text,
                            lang=body.get('lang', 'en-IN'),
                            rate=body.get('rate', 1.0),
                            voice=body.get('voice', ''),
                        )
                    self.send_response(200)
                    self._write_cors_headers()
                    self.send_header('Content-Type', ctype or 'audio/wav')
                    self.send_header('Content-Length', str(len(audio_bytes)))
                    self.end_headers()
                    self.wfile.write(audio_bytes)
                    self.wfile.flush()
                except Exception as e:
                    err = json.dumps({'error': f'TTS synthesis failed: {e}'}).encode('utf-8')
                    self.send_response(500)
                    self._write_cors_headers()
                    self.send_header('Content-Type', 'application/json')
                    self.send_header('Content-Length', str(len(err)))
                    self.end_headers()
                    self.wfile.write(err)
            elif self._is_ollama_path():
                self._proxy_request('POST')
            else:
                self.send_response(405)
                self._write_cors_headers()
                self.send_header('Content-Length', '0')
                self.end_headers()

    return _QuietThreadingHTTPServer((bind_host, port), OllamaBridgeHandler)


def ensure_self_signed_cert(cert_path, key_path, lan_ip):
    """Generate a local self-signed TLS certificate if openssl is available."""
    if Path(cert_path).exists() and Path(key_path).exists():
        return True
    openssl_bin = shutil.which('openssl')
    if not openssl_bin:
        print('[Warning] openssl not found; cannot generate self-signed TLS cert.')
        return False
    cmd = [
        openssl_bin, 'req', '-x509', '-newkey', 'rsa:2048', '-nodes',
        '-keyout', str(key_path), '-out', str(cert_path), '-days', '365',
        '-subj', f'/CN={lan_ip}',
        '-addext', f'subjectAltName=DNS:localhost,IP:127.0.0.1,IP:{lan_ip}',
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    return res.returncode == 0


def find_tunnel_binary(tool_name):
    """Locate cloudflared or tailscale CLI across PATH and standard macOS paths."""
    found = shutil.which(tool_name)
    if found:
        return found
    extra_paths = {
        'cloudflared': ['/opt/homebrew/bin/cloudflared', '/usr/local/bin/cloudflared'],
        'tailscale': [
            '/opt/homebrew/bin/tailscale',
            '/usr/local/bin/tailscale',
            '/Applications/Tailscale.app/Contents/MacOS/Tailscale',
        ],
    }
    for candidate in extra_paths.get(tool_name, []):
        if os.path.isfile(candidate) and os.access(candidate, os.X_OK):
            return candidate
    return None


def resolve_remote_auth_token(remote_mode, explicit_token):
    """Ensure remote public tunnels always enforce Bearer auth unless already provided."""
    if explicit_token:
        return explicit_token
    if remote_mode and remote_mode != 'none':
        return secrets.token_urlsafe(18)
    return None


def detect_remote_tunnel_tool(preferred='auto'):
    """Detect installed remote HTTPS tunnel CLI ('tailscale' or 'cloudflared')."""
    if preferred in ('cloudflare', 'tailscale'):
        bin_name = 'cloudflared' if preferred == 'cloudflare' else 'tailscale'
        bin_path = find_tunnel_binary(bin_name)
        return (preferred, bin_path) if bin_path else (None, None)

    ts_bin = find_tunnel_binary('tailscale')
    if ts_bin:
        # Prefer Tailscale only if the daemon is actively logged in
        try:
            chk = subprocess.run([ts_bin, 'status', '--json'], capture_output=True, text=True, timeout=3)
            if chk.returncode == 0:
                info = json.loads(chk.stdout or '{}')
                if info.get('BackendState') == 'Running':
                    return ('tailscale', ts_bin)
        except Exception:
            pass

    cf_bin = find_tunnel_binary('cloudflared')
    if cf_bin:
        return ('cloudflare', cf_bin)
    if ts_bin:
        return ('tailscale', ts_bin)
    return (None, None)


def extract_trycloudflare_url(text):
    """Extract live *.trycloudflare.com HTTPS URL from cloudflared output."""
    if not text:
        return None
    m = re.search(r'https://[a-zA-Z0-9-]+\.trycloudflare\.com\b', str(text))
    return m.group(0) if m else None


def start_remote_tunnel(remote_mode, port, auth_token):
    """Start Option B remote HTTPS tunnel (Cloudflare Quick Tunnel or Tailscale Funnel)."""
    tool, bin_path = detect_remote_tunnel_tool(remote_mode)
    if not tool or not bin_path:
        print('\n[Remote Tunnel] Neither `cloudflared` nor `tailscale` was found.')
        print('  Install Cloudflare Tunnel : brew install cloudflared')
        print('  Or install Tailscale    : brew install --cask tailscale')
        return None

    if tool == 'cloudflare':
        print(f'\n[Remote Tunnel] Launching Cloudflare Quick Tunnel via {bin_path}...')
        proc = subprocess.Popen(
            [bin_path, 'tunnel', '--no-autoupdate', '--url', f'http://127.0.0.1:{port}'],
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            bufsize=1,
        )
        public_url = None
        deadline = time.time() + 18
        recent_lines = []
        while time.time() < deadline and proc.poll() is None:
            line = proc.stdout.readline() if proc.stdout else ''
            if not line:
                time.sleep(0.1)
                continue
            recent_lines.append(line.strip())
            found_url = extract_trycloudflare_url(line)
            if found_url:
                public_url = found_url
                break

        def _drain():
            if proc.stdout:
                for _ in proc.stdout:
                    pass

        threading.Thread(target=_drain, daemon=True).start()

        def _stop():
            if proc.poll() is None:
                proc.terminate()
                try:
                    proc.wait(timeout=3)
                except Exception:
                    proc.kill()

        if not public_url:
            print('[Remote Tunnel] Timed out waiting for *.trycloudflare.com URL. Output:')
            for l in recent_lines[-5:]:
                print('   ', l)
            return {'tool': 'cloudflare', 'url': None, 'stop': _stop}

        print('\n' + '=' * 66)
        print('  REMOTE HTTPS TUNNEL READY (Option B — Outside Home Wi-Fi)')
        print('=' * 66)
        print('  1. Open on any device  : https://mahesh-devani.github.io/5thGradeCBSE/')
        print(f'  2. Ollama Server URL   : {public_url}')
        print(f'  3. Access Token        : {auth_token}')
        print('  Note: Quick Tunnel URLs change on restart. For a fixed URL,')
        print('        use Tailscale Funnel (`--remote tailscale`) or Named Tunnel.')
        print('=' * 66 + '\n')
        return {'tool': 'cloudflare', 'url': public_url, 'stop': _stop}

    # Tailscale Funnel
    print(f'\n[Remote Tunnel] Enabling Tailscale Funnel for local port {port}...')
    funnel_url = None
    try:
        st = subprocess.run([bin_path, 'status', '--json'], capture_output=True, text=True, timeout=5)
        if st.returncode == 0:
            data = json.loads(st.stdout or '{}')
            dns = ((data.get('Self') or {}).get('DNSName') or '').rstrip('.')
            if dns:
                funnel_url = f'https://{dns}'
    except Exception:
        pass

    res = subprocess.run([bin_path, 'funnel', '--bg', str(port)], capture_output=True, text=True)
    if res.returncode != 0:
        print('[Remote Tunnel] Could not enable Tailscale Funnel automatically:')
        print('   ', (res.stderr or res.stdout or '').strip())
        print(f'  Check Tailscale login + Funnel ACL, then run: {bin_path} funnel {port}')
        return None

    def _stop_ts():
        try:
            subprocess.run([bin_path, 'funnel', '--https=443', 'off'], capture_output=True, timeout=4)
        except Exception:
            pass

    print('\n' + '=' * 66)
    print('  REMOTE HTTPS TUNNEL READY (Tailscale Funnel — Permanent URL)')
    print('=' * 66)
    print('  1. Open on any device  : https://mahesh-devani.github.io/5thGradeCBSE/')
    if funnel_url:
        print(f'  2. Ollama Server URL   : {funnel_url}')
    print(f'  3. Access Token        : {auth_token}')
    print('=' * 66 + '\n')
    return {'tool': 'tailscale', 'url': funnel_url, 'stop': _stop_ts}


def create_dual_bridge_pair(
    bind_host='0.0.0.0',
    lan_port=11435,
    tunnel_port=11436,
    ollama_url='http://127.0.0.1:11434',
    auth_token=None,
    serve_static_dir=None,
    shared_tts_synthesizer=None,
    tts_info_fn=None,
):
    """Create primary server plus an internal plain-HTTP tunnel server sharing one TTS cache."""
    shared_synth = shared_tts_synthesizer or make_cached_tts_synthesizer(_default_tts_synthesize, max_items=128)
    primary = create_bridge_server(
        bind_host=bind_host,
        port=lan_port,
        ollama_url=ollama_url,
        auth_token=auth_token,
        serve_static_dir=serve_static_dir,
        tts_synthesizer=shared_synth,
        tts_info_fn=tts_info_fn,
    )
    tunnel = None
    if tunnel_port is not None:
        tunnel = create_bridge_server(
            bind_host='127.0.0.1',
            port=tunnel_port,
            ollama_url=ollama_url,
            auth_token=auth_token,
            serve_static_dir=serve_static_dir,
            tts_synthesizer=shared_synth,
            tts_info_fn=tts_info_fn,
        )

    def _shutdown():
        primary.shutdown()
        primary.server_close()
        if tunnel:
            tunnel.shutdown()
            tunnel.server_close()

    return {'primary': primary, 'tunnel': tunnel, 'shutdown': _shutdown}


def main():
    parser = argparse.ArgumentParser(description='5thGradeCBSE Local & LAN Wi-Fi Ollama Bridge')
    parser.add_argument('--ollama-url', default='http://127.0.0.1:11434', help='Upstream Ollama URL (default: http://127.0.0.1:11434)')
    parser.add_argument('--port', type=int, default=11435, help='CORS Proxy listen port (default: 11435)')
    parser.add_argument('--app-port', type=int, default=8089, help='Static app HTTP port over LAN Wi-Fi (default: 8089)')
    parser.add_argument('--no-app', action='store_true', help='Do not serve static 5thGradeCBSE files')
    parser.add_argument('--model', default='llama3.2:3b', help='Preferred model to verify/report (default: llama3.2:3b)')
    parser.add_argument('--pull', action='store_true', help='Automatically pull --model if missing')
    parser.add_argument('--auth-token', default=None, help='Optional Bearer token required to access proxy endpoints')
    parser.add_argument('--https', action='store_true', help='Serve Ollama bridge over HTTPS (self-signed cert)')
    parser.add_argument(
        '--remote',
        nargs='?',
        const='auto',
        default='none',
        choices=['none', 'auto', 'cloudflare', 'tailscale'],
        help='Expose local bridge remotely over HTTPS via Cloudflare Tunnel or Tailscale Funnel (auto-generates auth token)',
    )
    args = parser.parse_args()

    effective_token = resolve_remote_auth_token(args.remote, args.auth_token)
    lan_ip = get_lan_ip()
    installed_models = ensure_ollama_ready(args.ollama_url, model=args.model, auto_pull=args.pull)

    need_dual_tunnel = args.https and args.remote != 'none'
    pair = create_dual_bridge_pair(
        bind_host='0.0.0.0',
        lan_port=args.port,
        tunnel_port=(args.port + 1) if need_dual_tunnel else None,
        ollama_url=args.ollama_url,
        auth_token=effective_token,
        serve_static_dir=None if args.no_app else PROJECT_ROOT,
    )
    bridge = pair['primary']
    tunnel_upstream = pair['tunnel']

    proto = 'http'
    if args.https:
        cert_path = Path.home() / '.cbse5_bridge_cert.pem'
        key_path = Path.home() / '.cbse5_bridge_key.pem'
        if ensure_self_signed_cert(cert_path, key_path, lan_ip):
            ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
            ctx.load_cert_chain(certfile=str(cert_path), keyfile=str(key_path))
            bridge.socket = ctx.wrap_socket(bridge.socket, server_side=True, do_handshake_on_connect=False)
            proto = 'https'

    if tunnel_upstream:
        threading.Thread(target=tunnel_upstream.serve_forever, daemon=True).start()

    app_server = None
    bound_app_port = None
    if not args.no_app:
        handler_cls = functools.partial(SimpleHTTPRequestHandler, directory=str(PROJECT_ROOT))
        for candidate_port in [args.app_port] + list(range(args.app_port + 1, args.app_port + 10)):
            try:
                app_server = ThreadingHTTPServer(('0.0.0.0', candidate_port), handler_cls)
                bound_app_port = candidate_port
                threading.Thread(target=app_server.serve_forever, daemon=True).start()
                break
            except OSError:
                continue

    print('\n' + '=' * 66)
    print('  5thGradeCBSE — Local & Wi-Fi LAN Ollama Bridge Ready!')
    print('=' * 66)
    print(f'  All-in-One LAN URL    : {proto}://{lan_ip}:{args.port}/  (App + Ollama Same-Origin!)')
    print(f'  Localhost URL         : {proto}://localhost:{args.port}/')
    if app_server:
        print(f'  Extra App Port (HTTP) : http://{lan_ip}:{bound_app_port}/')
    print(f'  Installed Models      : {", ".join(installed_models) if installed_models else "(none found yet)"}')
    if effective_token:
        print(f'  Bearer Auth Token     : {effective_token}')
    if proto == 'https':
        print(f'  TLS Note              : On your phone/iPad, visit {proto}://{lan_ip}:{args.port}/ once and accept the local cert.')
    else:
        print('  Tip for GitHub Pages / Mobile Mic: Pass --https (LAN) or --remote (Cloudflare / Tailscale HTTPS).')
    print('-' * 66)
    print('  In Voice & AI Settings -> Provider = Ollama -> Server URL:')
    print(f'    LAN Wi-Fi URL : {proto}://{lan_ip}:{args.port}')

    tunnel_handle = None
    if args.remote != 'none':
        target_tunnel_port = tunnel_upstream.server_address[1] if tunnel_upstream else args.port
        tunnel_handle = start_remote_tunnel(args.remote, target_tunnel_port, effective_token)
        if tunnel_handle and tunnel_handle.get('url'):
            print(f'    Remote URL    : {tunnel_handle["url"]}')

    print('  Press Ctrl+C to stop.\n')

    try:
        bridge.serve_forever()
    except KeyboardInterrupt:
        print('\nShutting down Ollama bridge...')
        if tunnel_handle and callable(tunnel_handle.get('stop')):
            tunnel_handle['stop']()
        pair['shutdown']()
        if app_server:
            app_server.shutdown()
            app_server.server_close()


if __name__ == '__main__':
    main()
