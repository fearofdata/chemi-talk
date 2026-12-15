"""v11.3 화면·포스터 캡처 — 글씨 겹침 0 · 라이트 고정 · 케미 풀 포스터

390×844(iPhone 14 크기)와 390×736(Safari 툴바가 떠 있을 때의 높이)에서 오늘 5장을 남기고,
케미 풀 포스터 PNG를 실제로 만들어 docs/screenshots/v113/ 에 저장한다.
결과: docs/screenshots/v113/
"""
import base64
import functools
import http.server
import json
import os
import pathlib
import socketserver
import threading

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ.get('LD_LIBRARY_PATH', ''))

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'v113'
OUT.mkdir(parents=True, exist_ok=True)

STATE = {
    'me': {'name': '종구', 'birth': '1987-06-17', 'time': '09:00', 'gender': 'M', 'cal': 'solar'},
    'people': [
        {'id': 'p1', 'name': '김대리', 'birth': '1990-03-02', 'time': '11:30', 'gender': 'M', 'relation': '동료', 'cal': 'solar'},
        {'id': 'p2', 'name': '하은', 'birth': '1996-05-12', 'time': '', 'gender': 'F', 'relation': '친구', 'cal': 'solar'},
    ],
    'lastPair': {'aId': 'me', 'bId': 'p1'},
}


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


def new_page(browser, w, h):
    ctx = browser.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul')
    ctx.add_init_script(f"localStorage.setItem('chemitalk.v1', {json.dumps(json.dumps(STATE))});")
    page = ctx.new_page()
    return ctx, page


def goto_tab(page, tab):
    page.evaluate("(t) => { window.__chemi.app.tab = t; location.hash = '#' + t; window.__chemi.render(); }", tab)
    page.wait_for_timeout(500)


def goto_page(page, n, wait=700):
    page.evaluate("(n) => { const f = document.querySelector('.feed'); const p = document.querySelector(`.page[data-idx='${n}']`); if (p) f.scrollTo({ top: p.offsetTop, behavior: 'instant' }); }", n)
    page.wait_for_timeout(wait)


with sync_playwright() as pw:
    browser = pw.chromium.launch(args=['--no-sandbox'])

    # ── 1) 390×844 — 오늘 5장 ──
    ctx, page = new_page(browser, 390, 844)
    errs = []
    page.on('pageerror', lambda e: errs.append(str(e)))
    page.goto(BASE)
    page.wait_for_timeout(1500)
    print('theme:', page.evaluate("() => document.documentElement.getAttribute('data-theme')"))
    print('night toggle in DOM:', page.evaluate("() => document.querySelectorAll('[data-act=\"theme\"]').length"))
    goto_tab(page, 'today')
    for n in range(1, 6):
        goto_page(page, n)
        shoot(page, f'today-{n:02d}-390x844.png')

    # ── 2) 390×736 — 사파리 툴바가 떠 있을 때 높이 ──
    goto_page(page, 5)
    page.set_viewport_size({'width': 390, 'height': 736})
    page.wait_for_timeout(700)
    goto_page(page, 5)
    shoot(page, 'today-05-390x736.png')
    page.set_viewport_size({'width': 390, 'height': 844})
    page.wait_for_timeout(400)

    # ── 3) 375×667 · 360×640 (아이폰 SE·작은 안드로이드) 오늘 4·5장 ──
    for w, h in ((375, 667), (360, 640)):
        ctx2, page2 = new_page(browser, w, h)
        page2.goto(BASE)
        page2.wait_for_timeout(1200)
        goto_tab(page2, 'today')
        for n in (4, 5):
            goto_page(page2, n)
            shoot(page2, f'today-{n:02d}-{w}x{h}.png')

    # ── 4) 케미 풀 포스터 PNG ──
    goto_tab(page, 'chemi')
    page.evaluate("() => { window.__chemi.app.ui.pairOpen = true; window.__chemi.render(); }")
    page.wait_for_timeout(700)
    goto_page(page, 1)
    shoot(page, 'chemi-01-cover.png')
    goto_page(page, 3)
    shoot(page, 'chemi-03-today.png')
    goto_page(page, 7)
    shoot(page, 'chemi-07-rx.png')

    page.evaluate("() => { window.__chemi.app.ui.pairOpen = true; window.__chemi.render(); }")
    page.wait_for_timeout(300)
    info = page.evaluate("""() => {
      const url = window.__chemi.openShare();
      const c = document.getElementById('share-canvas');
      return { w: c.width, h: c.height, len: url.length };
    }""")
    print('poster:', info)
    data = page.evaluate("() => window.__chemi.dataUrl()")
    (OUT / 'chemi-poster-full.png').write_bytes(base64.b64decode(data.split(',')[1]))
    print('  saved chemi-poster-full.png', info['w'], 'x', info['h'])

    # 다른 사람(친구·시간 모름)으로도 한 장
    page.evaluate("() => { const p = window.__chemi.app.people.find((x) => x.id === 'p2'); window.__chemi.app.state.lastPair = {aId:'me', bId:'p2'}; }")
    page.evaluate("() => { const app = window.__chemi.app; app.pair = null; window.__chemi.render(); }")
    page.wait_for_timeout(300)
    page.evaluate("() => { const app = window.__chemi.app; app.ui.pairOpen = true; window.__chemi.app.ui.situation='usual'; }")
    page.evaluate("() => { const app = window.__chemi.app; const b = app.people.find((x)=>x.id==='p2'); app.pair = null; }")
    page.evaluate("() => { location.hash = '#chemi'; window.__chemi.render(); }")
    page.wait_for_timeout(600)
    page.evaluate("() => { window.__chemi.openPerson ? window.__chemi.openPerson('p2') : null; }")
    page.wait_for_timeout(400)
    ok2 = page.evaluate("() => Boolean(window.__chemi.app.pair)")
    if ok2:
        data2 = page.evaluate("() => { window.__chemi.openShare(); return window.__chemi.dataUrl(); }")
        (OUT / 'chemi-poster-friend.png').write_bytes(base64.b64decode(data2.split(',')[1]))
        print('  saved chemi-poster-friend.png')
    print('errors:', errs[:5])
    browser.close()
