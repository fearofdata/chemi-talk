"""라이브(v8) 확인 + brief가 요구한 390×844 스크린샷 5장
   https://fearofdata.github.io/chemi-talk/

   01-today-cover.png     오늘 01 PROLOGUE (오늘 한 줄)
   02-today-chapters.png  오늘 05 PRESCRIPTION (4챕터 20항목)
   03-me-pillars.png      내 사주 02 ORIGIN (시간순 4기둥 서사 + 원국표)
   04-me-anatomy.png      내 사주 03 ANATOMY (오행·영향·용신)
   05-chemi-match.png     케미 02 SYNC (잘 맞는 것 + 상황 3종)
"""
import os
import pathlib

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS + (':' + os.environ['LD_LIBRARY_PATH'] if os.environ.get('LD_LIBRARY_PATH') else '')

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'live-v8'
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
    page.wait_for_timeout(950)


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
        page.wait_for_timeout(2000)
        print('title:', page.title())

        version = page.evaluate("() => window.__chemi?.version")
        log('라이브 버전 8.0.0', version == '8.0.0', str(version))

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
        log('첫 탭 = 오늘 · 01 / 06', page.evaluate("() => window.__chemi.feedTab()") == 'today'
            and page.inner_text('#page-ind').strip() == '01 / 06', page.inner_text('#page-ind'))
        log('오늘 6쪽', page.locator('.feed .page').count() == 6, str(page.locator('.feed .page').count()))
        labels = page.eval_on_selector_all('.feed .page .page-kick .lab', 'els => els.map(e => e.textContent.trim())')
        log('오늘 6쪽 순서', labels == ['오늘 한 줄', '피할 실수', '먹히는 한 수', '오늘 몸 챙기기', '오늘의 처방', '한 줄 부적'], str(labels))
        page.screenshot(path=str(OUT / '01-today-cover.png'))

        goto_page(page, 5)
        chaps = page.evaluate("""() => ({
          heads: [...document.querySelectorAll('[data-idx="5"] .acc-head .t')].map(n => n.textContent.trim()),
          counts: [...document.querySelectorAll('[data-idx="5"] .acc-head .n')].map(n => n.textContent.trim()),
          items: document.querySelectorAll('[data-idx="5"] .acc-body .aitem').length,
        })""")
        log('오늘 05 4챕터 20항목', len(chaps['heads']) == 4 and chaps['items'] == 20, f"{chaps['counts']} · {chaps['items']}항목")
        page.click('[data-act="chapter"][data-key="day"]')
        page.wait_for_timeout(450)
        page.screenshot(path=str(OUT / '02-today-chapters.png'))

        page.click('[data-act="tab"][data-tab="me"]')
        page.wait_for_timeout(900)
        hide_toast(page)
        log('내 사주 인디케이터 01 / 04', page.inner_text('#page-ind').strip() == '01 / 04', page.inner_text('#page-ind'))
        log('내 사주 4쪽', page.locator('.feed .page').count() == 4, str(page.locator('.feed .page').count()))
        goto_page(page, 2)
        pillars = page.evaluate("""() => ({
          cells: document.querySelectorAll('[data-idx="2"] .ptd').length,
          keys: [...document.querySelectorAll('[data-idx="2"] .pil-key')].map(n => n.textContent.trim()),
          heads: [...document.querySelectorAll('[data-idx="2"] .pil-h')].map(n => n.textContent.trim()),
        })""")
        log('내 사주 02 원국표 + 시간순 4기둥', pillars['cells'] == 8 and pillars['keys'] == ['연주', '월주', '일주', '시주'] and len(pillars['heads']) == 4, str(pillars['keys']))
        page.screenshot(path=str(OUT / '03-me-pillars.png'))
        goto_page(page, 3)
        anatomy = page.evaluate("""() => ({
          rows: document.querySelectorAll('[data-idx="3"] .eline').length,
          labs: [...document.querySelectorAll('[data-idx="3"] .rlab')].map(n => n.textContent.trim()),
        })""")
        log('내 사주 03 오행 5블록 + 영향 + 용신', anatomy['rows'] == 5
            and 'OVER' in anatomy['labs'] and 'UNDER' in anatomy['labs']
            and any('YONGSIN' in l for l in anatomy['labs']), str(anatomy['labs']))
        page.screenshot(path=str(OUT / '04-me-anatomy.png'))

        page.click('[data-act="tab"][data-tab="calendar"]')
        page.wait_for_timeout(900)
        hide_toast(page)
        log('달력 인디케이터 01 / 01', page.inner_text('#page-ind').strip() == '01 / 01', page.inner_text('#page-ind'))
        log('달력 31칸 표', page.evaluate("() => document.querySelectorAll('.feed .vday').length") == 31)
        log('달력 일진·지수·결정 신호', page.evaluate("() => Boolean(document.querySelector('[data-cal-score]') && document.querySelector('[data-cal-decision]'))"))

        page.click('[data-act="tab"][data-tab="chemi"]')
        page.wait_for_timeout(800)
        hide_toast(page)
        page.click('[data-act="add-sample"][data-key="coworker"]')
        page.wait_for_timeout(1700)
        hide_toast(page)
        page.wait_for_timeout(300)
        log('케미 피드 7쪽 · 01 / 07', page.locator('.feed .page').count() == 7 and page.inner_text('#page-ind').strip() == '01 / 07',
            f"{page.locator('.feed .page').count()}쪽 · {page.inner_text('#page-ind')}")
        log('케미 상단 좌측 목록 버튼', page.evaluate("() => { const b = document.querySelector('.topbar-brand .tback'); return b ? b.textContent.trim() : ''; }") == '목록')
        goto_page(page, 2)
        sit = page.evaluate("""() => ({
          tabs: [...document.querySelectorAll('[data-idx="2"] .sit button')].map(b => b.textContent.trim()),
          glyph: document.querySelector('[data-idx="2"] .vband-main')?.textContent.trim(),
          en: document.querySelector('[data-idx="2"] .ven')?.textContent.trim(),
          lines: document.querySelectorAll('[data-idx="2"] .rline').length,
        })""")
        log('케미 02 잘 맞는 것 + 상황 3종', sit['tabs'] == ['평소', '싸웠을 때', '친해지고 싶을 때'] and 'SYNC' in (sit['en'] or '') and sit['lines'] >= 3, f"{sit['glyph']} · {sit['tabs']}")
        page.screenshot(path=str(OUT / '05-chemi-match.png'))
        page.click('[data-act="situation"][data-key="fight"]')
        page.wait_for_timeout(800)
        log('상황 탭 동작(싸웠을 때)', page.evaluate("() => document.querySelector('[data-idx=\"2\"] .sit button.on')?.textContent.trim()") == '싸웠을 때')

        page.click('.topbar .tback')
        page.wait_for_timeout(800)
        hide_toast(page)
        log('목록 버튼 → 카탈로그 복귀', page.locator('.cgrid').count() == 1)

        log('콘솔·페이지 에러 0건', not errors, str(errors[:3]))
        ctx.close()
        b.close()

    passed = sum(1 for _, ok, _ in results if ok)
    print(f'\n{passed}/{len(results)} 통과')
    return 0 if passed == len(results) else 1


if __name__ == '__main__':
    raise SystemExit(run())
