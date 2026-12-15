"""탭별 렌더 텍스트 덤프 (톤 점검용). 사용: python3 scripts/dump_tab.py today|chemi|calendar"""
import functools
import http.server
import pathlib
import socketserver
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
TAB = sys.argv[1] if len(sys.argv) > 1 else 'today'
OUT = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else pathlib.Path('/workspace/tmp/tab_text.txt')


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
        page.goto(BASE, wait_until='load')
        page.wait_for_timeout(300)
        page.fill('#me-name', '종구')
        page.fill('#me-birth', '1987-06-17')
        page.fill('#me-time', '09:00')
        page.click('[data-act="gender"][data-target="me"][data-value="M"]')
        page.click('#form-start button[type="submit"]')
        page.wait_for_timeout(1200)
        if TAB != 'today':
            page.click(f'[data-act="tab"][data-tab="{TAB}"]')
            page.wait_for_timeout(800)
        if TAB == 'chemi':
            page.click('[data-act="open-add"]')
            page.wait_for_timeout(400)
            page.fill('#np-name', '민지')
            page.fill('#np-birth', '1992-10-24')
            page.click('#form-add-person button[type="submit"]')
            page.wait_for_timeout(1400)
        page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
        OUT.write_text(page.inner_text('#app'), encoding='utf-8')
        print('saved', OUT)
        browser.close()
finally:
    srv.shutdown()
