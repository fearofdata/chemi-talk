"""v11.2 화면 캡처 — 첫 진입 두 갈래 · 둘이 케미 입력 단계 · 케미 직행 · 내 사주만 → 오늘 직행

390×844 모바일 뷰포트(iPhone 14 크기, 2배) 로 남긴다.
결과: docs/screenshots/v112/
"""
import functools, http.server, os, pathlib, socketserver, threading

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'v112'
OUT.mkdir(parents=True, exist_ok=True)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{PORT}/index.html'


def shoot(page, name):
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    page.screenshot(path=str(OUT / name))
    print('  saved', name)


def new_ctx(browser):
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                             locale='ko-KR', timezone_id='Asia/Seoul')
    return ctx


with sync_playwright() as pw:
    browser = pw.chromium.launch()

    # ── 1. 첫 진입 두 갈래 → 둘이 케미 6단계 → 케미 탭 직행 ──
    ctx = new_ctx(browser)
    page = ctx.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(BASE)
    page.wait_for_timeout(700)
    shoot(page, '01-entry-two-paths.png')

    page.click('[data-act="entry-pair"]')
    page.wait_for_timeout(400)
    shoot(page, '02-pair-step1-me.png')

    # 성별을 안 고르고 다음 → 칸 옆 오류 (1단계 유지)
    page.click('#form-start-pair [data-act="step-next"]')
    page.wait_for_timeout(350)
    shoot(page, '03-pair-step1-error.png')

    page.fill('#me-name', '종구')
    page.click('#form-start-pair [data-act="gender"][data-target="me"][data-value="M"]')
    page.click('#form-start-pair [data-act="step-next"]')
    page.wait_for_timeout(300)
    page.fill('#me-birth', '19870617')
    page.click('#form-start-pair [data-act="step-next"]')
    page.wait_for_timeout(300)
    page.fill('#me-time', '0900')
    page.click('#form-start-pair [data-act="step-next"]')
    page.wait_for_timeout(400)
    shoot(page, '04-pair-step4-partner.png')

    page.fill('#np-name', '김대리')
    page.click('#form-start-pair [data-act="relation"][data-value="동료"]')
    page.click('#form-start-pair [data-act="gender"][data-target="np"][data-value="M"]')
    page.click('#form-start-pair [data-act="step-next"]')
    page.wait_for_timeout(300)
    page.fill('#np-birth', '19900302')
    page.click('#form-start-pair [data-act="step-next"]')
    page.wait_for_timeout(400)
    shoot(page, '05-pair-step6-submit.png')

    page.click('#form-start-pair [type="submit"]')
    page.wait_for_timeout(1600)
    print('  hash', page.evaluate('() => location.hash'), 'tab', page.evaluate('() => window.__chemi.feedTab()'))
    shoot(page, '06-chemi-landing.png')
    ctx.close()

    # ── 2. 보조 갈래 — 내 사주만 → 오늘 탭 ──
    ctx2 = new_ctx(browser)
    page2 = ctx2.new_page()
    page2.on('pageerror', lambda e: errors.append(str(e)))
    page2.goto(BASE)
    page2.wait_for_timeout(700)
    page2.click('[data-act="entry-solo"]')
    page2.wait_for_timeout(400)
    shoot(page2, '07-solo-step1.png')
    page2.fill('#me-name', '종구')
    page2.click('#form-start [data-act="gender"][data-value="M"]')
    page2.click('#form-start [data-act="step-next"]')
    page2.wait_for_timeout(300)
    page2.fill('#me-birth', '19870617')
    page2.click('#form-start [data-act="step-next"]')
    page2.wait_for_timeout(300)
    shoot(page2, '08-solo-step3.png')
    page2.fill('#me-time', '0900')
    page2.click('#form-start [type="submit"]')
    page2.wait_for_timeout(1600)
    print('  solo hash', page2.evaluate('() => location.hash'), 'tab', page2.evaluate('() => window.__chemi.feedTab()'))
    shoot(page2, '09-today-landing.png')
    ctx2.close()

    print('errors', errors[:5])
    browser.close()

srv.shutdown()
print('done →', OUT)
