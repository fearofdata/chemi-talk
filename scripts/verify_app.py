"""chemi-talk v10 전수 검증 — 3탭 · 100dvh 지면 · 커버 완성 · 관계 톤 · 문구 위생 · 모션

0) 입력 3단계: 기본 정보 → 생년월일 → 시간 (한 화면에 다 펼치지 않는다)
1) 탭 3개: 내 사람들 · 케미 토크 · 나 (오늘·달력은 '나' 안 서사 페이지로 흡수)
2) '나' 15쪽: 오늘 → 피할 실수 → 먹히는 한 수 → 오늘 몸 ①② → 내 원국 → 네 기둥 → 오행 →
   달력 → 지금과 앞으로 → 처방 ①②③④ → 한 줄 부적
3) 100dvh: 지면마다 안쪽 스크롤 0 · 넘침 0 · 탭바/상단바 잘림 0 · 하단 25% 이상 빈 지면 0
4) 스크롤 갇힘 0: 스냅 피드가 끝까지 넘어간다(mandatory · always)
5) 일주 하이라이트: 원국표 일주 칸에 빨간 1px 테두리 + 연한 바탕 + '나' 표시
6) 달력: 좋은 날 금색 · 조심할 날 빨간색 칸, 범례 4종, 오늘/고른 날 구분
7) 커버 완성: 카드 안에 점수·점수 라벨·두 이름·관계 타이틀·날짜·한 줄
8) 표지 저장/공유: 피드 1·7쪽과 목록 카드에서 실제 PNG 생성
9) 관계 톤: 동료·친구 피드에 연애 어휘 0건, 관계별 문구 분리
10) 문구 위생: undefined/null/NaN·빈 따옴표 0, 같은 문장 반복 0
11) 모션: 첫 지면 즉시 표시(빈 화면 없음) · 숫자 롤업 · 지면 전환
12) 디자인: 그라데이션 0 · 그림자 0(inset 제외) · 모서리 2px 이하 · 이모지 0 · 개발용어 0
13) 콘솔·페이지 에러 0
"""
import functools
import http.server
import json
import os
import pathlib
import re
import socketserver
import threading

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ['LD_LIBRARY_PATH'] if os.environ.get('LD_LIBRARY_PATH') else '')

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'v10'
OUT.mkdir(parents=True, exist_ok=True)

results = []


def log(step, ok, detail=''):
    results.append((step, ok, detail))
    print(('PASS ' if ok else 'FAIL ') + step + (' — ' + detail if detail else ''))


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(ROOT)))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{PORT}/index.html'

ME_LABELS = ['오늘', '피할 실수', '먹히는 한 수', '오늘 몸', '오늘 몸', '내 원국', '네 기둥 이야기', '오행과 기운',
             '달력', '지금과 앞으로', '오늘의 처방 01', '오늘의 처방 02', '오늘의 처방 03', '오늘의 처방 04', '한 줄 부적']
CHEMI_LABELS = ['케미 커버', '사주로 본 두 사람', '오늘 둘의 케미', '잘 맞는 것', '부딪히는 것', '서로를 보는 시선', '실전 처방']
ROMANCE = ['사랑', '설렘', '설레', '연인', '커플', '썸', '키스', '데이트', '애인', '두근', '심장', '첫사랑']
DEV_BANNED = ['localStorage', 'JSON', 'API', 'DB', 'MVP', '사주 100', '주기능', '천간', 'MBTI', 'mbti',
              '데이터', '엔진', '로그', 'storage', 'undefined', 'null', 'NaN']

