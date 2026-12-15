"""라이브(v11.4) 확인 — https://fearofdata.github.io/chemi-talk/

- 버전 11.4.0 · 홈 2패널(케미 기본/내 사주) · 스와이프 · 로고 → 홈 · 재방문 프리필 · 고정 4탭
- 390×844 스크린샷을 docs/screenshots/live-v114/ 에 남긴다
"""
import os
import pathlib

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'live-v114'
OUT.mkdir(parents=True, exist_ok=True)
URL = 'https://fearofdata.github.io/chemi-talk/'

results = []


def log(step, ok, detail=''):
    results.append((step, ok, detail))
    print(('PASS ' if ok else 'FAIL ') + step + (' — ' + detail if detail else ''))


def shoot(page, name):
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    page.screenshot(path=str(OUT / name))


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

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul', has_touch=True, is_mobile=True)
    page = ctx.new_page()
    # GitHub Pages 캐시 회피
    page.route("**/assets/*", lambda route: route.continue_(
        url=route.request.url + ('&' if '?' in route.request.url else '?') + 'cb=114'))
    errors = []
    page.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
    page.on('console', lambda m: errors.append('console: ' + m.text) if m.type == 'error' else None)
    page.goto(URL)
    page.wait_for_timeout(1500)

    version = page.evaluate("() => window.__chemi?.version || ''")
    log('라이브 버전 11.4.0', version == '11.4.0', version)

    home = page.evaluate("""() => { const m = document.querySelector('.docpage.home');
      const go = m.querySelector('.home-panel[data-panel="chemi"] .home-go').getBoundingClientRect();
      const bar = document.querySelector('.tabbar').getBoundingClientRect();
      return { hash: location.hash, panel: m.dataset.panel, scroll: m.scrollHeight - m.clientHeight,
               go: go.bottom <= bar.top + 1, tabs: [...document.querySelectorAll('.tabbar .tab')].map((t) => t.innerText.trim()),
               tabOn: document.querySelectorAll('.tabbar .tab.is-active').length }; }""")
    log('첫 진입 — 홈 · #home', home['hash'] == '#home' and home['panel'] == 'chemi', f"{home['hash']} {home['panel']}")
    log('홈 — 390×844 한 화면 · 버튼 보임', home['scroll'] <= 1 and home['go'], f"scroll={home['scroll']}")
    log('홈 — 고정 4탭', home['tabs'] == ['오늘', '내 사주', '케미', '달력'], str(home['tabs']))
    shoot(page, '01-home-chemi.png')

    page.evaluate(SWIPE, [120, 320])
    page.wait_for_timeout(500)
    log('스와이프 → 내 사주 패널', page.evaluate("() => document.querySelector('.docpage.home').dataset.panel") == 'me')
    shoot(page, '02-home-me.png')
    page.evaluate(SWIPE, [330, 90])
    page.wait_for_timeout(500)
    log('스와이프 → 케미 패널', page.evaluate("() => document.querySelector('.docpage.home').dataset.panel") == 'chemi')

    # 홈에서 입력 → 오늘 탭
    page.click('[data-act="home-panel"][data-panel="me"]')
    page.wait_for_timeout(400)
    page.fill('#hm-name', '종구')
    page.fill('#hm-birth', '19870617')
    page.fill('#hm-time', '0900')
    page.click('[data-hp="hm"] [data-act="gender"][data-target="hm"][data-value="M"]')
    page.click('#form-home-me [type="submit"]')
    page.wait_for_timeout(1600)
    log('홈 → 오늘 탭', page.evaluate('() => location.hash') == '#today', page.evaluate('() => location.hash'))
    labels = page.evaluate("() => [...document.querySelectorAll('.page')].map((p) => p.dataset.label)")
    log('오늘 5장', labels == ['오늘', '피할 실수', '먹히는 한 수', '오늘 몸', '한 줄 부적'], str(labels))
    over = page.evaluate("() => [...document.querySelectorAll('.page')].map((p) => p.scrollHeight - p.clientHeight)")
    log('오늘 100dvh 넘침 0', all(v <= 1 for v in over), str(over))
    shoot(page, '03-today.png')

    # 제호 → 홈 · 프리필
    page.click('.topbar [data-act="go-home"]')
    page.wait_for_timeout(600)
    log('오늘에서 제호 → 홈', page.evaluate('() => location.hash') == '#home')
    pre = page.evaluate("() => ({ me: document.getElementById('hc-name').value, birth: document.getElementById('hc-birth').value, note: document.querySelector('.home-panel[data-panel=\\\"chemi\\\"] .home-save').innerText.trim() })")
    log('홈 — 저장된 내 정보 프리필', pre['me'] == '종구' and pre['birth'] == '1987.06.17' and '지난번' in pre['note'], str(pre))
    shoot(page, '04-home-prefill.png')

    # 홈 케미로 상대 추가 → 케미 직행
    page.fill('#hp-name', '하은')
    page.fill('#hp-birth', '19960512')
    page.click('[data-hp="hp"] [data-act="gender"][data-target="hp"][data-value="F"]')
    page.click('#form-home-chemi [type="submit"]')
    page.wait_for_timeout(1800)
    live = page.evaluate("() => ({ hash: location.hash, pages: document.querySelectorAll('.page').length, people: window.__chemi.app.state.people.map((p) => p.name) })")
    log('홈 → 케미 직행', live['hash'].startswith('#chemi/') and live['pages'] == 7, f"{live['hash']} {live['pages']}")
    log('케미 — 방금 넣은 상대', live['people'] == ['하은'], str(live['people']))
    shoot(page, '05-chemi.png')

    # 내 사주 · 달력
    page.click('[data-act="tab"][data-tab="me"]')
    page.wait_for_timeout(900)
    log('내 사주 7장', page.evaluate("() => document.querySelectorAll('.page').length") == 7)
    shoot(page, '06-me.png')
    page.click('[data-act="tab"][data-tab="calendar"]')
    page.wait_for_timeout(800)
    cal = page.evaluate("""() => { const d = document.querySelector('.docpage');
      return { scroll: d.scrollHeight - d.clientHeight,
               legend: document.querySelectorAll('.vcal-legend .lg').length,
               day: Boolean(document.querySelector('.cal-day')) }; }""")
    log('달력 한 화면 · 범례 4종 · 고른 날', cal['scroll'] <= 1 and cal['legend'] == 4 and cal['day'], str(cal))
    shoot(page, '07-calendar.png')

    # 4탭에서 홈 복귀(내 사주 탭에서도)
    page.click('.topbar [data-act="go-home"]')
    page.wait_for_timeout(500)
    log('내 사주 탭에서도 제호 → 홈', page.evaluate('() => location.hash') == '#home')
    page.click('[data-act="tab"][data-tab="today"]')
    page.wait_for_timeout(600)
    log('홈에서 4탭 정상 전환', page.evaluate('() => location.hash') == '#today')
    log('라이브 — 콘솔·페이지 에러 0', errors == [], str(errors[:3]))
    browser.close()

fails = [r for r in results if not r[1]]
print('\n' + '=' * 60)
print(f'RESULT {len(results) - len(fails)}/{len(results)} PASS')
for f in fails:
    print(' FAIL', f[0], '—', f[2])
print('screenshots:', OUT)
raise SystemExit(1 if fails else 0)
