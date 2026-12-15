"""라이브(v6.1) 확인 + 390×844 스크린샷 — https://fearofdata.github.io/chemi-talk/

brief 요구 5장을 docs/screenshots/live-v7/ 에 저장한다.
  01-today.png        오늘 탭 01 / 06
  02-me.png           내 사주 탭 01 / 04 (일주 커버)
  03-calendar.png     달력 탭
  04-chemi-list.png   케미 탭 카탈로그
  05-chemi-cover.png  케미 피드 01 / 07 (커버)
"""
import os
import pathlib

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ.get('LD_LIBRARY_PATH') if os.environ.get('LD_LIBRARY_PATH') else '')

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'live-v7'
OUT.mkdir(parents=True, exist_ok=True)
URL = 'https://fearofdata.github.io/chemi-talk/'

TABS = ['오늘', '내 사주', '달력', '케미']
results = []


def log(step, ok, detail=''):
    results.append((step, ok, detail))
    print(('PASS ' if ok else 'FAIL ') + step + (' — ' + detail if detail else ''))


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

        log('라이브 버전 6.1.0', page.evaluate("() => window.__chemi?.version") == '6.1.0',
            str(page.evaluate("() => window.__chemi?.version")))

        page.fill('#me-name', '종구')
        page.fill('#me-birth', '1987-06-17')
        page.fill('#me-time', '09:00')
        page.click('[data-act="gender"][data-target="me"][data-value="M"]')
        page.click('#form-start button[type="submit"]')
        page.wait_for_timeout(2000)
        hide_toast(page)
        page.wait_for_timeout(400)

        labels = page.eval_on_selector_all('.tabbar .tab', 'els => els.map(e => e.textContent.trim())')
        log('하단 4탭 (텍스트만)', labels == TABS, str(labels))
        log('첫 탭 = 오늘', page.evaluate("() => window.__chemi.feedTab()") == 'today')
        log('오늘 인디케이터 01 / 06', page.inner_text('#page-ind').strip() == '01 / 06', page.inner_text('#page-ind'))
        log('오늘 6쪽', page.locator('.feed .page').count() == 6, str(page.locator('.feed .page').count()))
        page.screenshot(path=str(OUT / '01-today.png'))

        page.click('[data-act="tab"][data-tab="me"]')
        page.wait_for_timeout(900)
        hide_toast(page)
        log('내 사주 인디케이터 01 / 04', page.inner_text('#page-ind').strip() == '01 / 04', page.inner_text('#page-ind'))
        log('내 사주 4쪽', page.locator('.feed .page').count() == 4, str(page.locator('.feed .page').count()))
        log('내 사주 01 = 일주 커버', page.evaluate("() => document.querySelector('[data-idx=\"1\"] .page-kick .lab')?.textContent.trim()") == '일주 커버')
        page.screenshot(path=str(OUT / '02-me.png'))

        page.click('[data-act="tab"][data-tab="calendar"]')
        page.wait_for_timeout(900)
        hide_toast(page)
        log('달력 인디케이터 01 / 01', page.inner_text('#page-ind').strip() == '01 / 01', page.inner_text('#page-ind'))
        log('달력 31칸 표', page.evaluate("() => document.querySelectorAll('.feed .vday').length") == 31)
        log('달력 일진·지수·결정 신호', page.evaluate("() => Boolean(document.querySelector('[data-cal-score]') && document.querySelector('[data-cal-decision]'))"))
        page.screenshot(path=str(OUT / '03-calendar.png'))

        page.click('[data-act="tab"][data-tab="chemi"]')
        page.wait_for_timeout(800)
        hide_toast(page)
        page.click('[data-act="add-sample"][data-key="coworker"]')
        page.wait_for_timeout(1600)
        hide_toast(page)
        page.wait_for_timeout(300)
        log('케미 피드 7쪽 · 01 / 07', page.locator('.feed .page').count() == 7 and page.inner_text('#page-ind').strip() == '01 / 07',
            f"{page.locator('.feed .page').count()}쪽 · {page.inner_text('#page-ind')}")
        log('케미 상단 좌측 목록 버튼', page.evaluate("() => { const b = document.querySelector('.topbar-brand .tback'); return b ? b.textContent.trim() : ''; }") == '목록')
        page.screenshot(path=str(OUT / '05-chemi-cover.png'))

        page.click('.topbar .tback')
        page.wait_for_timeout(900)
        hide_toast(page)
        cat = page.evaluate("""() => ({
          grid: document.querySelectorAll('.cgrid').length,
          cols: (() => { const g = document.querySelector('.cgrid'); return g ? getComputedStyle(g).gridTemplateColumns.split(' ').length : 0; })(),
          first: document.querySelector('.citem-no')?.textContent.trim(),
          add: document.querySelector('.citem.add .citem-no')?.textContent.trim(),
          filters: [...document.querySelectorAll('.filters .fl')].map(b => b.textContent.trim()),
        })""")
        log('케미 카탈로그 2열 · No.01 · No.+', cat['grid'] == 1 and cat['cols'] == 2 and cat['first'] == 'No.01' and cat['add'] == 'No.+', str(cat))
        log('카탈로그 필터 전체·친구·동료', cat['filters'] == ['전체', '친구', '동료'], str(cat['filters']))
        page.wait_for_timeout(300)
        page.screenshot(path=str(OUT / '04-chemi-list.png'))

        log('콘솔·페이지 에러 0건', not errors, str(errors[:3]))
        ctx.close()
        b.close()

    passed = sum(1 for _, ok, _ in results if ok)
    print(f'\n{passed}/{len(results)} 통과')
    return 0 if passed == len(results) else 1


if __name__ == '__main__':
    raise SystemExit(run())