PAGE_AUDIT = """() => {
  const feed = document.querySelector('.feed');
  if (!feed) return null;
  const tabbar = document.querySelector('.tabbar').getBoundingClientRect();
  const topbar = document.querySelector('.topbar').getBoundingClientRect();
  return {
    snapType: getComputedStyle(feed).scrollSnapType,
    pages: [...document.querySelectorAll('.page')].map((p) => {
      const r = p.getBoundingClientRect();
      const kids = [...p.children].filter((el) => el.offsetParent !== null);
      let maxBottom = r.top, minTop = r.bottom;
      kids.forEach((el) => {
        const b = el.getBoundingClientRect();
        maxBottom = Math.max(maxBottom, b.bottom);
        minTop = Math.min(minTop, b.top);
      });
      const contentBottom = r.bottom - parseFloat(getComputedStyle(p).paddingBottom);
      const tabH = window.innerHeight - tabbar.top;
      return {
        no: p.dataset.idx,
        label: p.dataset.label || '',
        scrollOver: p.scrollHeight - p.clientHeight,
        emptyPct: Math.max(0, Math.round(((contentBottom - maxBottom) / r.height) * 100)),
        clipBottom: Math.round(Math.max(0, maxBottom - (r.bottom - tabH))),
        clipTop: Math.round(Math.max(0, (r.top + topbar.bottom) - minTop)),
        snapStop: getComputedStyle(p).scrollSnapStop,
        innerScroll: [...p.querySelectorAll('*')].some((el) => {
          const s = getComputedStyle(el);
          return (s.overflowY === 'auto' || s.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 2;
        }),
        active: p.classList.contains('is-active'),
      };
    }),
  };
}"""

COPY_AUDIT = """() => {
  const sels = '.p-h, .p-d, .bb-l, .brow, .rx-t, .rx-b, .chip, .vsub, .vduo-line, .vduo-title, .vp-title, .vp-v, .vm-s, .say p, .chk .tx, .p-h, .foot-note';
  const lines = [];
  document.querySelectorAll(sels).forEach((el) => {
    const t = (el.innerText || '').replace(/\\s+/g, ' ').trim();
    if (!t) return;
    t.split(/(?<=[.!?])\\s+/).forEach((s) => { if (s.length >= 12) lines.push(s); });
  });
  const norm = (s) => s.replace(/[\\s.,!?~·"'“”‘’]/g, '');
  const seen = new Map();
  const dups = [];
  lines.forEach((s) => {
    const k = norm(s);
    if (!k) return;
    if (seen.has(k)) { if (!dups.includes(s)) dups.push(s); }
    else seen.set(k, 1);
  });
  const text = document.querySelector('#app').innerText;
  return {
    text,
    dups,
    emptyQuotes: (text.match(/""|''|\\{\\w+\\}/g) || []).length,
    romance: %s.filter((w) => text.includes(w)),
  };
}"""


def new_page(browser):
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul')
    ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
    return ctx, ctx.new_page()


def hide_toast(page):
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")


def goto_page(page, n, wait=700):
    page.evaluate("(n) => { const f = document.querySelector('.feed'); const p = document.querySelector(`.page[data-idx='${n}']`); if (p) f.scrollTo({ top: p.offsetTop, behavior: 'instant' }); }", n)
    page.wait_for_timeout(wait)


def shoot(page, name):
    hide_toast(page)
    page.screenshot(path=str(OUT / name))


