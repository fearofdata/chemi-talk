"""라이브(v6) 390×844 스크린샷 — https://fearofdata.github.io/chemi-talk/
brief 요구 6장을 docs/screenshots/live-v6/ 에 저장한다."""
import os
import pathlib

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ.get('LD_LIBRARY_PATH') if os.environ.get('LD_LIBRARY_PATH') else '')

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'live-v6'
OUT.mkdir(parents=True, exist_ok=True)
URL = 'https://fearofdata.github.io/chemi-talk/'


def hide_toast(page):
    page.evaluate("() => { const t = document.getElementById('toast'); if (t) t.remove(); }")


def goto_page(page, idx):
    page.evaluate("""(i) => {
      const f = document.querySelector('.feed');
      const t = f.querySelector(`[data-idx="${i}"]`);
      f.scrollTo({ top: t.offsetTop });
    }""", idx)
    page.wait_for_timeout(900)


def run():
    with sync_playwright() as pw:
        b = pw.chromium.launch(args=['--no-sandbox'])
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                            locale='ko-KR', timezone_id='Asia/Seoul')
        page = ctx.new_page()
        errors = []
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(URL)
        page.wait_for_timeout(1800)
        print('title:', page.title())
        print('version:', page.evaluate("() => window.__chemi?.version"))

        page.fill('#me-name', '종구')
        page.fill('#me-birth', '1987-06-17')
        page.fill('#me-time', '09:00')
        page.click('[data-act="gender"][data-target="me"][data-value="M"]')
        page.click('#form-start button[type="submit"]')
        page.wait_for_timeout(2000)
        hide_toast(page)
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT / '01-me-today.png'))
        print('01 indicator:', page.inner_text('#page-ind'))

        goto_page(page, 6)
        hide_toast(page)
        page.screenshot(path=str(OUT / '02-me-saju.png'))
        print('02 indicator:', page.inner_text('#page-ind'))

        # 예시 사람 추가 → 케미 피드
        page.click('[data-act="tab"][data-tab="chemi"]')
        page.wait_for_timeout(900)
        page.click('[data-act="add-sample"][data-key="coworker"]')
        page.wait_for_timeout(1600)
        hide_toast(page)
        goto_page(page, 1)
        hide_toast(page)
        page.screenshot(path=str(OUT / '03-chemi-cover.png'))
        print('03 indicator:', page.inner_text('#page-ind'), '| pages:', page.evaluate("() => document.querySelectorAll('.feed .page').length"))

        goto_page(page, 2)
        page.screenshot(path=str(OUT / '04-chemi-match.png'))
        goto_page(page, 4)
        page.screenshot(path=str(OUT / '05-chemi-talk.png'))
        print('05 indicator:', page.inner_text('#page-ind'), '| invert:', page.evaluate("() => document.querySelector('.page.is-active').classList.contains('invert')"))

        page.click('[data-act="tab"][data-tab="people"]')
        page.wait_for_timeout(900)
        hide_toast(page)
        page.screenshot(path=str(OUT / '06-people-list.png'))
        print('06 people:', page.evaluate("() => document.querySelectorAll('.citem').length"), 'cards')

        print('errors:', errors)
        b.close()


if __name__ == '__main__':
    run()
