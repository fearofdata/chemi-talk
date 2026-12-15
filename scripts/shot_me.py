"""내 사주 탭 개편 검증용 스크린샷 + DOM 순서 확인 (390×844)"""
import functools
import http.server
import pathlib
import socketserver
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'v4-tone'
OUT.mkdir(parents=True, exist_ok=True)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{PORT}/index.html'


def start(page, name, birth, time, gender='M'):
    page.goto(BASE, wait_until='load')
    page.wait_for_timeout(300)
    page.fill('#me-name', name)
    page.fill('#me-birth', birth)
    if time:
        page.fill('#me-time', time)
    page.click(f'[data-act="gender"][data-target="me"][data-value="{gender}"]')
    page.click('#form-start button[type="submit"]')
    page.wait_for_timeout(1200)
    page.click('[data-act="tab"][data-tab="me"]')
    page.wait_for_timeout(900)
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")


try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        errs = []
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                                  locale='ko-KR', timezone_id='Asia/Seoul')
        page = ctx.new_page()
        page.on('console', lambda m: errs.append(f'console[{m.type}] {m.text}') if m.type == 'error' else None)
        page.on('pageerror', lambda e: errs.append(f'pageerror {e}'))
        start(page, '종구', '1987-06-17', '09:00')

        order = page.evaluate("""() => Array.from(document.querySelectorAll('[data-page="self"] > *'))
            .map(e => e.dataset.sajuWonguk !== undefined ? 'wonguk'
                 : e.dataset.sajuStory !== undefined ? 'story4'
                 : e.dataset.selfIlju !== undefined ? 'ilju'
                 : e.dataset.sajuElementLife !== undefined ? 'elementLife'
                 : e.dataset.sajuFlowWrap !== undefined ? 'daeun'
                 : e.dataset.sajuFlow !== undefined ? 'flow'
                 : e.dataset.sajuAreas !== undefined ? 'areas'
                 : (e.className || e.tagName).toString().slice(0, 24))""")
        print('DOM 순서:', order)
        print('일주 라벨:', page.inner_text('[data-self-ilju-label]').replace('\n', ' | '))
        page.screenshot(path=str(OUT / '01-me-top.png'))
        page.locator('[data-self-ilju]').screenshot(path=str(OUT / '02-me-ilju-card.png'))
        page.locator('[data-saju-story]').screenshot(path=str(OUT / '03-me-four-axes.png'))
        page.locator('[data-pillar-story="day"]').screenshot(path=str(OUT / '04-me-day-card.png'))
        page.click('[data-act="theme"]')
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / '05-me-top-dark.png'))
        page.locator('[data-saju-story]').screenshot(path=str(OUT / '06-me-four-axes-dark.png'))
        page.click('[data-act="theme"]')
        page.wait_for_timeout(300)

        # 시간 모름
        ctx2 = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                                   locale='ko-KR', timezone_id='Asia/Seoul')
        p2 = ctx2.new_page()
        p2.on('pageerror', lambda e: errs.append(f'pageerror2 {e}'))
        start(p2, '민지', '1992-10-24', None, 'F')
        p2.screenshot(path=str(OUT / '07-me-no-time-top.png'))
        p2.locator('[data-saju-story]').screenshot(path=str(OUT / '08-me-no-time-axes.png'))
        print('console errors:', errs)
        browser.close()
finally:
    srv.shutdown()
