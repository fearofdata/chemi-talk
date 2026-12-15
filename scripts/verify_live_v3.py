"""v3 라이브 검증 — GitHub Pages 실제 브라우저(390×844)에서 4탭 · 네 기둥 스토리 · 신살 자리별 · 오늘 웰빙 일별 변동 · 콘솔 에러 0

격리 컨텍스트로 돌려 테스트 데이터가 남지 않는다.
"""
import pathlib
from datetime import datetime
from playwright.sync_api import sync_playwright

URL = 'https://fearofdata.github.io/chemi-talk/'
OUT = pathlib.Path('/workspace/work/saju-mbti/mvp/docs/screenshots/v3-renewal/live')
OUT.mkdir(parents=True, exist_ok=True)
res, errs = [], []


def log(name, ok, detail=''):
    res.append((name, ok, detail))
    print(('PASS ' if ok else 'FAIL ') + name + (' — ' + detail if detail else ''))


def hide_toast(p):
    p.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")


with sync_playwright() as pw:
    b = pw.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                        locale='ko-KR', timezone_id='Asia/Seoul')
    p = ctx.new_page()
    p.on('console', lambda m: errs.append(f'console[{m.type}] {m.text}') if m.type == 'error' else None)
    p.on('pageerror', lambda e: errs.append(f'pageerror {e}'))
    p.goto(URL, wait_until='load')
    p.wait_for_timeout(1800)
    log('라이브 접속 · 온보딩', p.locator('[data-page="onboarding"] #form-start').count() == 1, p.title())


    p.fill('#me-name', '테스트')
    p.fill('#me-birth', '1987-06-17')
    p.fill('#me-time', '09:00')
    p.click('[data-act="gender"][data-target="me"][data-value="M"]')
    p.click('#form-start button[type="submit"]')
    p.wait_for_timeout(1800)

    nav = p.eval_on_selector_all('.nav button', 'els => els.map(e => e.textContent.trim())')
    log('라이브 4탭', nav == ['오늘', '내 사주', '달력', '케미'], str(nav))
    log('오늘 탭 렌더', p.locator('[data-page="today"] [data-hub-summary]').count() == 1)
    log('오늘 탭 몸 챙기기', p.locator('[data-today-wellbeing]').count() == 1,
        p.inner_text('[data-well-today]') if p.locator('[data-well-today]').count() else '')
    log('몸 챙기기 세 끼 3줄', p.locator('[data-well-meals] .meal-row').count() == 3)
    well_text = p.inner_text('[data-today-wellbeing]')
    hide_toast(p)
    p.locator('[data-today-wellbeing]').screenshot(path=str(OUT / 'live-today-wellbeing.png'))
    p.screenshot(path=str(OUT / 'live-today-top.png'))

    wb = p.evaluate("() => window.__chemi.dailyWellbeing()")
    alt = p.evaluate("() => window.__chemi.wellbeingAt('2026-12-15')")
    log('라이브 웰빙 일별 변동', wb['meals'] != alt['meals'] or wb['activity'] != alt['activity'],
        f"{wb['today']['element']}→{alt['today']['element']}")

    for tab, label in [('me', '내 사주'), ('calendar', '달력'), ('chemi', '케미')]:
        p.click(f'[data-act="tab"][data-tab="{tab}"]')
        p.wait_for_timeout(1000)
        log(f'{label} 탭 전환', p.locator(f'[data-act="tab"][data-tab="{tab}"].on').count() == 1)

    p.click('[data-act="tab"][data-tab="me"]')
    p.wait_for_timeout(1000)
    log('네 기둥 이야기 4편', p.locator('[data-pillar-story]').count() == 4)
    para = p.eval_on_selector_all('[data-saju-story-summary] .story-p', 'els => els.length')
    log('종합 스토리 문단', para >= 3, f'{para}문단')
    log('신살 기둥 4자리', p.locator('[data-sal-pillar]').count() == 4)
    sal_before = p.locator('[data-saju-sinsal] .sd:not([hidden])').count()
    p.locator('[data-saju-sinsal] .sal').first.click()
    p.wait_for_timeout(400)
    log('신살 자리별 해석 열림', p.locator('[data-saju-sinsal] .sd:not([hidden])').count() == sal_before + 1)
    log('비어 있는 자리 영역', p.locator('[data-gm-area]').count() >= 1)
    log('오행 생활 영향', p.locator('[data-elife-weak] .kv2').count() == 4)
    hide_toast(p)
    p.locator('[data-saju-story]').screenshot(path=str(OUT / 'live-me-pillar-story.png'))
    p.locator('[data-saju-sinsal]').screenshot(path=str(OUT / 'live-me-sinsal.png'))
    p.locator('[data-saju-gongmang]').screenshot(path=str(OUT / 'live-me-gongmang.png'))
    p.locator('[data-saju-element-life]').screenshot(path=str(OUT / 'live-me-element-life.png'))

    p.click('[data-act="tab"][data-tab="calendar"]')
    p.wait_for_timeout(800)
    cell = p.locator('.dcell.good, .dcell.care').first
    cell.click()
    p.wait_for_timeout(600)
    log('달력 날짜 클릭', p.locator('[data-cal-decision]').count() == 1)
    hide_toast(p)
    p.screenshot(path=str(OUT / 'live-calendar.png'))

    p.click('[data-act="tab"][data-tab="chemi"]')
    p.wait_for_timeout(700)
    p.click('[data-act="open-add"]')
    p.wait_for_timeout(400)
    p.fill('#np-name', '테스트상대')
    p.fill('#np-birth', '1993-01-20')
    p.click('#form-add-person button[type="submit"]')
    p.wait_for_timeout(1500)
    log('상대 등록 + 1:1 케미', p.locator('[data-page="chemi"] .pair-head').count() == 1)
    log('최적 파트너', p.locator('[data-best-partner]').count() == 1)
    hide_toast(p)
    p.screenshot(path=str(OUT / 'live-chemi.png'))

    p.click('[data-act="theme"]')
    p.wait_for_timeout(700)
    log('다크 전환', p.evaluate("() => document.documentElement.getAttribute('data-theme')") == 'dark')
    p.screenshot(path=str(OUT / 'live-chemi-dark.png'))
    p.click('[data-act="tab"][data-tab="today"]')
    p.wait_for_timeout(700)
    hide_toast(p)
    p.locator('[data-today-wellbeing]').screenshot(path=str(OUT / 'live-today-wellbeing-dark.png'))
    p.click('[data-act="tab"][data-tab="me"]')
    p.wait_for_timeout(700)
    hide_toast(p)
    p.locator('[data-saju-story]').screenshot(path=str(OUT / 'live-me-story-dark.png'))

    # ── 날짜를 12/15로 고정한 브라우저에서 웰빙 UI가 실제로 달라지는지 ──
    ctx2 = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                         locale='ko-KR', timezone_id='Asia/Seoul')
    p2 = ctx2.new_page()
    p2.clock.install(time=datetime(2026, 12, 15, 9, 0, 0))
    p2.goto(URL, wait_until='load')
    p2.wait_for_timeout(1500)
    p2.fill('#me-name', '테스트')
    p2.fill('#me-birth', '1987-06-17')
    p2.fill('#me-time', '09:00')
    p2.click('[data-act="gender"][data-target="me"][data-value="M"]')
    p2.click('#form-start button[type="submit"]')
    p2.wait_for_timeout(1700)
    hide_toast(p2)
    well_1215 = p2.inner_text('[data-today-wellbeing]')
    p2.locator('[data-today-wellbeing]').screenshot(path=str(OUT / 'live-today-wellbeing-1215.png'))
    log('날짜 변경(12/15) UI 웰빙 변동', well_1215 != well_text,
        p2.inner_text('[data-well-meals]').replace('\n', ' / ')[:70])
    ctx2.close()

    body = p.inner_text('#app')
    log('라이브 MBTI 0건', 'MBTI' not in p.content())
    log('라이브 개발 용어 0건', all(w not in body for w in ['localStorage', '십성', '천간', '엔진', '데이터', '공망']))
    log('콘솔·페이지 에러 0건', len(errs) == 0, str(errs[:3]))

    b.close()

passed = sum(1 for _, ok, _ in res if ok)
print(f'\n{passed}/{len(res)} PASS')
if passed != len(res):
    raise SystemExit(1)