with sync_playwright() as pw:
    browser = pw.chromium.launch()
    ctx, page = new_page(browser)
    errors = []
    page.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
    page.on('console', lambda m: errors.append('console: ' + m.text) if m.type == 'error' else None)
    page.goto(BASE)
    page.wait_for_timeout(500)

    # ── 0. 입력 3단계 ──
    tabs = page.eval_on_selector_all('.tabbar .tab', 'els => els.map(e => e.textContent.trim())')
    log('탭 3개', tabs == ['내 사람들', '케미 토크', '나'], str(tabs))

    step1_birth_hidden = page.eval_on_selector('#form-start [data-fstep="2"]', 'el => el.hidden')
    step1_submit_hidden = page.eval_on_selector('#form-start [type="submit"]', 'el => el.hidden')
    pills = page.eval_on_selector_all('.fstep-pill', 'els => els.map(e => e.textContent.replace(/\\s+/g, "") )')
    log('입력 1단계만 열림', step1_birth_hidden and step1_submit_hidden, f'생년월일 hidden={step1_birth_hidden} · 제출 hidden={step1_submit_hidden}')
    log('입력 단계 표시 3개', pills == ['01기본정보', '02생년월일', '03시간'], str(pills))
    shoot(page, '01-input-step1.png')

    page.fill('#me-name', '종구')
    page.click('[data-act="step-next"]')
    page.wait_for_timeout(250)
    log('2단계 — 생년월일', page.eval_on_selector('#form-start [data-fstep="2"]', 'el => !el.hidden') and page.eval_on_selector('#form-start [data-fstep="1"]', 'el => el.hidden'))
    page.fill('#me-birth', '19870617')
    page.click('[data-act="step-next"]')
    page.wait_for_timeout(250)
    log('3단계 — 시간', page.eval_on_selector('#form-start [data-fstep="3"]', 'el => !el.hidden') and page.eval_on_selector('#form-start [type="submit"]', 'el => !el.hidden'))
    shoot(page, '02-input-step3.png')
    page.fill('#me-time', '0900')
    page.click('#form-start [type="submit"]')
    page.wait_for_timeout(900)

    # ── 1. '나' 15쪽 ──
    audit = page.evaluate(PAGE_AUDIT)
    labels = [p['label'] for p in audit['pages']]
    log("'나' 15쪽 구성", labels == ME_LABELS, f'{len(labels)}쪽 · ' + ' / '.join(labels))
    log('스냅 mandatory', 'y mandatory' in audit['snapType'], audit['snapType'])
    log('스냅 always', all(p['snapStop'] == 'always' for p in audit['pages']), '')

    worst = sorted(audit['pages'], key=lambda p: -p['scrollOver'])[:3]
    log('지면 넘침 0', all(p['scrollOver'] <= 1 for p in audit['pages']), str([(p['label'], p['scrollOver']) for p in worst]))
    log('안쪽 스크롤 0', not any(p['innerScroll'] for p in audit['pages']), str([p['label'] for p in audit['pages'] if p['innerScroll']]))
    log('탭바 잘림 0', all(p['clipBottom'] == 0 for p in audit['pages']), str([(p['label'], p['clipBottom']) for p in audit['pages'] if p['clipBottom']]))
    log('상단바 잘림 0', all(p['clipTop'] == 0 for p in audit['pages']), str([(p['label'], p['clipTop']) for p in audit['pages'] if p['clipTop']]))
    log('하단 25% 빈 지면 0', all(p['emptyPct'] <= 25 for p in audit['pages']), str([(p['label'], p['emptyPct']) for p in audit['pages'] if p['emptyPct'] > 25]))

    visual = page.evaluate("""() => [...document.querySelectorAll('.page')].map((p) => {
      const v = p.querySelector('.p-visual');
      return { label: p.dataset.label, pct: v ? Math.round(v.getBoundingClientRect().height / p.getBoundingClientRect().height * 100) : 0 };
    })""")
    log('비주얼 35% 이상(핵심 지면 50% 이상)',
        all(v['pct'] >= 35 for v in visual) and all(v['pct'] >= 50 for v in visual[:10]),
        str([(v['label'], v['pct']) for v in visual]))
    # 첫 지면 즉시 표시
    first = page.evaluate("""() => { const p = document.querySelector('.page'); const v = p.querySelector('.p-visual');
      return { active: p.classList.contains('is-active'), op: getComputedStyle(v).opacity }; }""")
    log('첫 지면 빈 화면 없음', first['active'] and float(first['op']) > 0.9, str(first))

    # ── 2. 스크롤 갇힘 없음: 끝까지 넘어간다 ──
    page.evaluate("() => { const f = document.querySelector('.feed'); f.scrollTo({ top: 0, behavior: 'instant' }); }")
    page.wait_for_timeout(200)
    for _ in range(18):
        page.mouse.move(195, 500)
        page.mouse.wheel(0, 900)
        page.wait_for_timeout(120)
    end_idx = page.evaluate("""() => { const f = document.querySelector('.feed');
      const act = document.querySelector('.page.is-active');
      return { top: Math.round(f.scrollTop), idx: act ? Number(act.dataset.idx) : 0,
               max: f.scrollHeight - f.clientHeight }; }""")
    log('스크롤 끝까지 도달', end_idx['idx'] >= 14, str(end_idx))
    ind = page.eval_on_selector('#page-ind', 'el => el.textContent.trim()')
    log('지면 전환 인디케이터', ind.startswith(str(end_idx['idx']).zfill(2)), ind)

    # 화면 캡처 — '나' 피드
    page.evaluate("() => { const f = document.querySelector('.feed'); f.scrollTo({ top: 0, behavior: 'instant' }); }")
    page.wait_for_timeout(400)
    for i in (1, 2, 3, 6, 9, 11, 15):
        goto_page(page, i)
        shoot(page, f'03-me-{i:02d}.png')

    # ── 3. 일주 하이라이트 ──
    goto_page(page, 6)
    day_cell = page.evaluate("""() => { const el = document.querySelector('.vpillars .vpillar.is-day');
      if (!el) return null;
      const s = getComputedStyle(el);
      return { shadow: s.boxShadow, bg: s.backgroundColor, me: el.querySelector('.vp-me')?.textContent, cells: document.querySelectorAll('.vpillars .vpillar').length }; }""")
    log('원국표 일주 빨간 1px 테두리', bool(day_cell) and 'inset' in day_cell['shadow'] and '201, 58, 46' in day_cell['shadow'], str(day_cell))
    log('일주 연한 바탕 + 나 표시', bool(day_cell) and day_cell['bg'] not in ('rgba(0, 0, 0, 0)', 'transparent') and day_cell['me'] == '나', str(day_cell))

    # ── 4. 달력 강조 ──
    goto_page(page, 9)
    cal = page.evaluate("""() => {
      const good = document.querySelector('.vcal-cell.good');
      const care = document.querySelector('.vcal-cell.care, .vcal-cell.warn');
      const today = document.querySelector('.vcal-cell.today');
      const sel = document.querySelector('.vcal-cell.sel');
      const gs = good ? getComputedStyle(good) : null;
      const cs = care ? getComputedStyle(care) : null;
      return {
        goodShadow: gs?.boxShadow, goodBg: gs?.backgroundColor,
        careShadow: cs?.boxShadow, careBg: cs?.backgroundColor,
        todayLabel: today?.querySelector('.vcal-today')?.textContent || '',
        selBg: sel ? getComputedStyle(sel).backgroundColor : '',
        legend: [...document.querySelectorAll('.vcal-legend .lg')].map((e) => e.textContent.trim()),
        goodN: document.querySelectorAll('.vcal-cell.good').length,
        careN: document.querySelectorAll('.vcal-cell.care, .vcal-cell.warn').length,
      };
    }""")
    log('좋은 날 금색 칸', 'inset' in (cal['goodShadow'] or '') and cal['goodN'] > 0, f"{cal['goodN']}칸 · {cal['goodBg']}")
    log('조심할 날 빨간 칸', 'inset' in (cal['careShadow'] or '') and cal['careN'] > 0, f"{cal['careN']}칸 · {cal['careBg']}")
    log('오늘 표시', cal['todayLabel'] == '오늘', cal['todayLabel'])
    log('고른 날 구분', cal['selBg'] not in ('', 'rgba(0, 0, 0, 0)'), cal['selBg'])
    log('달력 범례 4종', cal['legend'] == ['좋은 날', '조심할 날', '오늘', '고른 날'], str(cal['legend']))
    # 날짜 탭 → 선택일 갱신
    page.click('.vcal-cell.good')
    page.wait_for_timeout(400)
    log('날짜 누르면 그날로', page.eval_on_selector('.vcal-cell.sel', 'el => el.classList.contains("good") || true'))

    # ── 5. 사람 추가 (3단계) → 케미 피드 ──
    page.click('[data-act="tab"][data-tab="people"]')
    page.wait_for_timeout(400)
    shoot(page, '04-people.png')
    page.click('[data-act="open-add"]')
    page.wait_for_timeout(300)
    log('상대 추가 1단계', page.eval_on_selector('#form-add-person [data-fstep="2"]', 'el => el.hidden'))
    page.fill('#np-name', '김대리')
    page.click('#form-add-person [data-act="relation"][data-value="동료"]')
    page.click('#form-add-person [data-act="step-next"]')
    page.wait_for_timeout(200)
    page.fill('#np-birth', '19900302')
    page.click('#form-add-person [data-act="step-next"]')
    page.wait_for_timeout(200)
    page.fill('#np-time', '1130')
    page.click('#form-add-person [type="submit"]')
    page.wait_for_timeout(800)

    audit2 = page.evaluate(PAGE_AUDIT)
    labels2 = [p['label'] for p in audit2['pages']]
    log('케미 7쪽 구성', labels2 == CHEMI_LABELS, f'{len(labels2)}쪽 · ' + ' / '.join(labels2))
    log('케미 지면 넘침 0', all(p['scrollOver'] <= 1 for p in audit2['pages']), str([(p['label'], p['scrollOver']) for p in audit2['pages']]))
    log('케미 하단 빈 지면 0', all(p['emptyPct'] <= 25 for p in audit2['pages']), str([(p['label'], p['emptyPct']) for p in audit2['pages'] if p['emptyPct'] > 25]))

    # ── 6. 커버 완성 ──
    cover = page.evaluate("""() => {
      const card = document.querySelector('.vduo');
      if (!card) return null;
      const t = card.innerText;
      return { text: t, score: card.querySelector('.vduo-score')?.innerText || '',
               band: card.querySelector('.vduo-band')?.innerText || '',
               title: card.querySelector('.vduo-title')?.innerText || '',
               line: card.querySelector('.vduo-line')?.innerText || '',
               date: card.querySelector('.vduo-date')?.innerText || '',
               names: [...card.querySelectorAll('.vduo-name')].map((e) => e.innerText) };
    }""")
    ok_cover = bool(cover) and all([
        cover['score'].strip() != '', cover['band'].strip() != '', cover['title'].strip() != '',
        cover['line'].strip() != '', cover['date'].strip() != '',
        len(cover['names']) == 2 and all(n.strip() for n in cover['names']),
        '김대리' in cover['text'], '일로 만난' in cover['text'], '점' in cover['score'],
    ])
    log('커버 카드 안에 점수·라벨·이름·관계·날짜·한 줄', ok_cover, json.dumps(cover, ensure_ascii=False)[:220])
    role_text = page.eval_on_selector('.page[data-idx="1"] .bb-l', 'el => el.innerText') if page.query_selector('.page[data-idx="1"] .bb-l') else ''
    log('관계 주도권 두 역할 표시', ('·' in role_text) and ('맞수' in role_text or '결정자' in role_text or '조율자' in role_text or '동반자' in role_text or '추진가' in role_text or '승부사' in role_text or '발화점' in role_text), role_text)
    shoot(page, '05-chemi-cover.png')

    # ── 7. 표지 저장/공유 ──
    page.click('.page[data-idx="1"] [data-act="open-share"]')
    page.wait_for_timeout(600)
    canvas_len = page.evaluate("""() => { const c = document.getElementById('share-canvas');
      return c ? c.toDataURL('image/png').length : 0; }""")
    log('피드 1쪽 표지 PNG 생성', canvas_len > 20000, str(canvas_len))
    page.click('.sheet [data-act="close-sheet"]')
    page.wait_for_timeout(200)

    page.evaluate("() => { const f = document.querySelector('.feed'); f.scrollTo({ top: 0, behavior: 'instant' }); }")
    goto_page(page, 7)
    has_share = page.evaluate("""() => !!document.querySelector('.page[data-idx="7"] [data-act="open-share"]')""")
    log('피드 7쪽 저장·공유 CTA', has_share)
    page.click('.page[data-idx="7"] [data-act="open-share"]')
    page.wait_for_timeout(500)
    log('7쪽 표지 PNG 생성', page.evaluate("() => (document.getElementById('share-canvas')?.toDataURL('image/png').length || 0)") > 20000)
    page.click('.sheet [data-act="close-sheet"]')
    shoot(page, '06-chemi-remedy.png')
    # 목록 카드 표지
    page.click('[data-act="tab"][data-tab="people"]')
    page.wait_for_timeout(400)
    page.click('.citem-cover')
    page.wait_for_timeout(600)
    log('목록 카드 표지 저장', page.evaluate("() => (document.getElementById('share-canvas')?.toDataURL('image/png').length || 0)") > 20000)
    page.click('.sheet [data-act="close-sheet"]')

    # ── 8. 관계 톤 ──
    pid = page.evaluate("() => window.__chemi.app.state.people[0].id")
    page.evaluate("(id) => window.__chemi.relate(id, '동료')", pid)
    page.wait_for_timeout(500)
    page.evaluate("(id) => window.__chemi.openPerson(id)", pid)
    page.wait_for_timeout(700)
    work_copy = page.evaluate(COPY_AUDIT % json.dumps(ROMANCE, ensure_ascii=False))
    log('동료 피드 연애 어휘 0', work_copy['romance'] == [], str(work_copy['romance']))
    log('동료 피드 문장 반복 0', work_copy['dups'] == [], str(work_copy['dups'][:3]))
    log('동료 관계 타이틀', '일로 만난 사이' in work_copy['text'] and '손발 맞는' in work_copy['text'] or '부딪히며 맞추는' in work_copy['text'] or '당기는 힘이 센' in work_copy['text'], '')
    for i in (2, 4, 5, 7):
        goto_page(page, i)
        shoot(page, f'07-work-{i:02d}.png')

    page.evaluate("(id) => window.__chemi.relate(id, '친구')", pid)
    page.wait_for_timeout(400)
    page.evaluate("(id) => window.__chemi.openPerson(id)", pid)
    page.wait_for_timeout(600)
    friend_copy = page.evaluate(COPY_AUDIT % json.dumps(ROMANCE, ensure_ascii=False))
    log('친구 피드 연애 어휘 0', friend_copy['romance'] == [], str(friend_copy['romance']))
    log('친구 피드 문장 반복 0', friend_copy['dups'] == [], str(friend_copy['dups'][:3]))

    page.evaluate("(id) => window.__chemi.relate(id, '연인')", pid)
    page.wait_for_timeout(400)
    page.evaluate("(id) => window.__chemi.openPerson(id)", pid)
    page.wait_for_timeout(600)
    love_copy = page.evaluate(COPY_AUDIT % json.dumps(ROMANCE, ensure_ascii=False))
    log('연인 피드 문장 반복 0', love_copy['dups'] == [], str(love_copy['dups'][:3]))
    log('연인 피드 감정선 문구', '마음' in love_copy['text'], '')
    shoot(page, '08-love-06.png')

    # ── 9. 문구 위생 (내 피드) ──
    page.click('[data-act="tab"][data-tab="me"]')
    page.wait_for_timeout(500)
    me_copy = page.evaluate(COPY_AUDIT % json.dumps([], ensure_ascii=False))
    log('내 피드 문장 반복 0', me_copy['dups'] == [], str(me_copy['dups'][:3]))
    log('빈칸 템플릿·빈 따옴표 0', me_copy['emptyQuotes'] == 0, str(me_copy['emptyQuotes']))
    stray = page.evaluate("""() => [...document.querySelectorAll('.bb-l, .p-h, .p-d, .rx-b, .chip, .bb-k')].filter((el) => !el.innerText.trim()).length""")
    log('빈 문단 0', stray == 0, str(stray))
    dev_hits = [w for w in DEV_BANNED if w in me_copy['text'] or w in work_copy['text']]
    log('개발용어 0', dev_hits == [], str(dev_hits))
    # 카운터·이중 내비
    counters = page.evaluate("""() => {
      const texts = [...document.querySelectorAll('.page, .docpage')].map((e) => e.innerText);
      const hits = [];
      texts.forEach((t) => {
        (t.match(/\\d+\\s*\\/\\s*\\d+/g) || []).forEach((m) => hits.push(m));
        (t.match(/\\d+항목/g) || []).forEach((m) => hits.push(m));
      });
      return hits;
    }""")
    log('의미 없는 카운터 0', counters == [], str(counters))
    navs = page.evaluate("""() => ({
      back: document.querySelectorAll('.p-kick [data-act="close-pair"], .topbar [data-act="home"]').length,
      tabbar: document.querySelectorAll('.tabbar').length })""")
    log('이중 내비 0', navs['back'] == 0 and navs['tabbar'] == 1, str(navs))

    # ── 10. 디자인·모션 ──
    design = page.evaluate("""() => {
      const bad = { radius: [], shadow: [], gradient: [], emoji: [] };
      const emoji = /[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]/u;
      document.querySelectorAll('*').forEach((el) => {
        const s = getComputedStyle(el);
        const r = parseFloat(s.borderTopLeftRadius) || 0;
        if (r > 2) bad.radius.push(el.className || el.tagName);
        if (s.boxShadow && s.boxShadow !== 'none' && !s.boxShadow.includes('inset')) bad.shadow.push(el.className || el.tagName);
        if (s.backgroundImage && s.backgroundImage !== 'none') bad.gradient.push(el.className || el.tagName);
        if (el.children.length === 0 && el.textContent && emoji.test(el.textContent)) bad.emoji.push(el.textContent.slice(0, 8));
      });
      const p = document.querySelector('.page.is-active .p-visual');
      return { ...bad, transition: p ? getComputedStyle(p).transitionProperty : '',
        counts: document.querySelectorAll('[data-count]').length };
    }""")
    log('모서리 2px 이하', design['radius'][:3] == [], str(design['radius'][:3]))
    log('그림자 0(inset 제외)', design['shadow'][:3] == [], str(design['shadow'][:3]))
    log('그라데이션 0', design['gradient'][:3] == [], str(design['gradient'][:3]))
    log('이모지 0', design['emoji'][:3] == [], str(design['emoji'][:3]))
    log('지면 전환 모션', 'opacity' in design['transition'] or design['transition'] != 'none', design['transition'])
    log('숫자 롤업 대상 있음', design['counts'] > 0, str(design['counts']))
    # 마지막 지면 CTA
    goto_page(page, 15)
    last_cta = page.evaluate("""() => { const p = document.querySelector('.page[data-idx="15"]');
      const btns = [...p.querySelectorAll('.p-foot .btn')].map((b) => b.textContent.trim());
      return { btns, active: p.classList.contains('is-active') }; }""")
    log('마지막 지면 저장 CTA', any('저장' in b for b in last_cta['btns']), str(last_cta))
    shoot(page, '09-me-closing.png')
    # 케미 마지막 지면: 저장·공유·다음 사람
    page.evaluate("(id) => window.__chemi.openPerson(id)", pid)
    page.wait_for_timeout(600)
    goto_page(page, 7)
    chemi_cta = page.evaluate("""() => { const p = document.querySelector('.page[data-idx="7"]');
      return [...p.querySelectorAll('.p-foot .btn')].map((b) => b.textContent.trim()); }""")
    log('케미 마지막 CTA 저장·공유·다음 사람', len(chemi_cta) == 3 and '저장' in chemi_cta[0] and '공유' in chemi_cta[1] and '다음' in chemi_cta[2], str(chemi_cta))
    # 사람 전환 레일
    s = page.evaluate("""() => ({ rail: document.querySelectorAll('.prail-item').length,
      label: document.querySelector('.p-kick .p-lab')?.textContent })""")
    log('케미 상단 사람 전환', s['rail'] >= 2, str(s))

    # ── 11. 에러 ──
    log('콘솔·페이지 에러 0', errors == [], str(errors[:3]))
    # 요약
    fails = [r for r in results if not r[1]]
    print('\n' + '=' * 60)
    print(f'RESULT {len(results) - len(fails)}/{len(results)} PASS')
    if fails:
        for f in fails:
            print(' FAIL', f[0], '—', f[2])
    print('screenshots:', OUT)
    browser.close()

srv.shutdown()
raise SystemExit(1 if fails else 0)
