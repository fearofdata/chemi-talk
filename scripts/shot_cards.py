"""공유 카드 3종 PNG 뽑기 (확인용)"""
import base64
import functools
import http.server
import os
import pathlib
import socketserver
import threading

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ['LD_LIBRARY_PATH'] if os.environ.get('LD_LIBRARY_PATH') else '')

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'tools-work' / 'cards'
OUT.mkdir(parents=True, exist_ok=True)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{PORT}/index.html'

with sync_playwright() as pw:
    b = pw.chromium.launch()
    c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='ko-KR')
    p = c.new_page()
    p.goto(BASE, wait_until='load')
    p.wait_for_timeout(1200)
    p.fill('#me-name', '종구')
    p.fill('#me-birth', '1987-06-17')
    p.fill('#me-time', '09:00')
    p.click('#form-start button[type="submit"]')
    p.wait_for_timeout(1600)

    url = p.evaluate("() => window.__chemi.openTodayShare()")
    p.wait_for_timeout(400)
    (OUT / 'today.png').write_bytes(base64.b64decode(url.split(',')[1]))
    p.click('.sheet button[data-act="close-sheet"]')

    p.click('[data-act="tab"][data-tab="me"]')
    p.wait_for_timeout(900)
    url = p.evaluate("() => window.__chemi.openSelfShare()")
    p.wait_for_timeout(400)
    (OUT / 'self.png').write_bytes(base64.b64decode(url.split(',')[1]))
    p.click('.sheet button[data-act="close-sheet"]')

    p.click('[data-act="tab"][data-tab="chemi"]')
    p.wait_for_timeout(800)
    p.click('[data-act="add-sample"][data-key="coworker"]')
    p.wait_for_timeout(1500)
    url = p.evaluate("() => window.__chemi.openShare()")
    p.wait_for_timeout(400)
    (OUT / 'chemi.png').write_bytes(base64.b64decode(url.split(',')[1]))

    b.close()
srv.shutdown()
print('cards saved')
