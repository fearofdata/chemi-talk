"""라이브(v10) 확인 + brief가 요구한 390×844 스크린샷
   https://fearofdata.github.io/chemi-talk/

   01-me-today.png        '나' 01 오늘 — 오행 색면 + 오늘 지수
   02-me-mistake.png      02 피할 실수
   03-me-golden.png       03 먹히는 한 수 — 골든타임 눈금
   04-me-body.png         04 오늘 몸 ①
   05-me-wonguk.png       06 내 원국 — 일주 빨간 테두리
   06-me-calendar.png     09 달력 — 금색/빨간 칸 · 범례
   07-me-flow.png         10 지금과 앞으로
   08-me-prescription.png 11 오늘의 처방 ①
   09-me-closing.png      15 한 줄 부적 + 저장 CTA
   10-people.png          내 사람들 카탈로그
   11-chemi-cover.png     케미 커버(카드 안에 점수·이름·관계·날짜·한 줄)
   12-chemi-today.png     03 오늘 둘의 케미
   13-chemi-remedy.png    07 실전 처방 + 저장·공유·다음 사람
"""
import os
import pathlib

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'live-v10'
OUT.mkdir(parents=True, exist_ok=True)
URL = 'https://fearofdata.github.io/chemi-talk/'

ME_LABELS = ['오늘', '피할 실수', '먹히는 한 수', '오늘 몸', '오늘 몸', '내 원국', '네 기둥 이야기', '오행과 기운',
             '달력', '지금과 앞으로', '오늘의 처방 01', '오늘의 처방 02', '오늘의 처방 03', '오늘의 처방 04', '한 줄 부적']
CHEMI_LABELS = ['케미 커버', '사주로 본 두 사람', '오늘 둘의 케미', '잘 맞는 것', '부딪히는 것', '서로를 보는 시선', '실전 처방']
ROMANCE = ['사랑', '설렘', '설레', '연인', '커플', '썸', '키스', '데이트', '애인', '두근', '심장', '첫사랑']
results = []

PAGE_AUDIT = """() => {
  const tabbar = document.querySelector('.tabbar').getBoundingClientRect();
  const topbar = document.querySelector('.topbar').getBoundingClientRect();
  const tabH = window.innerHeight - tabbar.top;
  return [...document.querySelectorAll('.page')].map((p) => {
    const r = p.getBoundingClientRect();
    const kids = [...p.children].filter((el) => el.offsetParent !== null);
    let maxBottom = r.top, minTop = r.bottom;
    kids.forEach((el) => {
      const b = el.getBoundingClientRect();
      maxBottom = Math.max(maxBottom, b.bottom);
      minTop = Math.min(minTop, b.top);
    });
    const contentBottom = r.bottom - parseFloat(getComputedStyle(p).paddingBottom);
    return {
      id: p.dataset.idx, label: p.dataset.label || '',
      over: p.scrollHeight - p.clientHeight,
      empty: Math.max(0, Math.round(((contentBottom - maxBottom) / r.height) * 100)),
      clip: Math.round(Math.max(0, maxBottom - (r.bottom - tabH))),
      inner: [...p.querySelectorAll('*')].some((el) => {
        const s = getComputedStyle(el);
        return (s.overflowY === 'auto' || s.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 2;
      }),
    };
  });
}"""

COPY_AUDIT = """() => {
  const sels = '.p-h, .p-d, .bb-l, .brow, .rx-t, .rx-b, .chip, .vsub, .vduo-line, .vduo-title, .vp-title, .vp-v, .vm-s, .say p, .chk .tx, .foot-note';
  const lines = [];
  document.querySelectorAll(sels).forEach((el) => {
    const t = (el.innerText || '').replace(/\\s+/g, ' ').trim();
    if (!t) return;
    t.split(/(?<=[.!?])\\s+/).forEach((s) => { if (s.length >= 12) lines.push(s); });
  });
  const norm = (s) => s.replace(/[\\s.,!?~·"'“”‘’]/g, '');
  const seen = new Set();
  const dups = [];
  lines.forEach((s) => { const k = norm(s); if (!k) return; if (seen.has(k)) { if (!dups.includes(s)) dups.push(s); } else seen.add(k); });
  const text = document.querySelector('#app').innerText;
  return { text, dups, romance: ROMANCE.filter((w) => text.includes(w)), emptyQuotes: (text.match(/""|\\{\\w+\\}/g) || []).length };
}""".replace('ROMANCE', repr(ROMANCE).replace("'", '"'))


