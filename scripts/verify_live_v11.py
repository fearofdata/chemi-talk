"""라이브(v11) 확인 — https://fearofdata.github.io/chemi-talk/

- 버전 11.0.0 · 고정 4탭 · 해시 라우팅 · 뒤로가기 · 달력 범례 위치 · 마지막 CTA
- 390×844 스크린샷을 docs/screenshots/live-v11/ 에 남긴다
"""
import json
import os
import pathlib

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'live-v11'
OUT.mkdir(parents=True, exist_ok=True)
URL = 'https://fearofdata.github.io/chemi-talk/'

results = []


def log(step, ok, detail=''):
    results.append((step, ok, detail))
    print(('PASS ' if ok else 'FAIL ') + step + (' — ' + detail if detail else ''))


def shoot(page, name):
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    page.screenshot(path=str(OUT / name))


with sync_playwright() as pw:
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul')
    page = ctx.new_page()
    # GitHub Pages가 예전 자산을 물고 있지 않게 캐시를 비껴간다
    page.route("**/assets/*", lambda route: route.continue_(
        url=route.request.url + ('&' if '?' in route.request.url else '?') + 'cb=11'))
    errors = []
    page.on('pageerror', lambda e: errors.append('pageerror: ' + str(e)))
    page.on('console', lambda m: errors.append('console: ' + m.text) if m.type == 'error' else None)
    page.goto(URL)
    page.wait_for_timeout(1200)

    version = page.evaluate("() => window.__chemi?.version || ''")
    log('라이브 버전 11.0.0', version == '11.0.0', version)

    # 첫 진입(저장값 없음) → 온보딩
    log('첫 진입 온보딩', page.evaluate("() => Boolean(document.querySelector('.onboard'))"))
    shoot(page, '00-onboarding.png')

    tabs = page.eval_on_selector_all('.tabbar .tab', 'els => els.map(e => e.textContent.trim())')
    log('고정 4탭', tabs == ['오늘', '내 사주', '케미', '달력'], str(tabs))

    # 내 정보 넣고 시작
    page.fill('#me-name', '종구')
    page.click('#form-start [data-act="gender"][data-value="M"]')
    page.click('#form-start [data-act="step-next"]')
    page.wait_for_timeout(250)
    page.fill('#me-birth', '19870617')
    page.click('#form-start [data-act="step-next"]')
    page.wait_for_timeout(250)
    page.fill('#me-time', '0900')
    page.click('#form-start [type="submit"]')
    page.wait_for_timeout(1200)
    log('시작 → #today', page.evaluate('() => location.hash') == '#today', page.evaluate('() => location.hash'))
    log('머리말에 내 사주', '님의 사주' in page.eval_on_selector('.topbar', 'el => el.innerText'))
    labels = page.evaluate("(n) => [...document.querySelectorAll('.page')].map((p) => p.dataset.label)",
                           0)
    log('오늘 5장', labels == ['오늘', '피할 실수', '먹히는 한 수', '오늘 몸', '한 줄 부적'], str(labels))
    log('점 목차 5개', page.evaluate("() => document.querySelectorAll('#toc .toc-dot').length") == 5)
    shoot(page, '01-today.png')

    audit = page.evaluate("""() => [...document.querySelectorAll('.page')].map((p) => p.scrollHeight - p.clientHeight)""")
    log('오늘 100dvh 넘침 0', all(v <= 1 for v in audit), str(audit))

    # 내 사주
    page.click('[data-act="tab"][data-tab="me"]')
    page.wait_for_timeout(800)
    me_labels = page.evaluate("() => [...document.querySelectorAll('.page')].map((p) => p.dataset.label)")
    log('내 사주 7장', me_labels == ['일주 정체성', '원국표', '네 기둥 이야기', '기운 구조', '일과 돈', '연애와 사람', '지금과 앞으로'], str(me_labels))
    log('#me', page.evaluate('() => location.hash') == '#me')
    shoot(page, '02-me-identity.png')

    # 달력
    page.click('[data-act="tab"][data-tab="calendar"]')
    page.wait_for_timeout(700)
    cal = page.evaluate("""() => {
      const l = document.querySelector('.vcal-legend')?.getBoundingClientRect();
      const g = document.querySelector('.vcal-body')?.getBoundingClientRect();
      const d = document.querySelector('.docpage');
      return { above: Boolean(l && g) && l.bottom <= g.top + 1, scroll: d ? d.scrollHeight - d.clientHeight : -1,
               legend: [...document.querySelectorAll('.vcal-legend .lg')].map((e) => e.innerText.trim()) };
    }""")
    log('달력 범례 격자 위', cal['above'], str(cal['legend']))
    log('달력 한 화면', cal['scroll'] <= 1, f"scroll={cal['scroll']}")
    before = page.evaluate("() => document.querySelector('.cd-date')?.innerText")
    page.click('.vcal-cell.good')
    page.wait_for_timeout(300)
    after = page.evaluate("() => document.querySelector('.cd-date')?.innerText")
    log('날짜 누르면 상세 갱신', before != after, f'{before} → {after}')
    shoot(page, '03-calendar.png')

    # 케미
    page.click('[data-act="tab"][data-tab="chemi"]')
    page.wait_for_timeout(700)
    log('#chemi 목록', page.evaluate('() => location.hash') == '#chemi' and page.evaluate("() => Boolean(document.querySelector('.cgrid, .empty-box'))"))
    log('목록 안내 블록', page.evaluate("() => Boolean(document.querySelector('.ppl-guide'))"))
    shoot(page, '04-chemi-list.png')
    page.click('[data-act="tab"][data-tab="chemi"]')
    page.wait_for_timeout(300)
    page.click('[data-act="open-add"]')
    page.wait_for_timeout(600)
    log('새 사람 #input · ✕', page.evaluate('() => location.hash') == '#input' and page.evaluate("() => Boolean(document.querySelector('.sheet-x'))"))
    shoot(page, '05-add-sheet.png')
    page.fill('#np-name', '김대리')
    page.click('#form-add-person [data-act="relation"][data-value="동료"]')
    page.click('#form-add-person [data-act="gender"][data-value="M"]')
    page.click('#form-add-person [data-act="step-next"]')
    page.wait_for_timeout(250)
    page.fill('#np-birth', '19900302')
    page.click('#form-add-person [data-act="step-next"]')
    page.wait_for_timeout(250)
    page.fill('#np-time', '1130')
    page.click('#form-add-person [type="submit"]')
    page.wait_for_timeout(1200)
    log('저장 → #chemi/<id>', page.evaluate('() => location.hash').startswith('#chemi/p'), page.evaluate('() => location.hash'))
    log('케미 7장', page.evaluate("() => document.querySelectorAll('.page').length") == 7)
    cta = page.evaluate("() => [...document.querySelectorAll('.page[data-idx=\"1\"] .p-foot .btn')].map((b) => b.innerText.trim())")
    log('CTA 풀네임', cta == ['포스터 이미지 저장', '케미 요약 복사'], str(cta))
    shoot(page, '06-chemi-detail.png')
    page.go_back()
    page.wait_for_timeout(700)
    log('뒤로가기 → 목록', page.evaluate('() => location.hash') == '#chemi', page.evaluate('() => location.hash'))
    log('콘솔·페이지 에러 0', errors == [], str(errors[:3]))

    browser.close()

fails = [r for r in results if not r[1]]
print('\n' + '=' * 60)
print(f'RESULT {len(results) - len(fails)}/{len(results)} PASS')
for f in fails:
    print(' FAIL', f[0], '—', f[2])
print('screenshots:', OUT)
raise SystemExit(1 if fails else 0)
