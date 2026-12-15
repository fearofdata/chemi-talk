"""라이브 검증 — https://fearofdata.github.io/chemi-talk/ 내 사주 탭 배치·톤·콘솔 에러"""
import pathlib

from playwright.sync_api import sync_playwright

OUT = pathlib.Path('/workspace/work/saju-mbti/mvp/docs/screenshots/v4-tone')
OUT.mkdir(parents=True, exist_ok=True)
URL = 'https://fearofdata.github.io/chemi-talk/'

errs = []
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                              locale='ko-KR', timezone_id='Asia/Seoul')
    page = ctx.new_page()
    page.on('console', lambda m: errs.append(f'console[{m.type}] {m.text}') if m.type == 'error' else None)
    page.on('pageerror', lambda e: errs.append(f'pageerror {e}'))
    page.goto(URL, wait_until='load')
    page.wait_for_timeout(600)
    page.fill('#me-name', '종구')
    page.fill('#me-birth', '1987-06-17')
    page.fill('#me-time', '09:00')
    page.click('[data-act="gender"][data-target="me"][data-value="M"]')
    page.click('#form-start button[type="submit"]')
    page.wait_for_timeout(1500)
    page.click('[data-act="tab"][data-tab="me"]')
    page.wait_for_timeout(1200)
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")

    order = page.evaluate("""() => Array.from(document.querySelectorAll('[data-page="self"] > *'))
        .map(e => e.dataset.selfIlju !== undefined ? 'ilju'
             : e.dataset.sajuStory !== undefined ? 'story4'
             : e.dataset.sajuWonguk !== undefined ? 'wonguk' : '')
        .filter(Boolean)""")
    print('LIVE DOM 순서:', order)
    print('LIVE 일주 라벨:', page.inner_text('[data-self-ilju-label]').replace('\n', ' | '))
    print('LIVE 제목:', page.inner_text('[data-page="self"] h2'))
    formal = page.evaluate("""() => {
        const t = document.getElementById('app').innerText;
        return (t.match(/[가-힣]니다/g) || []).concat(t.match(/[가-힣]음\\./g) || []);
    }""")
    print('LIVE ~합니다/~음체:', formal)
    page.screenshot(path=str(OUT / '10-live-me-top.png'))
    page.locator('[data-saju-story]').screenshot(path=str(OUT / '11-live-me-axes.png'))
    # 다른 탭도 콘솔 확인
    for tab in ['today', 'calendar', 'chemi']:
        page.click(f'[data-act="tab"][data-tab="{tab}"]')
        page.wait_for_timeout(700)
    print('LIVE console errors:', errs)
    browser.close()
