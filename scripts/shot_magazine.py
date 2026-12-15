"""매거진 지면 스크린샷 (개발 확인용) — 390×844"""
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
OUT = ROOT / 'docs' / 'screenshots' / 'magazine'
OUT.mkdir(parents=True, exist_ok=True)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{PORT}/index.html'

errors = []

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul')
    page = ctx.new_page()
    page.on('console', lambda m: errors.append(f'console[{m.type}] {m.text}') if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(f'pageerror {e}'))
    page.goto(BASE, wait_until='load')
    page.wait_for_timeout(1200)
    page.screenshot(path=str(OUT / '00-onboarding.png'))

    page.fill('#me-name', '종구')
    page.fill('#me-birth', '1987-06-17')
    page.fill('#me-time', '09:00')
    page.click('[data-act="gender"][data-target="me"][data-value="M"]')
    page.click('#form-start button[type="submit"]')
    page.wait_for_timeout(1600)
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    page.screenshot(path=str(OUT / '01-today.png'))
    page.screenshot(path=str(OUT / '01-today-full.png'), full_page=True)

    page.click('[data-act="tab"][data-tab="me"]')
    page.wait_for_timeout(900)
    page.screenshot(path=str(OUT / '02-me.png'))
    page.screenshot(path=str(OUT / '02-me-full.png'), full_page=True)

    page.click('[data-act="tab"][data-tab="calendar"]')
    page.wait_for_timeout(900)
    page.screenshot(path=str(OUT / '03-calendar.png'))

    page.click('[data-act="tab"][data-tab="chemi"]')
    page.wait_for_timeout(900)
    page.screenshot(path=str(OUT / '04-chemi-empty.png'))

    page.click('[data-act="add-sample"][data-key="coworker"]')
    page.wait_for_timeout(1500)
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    page.screenshot(path=str(OUT / '05-feed-cover.png'))
    for i in range(2, 8):
        page.evaluate("() => { const f = document.getElementById('chemi-feed'); const ps = f.querySelectorAll('.fp'); f.scrollTop = ps[%d].offsetTop; }" % (i - 1))
        page.wait_for_timeout(700)
        page.screenshot(path=str(OUT / f'05-feed-{i:02d}.png'))

    page.click('[data-act="back"]')
    page.wait_for_timeout(800)
    page.screenshot(path=str(OUT / '06-catalog.png'))
    page.screenshot(path=str(OUT / '06-catalog-full.png'), full_page=True)

    page.evaluate("() => window.__chemi.setTheme('dark')")
    page.wait_for_timeout(500)
    page.screenshot(path=str(OUT / '07-catalog-dark.png'))
    page.evaluate("() => window.__chemi.goto('today')")
    page.wait_for_timeout(600)
    page.screenshot(path=str(OUT / '07-today-dark.png'))
    page.evaluate("() => window.__chemi.setTheme('light')")

    print('errors:', errors[:8])
    browser.close()

srv.shutdown()
print('done')
