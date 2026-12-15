"""v8 화면 확인용 — 로컬 서버를 띄우고 390×844로 주요 지면을 찍는다."""
import functools
import os
import pathlib
import socketserver
import threading
import http.server

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ['LD_LIBRARY_PATH'] if os.environ.get('LD_LIBRARY_PATH') else '')

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'v8-draft'
OUT.mkdir(parents=True, exist_ok=True)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{PORT}/index.html'


def goto_page(page, idx):
    page.evaluate("""(i) => {
      const f = document.querySelector('.feed');
      const t = f.querySelector(`[data-idx="${i}"]`);
      f.scrollTo({ top: t.offsetTop });
    }""", idx)
    page.wait_for_timeout(800)


def run():
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=['--no-sandbox'])
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                            locale='ko-KR', timezone_id='Asia/Seoul')
        page = ctx.new_page()
        errs = []
        page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errs.append(str(e)))
        page.goto(BASE)
        page.wait_for_timeout(1200)
        page.fill('#me-name', '종구')
        page.fill('#me-birth', '1987-06-17')
        page.fill('#me-time', '09:00')
        page.click('[data-act="gender"][data-target="me"][data-value="M"]')
        page.click('#form-start button[type="submit"]')
        page.wait_for_timeout(1500)
        page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")

        for i in range(1, 7):
            goto_page(page, i)
            page.screenshot(path=str(OUT / f'today-{i}.png'))

        # 05 아코디언 펼치기
        goto_page(page, 5)
        page.click('[data-act="chapter"][data-key="work"]')
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT / 'today-5-open.png'))
        page.evaluate("() => { const b = document.querySelector('.rbody'); b.scrollTop = b.scrollHeight; }")
        page.wait_for_timeout(400)
        page.screenshot(path=str(OUT / 'today-5-scrolled.png'))

        page.click('[data-act="tab"][data-tab="me"]')
        page.wait_for_timeout(900)
        for i in range(1, 5):
            goto_page(page, i)
            page.screenshot(path=str(OUT / f'me-{i}.png'))

        page.click('[data-act="tab"][data-tab="chemi"]')
        page.wait_for_timeout(700)
        page.click('[data-act="add-sample"][data-key="coworker"]')
        page.wait_for_timeout(1500)
        page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
        for i in range(1, 8):
            goto_page(page, i)
            page.screenshot(path=str(OUT / f'chemi-{i}.png'))
        goto_page(page, 2)
        page.click('[data-act="situation"][data-key="fight"]')
        page.wait_for_timeout(700)
        page.screenshot(path=str(OUT / 'chemi-2-fight.png'))

        # 레이아웃 수치
        info = page.evaluate("""() => Array.from(document.querySelectorAll('.feed .page')).map(p => {
          const r = p.getBoundingClientRect();
          const rb = p.querySelector('.rbody');
          const copy = p.querySelector('.copy');
          const cr = copy ? copy.getBoundingClientRect() : null;
          return {
            no: p.dataset.idx,
            pageH: Math.round(r.height),
            copyBottom: cr ? Math.round(cr.bottom - r.top) : null,
            bodyH: rb ? Math.round(rb.getBoundingClientRect().height) : null,
            bodyScroll: rb ? Math.round(rb.scrollHeight) : null,
            bodyClient: rb ? Math.round(rb.clientHeight) : null,
            overflowX: document.documentElement.scrollWidth > window.innerWidth,
          };
        })""")
        for row in info:
            print(row)
        print('errors:', errs[:5])
        b.close()


if __name__ == '__main__':
    run()
