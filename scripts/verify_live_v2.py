"""라이브(v3) 실제 브라우저 검증 — 5탭 · 사주 원툴 · 라이트/다크 · 콘솔 에러 0
격리 컨텍스트로 돌려 테스트 데이터가 남지 않는다.
"""
import pathlib
from playwright.sync_api import sync_playwright

URL = 'https://fearofdata.github.io/chemi-talk/'
OUT = pathlib.Path('/workspace/work/saju-mbti/mvp/docs/screenshots/v2-renewal/live')
OUT.mkdir(parents=True, exist_ok=True)
res, errs = [], []


def log(name, ok, detail=''):
    res.append((name, ok, detail))
    print(('PASS ' if ok else 'FAIL ') + name + (' — ' + detail if detail else ''))


with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                        locale='ko-KR', timezone_id='Asia/Seoul')
    p = ctx.new_page()
    p.on('console', lambda m: errs.append(f'console[{m.type}] {m.text}') if m.type == 'error' else None)
    p.on('pageerror', lambda e: errs.append(f'pageerror {e}'))
    p.goto(URL, wait_until='load')
    p.wait_for_timeout(1500)
    log('라이브 접속 · 온보딩', p.locator('[data-page="onboarding"] #form-start').count() == 1, p.title())

    p.fill('#me-name', '테스트')
    p.fill('#me-birth', '1990-04-11')
    p.fill('#me-time', '07:30')
    p.click('[data-act="gender"][data-target="me"][data-value="F"]')
    p.click('#form-start button[type="submit"]')
    p.wait_for_timeout(1600)
    log('오늘 탭 렌더', p.locator('[data-page="today"] [data-hub-summary]').count() == 1)

    for tab, label in [('me', '내 사주'), ('wellbeing', '웰빙'), ('calendar', '달력'), ('chemi', '케미')]:
        p.click(f'[data-act="tab"][data-tab="{tab}"]')
        p.wait_for_timeout(900)
        log(f'{label} 탭 전환', p.locator(f'[data-act="tab"][data-tab="{tab}"].on').count() == 1)

    p.click('[data-act="tab"][data-tab="me"]')
    p.wait_for_timeout(600)
    p.click('[data-saju-wonguk] [data-act="pillar"][data-key="month"]')
    p.wait_for_timeout(400)
    log('원국표 기둥 클릭', '지장간' in p.inner_text('[data-tengod-panel]'))

    p.click('[data-act="tab"][data-tab="calendar"]')
    p.wait_for_timeout(600)
    cell = p.locator('.dcell.good, .dcell.care').first
    cell.click()
    p.wait_for_timeout(500)
    log('달력 날짜 클릭', p.locator('[data-cal-decision]').count() == 1)
    p.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    p.screenshot(path=str(OUT / 'live-calendar.png'))

    p.click('[data-act="tab"][data-tab="chemi"]')
    p.wait_for_timeout(500)
    p.click('[data-act="open-add"]')
    p.wait_for_timeout(400)
    p.fill('#np-name', '테스트상대')
    p.fill('#np-birth', '1993-01-20')
    p.click('#form-add-person button[type="submit"]')
    p.wait_for_timeout(1300)
    log('상대 등록 + 1:1 케미', p.locator('[data-page="chemi"] .pair-head').count() == 1)
    log('최적 파트너', p.locator('[data-best-partner]').count() == 1)
    p.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    p.screenshot(path=str(OUT / 'live-chemi.png'))

    p.click('[data-act="theme"]')
    p.wait_for_timeout(600)
    log('다크 전환', p.evaluate("() => document.documentElement.getAttribute('data-theme')") == 'dark')
    p.screenshot(path=str(OUT / 'live-chemi-dark.png'))
    p.click('[data-act="tab"][data-tab="today"]')
    p.wait_for_timeout(600)
    p.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    p.screenshot(path=str(OUT / 'live-today-dark.png'))

    body = p.inner_text('#app')
    log('라이브 MBTI 0건', 'MBTI' not in p.content())
    log('라이브 콘솔·페이지 에러 0건', len(errs) == 0, str(errs[:3]))
    b.close()

ok = sum(1 for _, o, _ in res if o)
print(f'\n{ok}/{len(res)} PASS')
if ok != len(res):
    raise SystemExit(1)
