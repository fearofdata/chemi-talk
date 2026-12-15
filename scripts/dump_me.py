"""내 사주 탭 렌더 텍스트 덤프 (톤 점검용). 실행: python3 scripts/dump_me.py [out.txt]"""
import functools
import http.server
import pathlib
import socketserver
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT_FILE = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path('/tmp/me_text.txt')
BIRTH = sys.argv[2] if len(sys.argv) > 2 else '1987-06-17'
TIME = sys.argv[3] if len(sys.argv) > 3 else '09:00'


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{PORT}/index.html'

try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                                  locale='ko-KR', timezone_id='Asia/Seoul')
        page = ctx.new_page()
        page.on('console', lambda m: print(f'CONSOLE[{m.type}] {m.text}') if m.type == 'error' else None)
        page.on('pageerror', lambda e: print(f'PAGEERROR {e}'))
        page.goto(BASE, wait_until='load')
        page.wait_for_timeout(300)
        page.fill('#me-name', '종구')
        page.fill('#me-birth', BIRTH)
        if TIME:
            page.fill('#me-time', TIME)
        page.click('[data-act="gender"][data-target="me"][data-value="M"]')
        page.click('#form-start button[type="submit"]')
        page.wait_for_timeout(1200)
        page.click('[data-act="tab"][data-tab="me"]')
        page.wait_for_timeout(900)
        page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
        OUT_FILE.write_text(page.inner_text('#app'), encoding='utf-8')
        print('saved', OUT_FILE)
        browser.close()
finally:
    srv.shutdown()
