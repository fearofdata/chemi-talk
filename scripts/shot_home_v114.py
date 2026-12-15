"""홈 2패널 화면 확인 — 390×844 스크린샷 (v11.4)

빈 상태 → 케미 기본 → 왼쪽 내 사주 → 입력값 공유 → 재방문 프리필 → 결과 직행
"""
import functools
import http.server
import json
import os
import pathlib
import socketserver
import threading

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'v114'
OUT.mkdir(parents=True, exist_ok=True)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{PORT}/index.html'

ME = {'name': '종구', 'birth': '1987-06-17', 'time': '09:00', 'gender': 'M', 'cal': 'solar'}
P1 = {'id': 'p1', 'name': '김대리', 'birth': '1990-03-02', 'time': '11:30', 'gender': 'M', 'relation': '동료', 'cal': 'solar'}


def ctx_new(browser, state=None):
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul', has_touch=True, is_mobile=True)
    if state is not None:
        ctx.add_init_script(f"localStorage.setItem('chemitalk.v1', {json.dumps(json.dumps(state))});")
    return ctx, ctx.new_page()


def shoot(page, name):
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    page.screenshot(path=str(OUT / name))


with sync_playwright() as pw:
    browser = pw.chromium.launch()

    # 1) 빈 상태 — 케미가 기본, 왼쪽 내 사주로 넘김
    ctx, page = ctx_new(browser, None)
    errs = []
    page.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
    page.on('console', lambda m: errs.append('console: ' + m.text) if m.type == 'error' else None)
    page.goto(BASE)
    page.wait_for_timeout(600)
    shoot(page, '01-home-chemi.png')
    page.click('[data-act="home-panel"][data-panel="me"]')
    page.wait_for_timeout(450)
    shoot(page, '02-home-me.png')

    # 2) 왼쪽에서 내 정보를 치고 오른쪽으로 넘겨도 값 유지
    page.fill('#hm-name', '종구')
    page.fill('#hm-birth', '19870617')
    page.fill('#hm-time', '0900')
    page.click('[data-hp="hm"] [data-act="gender"][data-target="hm"][data-value="M"]')
    page.wait_for_timeout(200)
    page.click('[data-act="home-panel"][data-panel="chemi"]')
    page.wait_for_timeout(450)
    kept = page.evaluate("() => ({ name: document.getElementById('hc-name').value, birth: document.getElementById('hc-birth').value, time: document.getElementById('hc-time').value, gender: document.getElementById('hc-gender').value })")
    print('shared draft:', kept)
    page.fill('#hp-name', '하은')
    page.fill('#hp-birth', '19960512')
    page.click('[data-hp="hp"] [data-act="relation"][data-value="친구"]')
    page.click('[data-hp="hp"] [data-act="gender"][data-target="hp"][data-value="F"]')
    page.wait_for_timeout(150)
    shoot(page, '03-home-draft-shared.png')
    page.click('#form-home-chemi [type="submit"]')
    page.wait_for_timeout(1400)
    print('after chemi:', page.evaluate("() => ({ hash: location.hash, tab: window.__chemi.feedTab(), people: window.__chemi.app.state.people.map((p) => p.name) })"))
    shoot(page, '04-chemi-after-home.png')
    print('errors', errs)

    # 3) 재방문 — 저장값 프리필 + 로고 눌러 홈 복귀
    page.goto(BASE)
    page.wait_for_timeout(900)
    print('revisit:', page.evaluate("() => ({ hash: location.hash, panel: window.__chemi.homePanel(), me: document.getElementById('hc-birth').value, partner: document.getElementById('hp-birth').value, save: document.querySelector('[data-panel=\"chemi\"] .home-save').innerText })"))
    shoot(page, '05-home-prefill.png')
    page.click('#form-home-chemi [type="submit"]')
    page.wait_for_timeout(1300)
    page.click('.topbar [data-act="go-home"]')
    page.wait_for_timeout(600)
    print('logo back:', page.evaluate("() => ({ hash: location.hash, panel: window.__chemi.homePanel() })"))
    shoot(page, '06-logo-back-home.png')
    ctx.close()

    # 4) 저장된 내 정보만 있을 때 — 내 사주 패널에서 바로 오늘로
    state = {'me': ME, 'people': [P1], 'lastPair': {'aId': 'me', 'bId': 'p1'}}
    ctx2, page2 = ctx_new(browser, state)
    page2.goto(BASE)
    page2.wait_for_timeout(700)
    print('state home:', page2.evaluate("() => ({ hash: location.hash, panel: window.__chemi.homePanel(), me: document.getElementById('hc-birth').value, partner: document.getElementById('hp-name').value })"))
    page2.click('[data-act="home-panel"][data-panel="me"]')
    page2.wait_for_timeout(400)
    page2.click('#form-home-me [type="submit"]')
    page2.wait_for_timeout(1200)
    print('to today:', page2.evaluate("() => ({ hash: location.hash, tab: window.__chemi.feedTab() })"))
    page2.click('.topbar [data-act="go-home"]')
    page2.wait_for_timeout(500)
    page2.click('[data-act="home-panel"][data-panel="me"]')
    page2.wait_for_timeout(400)
    shoot(page2, '08-home-saved-me.png')
    ctx2.close()
    browser.close()
