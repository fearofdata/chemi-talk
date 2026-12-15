"""라이브 페이지(https://fearofdata.github.io/chemi-talk/) 390×844 확인 + 스크린샷"""
import os
import pathlib

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ['LD_LIBRARY_PATH'] if os.environ.get('LD_LIBRARY_PATH') else '')

from playwright.sync_api import sync_playwright

LIVE = 'https://fearofdata.github.io/chemi-talk/'
OUT = pathlib.Path('/workspace/work/saju-mbti/mvp/docs/screenshots/live-v5')
OUT.mkdir(parents=True, exist_ok=True)

errors = []
with sync_playwright() as pw:
    b = pw.chromium.launch()
    c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='ko-KR', timezone_id='Asia/Seoul')
    p = c.new_page()
    p.on('console', lambda m: errors.append(f'console[{m.type}] {m.text}') if m.type == 'error' else None)
    p.on('pageerror', lambda e: errors.append(f'pageerror {e}'))
    p.goto(LIVE, wait_until='load')
    p.wait_for_timeout(1500)
    print('title:', p.title())
    print('brand:', p.inner_text('.mast-name'))
    print('css serif:', p.evaluate("() => getComputedStyle(document.querySelector('.cover-h')).fontFamily"))

    p.fill('#me-name', '종구')
    p.fill('#me-birth', '1987-06-17')
    p.fill('#me-time', '09:00')
    p.click('[data-act="gender"][data-target="me"][data-value="M"]')
    p.click('#form-start button[type="submit"]')
    p.wait_for_timeout(1800)
    p.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    p.screenshot(path=str(OUT / '01-today.png'))

    p.click('[data-act="tab"][data-tab="me"]')
    p.wait_for_timeout(1000)
    p.screenshot(path=str(OUT / '02-me.png'))

    p.click('[data-act="tab"][data-tab="calendar"]')
    p.wait_for_timeout(1000)
    p.screenshot(path=str(OUT / '03-calendar.png'))

    p.click('[data-act="tab"][data-tab="chemi"]')
    p.wait_for_timeout(1000)
    p.screenshot(path=str(OUT / '04-chemi-list-empty.png'))
    p.click('[data-act="add-sample"]')
    p.wait_for_timeout(1800)
    p.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")
    p.screenshot(path=str(OUT / '05-chemi-detail.png'))
    p.click('[data-act="back"]')
    p.wait_for_timeout(900)
    p.screenshot(path=str(OUT / '04b-chemi-list.png'))

    print('errors:', errors[:5])
    b.close()
print('live shots done')
