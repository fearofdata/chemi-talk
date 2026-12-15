"""chemi-talk v11 전수 검증 — 고정 4탭(오늘·내 사주·케미·달력) 위에서 8개 UX 결함을 다시 확인한다.

1) 해시 라우팅 · 뒤로가기 · 누구 사주인지 보이는 머리말 · 첫 진입 온보딩
2) 입력 모달: 다음(1·2단계) / 저장(3단계만) · 미리 골라두지 않음 · 칸 옆 오류 · ✕ 닫기
3) 오늘 탭: 5장 · 100dvh 안에서 제목/본문까지 · 점 목차(TOC) 이동
4) 내 사주 탭: 쉬운 말 먼저 / 한자·용어 아래 · 일주 → 원국 → 네 기 둥 → 기운 → 실전 → 앞으로
5) 달력 탭: 범례가 격자 위 · 한 화면에 들어옴 · 날짜 누르면 즉시 강조 + 하단 상세 갱신
6) 케미 목록: 빈 자리 안내 · 필터 빈 상태 · 탭 표시 동기화
7) 케미 상세: 목록에서 열림 · 목록으로 돌아가기 · 버튼 이름 풀네임 · 결론 중복 0
8) 마지막 화면: 이어지는 CTA · 한 명뿐이면 '다음 사람' 대신 '새 사람 등록'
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
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ['LD_LIBRARY_PATH'] if os.environ.get('LD_LIBRARY_PATH') else '')

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'v11'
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

ME = {'name': '종구', 'birth': '1987-06-17', 'time': '09:00', 'gender': 'M', 'cal': 'solar'}
P1 = {'id': 'p1', 'name': '김대리', 'birth': '1990-03-02', 'time': '11:30', 'gender': 'M', 'relation': '동료', 'cal': 'solar'}
P2 = {'id': 'p2', 'name': '하은', 'birth': '1996-05-12', 'time': '', 'gender': 'F', 'relation': '친구', 'cal': 'solar'}

TODAY_LABELS = ['오늘', '피할 실수', '먹히는 한 수', '오늘 몸', '한 줄 부적']
ME_LABELS = ['일주 정체성', '원국표', '네 기둥 이야기', '기운 구조', '일과 돈', '연애와 사람', '지금과 앞으로']
CHEMI_LABELS = ['케미 커버', '사주로 본 두 사람', '오늘 둘의 케미', '잘 맞는 것', '부딪히는 것', '서로를 보는 시선', '실전 처방']
DEV_BANNED = ['localStorage', 'JSON', 'API', 'DB', 'MVP', '사주 100', '주기능', '천간', 'MBTI', 'mbti',
              '데이터', '엔진', '로그', 'storage', 'undefined', 'null', 'NaN']
ROMANCE = ['설렘', '설레', '커플', '썸', '키스', '데이트', '애인', '두근', '첫사랑']

PAGE_AUDIT = """() => {
  const feed = document.querySelector('.feed');
  if (!feed) return null;
  const tabbar = document.querySelector('.tabbar').getBoundingClientRect();
  const topbar = document.querySelector('.topbar').getBoundingClientRect();
  const tabTop = tabbar.top;
  return {
    hash: location.hash,
    snap: getComputedStyle(feed).scrollSnapType,
    pages: [...document.querySelectorAll('.page')].map((p) => {
      const r = p.getBoundingClientRect();
      const kids = [...p.children].filter((el) => el.offsetParent !== null);
      let maxBottom = r.top;
      kids.forEach((el) => { maxBottom = Math.max(maxBottom, el.getBoundingClientRect().bottom); });
      const contentBottom = r.bottom - parseFloat(getComputedStyle(p).paddingBottom);
      const head = p.querySelector('.p-h');
      const hr = head ? head.getBoundingClientRect() : null;
      const vis = p.querySelector('.p-visual');
      return {
        no: Number(p.dataset.idx), label: p.dataset.label || '',
        over: p.scrollHeight - p.clientHeight,
        empty: Math.round(Math.max(0, (contentBottom - maxBottom) / r.height) * 100),
        clip: Math.round(Math.max(0, maxBottom - (r.bottom - (window.innerHeight - tabTop)))),
        headVisible: Boolean(hr) && (hr.top - r.top) >= 0 && (hr.bottom - r.top) <= (window.innerHeight - (window.innerHeight - tabTop)),
        descVisible: (() => { const d = p.querySelector('.p-d'); if (!d) return true; const dr = d.getBoundingClientRect(); return (dr.bottom - r.top) <= (window.innerHeight - (window.innerHeight - tabTop)); })(),
        visPct: vis ? Math.round(vis.getBoundingClientRect().height / r.height * 100) : 0,
        innerScroll: [...p.querySelectorAll('*')].some((el) => {
          const s = getComputedStyle(el);
          return (s.overflowY === 'auto' || s.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 2;
        }),
      };
    }),
  };
}"""

TEXT_AUDIT = """() => {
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
  return {
    text, dups,
    emptyQuotes: (text.match(/""|''|\\{\\w+\\}/g) || []).length,
    blanks: [...document.querySelectorAll('.bb-l, .p-h, .p-d, .rx-b')].filter((el) => !el.innerText.trim()).length,
  };
}"""


def ctx_new(browser, state=None):
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul')
    ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
    if state is not None:
        ctx.add_init_script("(s) => localStorage.setItem('chemitalk.v1', JSON.stringify(s))", state) \
            if False else ctx.add_init_script(f"localStorage.setItem('chemitalk.v1', {json.dumps(json.dumps(state))});")
    page = ctx.new_page()
    return ctx, page


def hide_toast(page):
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")


def shoot(page, name):
    hide_toast(page)
    page.screenshot(path=str(OUT / name))


def goto_page(page, n, wait=650):
    page.evaluate("(n) => { const f = document.querySelector('.feed'); const p = document.querySelector(`.page[data-idx='${n}']`); if (p) f.scrollTo({ top: p.offsetTop, behavior: 'instant' }); }", n)
    page.wait_for_timeout(wait)


with sync_playwright() as pw:
    browser = pw.chromium.launch()

    # ───────────────────────── 0. 첫 진입 · 입력 ─────────────────────────
    ctx0, page = ctx_new(browser, None)
    errors = []
    page.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
    page.on('console', lambda m: errors.append('console: ' + m.text) if m.type == 'error' else None)
    page.goto(BASE)
    page.wait_for_timeout(500)

    log('첫 진입 — 홈 입력 화면', page.evaluate("() => Boolean(document.querySelector('.docpage.home'))"),
        page.evaluate('() => location.hash'))
    log('첫 진입 — 주소 #home', page.evaluate('() => location.hash') == '#home', page.evaluate('() => location.hash'))
    page.click('[data-act="home-panel"][data-panel="me"]')  # 왼쪽 내 사주 패널
    page.wait_for_timeout(350)
    log('홈 — 내 사주 패널 열림', page.evaluate("() => document.querySelector('.docpage.home').dataset.panel") == 'me')
    log('성별 미리 골라두지 않음',
        page.eval_on_selector_all('[data-seg="hm"] button.on', 'els => els.length') == 0,
        str(page.eval_on_selector_all('[data-seg="hm"] button.on', 'els => els.map(e => e.textContent)')))
    # 오류는 칸 옆에
    page.fill('#hm-name', '종구')
    page.fill('#hm-birth', '19870617')
    page.click('#form-home-me [type="submit"]')
    page.wait_for_timeout(300)
    err_box = page.evaluate("""() => { const e = document.querySelector('#form-home-me .field-err');
      if (!e) return null;
      const r = e.getBoundingClientRect();
      const inView = r.top >= 0 && r.bottom <= window.innerHeight;
      const field = e.closest('.field');
      const label = field ? field.querySelector('.label')?.innerText.trim() : '';
      return { text: e.innerText.trim(), inView, label }; }""")
    log('오류가 입력 칸 옆에 뜸', bool(err_box) and '성별' in err_box['text'] and err_box['inView'], str(err_box))
    shoot(page, '01-onboarding-error.png')
    page.click('[data-hp="hm"] [data-act="gender"][data-target="hm"][data-value="M"]')
    page.fill('#hm-time', '0900')
    page.click('#form-home-me [type="submit"]')
    page.wait_for_timeout(1000)
    log('내 정보 저장 → 오늘 탭', page.evaluate('() => location.hash') == '#today',
        page.evaluate('() => location.hash'))
    log('누구 사주인지 머리말에 보임', '종구' in page.eval_on_selector('.topbar', 'el => el.innerText') and '님의 사주' in page.eval_on_selector('.topbar', 'el => el.innerText'),
        page.eval_on_selector('.topbar .who-n', 'el => el.innerText'))
    log('온보딩 화면에서 페이지 에러 0', errors == [], str(errors[:2]))
    ctx0.close()

    # ───────────────────────── 1. 오늘 탭 · 라우팅 ─────────────────────────
    state = {'me': ME, 'people': [P1, P2], 'lastPair': {'aId': 'me', 'bId': 'p1'}}
    ctx, page = ctx_new(browser, state)
    errors = []
    page.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
    page.on('console', lambda m: errors.append('console: ' + m.text) if m.type == 'error' else None)
    page.goto(BASE + '#today')
    page.wait_for_timeout(800)

    audit = page.evaluate(PAGE_AUDIT)
    labels = [p['label'] for p in audit['pages']]
    log('오늘 탭 5장', labels == TODAY_LABELS, ' / '.join(labels))
    log('오늘 — 지 면 넘침 0', all(p['over'] <= 1 for p in audit['pages']), str([(p['label'], p['over']) for p in audit['pages'] if p['over'] > 1]))
    log('오늘 — 탭바 가림 0', all(p['clip'] == 0 for p in audit['pages']), str([(p['label'], p['clip']) for p in audit['pages'] if p['clip']]))
    log('오늘 — 제목이 화면 안에', all(p['headVisible'] for p in audit['pages']), str([(p['label'], p['headVisible']) for p in audit['pages'] if not p['headVisible']]))
    log('오늘 — 핵심 문장도 화면 안에', all(p['descVisible'] for p in audit['pages']), str([(p['label'], p['descVisible']) for p in audit['pages'] if not p['descVisible']]))
    log('오늘 — 안쪽 스크롤 0', not any(p['innerScroll'] for p in audit['pages']))
    log('오늘 — 비주얼 50% 이하', all(p['visPct'] <= 52 for p in audit['pages']), str([(p['label'], p['visPct']) for p in audit['pages']]))
    log('오늘 — 하단 빈 지면 25% 이하', all(p['empty'] <= 25 for p in audit['pages']), str([(p['label'], p['empty']) for p in audit['pages'] if p['empty'] > 25]))

    dots = page.eval_on_selector_all('#toc .toc-dot', 'els => els.length')
    log('오늘 — 점 목차 5개', dots == 5, str(dots))
    page.click('#toc .toc-dot:nth-child(4)')
    page.wait_for_timeout(900)
    act = page.evaluate("() => Number(document.querySelector('.page.is-active')?.dataset.idx)")
    log('점 목차로 4장 점프', act == 4, f'active={act}')
    log('점 목차 현재 위치 표시', page.evaluate("() => document.querySelectorAll('#toc .toc-dot.on').length") == 1)
    goto_page(page, 1)
    for i in (1, 3, 5):
        goto_page(page, i, 500)
        shoot(page, f'02-today-{i:02d}.png')

    # 스크롤 스냅으로 끝까지
    page.evaluate("() => { const f = document.querySelector('.feed'); f.scrollTo({ top: 0, behavior: 'instant' }); }")
    page.wait_for_timeout(200)
    for _ in range(8):
        page.mouse.move(195, 500)
        page.mouse.wheel(0, 900)
        page.wait_for_timeout(120)
    end_idx = page.evaluate("() => Number(document.querySelector('.page.is-active')?.dataset.idx)")
    log('스크롤 끝까지 도달', end_idx >= 5, str(end_idx))

    # ── 탭 표시가 화면과 정확히 맞는지 (4탭 전부)
    tab_sync = {}
    for key in ('today', 'me', 'chemi', 'calendar'):
        page.click(f'[data-act="tab"][data-tab="{key}"]')
        page.wait_for_timeout(350)
        tab_sync[key] = page.evaluate("() => document.querySelector('.tabbar .tab.is-active')?.dataset.tab")
    log('탭 표시 4개 모두 화면과 동기화', all(k == v for k, v in tab_sync.items()), str(tab_sync))

    # ── 라우팅: 탭 → 해시 / 뒤로가기
    page.click('[data-act="tab"][data-tab="me"]')
    page.wait_for_timeout(500)
    log('탭 → #me', page.evaluate('() => location.hash') == '#me', page.evaluate('() => location.hash'))
    page.click('[data-act="tab"][data-tab="calendar"]')
    page.wait_for_timeout(500)
    log('탭 → #calendar', page.evaluate('() => location.hash') == '#calendar', page.evaluate('() => location.hash'))
    page.click('[data-act="tab"][data-tab="chemi"]')
    page.wait_for_timeout(500)
    log('탭 → #chemi (목록)', page.evaluate('() => location.hash') == '#chemi', page.evaluate('() => location.hash'))
    log('케미 탭은 목록부터', page.evaluate("() => Boolean(document.querySelector('.cgrid'))"),
        page.evaluate("() => document.querySelector('.doc-h')?.innerText || ''"))
    page.click('.citem-main')
    page.wait_for_timeout(600)
    log('사람 열면 #chemi/<id>', page.evaluate('() => location.hash').startswith('#chemi/p'),
        page.evaluate('() => location.hash'))
    page.go_back()
    page.wait_for_timeout(600)
    log('뒤로가기 → 목록(#chemi)', page.evaluate('() => location.hash') == '#chemi' and
        page.evaluate("() => Boolean(document.querySelector('.cgrid'))"), page.evaluate('() => location.hash'))
    page.go_back()
    page.wait_for_timeout(600)
    log('뒤로가기 → 이전 탭(#calendar)', page.evaluate('() => location.hash') == '#calendar',
        page.evaluate('() => location.hash'))
    log('앱을 나가지 않고 화면이 남아 있음', page.evaluate("() => Boolean(document.querySelector('#app').children.length)"),
        page.evaluate("() => document.querySelector('.doc-h')?.innerText || ''"))

    # 시트 뒤로가기 = 시트만 닫기
    page.click('[data-act="tab"][data-tab="chemi"]')
    page.wait_for_timeout(400)
    page.click('[data-act="open-add"]')
    page.wait_for_timeout(400)
    log('상대 추가 시트 — ✕ 닫기 버튼', page.evaluate("() => Boolean(document.querySelector('.sheet-x'))"))
    log('상대 추가 시트 — 해시 #input', page.evaluate('() => location.hash') == '#input', page.evaluate('() => location.hash'))
    page.go_back()
    page.wait_for_timeout(500)
    log('뒤로가기 → 시트만 닫힘', page.evaluate("() => !document.querySelector('#sheet-root .sheet-wrap.on')") and
        page.evaluate('() => location.hash') == '#chemi', str(page.evaluate("() => ({h: location.hash, s: Boolean(document.querySelector('#sheet-root .sheet-wrap.on'))})")))

    # ───────────────────────── 2. 내 사주 탭 ─────────────────────────
    page.click('[data-act="tab"][data-tab="me"]')
    page.wait_for_timeout(600)
    audit = page.evaluate(PAGE_AUDIT)
    labels = [p['label'] for p in audit['pages']]
    log('내 사주 7장 — 정체성→원국→네 기둥→기운→실전→앞으로', labels == ME_LABELS, ' / '.join(labels))
    log('내 사주 — 넘침 0', all(p['over'] <= 1 for p in audit['pages']), str([(p['label'], p['over']) for p in audit['pages'] if p['over'] > 1]))
    log('내 사주 — 탭바 가림 0', all(p['clip'] == 0 for p in audit['pages']), str([(p['label'], p['clip']) for p in audit['pages'] if p['clip']]))
    log('내 사주 — 제목 화면 안', all(p['headVisible'] for p in audit['pages']), str([(p['label'], p['headVisible']) for p in audit['pages']]))
    log('내 사주 — 하단 빈 지면 25% 이하', all(p['empty'] <= 25 for p in audit['pages']), str([(p['label'], p['empty']) for p in audit['pages'] if p['empty'] > 25]))
    identity = page.evaluate("""() => {
      const p = document.querySelector('.page[data-idx="1"]');
      const plain = p.querySelector('.vplain');
      const sub = p.querySelector('.p-visual .vsub');
      const head = p.querySelector('.p-h');
      const cs = plain ? getComputedStyle(plain) : null;
      return {
        plain: plain?.innerText || '',
        plainSize: cs ? parseFloat(cs.fontSize) : 0,
        plainTop: plain ? plain.getBoundingClientRect().top : 0,
        sub: sub?.innerText || '',
        subTop: sub ? sub.getBoundingClientRect().top : 0,
        subSize: sub ? parseFloat(getComputedStyle(sub).fontSize) : 0,
        head: head?.innerText || '',
        noHanjaInHead: !/[\\u4e00-\\u9fff]/.test(head?.innerText || ''),
        hanjaInSub: /[\\u4e00-\\u9fff]/.test(sub?.innerText || ''),
      }; }""")
    log('일주 — 쉬운 한국어 문장이 먼저·크게', bool(identity['plain']) and identity['plainSize'] >= 20 and identity['plainTop'] < identity['subTop'],
        f"{identity['plain']!r} {identity['plainSize']}px")
    log('한자·용어는 그 아래 작게', identity['hanjaInSub'] and identity['subSize'] < identity['plainSize'],
        f"{identity['sub']!r} {identity['subSize']}px")
    log('제목(헤드라인)에 한자 없음', identity['noHanjaInHead'], identity['head'])
    # 달력이 내 사주 안에 섞여 있지 않다
    log('내 사주에 달력 지면 없음', page.evaluate("() => [...document.querySelectorAll('.page')].every((p) => !p.innerText.includes('12달 흐름') && !p.querySelector('.vmonth'))"))
    for i in (1, 2, 4, 5):
        goto_page(page, i, 500)
        shoot(page, f'03-me-{i:02d}.png')

    # ───────────────────────── 3. 달력 탭 ─────────────────────────
    page.click('[data-act="tab"][data-tab="calendar"]')
    page.wait_for_timeout(600)
    cal = page.evaluate("""() => {
      const legend = document.querySelector('.vcal-legend');
      const grid = document.querySelector('.vcal-body');
      const cell = document.querySelector('.vcal-cell');
      const day = document.querySelector('.cal-day');
      const doc = document.querySelector('.docpage');
      const lr = legend?.getBoundingClientRect();
      const gr = grid?.getBoundingClientRect();
      return {
        legendAbove: Boolean(lr && gr) && lr.bottom <= gr.top + 1,
        legend: [...document.querySelectorAll('.vcal-legend .lg')].map((e) => e.innerText.trim()),
        cellH: cell ? Math.round(cell.getBoundingClientRect().height) : 0,
        dayVisible: day ? day.getBoundingClientRect().bottom <= window.innerHeight : false,
        scroll: doc ? doc.scrollHeight - doc.clientHeight : -1,
        date: document.querySelector('.cd-date')?.innerText || '',
      }; }""")
    log('달력 — 범례가 격자 위', cal['legendAbove'], str(cal['legend']))
    log('달력 범례 4종', cal['legend'] == ['좋은 날', '조심할 날', '오늘', '고른 날'], str(cal['legend']))
    log('달력 — 한 화면에 들어옴(스크롤 0)', cal['scroll'] <= 1, f"scroll={cal['scroll']} cell={cal['cellH']}px")
    log('달력 — 고른 날 상세가 화면 안', cal['dayVisible'], cal['date'])
    shoot(page, '04-calendar.png')
    before = cal['date']
    page.click('.vcal-cell.good')
    page.wait_for_timeout(250)
    after = page.evaluate("() => document.querySelector('.cd-date')?.innerText")
    sel_ok = page.evaluate("""() => { const s = document.querySelector('.vcal-cell.sel');
      return s ? { date: s.dataset.date, pressed: s.getAttribute('aria-pressed') } : null; }""")
    log('날짜 누르면 즉시 강조', bool(sel_ok) and sel_ok['pressed'] == 'true', str(sel_ok))
    log('날짜 누르면 하단 상세가 바로 바뀜', before != after, f'{before} → {after}')
    prev_btn = page.evaluate("() => document.querySelector('.cal-title .doc-h')?.innerText")
    page.click('[data-act="month-next"]')
    page.wait_for_timeout(500)
    nxt = page.evaluate("() => document.querySelector('.cal-title .doc-h')?.innerText")
    log('다음 달 넘김', prev_btn != nxt, f'{prev_btn} → {nxt}')

    # ───────────────────────── 4. 케미 목록 ─────────────────────────
    page.click('[data-act="tab"][data-tab="chemi"]')
    page.wait_for_timeout(600)
    log('케미 목록 — 탭 표시 케미', page.evaluate("() => document.querySelector('.tabbar .tab.is-active')?.dataset.tab") == 'chemi',
        page.evaluate("() => document.querySelector('.tabbar .tab.is-active')?.innerText"))
    log('케미 목록 — 빈 자리 안내', page.evaluate("() => Boolean(document.querySelector('.ppl-guide'))"),
        page.evaluate("() => document.querySelector('.ppl-guide b')?.innerText || ''"))
    log('케미 목록 — 화면 빈 비율 낮음', page.evaluate("""() => { const d = document.querySelector('.docpage');
      const last = document.querySelector('.sample-box') || document.querySelector('.ppl-guide');
      return Math.round(Math.max(0, (d.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom) / d.getBoundingClientRect().height) * 100); }""") < 30)
    shoot(page, '05-people.png')
    page.click('[data-act="rel"][data-rel="연인"]')
    page.wait_for_timeout(400)
    empty = page.evaluate("() => document.querySelector('.empty-filter')?.innerText || ''")
    log('필터 결과 0 — 빈 상태 안내', '연인' in empty and '추가' in empty, empty.replace('\n', ' ')[:60])
    shoot(page, '06-people-empty-filter.png')
    page.click('[data-act="rel"][data-rel="all"]')
    page.wait_for_timeout(300)

    # ───────────────────────── 5. 케미 상세 ─────────────────────────
    page.click('.citem-main')
    page.wait_for_timeout(700)
    log('케미 상세 — 탭 표시 그대로 케미', page.evaluate("() => document.querySelector('.tabbar .tab.is-active')?.dataset.tab") == 'chemi')
    log('케미 상세 — 목록으로 돌아가기 버튼', page.evaluate("() => [...document.querySelectorAll('.p-kick .mini')].some((b) => b.innerText.includes('목록'))"))
    labels = page.evaluate("() => [...document.querySelectorAll('.page .p-kick .mini')].map((b) => b.innerText.trim())")
    log('버튼 이름 풀네임(상대 정보 수정·포스터)', '상대 정보 수정' in labels, str(labels[:4]))
    cta1 = page.evaluate("() => [...document.querySelectorAll('.page[data-idx=\"1\"] .p-foot .btn')].map((b) => b.innerText.trim())")
    log('커버 CTA — 포스터 이미지 저장 / 케미 요약 복사', cta1 == ['포스터 이미지 저장', '케미 요약 복사'], str(cta1))
    audit = page.evaluate(PAGE_AUDIT)
    log('케미 — 넘침 0', all(p['over'] <= 1 for p in audit['pages']), str([(p['label'], p['over']) for p in audit['pages'] if p['over'] > 1]))
    log('케미 — 탭바 가림 0', all(p['clip'] == 0 for p in audit['pages']), str([(p['label'], p['clip']) for p in audit['pages'] if p['clip']]))
    log('케미 — 제목 화면 안', all(p['headVisible'] for p in audit['pages']), str([(p['label'], p['headVisible']) for p in audit['pages']]))
    text = page.evaluate(TEXT_AUDIT)
    log('케미 — 결론 문장 중복 0', text['dups'] == [], str(text['dups'][:3]))
    log('케미 — 빈칸·빈 문단 0', text['emptyQuotes'] == 0 and text['blanks'] == 0, f"{text['emptyQuotes']} / {text['blanks']}")
    for i in (1, 3, 7):
        goto_page(page, i, 500)
        shoot(page, f'07-chemi-{i:02d}.png')
    cta7 = page.evaluate("() => [...document.querySelectorAll('.page[data-idx=\"7\"] .p-foot .mini')].map((b) => b.innerText.trim())")
    log('케미 마지막 — 새 사람 등록·초대장·비교', any('새 사람' in c for c in cta7) and any('초대장' in c for c in cta7), str(cta7))
    log('케미 마지막 — 다음 사람은 2명 이상일 때만', any('다음 사람' in c for c in cta7), str(cta7))
    page.click('.page[data-idx="1"] [data-act="open-share"]')
    page.wait_for_timeout(600)
    log('포스터 PNG 생성', page.evaluate("() => (document.getElementById('share-canvas')?.toDataURL('image/png').length || 0)") > 20000)
    page.click('.sheet-x')
    page.wait_for_timeout(300)
    log('✕로 시트 닫힘', page.evaluate("() => !document.querySelector('#sheet-root .sheet-wrap.on')"))
    # 목록으로
    page.click('.page[data-idx="1"] [data-act="close-pair"]')
    page.wait_for_timeout(500)
    log('‹ 목록 → 사람 목록', page.evaluate("() => Boolean(document.querySelector('.cgrid'))"), page.evaluate('() => location.hash'))

    # ───────────────────────── 6. 마지막 화면 CTA ─────────────────────────
    page.click('[data-act="tab"][data-tab="today"]')
    page.wait_for_timeout(500)
    page.evaluate("() => { const f = document.querySelector('.feed'); const p = document.querySelector('.page[data-idx=\"5\"]'); f.scrollTo({ top: p.offsetTop, behavior: 'instant' }); }")
    page.wait_for_timeout(600)
    t5 = page.evaluate("() => [...document.querySelectorAll('.page[data-idx=\"5\"] .p-foot .btn')].map((b) => b.innerText.trim())")
    log('오늘 마지막 — 케미 보러 가기 CTA', any('케미' in b for b in t5), str(t5))
    page.click('.page[data-idx="5"] [data-act="go-chemi"]')
    page.wait_for_timeout(500)
    log('케미 보러 가기 → 케미 목록', page.evaluate('() => location.hash') == '#chemi', page.evaluate('() => location.hash'))
    page.click('[data-act="tab"][data-tab="me"]')
    page.wait_for_timeout(500)
    page.evaluate("() => { const f = document.querySelector('.feed'); const p = document.querySelector('.page[data-idx=\"7\"]'); f.scrollTo({ top: p.offsetTop, behavior: 'instant' }); }")
    page.wait_for_timeout(600)
    m7 = page.evaluate("() => [...document.querySelectorAll('.page[data-idx=\"7\"] .p-foot .btn')].map((b) => b.innerText.trim())")
    log('내 사주 마지막 — 케미 보러 가기 CTA', any('케미' in b for b in m7), str(m7))
    shoot(page, '08-me-closing.png')

    # 처방 시트 (오늘)
    page.click('[data-act="tab"][data-tab="today"]')
    page.wait_for_timeout(400)
    page.evaluate("() => { const f = document.querySelector('.feed'); const p = document.querySelector('.page[data-idx=\"5\"]'); f.scrollTo({ top: p.offsetTop, behavior: 'instant' }); }")
    page.wait_for_timeout(400)
    page.click('.page[data-idx="5"] [data-act="open-prescription"]')
    page.wait_for_timeout(500)
    log('오늘 처방 전체 보기 시트', page.evaluate("() => document.querySelectorAll('#sheet-root .rx').length") >= 10,
        str(page.evaluate("() => document.querySelectorAll('#sheet-root .rx').length")))
    shoot(page, '09-prescription-sheet.png')
    page.click('.sheet-x')
    page.wait_for_timeout(300)

    # ───────────────────────── 7. 문구·디자인 위생 ─────────────────────────
    text = page.evaluate(TEXT_AUDIT)
    dev = [w for w in DEV_BANNED if w in text['text']]
    log('개발용어 0 (오늘)', dev == [], str(dev))
    design = page.evaluate("""() => {
      const bad = { radius: [], shadow: [], gradient: [] };
      document.querySelectorAll('*').forEach((el) => {
        const s = getComputedStyle(el);
        const r = parseFloat(s.borderTopLeftRadius) || 0;
        if (r > 2) bad.radius.push(el.className || el.tagName);
        if (s.boxShadow && s.boxShadow !== 'none' && !s.boxShadow.includes('inset')) bad.shadow.push(el.className || el.tagName);
        if (s.backgroundImage && s.backgroundImage !== 'none') bad.gradient.push(el.className || el.tagName);
      });
      return bad; }""")
    log('모서리 2px 이하', design['radius'][:2] == [], str(design['radius'][:2]))
    log('그림자 0(inset 제외)', design['shadow'][:2] == [], str(design['shadow'][:2]))
    log('그라데이션 0', design['gradient'][:2] == [], str(design['gradient'][:2]))
    log('콘솔·페이지 에러 0', errors == [], str(errors[:3]))
    ctx.close()

    # ───────────────────────── 8. 한 명뿐일 때 ─────────────────────────
    ctx1, page1 = ctx_new(browser, {'me': ME, 'people': [P1], 'lastPair': {'aId': 'me', 'bId': 'p1'}})
    page1.goto(BASE + '#chemi/p1')
    page1.wait_for_timeout(800)
    cta = page1.evaluate("() => [...document.querySelectorAll('.page[data-idx=\"7\"] .p-foot .mini')].map((b) => b.innerText.trim())")
    log('한 명뿐 — 다음 사람 숨김', not any('다음 사람' in c for c in cta), str(cta))
    log('한 명뿐 — 새 사람 등록 보임', any('새 사람' in c for c in cta), str(cta))
    page1.evaluate("() => { const f = document.querySelector('.feed'); const p = document.querySelector('.page[data-idx=\"7\"]'); f.scrollTo({ top: p.offsetTop, behavior: 'instant' }); }")
    page1.wait_for_timeout(500)
    shoot(page1, '10-chemi-one-person.png')
    page1.click('.page[data-idx="7"] [data-act="open-add"]')
    page1.wait_for_timeout(500)
    log('새 사람 등록 → 입력 시트', page1.evaluate("() => Boolean(document.querySelector('#form-add-person'))"),
        page1.evaluate('() => location.hash'))
    page1.fill('#np-name', '하은')
    page1.click('#form-add-person [data-act="relation"][data-value="친구"]')
    page1.click('#form-add-person [data-act="gender"][data-value="F"]')
    page1.click('#form-add-person [data-act="step-next"]')
    page1.wait_for_timeout(250)
    page1.fill('#np-birth', '19960512')
    page1.click('#form-add-person [data-act="step-next"]')
    page1.wait_for_timeout(250)
    page1.click('#form-add-person [type="submit"]')
    page1.wait_for_timeout(1200)
    log('저장하면 그 사람 케미로 이동', page1.evaluate('() => location.hash').startswith('#chemi/p'),
        page1.evaluate('() => location.hash'))
    log('이름이 새 사람으로 바뀜', page1.evaluate("() => document.querySelector('.vduo-name:last-of-type')?.innerText || document.querySelector('.p-h')?.innerText || ''").find('하은') >= 0
        or '하은' in page1.evaluate("() => document.querySelector('.vduo')?.innerText || ''"))
    page1.go_back()
    page1.wait_for_timeout(700)
    log('저장 후 뒤로가기 → 이전 화면(입력 폼 아님)',
        page1.evaluate('() => location.hash').startswith('#chemi') and
        page1.evaluate("() => !document.querySelector('#form-add-person') && !document.querySelector('#sheet-root .sheet-wrap.on')"),
        str(page1.evaluate("() => ({h: location.hash, sheet: Boolean(document.querySelector('#sheet-root .sheet-wrap.on'))})")))
    page1.go_forward()
    page1.wait_for_timeout(600)
    log('앞으로가기 → 방금 저장한 케미', page1.evaluate('() => location.hash').startswith('#chemi/p'),
        page1.evaluate('() => location.hash'))
    ctx1.close()

    # ───────────────────────── 9. 짧은 화면(iPhone SE) ─────────────────────────
    ctx2, page2 = ctx_new(browser, {'me': ME, 'people': [P1, P2], 'lastPair': {'aId': 'me', 'bId': 'p1'}})
    page2.set_viewport_size({'width': 375, 'height': 667})
    page2.goto(BASE + '#today')
    page2.wait_for_timeout(800)
    for tab in ('today', 'me'):
        page2.click(f'[data-act="tab"][data-tab="{tab}"]')
        page2.wait_for_timeout(500)
        a = page2.evaluate(PAGE_AUDIT)
        log(f'375x667 {tab} — 넘침 0', all(x['over'] <= 1 for x in a['pages']), str([(x['label'], x['over']) for x in a['pages'] if x['over'] > 1]))
        log(f'375x667 {tab} — 탭바 가림 0', all(x['clip'] == 0 for x in a['pages']), str([(x['label'], x['clip']) for x in a['pages'] if x['clip']]))
    page2.evaluate("() => window.__chemi.navigate('chemi', 'p1')")
    page2.wait_for_timeout(600)
    a = page2.evaluate(PAGE_AUDIT)
    log('375x667 케미 — 넘침 0 · 가림 0',
        all(x['over'] <= 1 for x in a['pages']) and all(x['clip'] == 0 for x in a['pages']),
        str([(x['label'], x['over'], x['clip']) for x in a['pages'] if x['over'] > 1 or x['clip']]))
    page2.evaluate('() => { const f = document.querySelector(".feed"); const p = document.querySelector(".page[data-idx=\'7\']"); f.scrollTo({ top: p.offsetTop, behavior: "instant" }); }')
    page2.wait_for_timeout(500)
    page2.screenshot(path=str(OUT / '11-small-screen-chemi-07.png'))
    ctx2.close()
    browser.close()

srv.shutdown()

fails = [r for r in results if not r[1]]
print('\n' + '=' * 64)
print(f'RESULT {len(results) - len(fails)}/{len(results)} PASS')
for f in fails:
    print(' FAIL', f[0], '—', f[2])
print('screenshots:', OUT)
raise SystemExit(1 if fails else 0)
