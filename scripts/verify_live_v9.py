"""라이브(v9) 확인 + brief가 요구한 390×844 스크린샷
   https://fearofdata.github.io/chemi-talk/

   01-landing.png            메인 표지 사주케미 / SAJU CHEMI
   02-input-onboarding.png   생일·시간 직접 타이핑 입력 (빨간 1px 하이라이트)
   03-chemi-cover.png        01 케미 커버 (기본 궁합 + 오늘 케미 + 관계 주도권)
   04-chemi-origin-work.png  02 사주로 본 두 사람 [일할 때]
   05-chemi-origin-life.png  02 사주로 본 두 사람 [사석에서]
   06-chemi-today.png        03 오늘 둘의 케미 (매일 갱신)
   07-chemi-remedy.png       07 실전 처방 4종 (첫 마디 복사)
   08-today-cover.png        오늘 01 (한자 (임술) 발음·해석)
   09-me-pillars.png         내 사주 02 (원국표 한자 발음·해석)
   10-chemi-lens.png         06 서로를 보는 시선
"""
import os
import pathlib

_SYSLIBS = '/workspace/.local/syslibs/usr/lib/x86_64-linux-gnu'
if os.path.isdir(_SYSLIBS):
    os.environ['LD_LIBRARY_PATH'] = _SYSLIBS

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path('/workspace/work/saju-mbti/mvp')
OUT = ROOT / 'docs' / 'screenshots' / 'live-v9'
OUT.mkdir(parents=True, exist_ok=True)
URL = 'https://fearofdata.github.io/chemi-talk/'

TABS = ['오늘', '내 사주', '달력', '케미']
CHEMI_LABELS = ['케미 커버', '사주로 본 두 사람', '오늘 둘의 케미', '잘 맞는 것', '부딪히는 것', '서로를 보는 시선', '실전 처방']
results = []