def log(step, ok, detail=''):
    results.append((step, ok, detail))
    print(('PASS ' if ok else 'FAIL ') + step + (' — ' + detail if detail else ''))


def hide_toast(page):
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")


def goto_page(page, n, wait=800):
    page.evaluate("(n) => { const f = document.querySelector('.feed'); const p = document.querySelector(`.page[data-idx='${n}']`); if (p) f.scrollTo({ top: p.offsetTop, behavior: 'instant' }); }", n)
    page.wait_for_timeout(wait)


def shoot(page, name):
    hide_toast(page)
    page.screenshot(path=str(OUT / name))


with sync_playwright() as pw:
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='ko-KR', timezone_id='Asia/Seoul')
    ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
    page = ctx.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
    page.on('console', lambda m: errors.append('console: ' + m.text) if m.type == 'error' else None)
    page.goto(URL, wait_until='networkidle')
    page.wait_for_timeout(600)

    log('라이브 버전', page.evaluate("() => window.__chemi && window.__chemi.version") == '10.0.0', str(page.evaluate("() => window.__chemi && window.__chemi.version")))
    tabs = page.eval_on_selector_all('.tabbar .tab', 'els => els.map(e => e.textContent.trim())')
    log('탭 3개', tabs == ['내 사람들', '케미 토크', '나'], str(tabs))
    log('입력 1단계', page.eval_on_selector('#form-start [data-fstep="2"]', 'el => el.hidden'))
    shoot(page, '00-input.png')

    page.fill('#me-name', '종구')
    page.click('[data-act="step-next"]')
    page.wait_for_timeout(250)
    page.fill('#me-birth', '19870617')
    page.click('[data-act="step-next"]')
    page.wait_for_timeout(250)
    page.fill('#me-time', '0900')
    page.click('#form-start [type="submit"]')
    page.wait_for_timeout(1000)

    audit = page.evaluate(PAGE_AUDIT)
    log("'나' 15쪽", [p['label'] for p in audit] == ME_LABELS, ' / '.join(p['label'] for p in audit))
    log('지면 넘침 0', all(p['over'] <= 1 for p in audit), str([(p['label'], p['over']) for p in audit if p['over'] > 1]))
    log('안쪽 스크롤 0', not any(p['inner'] for p in audit), str([p['label'] for p in audit if p['inner']]))
    log('잘림 0', all(p['clip'] == 0 for p in audit), str([(p['label'], p['clip']) for p in audit if p['clip']]))
    log('하단 25% 빈 지면 0', all(p['empty'] <= 25 for p in audit), str([(p['label'], p['empty']) for p in audit if p['empty'] > 25]))

    for n, name in [(1, '01-me-today.png'), (2, '02-me-mistake.png'), (3, '03-me-golden.png'), (4, '04-me-body.png'),
                    (6, '05-me-wonguk.png'), (9, '06-me-calendar.png'), (10, '07-me-flow.png'), (11, '08-me-prescription.png'), (15, '09-me-closing.png')]:
        goto_page(page, n)
        shoot(page, name)

    day = page.evaluate("""() => { const el = document.querySelector('.vpillars .vpillar.is-day');
      return el ? { shadow: getComputedStyle(el).boxShadow, me: el.querySelector('.vp-me')?.textContent } : null; }""")
    log('일주 하이라이트', bool(day) and 'inset' in day['shadow'] and day['me'] == '나', str(day))

    cal = page.evaluate("""() => ({ good: document.querySelectorAll('.vcal-cell.good').length,
      care: document.querySelectorAll('.vcal-cell.care, .vcal-cell.warn').length,
      goodShadow: document.querySelector('.vcal-cell.good') ? getComputedStyle(document.querySelector('.vcal-cell.good')).boxShadow : '',
      legend: [...document.querySelectorAll('.vcal-legend .lg')].map((e) => e.textContent.trim()),
      today: document.querySelector('.vcal-today')?.textContent || '' })""")
    log('달력 금색/빨간 칸 + 범례', cal['good'] > 0 and cal['care'] > 0 and 'inset' in cal['goodShadow'] and cal['legend'] == ['좋은 날', '조심할 날', '오늘', '고른 날'], str(cal))

    page.click('[data-act="tab"][data-tab="people"]')
    page.wait_for_timeout(500)
    shoot(page, '10-people.png')
    page.click('[data-act="open-add"]')
    page.wait_for_timeout(300)
    page.fill('#np-name', '김대리')
    page.click('#form-add-person [data-act="relation"][data-value="동료"]')
    page.click('#form-add-person [data-act="step-next"]')
    page.wait_for_timeout(200)
    page.fill('#np-birth', '19900302')
    page.click('#form-add-person [data-act="step-next"]')
    page.wait_for_timeout(200)
    page.fill('#np-time', '1130')
    page.click('#form-add-person [type="submit"]')
    page.wait_for_timeout(1000)

    labels = page.evaluate("() => [...document.querySelectorAll('.page')].map((p) => p.dataset.label)")
    log('케미 7쪽', labels == CHEMI_LABELS, str(labels))
    cover = page.evaluate("""() => { const c = document.querySelector('.vduo'); if (!c) return null;
      return { text: c.innerText.replace(/\\n/g, ' | '), score: c.querySelector('.vduo-score')?.innerText,
               names: [...c.querySelectorAll('.vduo-name')].map((e) => e.innerText) }; }""")
    log('커버 완성', bool(cover) and '점' in (cover['score'] or '') and len(cover['names']) == 2 and '일로 만난' in cover['text'] and '12월' in cover['text'], str(cover))
    shoot(page, '11-chemi-cover.png')

    page.click('.page[data-idx="1"] [data-act="open-share"]')
    page.wait_for_timeout(700)
    log('표지 PNG', page.evaluate("() => document.getElementById('share-canvas').toDataURL('image/png').length") > 20000)
    page.click('.sheet [data-act="close-sheet"]')

    role_text = page.eval_on_selector('.page[data-idx="1"] .bb-l', 'el => el.innerText') if page.query_selector('.page[data-idx="1"] .bb-l') else ''
    log('관계 주도권 두 역할', ('맞수' in role_text) or ('결정자' in role_text) or ('조율자' in role_text) or ('동반자' in role_text) or ('추진가' in role_text) or ('승부사' in role_text) or ('발화점' in role_text), role_text)
    stray = page.evaluate("() => [...document.querySelectorAll('.bb-l, .p-h, .p-d, .rx-b, .chip, .bb-k')].filter((el) => !el.innerText.trim()).length")
    log('빈 문단 0', stray == 0, str(stray))

    copy = page.evaluate(COPY_AUDIT)
    log('동료 톤 — 연애 어휘 0', copy['romance'] == [], str(copy['romance']))
    log('문장 반복 0', copy['dups'] == [], str(copy['dups'][:3]))
    log('빈칸 템플릿 0', copy['emptyQuotes'] == 0, str(copy['emptyQuotes']))

    for n, name in [(3, '12-chemi-today.png'), (7, '13-chemi-remedy.png')]:
        goto_page(page, n)
        shoot(page, name)

    cta = page.evaluate("""() => [...document.querySelectorAll('.page[data-idx="7"] .p-foot .btn')].map((b) => b.textContent.trim())""")
    log('마지막 CTA 저장·공유·다음 사람', len(cta) == 3 and '저장' in cta[0] and '공유' in cta[1] and '다음' in cta[2], str(cta))

    design = page.evaluate("""() => { const bad = [];
      const emoji = /[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]/u;
      document.querySelectorAll('*').forEach((el) => {
        const s = getComputedStyle(el);
        if ((parseFloat(s.borderTopLeftRadius) || 0) > 2) bad.push('radius:' + el.className);
        if (s.boxShadow && s.boxShadow !== 'none' && !s.boxShadow.includes('inset')) bad.push('shadow:' + el.className);
        if (s.backgroundImage && s.backgroundImage !== 'none') bad.push('gradient:' + el.className);
        if (el.children.length === 0 && el.textContent && emoji.test(el.textContent)) bad.push('emoji:' + el.textContent.slice(0, 4));
      });
      return bad; }""")
    log('디자인 감사', design[:3] == [], str(design[:3]))

    log('콘솔·페이지 에러 0', errors == [], str(errors[:3]))

    browser.close()

fails = [r for r in results if not r[1]]
print('\n' + '=' * 60)
print(f'RESULT {len(results) - len(fails)}/{len(results)} PASS')
for f in fails:
    print(' FAIL', f[0], '—', f[2])
print('screenshots:', OUT)
raise SystemExit(1 if fails else 0)
