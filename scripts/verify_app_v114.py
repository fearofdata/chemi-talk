"""chemi-talk v11.4 전수 검증 — 홈 2패널 스와이프 입력 허브

1) 진입 라우팅 — 앱을 열면 #home, 상단 제호를 누르면 언제든 홈 복귀
2) 홈 두 패널 — 오른쪽 케미가 기본, 왼쪽 내 사주, 터치 스와이프 + 세그먼트 둘 다
3) 입력값 공유(draftMe) — 한쪽에서 치면 다른 쪽에도 그대로
4) 재방문 프리필 — 저장된 내 정보·최근 상대가 채워지고 같은 사람을 새로 만들지 않음
5) 직행 — 내 사주는 오늘, 케미는 케미 탭
6) 4탭 유지 — 홈에서도 탭 전환, 내 정보가 없으면 홈에 머무름
7) 칸 옆 오류 · 페이지 에러 0 · 390×844 / 375×667 한 화면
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
OUT = ROOT / 'docs' / 'screenshots' / 'v114'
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

# 실제 손가락처럼 터치 이벤트를 만들어 쏜다 (스와이프 검증)
SWIPE = """([x0, x1]) => {
  const el = document.querySelector('[data-home-swap]');
  const y = 420;
  const mk = (type, x, ended) => {
    const t = new Touch({ identifier: 1, target: el, clientX: x, clientY: y, pageX: x, pageY: y, screenX: x, screenY: y });
    const list = ended ? [] : [t];
    el.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, touches: list, targetTouches: list, changedTouches: [t] }));
  };
  mk('touchstart', x0, false);
  for (let i = 1; i <= 6; i += 1) mk('touchmove', x0 + ((x1 - x0) * i) / 6, false);
  mk('touchend', x1, true);
  return true;
}"""

HOME_AUDIT = """() => {
  const main = document.querySelector('.docpage.home');
  if (!main) return null;
  const panel = main.dataset.panel;
  const active = main.querySelector('.home-panel:not([inert])');
  const other = main.querySelector('.home-panel[inert]');
  const tabbar = document.querySelector('.tabbar').getBoundingClientRect();
  const go = active?.querySelector('.home-go')?.getBoundingClientRect();
  return {
    panel,
    hash: location.hash,
    scroll: main.scrollHeight - main.clientHeight,
    activePanel: active?.dataset.panel || '',
    inertPanel: other?.dataset.panel || '',
    goInside: go ? go.top >= 0 && go.bottom <= tabbar.top + 1 : false,
    width: Math.round(main.getBoundingClientRect().width),
    panels: main.querySelectorAll('.home-panel').length,
    tabs: [...document.querySelectorAll('.tabbar .tab')].map((t) => t.textContent.trim()),
    tabOn: document.querySelectorAll('.tabbar .tab.is-active').length,
    segOn: [...main.querySelectorAll('.home-tab.on')].map((b) => b.innerText.trim()),
    leads: [...main.querySelectorAll('.home-panel .home-lead')].map((p) => p.innerText.trim()),
    trackX: (() => { const m = new DOMMatrix(getComputedStyle(main.querySelector('.home-track')).transform); return Math.round(m.m41); })(),
  };
}"""


def ctx_new(browser, state=None, width=390, height=844):
    ctx = browser.new_context(viewport={'width': width, 'height': height}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul', has_touch=True, is_mobile=True)
    if state is not None:
        ctx.add_init_script(f"localStorage.setItem('chemitalk.v1', {json.dumps(json.dumps(state))});")
    return ctx, ctx.new_page()


def shoot(page, name):
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    page.screenshot(path=str(OUT / name))


with sync_playwright() as pw:
    browser = pw.chromium.launch()

    # ─────────────────── 0. 첫 방문 — 홈 · 케미가 기본 ───────────────────
    ctx0, page = ctx_new(browser, None)
    errors = []
    page.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
    page.on('console', lambda m: errors.append('console: ' + m.text) if m.type == 'error' else None)
    page.goto(BASE)
    page.wait_for_timeout(700)

    home = page.evaluate(HOME_AUDIT)
    log('첫 진입 — 홈 입력 화면', bool(home) and page.evaluate("() => Boolean(document.querySelector('.docpage[data-page=\"home\"]'))"), home and home['hash'])
    log('첫 진입 — 주소 #home', bool(home) and home['hash'] == '#home', home and home['hash'])
    log('홈 — 패널 두 개(왼쪽 내 사주 · 오른쪽 케미)', bool(home) and home['panels'] == 2, str(home and home['panels']))
    log('홈 — 케미가 기본 패널', bool(home) and home['panel'] == 'chemi' and home['activePanel'] == 'chemi', home and home['panel'])
    log('홈 — 오른쪽 케미로 밀려 있음(트랙 -50%)', bool(home) and home['trackX'] <= -home['width'] * 0.4, str(home and (home['trackX'], home['width'])))
    log('홈 — 세그먼트도 케미가 켜짐', bool(home) and home['segOn'] == ['케미 보기'], str(home and home['segOn']))
    log('홈 — 고정 4탭 유지', bool(home) and home['tabs'] == ['오늘', '내 사주', '케미', '달력'], str(home and home['tabs']))
    log('홈 — 4탭 중 켜진 탭 없음(홈은 탭 밖)', bool(home) and home['tabOn'] == 0, str(home and home['tabOn']))
    log('홈 — 390×844 한 화면(스크롤 0)', bool(home) and home['scroll'] <= 1, str(home and home['scroll']))
    log('홈 — 케미 보기 버튼이 탭바 위', bool(home) and home['goInside'], str(home and home['goInside']))
    shoot(page, '01-home-chemi.png')

    # ─────────────────── 1. 스와이프 · 세그먼트 ───────────────────
    page.evaluate(SWIPE, [120, 320])  # 오른쪽으로 밀면 왼쪽(내 사주)이 온다
    page.wait_for_timeout(450)
    home = page.evaluate(HOME_AUDIT)
    log('스와이프 → 내 사주 패널', home['panel'] == 'me' and home['activePanel'] == 'me', str(home['panel']))
    log('스와이프 — 세그먼트 표시도 내 사주', home['segOn'] == ['내 사주 보기'], str(home['segOn']))
    shoot(page, '02-home-me.png')

    page.evaluate(SWIPE, [330, 90])  # 왼쪽으로 밀면 다시 케미
    page.wait_for_timeout(450)
    home = page.evaluate(HOME_AUDIT)
    log('반대로 스와이프 → 케미 패널', home['panel'] == 'chemi', str(home['panel']))
    log('세그먼트를 눌러도 전환', page.evaluate("() => { document.querySelector('[data-act=\\\"home-panel\\\"][data-panel=\\\"me\\\"]').click(); return document.querySelector('.docpage.home').dataset.panel; }") == 'me')
    page.wait_for_timeout(350)
    log('세그먼트 — 내 사주가 켜지고 케미는 꺼짐',
        page.evaluate("() => [...document.querySelectorAll('.home-tab')].map((b) => [b.innerText.trim(), b.classList.contains('on')])")
        == [['내 사주 보기', True], ['케미 보기', False]])
    log('안 보이는 패널은 입력 못 함(inert)', page.evaluate("() => document.querySelector('.home-panel[data-panel=\\\"chemi\\\"]').hasAttribute('inert')"))

    # ─────────────────── 2. 입력값 공유(draftMe) ───────────────────
    page.fill('#hm-name', '종구')
    page.fill('#hm-birth', '19870617')
    page.fill('#hm-time', '0900')
    page.click('[data-hp="hm"] [data-act="gender"][data-target="hm"][data-value="M"]')
    page.wait_for_timeout(250)
    page.click('[data-act="home-panel"][data-panel="chemi"]')
    page.wait_for_timeout(400)
    shared = page.evaluate("() => ({ name: document.getElementById('hc-name').value, birth: document.getElementById('hc-birth').value, time: document.getElementById('hc-time').value, gender: document.getElementById('hc-gender').value, on: document.querySelector('[data-seg=\\\"hc\\\"] button.on')?.innerText || '' })")
    log('왼쪽에서 친 내 정보가 오른쪽에도 그대로', shared['name'] == '종구' and shared['birth'] == '1987.06.17' and shared['time'] == '0900' and shared['gender'] == 'M' and shared['on'] == '남성', str(shared))
    draft = page.evaluate("() => window.__chemi.draft()")
    log('입력 중인 내 정보가 앱에도 남음(draftMe)', draft['me'] and draft['me'].get('birth') == '1987.06.17', str(draft['me']))

    page.fill('#hc-birth', '19870618')
    page.wait_for_timeout(150)
    back = page.evaluate("() => { document.querySelector('[data-act=\\\"home-panel\\\"][data-panel=\\\"me\\\"]').click(); return document.getElementById('hm-birth').value; }")
    log('오른쪽에서 고친 내 생일이 왼쪽에도 반영', back == '1987.06.18', back)
    page.fill('#hm-birth', '19870617')
    page.click('[data-act="home-panel"][data-panel="chemi"]')
    page.wait_for_timeout(350)

    # ─────────────────── 3. 칸 옆 오류 ───────────────────
    page.fill('#hc-birth', '')
    page.click('#form-home-chemi [type="submit"]')
    page.wait_for_timeout(300)
    err_me = page.evaluate("""() => { const e = document.querySelector('#form-home-chemi .field-err');
      if (!e) return null; const r = e.getBoundingClientRect();
      return { text: e.innerText.trim(), view: r.top >= 0 && r.bottom <= window.innerHeight,
               wrap: e.closest('.hp')?.dataset.hp || '', label: e.closest('.field')?.querySelector('.label')?.innerText.trim() || '',
               hash: location.hash }; }""")
    log('내 생일 비면 내 칸 옆 오류', bool(err_me) and '생년월일' in err_me['text'] and err_me['wrap'] == 'hc' and err_me['view'] and err_me['hash'] == '#home', str(err_me))
    page.fill('#hc-birth', '19870617')
    page.click('#form-home-chemi [type="submit"]')
    page.wait_for_timeout(300)
    err_g = page.evaluate("() => { const e = document.querySelector('#form-home-chemi .field-err'); return e ? { text: e.innerText.trim(), wrap: e.closest('.hp')?.dataset.hp || '', label: e.closest('.field')?.querySelector('.label')?.innerText.trim() || '' } : null; }")
    log('상대 성별 안 고르면 저장 막힘', bool(err_g) and '성별' in err_g['text'] and err_g['wrap'] == 'hp', str(err_g))
    page.click('[data-hp="hp"] [data-act="gender"][data-target="hp"][data-value="F"]')
    page.wait_for_timeout(150)
    page.click('#form-home-chemi [type="submit"]')
    page.wait_for_timeout(300)
    err_p = page.evaluate("() => { const e = document.querySelector('#form-home-chemi .field-err'); return e ? { text: e.innerText.trim(), wrap: e.closest('.hp')?.dataset.hp || '', label: e.closest('.field')?.querySelector('.label')?.innerText.trim() || '' } : null; }")
    log('상대 생일 비면 상대 칸 옆 오류', bool(err_p) and '생년월일' in err_p['text'] and err_p['wrap'] == 'hp', str(err_p))
    page.fill('#hp-birth', '19960512')
    rel_default = page.evaluate("() => ({ on: document.querySelector('[data-rel-seg=\"hp\"] button.on')?.innerText || '', value: document.getElementById('hp-relation').value })")
    log('관계는 친구가 기본으로 잡혀 있음', rel_default['on'] == '친구' and rel_default['value'] == '친구', str(rel_default))
    page.fill('#hp-name', '하은')
    page.wait_for_timeout(150)
    shoot(page, '03-home-draft-shared.png')
    page.click('#form-home-chemi [type="submit"]')
    page.wait_for_timeout(1500)

    saved = page.evaluate("() => ({ hash: location.hash, tab: window.__chemi.feedTab(), open: window.__chemi.pairOpen(), pages: document.querySelectorAll('.page').length, me: window.__chemi.app.state.me, people: window.__chemi.app.state.people.map((p) => [p.name, p.relation]) })")
    log('케미 보기 → 케미 탭 직행', saved['hash'].startswith('#chemi/p') and saved['tab'] == 'chemi' and saved['open'], f"{saved['hash']} {saved['tab']}")
    log('케미 — 내 정보와 상대가 같이 저장', saved['me']['name'] == '종구' and saved['people'] == [['하은', '친구']], str(saved['people']))
    log('케미 — 일곱 장 다 열림', saved['pages'] == 7, str(saved['pages']))
    shoot(page, '04-chemi-after-home.png')
    log('홈 흐름 에러 0', errors == [], str(errors[:3]))
    ctx0.close()

    # ─────────────────── 4. 재방문 프리필 ───────────────────
    ctxb, pageb = ctx_new(browser, None)
    errb = []
    pageb.on('pageerror', lambda e: errb.append('pageerror: ' + str(e)))
    pageb.on('console', lambda m: errb.append('console: ' + m.text) if m.type == 'error' else None)
    pageb.goto(BASE)
    pageb.wait_for_timeout(500)
    pageb.fill('#hc-name', '종구')
    pageb.fill('#hc-birth', '19870617')
    pageb.click('[data-hp="hc"] [data-act="gender"][data-target="hc"][data-value="M"]')
    pageb.fill('#hp-name', '하은')
    pageb.fill('#hp-birth', '19960512')
    pageb.click('[data-hp="hp"] [data-act="relation"][data-value="친구"]')
    pageb.click('[data-hp="hp"] [data-act="gender"][data-target="hp"][data-value="F"]')
    pageb.click('#form-home-chemi [type="submit"]')
    pageb.wait_for_timeout(1400)
    first = pageb.evaluate("() => window.__chemi.app.state.people.map((p) => p.id)")
    pageb.goto(BASE)  # 앱을 다시 연다 (주소에 해시 없이)
    pageb.wait_for_timeout(900)
    re = pageb.evaluate("""() => ({ hash: location.hash, panel: window.__chemi.homePanel(),
      meName: document.getElementById('hc-name').value, meBirth: document.getElementById('hc-birth').value,
      meGender: document.getElementById('hc-gender').value,
      pName: document.getElementById('hp-name').value, pBirth: document.getElementById('hp-birth').value,
      pRel: document.getElementById('hp-relation').value, pGender: document.getElementById('hp-gender').value,
      note: document.querySelector('.home-panel[data-panel=\\\"chemi\\\"] .home-save').innerText.trim(),
      people: window.__chemi.app.state.people.length })""")
    log('재방문 — 다시 홈', re['hash'] == '#home' and re['panel'] == 'chemi', re['hash'])
    log('재방문 — 내 정보 프리필', re['meName'] == '종구' and re['meBirth'] == '1987.06.17' and re['meGender'] == 'M', str([re['meName'], re['meBirth'], re['meGender']]))
    log('재방문 — 최근 상대도 프리필', re['pName'] == '하은' and re['pBirth'] == '1996.05.12' and re['pRel'] == '친구' and re['pGender'] == 'F', str([re['pName'], re['pBirth'], re['pRel'], re['pGender']]))
    log('재방문 — 채워뒀다는 안내', '지난번' in re['note'], re['note'])
    log('재방문 — 사람이 늘지 않음', re['people'] == 1, str(re['people']))
    shoot(pageb, '05-home-prefill.png')
    pageb.click('#form-home-chemi [type="submit"]')
    pageb.wait_for_timeout(1200)
    again = pageb.evaluate("() => ({ hash: location.hash, ids: window.__chemi.app.state.people.map((p) => p.id) })")
    log('프리필 그대로 눌러도 같은 사람 케미', again['hash'].startswith('#chemi/') and again['ids'] == first, f"{again['hash']} {again['ids']} vs {first}")

    # ─────────────────── 5. 제호 → 홈 · 4탭 전환 ───────────────────
    for tab in ('today', 'me', 'chemi', 'calendar'):
        pageb.click(f'[data-act="tab"][data-tab="{tab}"]')
        pageb.wait_for_timeout(450)
    pageb.click('[data-act="tab"][data-tab="today"]')
    pageb.wait_for_timeout(500)
    pageb.click('.topbar [data-act="go-home"]')
    pageb.wait_for_timeout(500)
    log('오늘 탭에서 제호를 누르면 홈', pageb.evaluate('() => location.hash') == '#home' and pageb.evaluate("() => Boolean(document.querySelector('.docpage[data-page=\\\"home\\\"]'))"))
    log('홈으로 돌아오면 케미 패널(기본)부터', pageb.evaluate("() => document.querySelector('.docpage.home').dataset.panel") == 'chemi',
        pageb.evaluate("() => document.querySelector('.docpage.home').dataset.panel"))
    pageb.wait_for_timeout(400)
    shoot(pageb, '06-logo-back-home.png')
    pageb.click('[data-act="tab"][data-tab="me"]')
    pageb.wait_for_timeout(500)
    pageb.click('.topbar [data-act="go-home"]')
    pageb.wait_for_timeout(450)
    log('내 사주 탭에서도 제호 → 홈', pageb.evaluate('() => location.hash') == '#home')
    pageb.click('[data-act="tab"][data-tab="calendar"]')
    pageb.wait_for_timeout(500)
    log('홈에서 4탭 바로 전환', pageb.evaluate('() => location.hash') == '#calendar')
    pageb.click('.topbar [data-act="go-home"]')
    pageb.wait_for_timeout(400)
    pageb.click('[data-act="home-panel"][data-panel="me"]')
    pageb.wait_for_timeout(300)
    pageb.click('#form-home-me [type="submit"]')
    pageb.wait_for_timeout(1400)
    today = pageb.evaluate("() => ({ hash: location.hash, pages: document.querySelectorAll('.page').length, tab: window.__chemi.feedTab() })")
    log('내 사주 보기 → 오늘 탭 직행', today['hash'] == '#today' and today['tab'] == 'today', str(today['hash']))
    log('오늘 — 다섯 장', today['pages'] == 5, str(today['pages']))
    log('재방문·탭 흐름 에러 0', errb == [], str(errb[:3]))
    ctxb.close()

    # ─────────────────── 6. 내 정보가 없을 때 탭 ───────────────────
    ctxc, pagec = ctx_new(browser, None)
    pagec.goto(BASE)
    pagec.wait_for_timeout(600)
    pagec.click('[data-act="tab"][data-tab="me"]')
    pagec.wait_for_timeout(450)
    stay = pagec.evaluate("() => ({ hash: location.hash, home: Boolean(document.querySelector('.docpage[data-page=\\\"home\\\"]')), toast: document.getElementById('toast')?.innerText || '' })")
    log('내 정보 없이 탭을 누르면 홈에 머무름', stay['hash'] == '#home' and stay['home'], str(stay['hash']))
    log('탭 — 생일부터 넣으라는 안내', '생일' in stay['toast'], stay['toast'])
    ctxc.close()

    # ─────────────────── 7. 작은 화면(375×667) ───────────────────
    ctxd, paged = ctx_new(browser, None, 375, 667)
    paged.goto(BASE)
    paged.wait_for_timeout(700)
    small = paged.evaluate("""() => { const m = document.querySelector('.docpage.home');
      const go = m.querySelector('.home-panel[data-panel=\\\"chemi\\\"] .home-go').getBoundingClientRect();
      const bar = document.querySelector('.tabbar').getBoundingClientRect();
      return { scroll: m.scrollHeight - m.clientHeight, goBottom: Math.round(go.bottom), barTop: Math.round(bar.top),
               clipped: [...m.querySelectorAll('.home-panel[data-panel=\\\"chemi\\\"] input')].some((el) => { const r = el.getBoundingClientRect(); return r.width < 40; }) }; }""")
    log('375×667 — 케미 보기 버튼까지 한 화면', small['goBottom'] <= small['barTop'] + 1, f"go={small['goBottom']} bar={small['barTop']} scroll={small['scroll']}")
    shoot(paged, '07-home-375x667.png')
    ctxd.close()

    # ─────────────────── 8. 음력 생일 — 홈에서 양력 환산·윤달까지 ───────────────────
    lunar_me = {'name': '하은', 'birth': '1995-08-12', 'time': '', 'gender': 'F', 'cal': 'lunar', 'leap': False}
    ctxe, pagee = ctx_new(browser, {'me': lunar_me, 'people': []})
    pagee.goto(BASE)
    pagee.wait_for_timeout(900)
    ln = pagee.evaluate("""() => ({ note: document.getElementById('hc-cal-note').innerText.trim(),
      hidden: document.querySelector('[data-leap-seg="hc"]').hidden,
      on: document.querySelector('[data-leap-seg="hc"] button.on')?.innerText || '',
      label: document.querySelector('[data-birth-field="hc"] [data-cal-label]').innerText.trim() })""")
    log('음력 생일 — 양력 환산 한 줄', '양력 1995.09.06' in ln['note'], ln['note'])
    log('음력 생일 — 평달/윤달 고를 수 있음', (not ln['hidden']) and ln['on'] == '평달', str(ln))
    log('음력 생일 — 라벨도 음력', ln['label'] == '음력 생년월일', ln['label'])
    pagee.click('[data-act="home-panel"][data-panel="me"]')
    pagee.wait_for_timeout(350)
    pagee.click('[data-act="leap"][data-target="hm"][data-value="1"]')
    pagee.wait_for_timeout(400)
    leap = pagee.evaluate("() => ({ me: document.getElementById('hm-leap').value, twin: document.getElementById('hc-leap').value, note: document.getElementById('hm-cal-note').innerText })")
    log('윤달을 고르면 두 패널 모두 반영', leap['me'] == '1' and leap['twin'] == '1' and '윤달' in leap['note'], str(leap))
    pagee.click('#form-home-me [type="submit"]')
    pagee.wait_for_timeout(1600)
    lme = pagee.evaluate("() => ({ hash: location.hash, me: window.__chemi.app.state.me })")
    log('음력 윤달 생일 그대로 저장', lme['hash'] == '#today' and lme['me']['cal'] == 'lunar' and lme['me']['leap'] is True, str(lme['me']))
    ctxe.close()

    browser.close()

fails = [r for r in results if not r[1]]
print('\n' + '=' * 60)
print(f'RESULT {len(results) - len(fails)}/{len(results)} PASS')
for f in fails:
    print(' FAIL', f[0], '—', f[2])
print('screenshots:', OUT)
raise SystemExit(1 if fails else 0)