HANJA_AUDIT = """() => {
  const bad = [];
  const isHan = (ch) => /[\\u3400-\\u4DBF\\u4E00-\\u9FFF]/.test(ch);
  const allHan = (t) => t && Array.from(t).every(isHan);
  document.querySelectorAll('.vglyph, .vband-main').forEach((el) => {
    const t = (el.textContent || '').trim();
    if (!allHan(t)) return;
    const box = el.closest('.visual-inner');
    const read = box?.querySelector('.hjread')?.textContent.trim() || '';
    const mean = box?.querySelector('.hjmean')?.textContent.trim() || '';
    if (!(read.startsWith('(') && read.length > 2 && mean)) bad.push(t + ':' + read + '/' + mean);
  });
  document.querySelectorAll('.ptd .pglyph').forEach((el) => {
    const cell = el.closest('.ptd');
    const read = cell?.querySelector('.phg')?.textContent.trim() || '';
    const mean = cell?.querySelector('.pmean')?.textContent.trim() || '';
    if (!(read.startsWith('(') && mean)) bad.push(el.textContent.trim() + ':' + read + '/' + mean);
  });
  return bad;
}"""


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
        ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
        page = ctx.new_page()
        errors = []
        page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(URL)
        page.wait_for_timeout(2200)

        version = page.evaluate("() => window.__chemi?.version")
        log('라이브 버전 9.0.0', version == '9.0.0', str(version))
        log('상단 브랜드 SAJU-CHEMI', page.inner_text('.topbar .brand').strip() == 'SAJU-CHEMI', page.inner_text('.topbar .brand'))

        # ── 메인 표지 ─────────────────────────────────────────
        land = page.evaluate("""() => ({
          h: document.querySelector('.land-h')?.textContent.trim(),
          en: document.querySelector('.land-en')?.textContent.trim(),
          hanja: document.querySelector('.land-hanja')?.textContent.trim(),
          read: document.querySelector('.landing .hjread')?.textContent.trim(),
          mean: document.querySelector('.landing .hjmean')?.textContent.trim(),
          start: document.querySelector('[data-act="start"]')?.textContent.trim() })""")
        log('메인 표지 사주케미 / SAJU CHEMI', land['h'] == '사주케미' and land['en'] == 'SAJU CHEMI' and land['start'] == '생일 넣고 시작하기', str(land))
        log('메인 한자 四柱 (사주) + 해석', land['hanja'] == '四柱' and land['read'] == '(사주)' and land['mean'] == '네 기둥', f"{land['read']} {land['mean']}")
        page.screenshot(path=str(OUT / '01-landing.png'))

        # ── 입력 (직접 타이핑) ────────────────────────────────
        page.click('[data-act="start"]')
        page.wait_for_timeout(800)
        log('시작하기 → 생일 입력', page.locator('#form-start').count() == 1)
        log('네이티브 날짜·시간 피커 0개', page.eval_on_selector_all('input', "els => els.filter(e => e.type === 'date' || e.type === 'time').length") == 0)
        page.fill('#me-name', '종구')
        page.type('#me-birth', '19870617', delay=25)
        log('생일 8자리 → 1987.06.17 자동 포맷', page.input_value('#me-birth') == '1987.06.17', page.input_value('#me-birth'))
        page.fill('#me-time', '0930')
        page.click('[data-act="ampm"][data-target="me"][data-value="PM"]')
        page.wait_for_timeout(200)
        page.click('[data-act="gender"][data-target="me"][data-value="M"]')
        page.screenshot(path=str(OUT / '02-input-onboarding.png'))
        page.click('#form-start button[type="submit"]')
        page.wait_for_timeout(2000)
        saved = page.evaluate("() => ({ birth: window.__chemi.app.state.me.birth, time: window.__chemi.app.state.me.time, tab: window.__chemi.feedTab() })")
        log('오후 0930 → 21:30 저장', saved['birth'] == '1987-06-17' and saved['time'] == '21:30' and saved['tab'] == 'today', str(saved))
        hide_toast(page)

        # ── 4탭 · 오늘 · 한자 ────────────────────────────────
        labels = page.eval_on_selector_all('.tabbar .tab', 'els => els.map(e => e.textContent.trim())')
        log('하단 4탭 (텍스트만)', labels == TABS, str(labels))
        log('오늘 인디케이터 01 / 06', page.inner_text('#page-ind').strip() == '01 / 06', page.inner_text('#page-ind'))
        page.screenshot(path=str(OUT / '08-today-cover.png'))
        han = page.evaluate("() => ({ read: document.querySelector('[data-idx=\"1\"] .hjread')?.textContent.trim(), mean: document.querySelector('[data-idx=\"1\"] .hjmean')?.textContent.trim() })")
        log('오늘 01 한자 (발음)·해석', bool(han['read'] and han['mean']), f"{han['read']} {han['mean']}")

        page.click('[data-act="tab"][data-tab="me"]')
        page.wait_for_timeout(900)
        hide_toast(page)
        goto_page(page, 2)
        pil = page.evaluate("""() => ({
          cells: document.querySelectorAll('[data-idx="2"] .pglyph').length,
          reads: [...document.querySelectorAll('[data-idx="2"] .ptd .phg')].map(n => n.textContent.trim()),
          means: [...document.querySelectorAll('[data-idx="2"] .pmean')].map(n => n.textContent.trim()) })""")
        log('원국표 8칸 한자 (발음)+해석', pil['cells'] == 8 and all(r.startswith('(') for r in pil['reads']) and len(pil['means']) == 8, f"{pil['reads'][:4]} · {pil['means'][:3]}")
        page.screenshot(path=str(OUT / '09-me-pillars.png'))

        page.click('[data-act="tab"][data-tab="chemi"]')
        page.wait_for_timeout(800)
        hide_toast(page)
        page.click('[data-act="add-sample"][data-key="coworker"]')
        page.wait_for_timeout(1800)
        hide_toast(page)
        cm = page.evaluate("() => ({ pages: document.querySelectorAll('.feed .page').length, ind: document.getElementById('page-ind').textContent.trim(), labels: [...document.querySelectorAll('.feed .page-kick .lab')].map(n => n.textContent.trim()) })")
        log('케미 7쪽 (v9 순서)', cm['pages'] == 7 and cm['ind'] == '01 / 07' and cm['labels'] == CHEMI_LABELS, str(cm['labels']))

        # 01 커버
        cover = page.evaluate("""() => ({
          score: document.querySelector('[data-idx="1"] .vcovscore')?.textContent.trim(),
          sub: document.querySelector('[data-idx="1"] .vsub')?.textContent.trim(),
          roles: [...document.querySelectorAll('[data-idx="1"] .pol-chip')].map(n => n.textContent.trim()),
          line: document.querySelector('[data-idx="1"] .pol-line')?.textContent.trim(),
          copy: document.querySelectorAll('[data-idx="1"] [data-act="copy-chemi"]').length })""")
        log('01 커버: 기본 궁합 + 오늘 케미 + 주도권 칩', bool(cover['score']) and '오늘 케미' in (cover['sub'] or '') and len(cover['roles']) == 2 and bool(cover['line']), f"{cover['score']} · {cover['sub']} · {cover['roles']}")
        page.click('[data-act="copy-chemi"]')
        page.wait_for_timeout(350)
        clip = page.evaluate("() => navigator.clipboard.readText()")
        log('01 커버: 복사 → 요약 + 초대 링크', 'invite=' in clip and '케미' in clip, clip.replace('\n', ' / ')[:60])
        hide_toast(page)
        page.screenshot(path=str(OUT / '03-chemi-cover.png'))

        # 02 사주로 본 두 사람
        goto_page(page, 2)
        o = page.evaluate("""() => ({
          en: document.querySelector('[data-idx="2"] .ven')?.textContent.trim(),
          labs: [...document.querySelectorAll('[data-idx="2"] .rlab')].map(n => n.textContent.trim()),
          tabs: [...document.querySelectorAll('[data-idx="2"] .mtabs button')].map(n => n.textContent.trim()),
          lines: [...document.querySelectorAll('[data-idx="2"] .rline')].map(n => n.textContent.trim()) })""")
        log('02 기운 관계 + 맞는 자리 + 모드 탭', o['labs'][:3] == ['HOW WE MEET · 기운 관계', 'FIT · 어떻게 맞는가', 'MODE · 어떻게 다른가'] and o['tabs'] == ['일할 때', '사석에서'], str(o['labs']))
        page.screenshot(path=str(OUT / '04-chemi-origin-work.png'))
        page.click('[data-act="pair-mode"][data-key="life"]')
        page.wait_for_timeout(800)
        life = page.evaluate("""() => ({ on: document.querySelector('[data-idx="2"] .mtabs button.on')?.textContent.trim(),
          lines: [...document.querySelectorAll('[data-idx="2"] .rline')].map(n => n.textContent.trim()), idx: document.querySelector('.page.is-active')?.dataset.idx })""")
        log('02 사석에서 탭 → 감정·티키타카·편해지는 법', life['on'] == '사석에서' and len(life['lines']) >= 6 and life['idx'] == '2', f"{life['on']} · {len(life['lines'])}줄")
        page.screenshot(path=str(OUT / '05-chemi-origin-life.png'))
        page.click('[data-act="pair-mode"][data-key="work"]')
        page.wait_for_timeout(500)

        # 03 오늘 둘의 케미
        goto_page(page, 3)
        t = page.evaluate("""() => ({
          bg: getComputedStyle(document.querySelector('[data-idx="3"]')).backgroundColor,
          num: document.querySelector('[data-idx="3"] .vnum')?.textContent.trim(),
          labs: [...document.querySelectorAll('[data-idx="3"] .rlab')].map(n => n.textContent.trim()),
          lines: [...document.querySelectorAll('[data-idx="3"] .rline')].map(n => n.textContent.trim()),
          hj: document.querySelector('[data-idx="3"] .hjread')?.textContent.trim() })""")
        score = page.evaluate("() => window.__chemi.app.pair.todayScore")
        log('03 오늘 둘의 케미 (검은 지면 · 오늘 점수)', t['bg'] == 'rgb(20, 19, 16)' and (t['num'] or '').replace('점', '') == str(score), f"{t['bg']} · {t['num']}")
        log('03 상대 오늘·둘 사이·대화 주제·골든타임', t['labs'] == ['THEIR DAY · 상대의 오늘', 'BETWEEN · 오늘 둘 사이', 'TALK · 오늘의 대화 주제', 'HOURS · 골든타임과 자리'] and any('오늘 기운은' in x for x in t['lines']), str(t['labs']))
        log('03 일진 한자 (발음)', bool(t['hj']), t['hj'])
        page.screenshot(path=str(OUT / '06-chemi-today.png'))

        # 06 서로를 보는 시선
        goto_page(page, 6)
        lens = page.evaluate("() => ({ en: document.querySelector('[data-idx=\"6\"] .ven')?.textContent.trim(), labs: [...document.querySelectorAll('[data-idx=\"6\"] .rlab')].map(n => n.textContent.trim()) })")
        log('06 서로를 보는 시선 (내 렌즈 × 상대 렌즈)', 'BOTH LENSES' in (lens['en'] or '') and lens['labs'][0].startswith('MY LENS') and any('THEIR LENS' in x for x in lens['labs']), str(lens['labs']))
        page.screenshot(path=str(OUT / '10-chemi-lens.png'))

        # 07 실전 처방 4종
        goto_page(page, 7)
        rem = page.evaluate("""() => ({
          en: document.querySelector('[data-idx="7"] .ven')?.textContent.trim(),
          items: [...document.querySelectorAll('[data-idx="7"] .aitem-k')].map(n => n.textContent.trim()),
          phrase: document.querySelector('[data-idx="7"] .say p')?.textContent.trim(),
          copy: document.querySelectorAll('[data-idx="7"] [data-act="copy-first"]').length })""")
        log('07 실전 처방 4종', 'FOUR MOVES' in (rem['en'] or '') and len(rem['items']) == 4 and rem['copy'] == 1, str(rem['items']))
        page.click('[data-act="copy-first"]')
        page.wait_for_timeout(350)
        first = page.evaluate("() => navigator.clipboard.readText()")
        toast = page.evaluate("() => document.getElementById('toast')?.textContent || ''")
        log('07 첫 마디 복사 → 클립보드 + 토스트', first == rem['phrase'] and toast == '첫 마디를 복사했어요', f"{first[:20]} · {toast}")
        hide_toast(page)
        page.screenshot(path=str(OUT / '07-chemi-remedy.png'))

        # ── 한자 전 지면 점검 ────────────────────────────────
        bad = []
        for key in ['today', 'me', 'calendar']:
            page.click(f'[data-act="tab"][data-tab="{key}"]')
            page.wait_for_timeout(700)
            hide_toast(page)
            hit = page.evaluate(HANJA_AUDIT)
            if hit:
                bad.extend([f'{key}:{h}' for h in hit])
        page.click('[data-act="tab"][data-tab="chemi"]')
        page.wait_for_timeout(700)
        page.click('.citem:not(.add)')
        page.wait_for_timeout(1200)
        hit = page.evaluate(HANJA_AUDIT)
        if hit:
            bad.extend([f'chemi:{h}' for h in hit])
        log('모든 지면 한자 아래 (발음)+해석 0건 누락', not bad, str(bad[:5]))

        log('콘솔·페이지 에러 0건', not errors, str(errors[:3]))
        ctx.close()
        b.close()

    passed = sum(1 for _, ok, _ in results if ok)
    print(f'\n{passed}/{len(results)} 통과')
    return 0 if passed == len(results) else 1


if __name__ == '__main__':
    raise SystemExit(run())
