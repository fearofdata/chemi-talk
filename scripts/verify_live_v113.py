"""라이브(v11.3) 확인 — 글씨 겹침 0 · 라이트 고정 · 케미 풀 포스터

https://fearofdata.github.io/chemi-talk/ 를 실제 브라우저로 열어 확인하고
스크린샷을 docs/screenshots/live-v113/ 에 남긴다.
"""
import base64
import json
import os
import pathlib

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'live-v113'
OUT.mkdir(parents=True, exist_ok=True)
URL = 'https://fearofdata.github.io/chemi-talk/'

STATE = {
    'me': {'name': '종구', 'birth': '1987-06-17', 'time': '09:00', 'gender': 'M', 'cal': 'solar'},
    'people': [
        {'id': 'p1', 'name': '김대리', 'birth': '1990-03-02', 'time': '11:30', 'gender': 'M', 'relation': '동료', 'cal': 'solar'},
    ],
    'lastPair': {'aId': 'me', 'bId': 'p1'},
}

results = []


def log(step, ok, detail=''):
    results.append((step, ok, detail))
    print(('PASS ' if ok else 'FAIL ') + step + (' — ' + detail if detail else ''))


AUDIT = """() => {
  const v = document.querySelector('.p-visual');
  return [...document.querySelectorAll('.page')].map((p) => {
    const vis = p.querySelector('.p-visual');
    if (!vis) return null;
    const vr = vis.getBoundingClientRect();
    const copy = p.querySelector('.p-copy');
    const cr = copy ? copy.getBoundingClientRect() : null;
    const bottom = [...vis.querySelectorAll('*')].reduce((a, el) => Math.max(a, el.getBoundingClientRect().bottom), vr.top);
    const box = vis.firstElementChild;
    return {
      no: p.dataset.idx,
      spill: Math.round(bottom - vr.bottom),
      gap: cr ? Math.round(cr.top - vr.bottom) : null,
      boxOver: box ? Math.max(0, box.scrollHeight - box.clientHeight) : 0,
    };
  }).filter(Boolean);
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for w, h in ((390, 844), (390, 736)):
        ctx = browser.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2,
                                  locale='ko-KR', timezone_id='Asia/Seoul')
        ctx.add_init_script(f"localStorage.setItem('chemitalk.v1', {json.dumps(json.dumps(STATE))});")
        page = ctx.new_page()
        errs = []
        page.on('pageerror', lambda e: errs.append(str(e)))
        page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        # GitHub Pages 캐시 회피
        page.route('**/assets/*', lambda route: route.continue_(headers={**route.request.headers, 'cache-control': 'no-cache'}))
        page.goto(URL)
        page.wait_for_timeout(2500)

        tag = f'{w}x{h}'
        log(f'[{tag}] 라이트 고정', page.evaluate("() => document.documentElement.getAttribute('data-theme')") == 'light',
            str(page.evaluate("() => document.documentElement.getAttribute('data-theme')")))
        log(f'[{tag}] NIGHT 토글 없음', page.evaluate('() => document.querySelectorAll(\'[data-act="theme"]\').length') == 0)
        page.evaluate("(t) => { window.__chemi.app.tab = t; location.hash = '#' + t; window.__chemi.render(); }", 'today')
        page.wait_for_timeout(700)
        rows = page.evaluate(AUDIT)
        worst = max(rows, key=lambda r: r['spill'])
        log(f'[{tag}] 오늘 5장 겹침 0', worst['spill'] <= 1 and all(r['boxOver'] <= 1 for r in rows),
            f"spill={worst['spill']} page={worst['no']} boxOver={[r['boxOver'] for r in rows]}")

        # 케미 페이지도 확인
        page.evaluate("() => { window.__chemi.app.tab='chemi'; window.__chemi.app.ui.pairOpen=true; location.hash='#chemi/p1'; window.__chemi.render(); }")
        page.wait_for_timeout(900)
        crow = page.evaluate(AUDIT)
        cworst = max(crow, key=lambda r: r['spill']) if crow else {'spill': 99, 'boxOver': 0, 'no': '-'}
        log(f'[{tag}] 케미 7장 겹침 0', bool(crow) and cworst['spill'] <= 1 and all(r['boxOver'] <= 1 for r in crow),
            f"pages={len(crow)} spill={cworst['spill']} page={cworst['no']}")

        if (w, h) == (390, 844):
            page.evaluate("() => { const f=document.querySelector('.feed'); const t=document.querySelector(\"[data-idx='5']\"); }")
            page.evaluate("() => { window.__chemi.app.tab='today'; location.hash='#today'; window.__chemi.render(); }")
            page.wait_for_timeout(600)
            page.evaluate("() => { const f=document.querySelector('.feed'); const p=document.querySelector(\".page[data-idx='5']\"); f.scrollTo({top:p.offsetTop, behavior:'instant'}); }")
            page.wait_for_timeout(700)
            page.screenshot(path=str(OUT / 'live-today-05.png'))

            # 포스터
            info = page.evaluate("""() => {
              window.__chemi.app.tab='chemi'; window.__chemi.app.ui.pairOpen=true; location.hash='#chemi'; window.__chemi.render();
              return true;
            }""")
            page.wait_for_timeout(700)
            size = page.evaluate("""() => {
              window.__chemi.openShare();
              const c = document.getElementById('share-canvas');
              return { w: c.width, h: c.height };
            }""")
            data = page.evaluate("() => window.__chemi.dataUrl()")
            (OUT / 'live-chemi-poster.png').write_bytes(base64.b64decode(data.split(',')[1]))
            log('라이브 포스터 — 1080 폭 · 가변 높이', size['w'] == 1080 and size['h'] > 2400, str(size))
            page.screenshot(path=str(OUT / 'live-chemi-poster-sheet.png'))

        log(f'[{tag}] 콘솔·페이지 에러 0', len(errs) == 0, str(errs[:3]))
        ctx.close()
    browser.close()

print('\n' + '=' * 60)
ok = sum(1 for r in results if r[1])
print(f'RESULT {ok}/{len(results)} PASS')
print('screenshots:', OUT)
