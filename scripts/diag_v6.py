import functools, http.server, pathlib, socketserver, threading, os
_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ['LD_LIBRARY_PATH'] if os.environ.get('LD_LIBRARY_PATH') else '')
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()

with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--no-sandbox'])
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='ko-KR', timezone_id='Asia/Seoul')
    page = ctx.new_page()
    reqs = []
    page.on('requestfailed', lambda r: reqs.append((r.url, r.failure)))
    page.goto(f'http://127.0.0.1:{PORT}/index.html')
    page.wait_for_timeout(3000)
    print('serif loaded:', page.evaluate("() => document.fonts.check('600 20px \"Noto Serif KR\"')"))
    print('archivo loaded:', page.evaluate("() => document.fonts.check('500 12px Archivo')"))
    print('failed:', reqs[:5])
    page.fill('#me-name', '종구'); page.fill('#me-birth', '1987-06-17'); page.fill('#me-time', '09:00')
    page.click('[data-act="gender"][data-target="me"][data-value="M"]')
    page.click('#form-start button[type="submit"]')
    page.wait_for_timeout(2500)
    print('serif after:', page.evaluate("() => document.fonts.check('600 20px \"Noto Serif KR\"')"))
    print(page.evaluate("""() => {
      const pg = document.querySelector("[data-idx='6']");
      const v = pg.querySelector('.visual'); const fr = pg.querySelector('.vframe');
      const inner = pg.querySelector('.visual-inner'); const g = pg.querySelector('.vglyph');
      const box = (e) => { const r = e.getBoundingClientRect(); return {t:Math.round(r.top), b:Math.round(r.bottom), h:Math.round(r.height), w:Math.round(r.width)}; };
      return {page: box(pg), visual: box(v), frame: box(fr), inner: box(inner), glyph: box(g),
        glyphFont: getComputedStyle(g).fontSize, glyphFamily: getComputedStyle(g).fontFamily,
        hl: box(pg.querySelector('.hl')), hlFont: getComputedStyle(pg.querySelector('.hl')).fontFamily,
        innerScrollH: inner.scrollHeight, innerClientH: inner.clientHeight};
    }"""))
    b.close()
