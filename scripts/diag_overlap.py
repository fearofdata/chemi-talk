"""겹침 진단 — 오늘 5장 / 내 사주 7장 / 케미 / 달력의 비주얼↔본문 겹침을 잰다.

사용법: python3 scripts/diag_overlap.py [width] [height]
"""
import functools, http.server, json, os, pathlib, socketserver, sys, threading

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ.get('LD_LIBRARY_PATH', ''))

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
W = int(sys.argv[1]) if len(sys.argv) > 1 else 390
H = int(sys.argv[2]) if len(sys.argv) > 2 else 844


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()

AUDIT = """() => {
  const out = [];
  document.querySelectorAll('.page').forEach((p) => {
    const vis = p.querySelector('.p-visual');
    if (!vis) return;
    const vr = vis.getBoundingClientRect();
    const visualBox = vis.firstElementChild;
    const vbr = visualBox ? visualBox.getBoundingClientRect() : null;
    // 비주얼 안 자식들 중 아래로 삐져나온 것
    const spill = [...vis.querySelectorAll('*')].map((el) => el.getBoundingClientRect().bottom).reduce((a, b) => Math.max(a, b), vr.top);
    // 본문 쪽 첫 요소
    const copy = p.querySelector('.p-copy');
    const cr = copy ? copy.getBoundingClientRect() : null;
    out.push({
      no: p.dataset.idx, label: p.dataset.label,
      visH: Math.round(vr.height),
      visScroll: vis.scrollHeight,
      boxH: vbr ? Math.round(vbr.height) : null,
      boxScroll: visualBox ? visualBox.scrollHeight : null,
      spillPx: Math.round(spill - vr.bottom),
      copyTop: cr ? Math.round(cr.top) : null,
      gap: cr ? Math.round(cr.top - spill) : null,
      pageOverflow: p.scrollHeight - p.clientHeight,
    });
  });
  return out;
}"""

with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--no-sandbox'])
    ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2,
                        locale='ko-KR', timezone_id='Asia/Seoul')
    STATE = {
        'me': {'name': '종구', 'birth': '1987-06-17', 'time': '09:00', 'gender': 'M', 'cal': 'solar'},
        'people': [
            {'id': 'p1', 'name': '김대리', 'birth': '1990-03-02', 'time': '11:30', 'gender': 'M', 'relation': '동료', 'cal': 'solar'},
            {'id': 'p2', 'name': '하은', 'birth': '1996-05-12', 'time': '', 'gender': 'F', 'relation': '친구', 'cal': 'solar'},
        ],
        'lastPair': {'aId': 'me', 'bId': 'p1'},
    }
    ctx.add_init_script(f"localStorage.setItem('chemitalk.v1', {json.dumps(json.dumps(STATE))});")
    page = ctx.new_page()
    errs = []
    page.on('pageerror', lambda e: errs.append(str(e)))
    page.goto(f'http://127.0.0.1:{PORT}/index.html')
    page.wait_for_timeout(1500)

    for tab in ['today', 'me', 'chemi', 'calendar']:
        page.evaluate("(t) => { const app = window.__chemi.app; app.tab = t; if (t === 'chemi') { app.ui.pairOpen = true; location.hash = '#chemi/p1'; } else { location.hash = '#' + t; } window.__chemi.render(); }", tab)
        page.wait_for_timeout(700)
        rows = page.evaluate(AUDIT)
        print(f'--- tab={tab} {W}x{H}')
        for r in rows:
            flag = ''
            if r['spillPx'] > 1:
                flag += f" SPILL+{r['spillPx']}"
            if r['gap'] is not None and r['gap'] < 0:
                flag += f" OVERLAP{r['gap']}"
            if r['pageOverflow'] > 0:
                flag += f" PAGEOVER{r['pageOverflow']}"
            print(f"  {r['no']} {r['label']}: visH={r['visH']} visScroll={r['visScroll']} boxH={r['boxH']} boxScroll={r['boxScroll']} spill={r['spillPx']} gap={r['gap']}{flag}")
    print('errors:', errs[:5])
    b.close()
