"""v6 피드 로컬 확인용 스크린샷 — 390×844"""
import functools, http.server, pathlib, socketserver, threading, sys
_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
import os
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ['LD_LIBRARY_PATH'] if os.environ.get('LD_LIBRARY_PATH') else '')
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'v6-scratch'
OUT.mkdir(parents=True, exist_ok=True)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{PORT}/index.html'

def run():
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=['--no-sandbox'])
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='ko-KR', timezone_id='Asia/Seoul')
        page = ctx.new_page()
        errors = []
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(BASE)
        page.wait_for_timeout(1200)
        page.screenshot(path=str(OUT / '00-onboarding.png'))

        page.fill('#me-name', '종구')
        page.fill('#me-birth', '1987-06-17')
        page.fill('#me-time', '09:00')
        page.click('[data-act="gender"][data-target="me"][data-value="M"]')
        page.click('#form-start button[type="submit"]')
        page.wait_for_timeout(1600)

        pages = page.evaluate("() => document.querySelectorAll('.page').length")
        print('me pages:', pages)
        for i in range(1, pages + 1):
            page.evaluate("(i) => { const f=document.querySelector('.feed'); const t=f.querySelector(`[data-idx='${i}']`); f.scrollTo({top:t.offsetTop}); }", i)
            page.wait_for_timeout(900)
            page.screenshot(path=str(OUT / f'me-{i:02d}.png'))
            info = page.evaluate("() => ({ind: document.getElementById('page-ind').textContent, active: document.querySelector('.page.is-active')?.dataset.idx})")
            print(i, info)

        # 다크
        page.evaluate("() => window.__chemi.setTheme('dark')")
        page.wait_for_timeout(700)
        page.screenshot(path=str(OUT / 'me-01-dark.png'))
        page.evaluate("() => window.__chemi.setTheme('light')")
        page.wait_for_timeout(500)

        # 예시 사람 추가 → 케미 피드
        page.evaluate("() => window.__chemi.app.tab='people'")
        page.evaluate("() => window.__chemi.render()")
        page.wait_for_timeout(600)
        page.screenshot(path=str(OUT / 'people-empty.png'))
        page.click('[data-act="add-sample"][data-key="coworker"]')
        page.wait_for_timeout(1200)
        cpages = page.evaluate("() => document.querySelectorAll('.page').length")
        print('chemi pages:', cpages)
        for i in range(1, cpages + 1):
            page.evaluate("(i) => { const f=document.querySelector('.feed'); const t=f.querySelector(`[data-idx='${i}']`); f.scrollTo({top:t.offsetTop}); }", i)
            page.wait_for_timeout(900)
            page.screenshot(path=str(OUT / f'chemi-{i:02d}.png'))

        page.evaluate("() => window.__chemi.goto('people')")
        page.wait_for_timeout(800)
        page.screenshot(path=str(OUT / 'people.png'))

        # 계측
        metrics = page.evaluate("""() => {
          const p = document.querySelector('.page') || document.querySelector('.docpage');
          return Array.from(document.querySelectorAll('.feed .page')).map(pg => {
            const v = pg.querySelector('.visual');
            const r = pg.getBoundingClientRect();
            const h1 = pg.querySelectorAll('h1').length;
            const d = pg.querySelector('.desc');
            const lh = d ? parseFloat(getComputedStyle(d).lineHeight) : 0;
            const dl = d && lh ? Math.round(d.getBoundingClientRect().height / lh) : 0;
            const hl = pg.querySelector('.hl');
            const hh = hl ? Math.round(hl.getBoundingClientRect().height) : 0;
            return { no: pg.dataset.idx, pageH: Math.round(r.height), visualH: Math.round(v.getBoundingClientRect().height), ratio: +(v.getBoundingClientRect().height / r.height).toFixed(2), h1, descLines: dl, hlH: hh };
          });
        }""")
        for m in metrics: print(m)
        print('errors:', errors)
        b.close()

run()
