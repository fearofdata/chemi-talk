/**
 * 벤토 지면 (v11.7) — 오늘 · 내 사주 · 케미 · 달력 · 내 사람들
 *
 * 원칙
 *  · 첫 화면(위 한 화면)은 카드 그리드 하나 — 스크롤 없이도 그날의 결론이 다 보인다.
 *  · 그 아래로 스크롤을 내리면 그 탭의 나머지 콘텐츠가 같은 벤토 카드(24px·10px)로 이어진다.
 *  · 카드를 누르면 그 카드의 자세한 칸으로 내려간다(보조 동작) — 콘텐츠는 누르지 않아도 다 읽힌다.
 *  · 로직·데이터·계산은 core/ 그대로 쓴다 — 여기서는 껍데기만 벤토로 바꾼다.
 */
import { pick, talkOf } from '../core/scoring.js';
import { ELEMENT_LABEL } from '../core/saju.js';
import { CALM, DAY_CHECK } from '../content/trust.js';
import { DAY_DO, DAY_AVOID } from '../content/calendar.js';
import { SITUATIONS } from '../content/archetype.js';
import { SAMPLE_PEOPLE } from '../content/samples.js';
import {
  topbar, tabbar, clip, clip2, safe, vPillars, vBars, legendHtml, monthGrid,
} from './feed.js';
import { pairView, renderHome, RELATIONS } from './views.js';
import { evidenceRows } from './evidence.js';
import * as d from './dom.js';

const es = (t) => d.esc(safe(t));
const elLabel = (e) => ELEMENT_LABEL[e] || e || '';
const decMark = (code) => ({ O: '○', X: '×', '△': '△' }[code] || code || '');

/* 오행 색면 — 두 겹 그라데이션. 흰 글자가 안전하게 읽히는 채도로만 쓴다 */
const EL_FACE = {
  목: ['#4e8f5b', '#2f6040'],
  화: ['#d9482f', '#9e2c1c'],
  토: ['#b8862e', '#87601a'],
  금: ['#8a9099', '#5b626b'],
  수: ['#3a5c86', '#22395a'],
};
const faceVars = (el) => {
  const f = EL_FACE[el] || EL_FACE.수;
  return `--c1:${f[0]};--c2:${f[1]}`;
};

/* ── 조각 ───────────────────────────────────────────────── */

const ROWS = (items) => {
  const list = (items || []).filter((x) => x && x.v);
  if (!list.length) return '';
  return `<div class="bn-rows">${list.map((x) => `<div class="bn-row"><span class="bn-rk">${es(x.k)}</span><span class="bn-rv">${es(x.v)}</span></div>`).join('')}</div>`;
};
const PARA = (t) => (t ? `<p class="bn-p">${es(t)}</p>` : '');
const BTN = (label, act, extra = '') => `<button type="button" class="bn-btn" data-act="${act}" ${extra}>${es(label)}</button>`;
const DH = (t) => (t ? `<p class="bn-dh">${es(t)}</p>` : '');
const LIST = (items) => {
  const list = (items || []).filter(Boolean);
  if (!list.length) return '';
  return `<ul class="bn-list">${list.map((x) => `<li>${es(x)}</li>`).join('')}</ul>`;
};
const TAGS = (items) => {
  const list = (items || []).filter((x) => x && x.v);
  if (!list.length) return '';
  return `<div class="bn-tags"><span class="bn-tag">${list.map((x) => `${es(x.k)} ${es(x.v)}`).join(' · ')}</span></div>`;
};

/** 글 한 덩이 — 제목 + 본문 (섹션 안에서만 쓴다) */
const BLOCK = (title, inner) => (inner
  ? `<div class="bn-block">${title ? `<p class="bn-block-k">${es(title)}</p>` : ''}${inner}</div>`
  : '');

/** 카드 한 장 — area(그리드 자리) · tone(색) · label(라벨) · big(큰 글) · sub(한 줄) */
function card({ area, key, tone, label, mid = '', big = '', sub = '', style = '', cls = '', glyph = 'plus', aria = '' }) {
  return `<button type="button" class="bn-card ${tone} ${cls}" style="grid-area:${area};${style}" data-act="bento" data-bento="${key}" aria-controls="bn-s-${key}"${aria ? ` aria-label="${d.esc(aria)}"` : ''}>
    <span class="bn-k">${es(label)}</span>
    ${mid ? `<span class="bn-mid">${es(mid)}</span>` : ''}
    ${big ? `<span class="bn-big">${big}</span>` : ''}
    ${sub ? `<span class="bn-s">${es(sub)}</span>` : ''}
    <span class="bn-tap ${glyph === 'arrow' ? 'arrow' : 'plus'}" aria-hidden="true">${glyph === 'arrow' ? '↗' : '＋'}</span>
  </button>`;
}

/** 아래로 이어지는 콘텐츠 카드 한 장 — 늘 보이고, 카드를 누르면 여기로 내려온다 */
function section(key, no, label, title, bodyHtml) {
  return `<section class="bn-sec" id="bn-s-${key}" data-bento-sec="${key}">
    <div class="bn-sec-h">
      <p class="bn-sec-k" id="bn-sk-${key}"><i>${no}</i>${es(label)}</p>
      <button type="button" class="bn-sec-up" data-act="bento-top" aria-label="위로">↑</button>
    </div>
    ${title ? `<p class="bn-sec-t" aria-labelledby="bn-sk-${key}">${es(title)}</p>` : ''}
    <div class="bn-sec-b">${bodyHtml}</div>
  </section>`;
}

/** 사주 근거 — 시트와 같은 값으로 섹션 한 장 */
function whySection(app, no, key) {
  const { lead, rows, basis } = evidenceRows(app, key);
  return section('why', no, '사주 근거', '왜 이렇게 나왔나요',
    PARA(lead)
    + ROWS(rows)
    + `<p class="bn-note">계산 기준 — ${es(basis)}. 사건을 예언하지 않고, 오늘 어떻게 쓰면 좋을지만 봅니다.</p>`);
}

/** 오늘 체크리스트 — 눌러서 체크 (다시 그려도 자리 유지) */
function checklist(app, checks) {
  if (!checks.length) return '';
  return `<div class="bn-checks" data-hub-checklist>
    ${checks.map((c) => {
    const on = Boolean(app.checks?.[c.id]);
    return `<button type="button" class="chk ${on ? 'on' : ''}" data-act="check-item" data-check="${c.id}" aria-pressed="${on ? 'true' : 'false'}"><span class="box" aria-hidden="true"></span><span class="tx">${es(c.text)}</span></button>`;
  }).join('')}
  </div>`;
}

function pageShell(app, tab, { title, sub, chips = '' }, gridCls, cards, sections, openKey) {
  return `${topbar(app, { meta: false })}
  <main class="bento" data-bento-page="${tab}" data-open="${d.esc(openKey || '')}">
    <div class="bn-head">
      <div class="bn-head-l">
        <h1 class="bn-h1">${es(title)}</h1>
        <p class="bn-sub">${es(sub)}</p>
      </div>
      ${chips ? `<div class="bn-chips">${chips}</div>` : ''}
    </div>
    <div class="bn-grid ${gridCls}">
      ${cards}
    </div>
    <div class="bn-sections">${sections}</div>
  </main>
  ${tabbar(tab)}`;
}

const CHIP = (label, act, extra = '') => `<button type="button" class="bn-chip" data-act="${act}" ${extra}>${es(label)}</button>`;

/* ── 오늘 ───────────────────────────────────────────────── */

export function renderTodayBento(app) {
  const h = app.todayHub;
  const sd = app.sajuDetail;
  const w = app.dailyWellbeing;
  if (!app.me || !h || !sd) return renderHome(app);

  const dcs = h.summary.decision || {};
  const item = (c, k) => (h.chapters || []).find((x) => x.key === c)?.items?.find((i) => i.key === k) || {};
  const timeRows = (item('day', 'time').rows || []).map((r) => ({ k: r.k, v: r.v }));
  /* 항목은 body 한 줄이거나 rows 여러 줄이다 — 카드에도 상세에도 같은 값이 오게 한 곳에서 뽑는다 */
  const line = (it) => it.body || (it.rows || []).map((r) => `${r.k} ${r.v}`).join(' · ') || '';
  /* 카드 한 줄은 첫 문장만 — 잘린 말줄임표가 카드에 남지 않게 */
  const firstLine = (t) => { const s = String(t || '').trim(); const m = s.match(/^[^.!?]*[.!?]/); return m ? m[0] : s; };
  const checks = item('night', 'checks').checks || [];
  const el = app.today.stemElement || sd.dayElement || '수';
  const focus = item('work', 'focus');
  const peopleMatch = item('people', 'people-match');
  const week = item('day', 'week');
  const words = item('people', 'words');
  const talk = item('people', 'talk');
  const handle = item('people', 'handle');
  const tomorrow = item('day', 'tomorrow');

  const cards = [
    card({
      area: 'score',
      key: 'score',
      tone: 'c-lime',
      label: '오늘 점수',
      mid: clip2(h.summary.line, 58),
      big: `<b data-count="${h.score}">${h.score}</b><i>점</i>`,
      sub: `${h.tierWord} · ${h.iljinLabel}`,
      cls: 'tall',
    }),
    card({
      area: 'one',
      key: 'one',
      tone: 'c-lav',
      label: '오늘 한 줄',
      big: `<span class="bn-q">${es(clip2(h.summary.headline, 90) || h.summary.line)}</span>`,
      sub: `${decMark(dcs.code)} ${dcs.label}`,
    }),
    card({
      area: 'act',
      key: 'act',
      tone: 'c-ink',
      label: '바로 할 것',
      big: `<span class="bn-q">${es(h.summary.move)}</span>`,
      sub: '하나만 하면 돼요',
    }),
    card({
      area: 'energy',
      key: 'energy',
      tone: 'c-el',
      style: faceVars(el),
      label: '오늘 기운',
      big: `<span class="bn-face">${es(elLabel(el))} 기운</span>`,
      sub: firstLine(line(week)),
    }),
    w
      ? card({
        area: 'body',
        key: 'body',
        tone: 'c-tint',
        label: '오늘 몸',
        big: `<span class="bn-face">${es(w.label)} 체질</span>`,
        sub: clip(w.today?.condition?.line, 30),
      })
      : card({
        area: 'body',
        key: 'body',
        tone: 'c-white',
        label: '오늘 몸',
        big: '<span class="bn-face">체질 보기</span>',
        sub: '시간을 넣으면 더 맞춰져요',
        glyph: 'arrow',
      }),
    card({
      area: 'amulet',
      key: 'amulet',
      tone: 'c-white',
      label: '한 줄 부적',
      big: `<span class="bn-q">${es(h.amulet)}</span>`,
      sub: '오늘 이 한 줄만',
      glyph: 'arrow',
    }),
  ].join('');

  const peopleLinks = (peopleMatch.links || []).length
    ? `<div class="bn-ppl">${peopleMatch.links.map((l) => `<button type="button" class="bn-ppl-i ${l.role}" data-act="open-person" data-id="${d.esc(l.id)}"><b>${es(l.name)}</b><span>${l.score}점 · ${es(l.line)}</span></button>`).join('')}</div>`
    : (peopleMatch.empty ? `<p class="bn-note">${es(peopleMatch.empty)}</p>` : '');

  const bite = item('night', 'bite');
  const sections = [
    section('score', '01', '오늘 점수', `${h.score}점 · ${h.tierWord}`,
      PARA(`오늘 지수는 내 원국과 오늘 날짜가 만나는 방식으로 계산했어요. ${h.tierWord} 쪽으로 기운 날이에요.`)
      + ROWS([
        { k: '일진', v: `${h.iljinLabel} · ${h.elementLabel}` },
        { k: '결정', v: `${decMark(dcs.code)} ${dcs.label}` },
        { k: '골든타임', v: h.golden },
      ])
      + PARA(dcs.why)
      + `<p class="bn-note">${es(CALM.score)}</p>`
      + `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="today-1"')}${BTN('처방 전체 보기', 'open-prescription')}</div>`),

    section('one', '02', '오늘 시간대별 흐름', '오전 · 오후 · 밤으로 보는 오늘',
      ROWS(timeRows)
      + BLOCK('이번 주에서 오늘', PARA(week.body))
      + BLOCK('제일 잘 풀리는 시간', (item('day', 'golden').chip ? `<p class="bn-block-v">${es(item('day', 'golden').chip)}</p>` : '') + PARA(item('day', 'golden').body))
      + BLOCK('내일은 미리 보면', (tomorrow.chip ? `<p class="bn-block-v">${es(tomorrow.chip)}</p>` : '') + PARA(tomorrow.body))
      + `<div class="bn-act">${BTN('오늘 카드 저장', 'open-today-share')}</div>`),

    section('act', '03', '오늘 행동 가이드', h.summary.move,
      PARA('오늘은 이 한 가지만 하면 돼요. 나머지는 내일로 넘겨도 돼요.')
      + BLOCK('피할 실수', PARA(h.summary.mistake))
      + BLOCK('일 · 결정 타이밍', PARA(item('work', 'worktime').body))
      + BLOCK('지갑 조심할 순간', PARA(item('work', 'money').body))
      + BLOCK('집중 잘 되는 자리', PARA(focus.body))
      + BLOCK('딴길 새는 포인트', PARA(item('work', 'distract').body))
      + BLOCK(`오늘 해치울 작은 것 ${checks.length}개`, checklist(app, checks))
      + `<div class="bn-act">${BTN('처방 전체 보기', 'open-prescription')}${BTN('사주 근거', 'open-why', 'data-why="today-3"')}</div>`),

    section('energy', '04', '사람 만날 때', '오늘 누구와 잘 붙고 누구와 어긋나는지',
      BLOCK('오늘 잘 먹히는 톡 말투', PARA(talk.body))
      + BLOCK('잘 붙는 사람 · 피할 사람', PARA(peopleMatch.body) + peopleLinks)
      + BLOCK('끌리는 사람 vs 도움 되는 사람', ROWS(item('people', 'attract').rows))
      + BLOCK('누가 건드려도 넘기는 법', PARA(handle.body))
      + BLOCK('입 밖에 내지 말 말', PARA(words.body))
      + BLOCK('겉과 속이 다른 이유', PARA(item('people', 'gap').body))
      + `<div class="bn-act">${BTN('케미 보기', 'go-chemi')}${BTN('사주 근거', 'open-why', 'data-why="today-3"')}</div>`),

    section('body', '05', '오늘 몸 · 음식 · 색 · 방위', w ? `${w.label} 체질 · ${w.today?.condition?.label || '오늘 컨디션'}` : '출생시간을 넣으면 더 맞춰져요',
      w
        ? PARA(w.body)
          + ROWS([
            ...(w.meals || []).slice(0, 3).map((m) => ({ k: m.when, v: m.menu })),
            { k: '입에', v: w.eat },
            { k: '움직임', v: w.workout || (w.activity || [])[0] },
            { k: '잠', v: w.sleep },
            { k: '덜어낼 것', v: (w.avoid || []).join(' · ') },
            { k: '오늘 컨디션', v: w.today?.condition?.line },
          ])
          + BLOCK('오늘 챙길 색 · 방위 · 자리', TAGS(bite.chips))
          + BLOCK('기분 풀리는 한 입', PARA(bite.body))
          + `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="today-4"')}</div>`
        : PARA('출생시간까지 넣으면 오늘 몸의 리듬을 더 맞춰 드려요.')
          + `<div class="bn-act">${BTN('출생시간 넣기', 'edit-me-time')}</div>`),

    section('amulet', '06', '한 줄 부적', h.amulet,
      PARA('오늘 이 한 줄을 하루 한 번 떠올려 보세요. 그걸로 충분해요.')
      + BLOCK('오늘 비울 것 하나', PARA(item('night', 'empty').body))
      + BLOCK('은근히 들어오는 기회', PARA(item('night', 'chance').body))
      + BLOCK('잠들기 전에 털고 갈 생각', PARA(item('night', 'night').body))
      + `<div class="bn-act">${BTN('오늘 카드 저장', 'open-today-share')}${BTN('사주 근거', 'open-why', 'data-why="today-5"')}</div>`),

    whySection(app, '07', 'today-1'),
  ].join('');

  return pageShell(
    app,
    'today',
    { title: '오늘의 사주', sub: `${h.dateLabel} · ${h.iljinLabel}`, chips: CHIP('내 사주', 'go-me') + CHIP('처방', 'open-prescription') },
    'g-today',
    cards,
    sections,
    app.ui.bentoOpen?.today,
  );
}

/* ── 내 사주 ─────────────────────────────────────────────── */

const PILL_ORDER = ['year', 'month', 'day', 'hour'];

export function renderMeBento(app) {
  const sd = app.sajuDetail;
  const r = app.self;
  if (!app.me || !sd || !r) return renderHome(app);

  const day = sd.pillars.find((p) => p.isDay) || {};
  const byKey = Object.fromEntries(sd.pillars.map((p) => [p.key, p]));
  const pills = PILL_ORDER.map((k) => {
    const p = byKey[k];
    if (!p) return '<span class="bn-pil is-empty"><b>?</b><i>시</i></span>';
    return `<span class="bn-pil ${k === 'day' ? 'is-day' : ''}"><b>${es(p.stemHanja)}${es(p.branchHanja)}</b><i>${es(p.label.replace('주', ''))}</i></span>`;
  }).join('');
  const areas = Object.fromEntries((sd.areas || []).map((a) => [a.key, a]));
  const cur = sd.daeun?.current;
  const next = sd.daeun?.next;
  const year = sd.year || {};
  const month = sd.month || {};
  const story = sd.story?.pillars || [];

  const cards = [
    card({
      area: 'pillars',
      key: 'pillars',
      tone: 'c-el',
      style: faceVars(sd.dayElement),
      label: '사주 네 기둥',
      mid: sd.geukguk.plain,
      big: `<span class="bn-pils">${pills}</span>`,
      sub: `${day.stem || ''}${day.branch || ''} 일주 · ${sd.geukguk.name}`,
      cls: 'wide',
    }),
    card({
      area: 'score',
      key: 'score',
      tone: 'c-lime',
      label: '기질 점수',
      big: `<b data-count="${sd.strength.score ?? 50}">${sd.strength.score ?? 50}</b><i>점</i>`,
      sub: sd.strength.plain,
    }),
    card({
      area: 'nature',
      key: 'nature',
      tone: 'c-lav',
      label: '핵심 성향',
      big: `<span class="bn-q">${es(r.character.nickname)}</span>`,
      sub: r.character.tag,
    }),
    card({
      area: 'strong',
      key: 'strong',
      tone: 'c-ink',
      label: '강점 · 먹히는 자리',
      big: `<span class="bn-q">${es(areas.work?.head || sd.geukguk.plain)}</span>`,
      sub: `맞는 일 · ${(sd.geukguk.fit || '').split(' · ')[0]}`,
    }),
    card({
      area: 'weak',
      key: 'weak',
      tone: 'c-el',
      style: faceVars(sd.weak.e),
      label: '약점 · 조심할 점',
      big: `<span class="bn-q">${es(sd.weak.text)}</span>`,
      sub: (sd.weak.fills || []).slice(0, 2).join(' · '),
    }),
    card({
      area: 'flow',
      key: 'flow',
      tone: 'c-white',
      label: '올해 · 흐름',
      big: `<span class="bn-q">${es(year.label || '올해 흐름')}</span>`,
      sub: clip(year.head, 30),
      glyph: 'arrow',
    }),
  ].join('');

  const pillarBlocks = PILL_ORDER.map((k) => {
    const p = story.find((x) => x.key === k);
    if (!p) return '';
    return BLOCK(
      `${p.label}${p.field ? ` · ${p.field}` : ''}${p.stage ? ` · ${p.stage}` : ''}`,
      `<p class="bn-block-v">${es(p.headline)}</p>`
      + PARA(p.body)
      + (p.hidden ? `<p class="bn-note">${es(p.hidden)}</p>` : '')
      + (p.stagePlain ? `<p class="bn-note">${es(p.stagePlain)}</p>` : ''),
    );
  }).join('');

  const areaBlocks = ['work', 'money', 'love', 'people'].map((k) => {
    const a = areas[k];
    if (!a) return '';
    return BLOCK(a.title, `<p class="bn-block-v">${es(a.head)}</p>` + PARA(a.body) + (a.tip ? `<p class="bn-note">${es(a.tip)}</p>` : ''));
  }).join('');

  const sections = [
    section('pillars', '01', '사주 네 기둥', sd.hasHour ? '연 · 월 · 일 · 시 네 자리' : '시간을 몰라 세 자리로 봤어요',
      PARA('빨간 칸이 나를 뜻하는 일주예요. 자리마다 다른 얼굴이 나와요.')
      + `<div class="bn-visual">${vPillars(sd.pillars, sd.hasHour)}</div>`
      + ROWS(PILL_ORDER.map((k) => {
        const p = byKey[k];
        return p ? { k: p.label, v: `${p.stem}${p.branch} · ${elLabel(p.stemElement)} · ${elLabel(p.branchElement)}` } : { k: '시주', v: '출생시간을 넣으면 채워져요' };
      }))
      + pillarBlocks
      + `<div class="bn-act">${BTN('기둥 자세히', 'ilju-detail')}${BTN('사주 근거', 'open-why', 'data-why="me-2"')}</div>`),

    section('score', '02', '기질 점수 · 오행 분포', sd.strength.plain,
      PARA(sd.strength.desc)
      + `<div class="bn-visual">${vBars({ bars: sd.bars })}</div>`
      + ROWS([
        { k: '넘치는 기운', v: `${sd.strong.label} — ${sd.strong.text}` },
        { k: '비어 있는 기운', v: `${sd.weak.label} — ${sd.weak.text}` },
        { k: '강약', v: `${sd.strength.label || sd.strength.plain}${sd.strength.score != null ? ` · ${sd.strength.score}점` : ''}` },
        { k: '격', v: `${sd.geukguk.name} — ${sd.geukguk.plain}` },
        sd.yongsin?.element ? { k: '살리는 기운', v: `${elLabel(sd.yongsin.element)} — ${sd.yongsin.why || ''}` } : null,
      ])
      + (sd.strong.life ? BLOCK('넘칠 때', PARA(sd.strong.life)) : '')
      + `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="me-4"')}</div>`),

    section('nature', '03', '핵심 성향', r.character.nickname,
      PARA(r.innate)
      + PARA(r.character.fact)
      + ROWS([
        { k: '일주', v: `${day.stem || ''}${day.branch || ''} — ${clip(sd.panels?.day?.rows?.[0]?.read || sd.dayPoint, 60)}` },
        { k: '겉과 속', v: clip((story.find((x) => x.key === 'day') || {}).hidden || '', 60) },
        { k: '네 기둥 한 줄', v: sd.story?.summary?.headline || '' },
      ])
      + LIST(sd.story?.summary?.paragraphs || [])
      + `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="me-1"')}</div>`),

    section('strong', '04', '강점 · 먹히는 자리', `${sd.geukguk.name} · ${sd.geukguk.plain}`,
      PARA(sd.geukguk.desc)
      + ROWS([
        { k: '맞는 일', v: sd.geukguk.fit },
        { k: '일할 때', v: areas.work?.tip },
        { k: '돈 쓸 때', v: areas.money?.tip },
        { k: '사람 사이', v: areas.people?.tip },
      ])
      + areaBlocks
      + `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="me-5"')}</div>`),

    section('weak', '05', '약점 · 조심할 점', `비어 있는 ${sd.weak.label} 기운을 채우면 편해져요`,
      PARA('그 자리가 흐려질 때 이런 일이 생겨요.')
      + ROWS([
        { k: '컨디션', v: sd.weak.life?.condition },
        { k: '사람 사이', v: sd.weak.life?.relation },
        { k: '일할 때', v: sd.weak.life?.work },
        { k: '채우는 법', v: (sd.weak.fills || []).join(' · ') },
        { k: '겹쳐 비는 자리', v: (sd.weak.also || []).join(' · ') },
      ])
      + `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="me-6"')}</div>`),

    section('flow', '06', '올해 흐름 · 대운', cur ? `${cur.ganzhi} · ${cur.stemGod}` : (year.label || '올해 흐름'),
      PARA(cur?.tip || year.head)
      + ROWS([
        { k: '지금 10년', v: cur ? `${cur.ganzhi} · ${cur.stemGod} · ${cur.startAge}–${cur.endAge}살` : '' },
        { k: '올해', v: `${year.label || ''} ${year.pillar || ''} ${year.stemGod || ''}`.trim() },
        { k: '이달', v: `${month.label || ''} ${month.pillar || ''} ${month.stemGod || ''}`.trim() },
        { k: '다음 10년', v: next ? `${next.ganzhi} · ${next.stemGod} · ${next.startAge}살부터` : '' },
      ])
      + BLOCK('올해', PARA(year.body) + (year.chance ? `<p class="bn-note">기회 — ${es(year.chance)}</p>` : '') + (year.caution ? `<p class="bn-note">조심할 것 — ${es(year.caution)}</p>` : ''))
      + BLOCK('이달', PARA(month.body) + (month.branchLine ? `<p class="bn-note">${es(month.branchLine)}</p>` : ''))
      + BLOCK('10년 대운', (sd.daeun?.list || []).slice(0, 4).map((x) => `<div class="bn-row"><span class="bn-rk">${x.startAge}–${x.endAge}살</span><span class="bn-rv">${es(x.ganzhi)} · ${es(x.stemGod)}${x.tip ? ` — ${es(x.tip)}` : ''}</span></div>`).join(''))
      + `<div class="bn-act">${BTN('내 사주 카드 저장', 'open-self-share')}${BTN('사주 근거', 'open-why', 'data-why="me-7"')}</div>`),

    whySection(app, '07', 'me-2'),
  ].join('');

  return pageShell(
    app,
    'me',
    { title: '내 사주', sub: `${app.state.me.name} · ${d.birthLabel(app.state.me)}`, chips: CHIP('오늘', 'go-today') + CHIP('케미', 'go-chemi') },
    'g-me',
    cards,
    sections,
    app.ui.bentoOpen?.me,
  );
}

/* ── 케미 ───────────────────────────────────────────────── */

export function renderChemiBento(app) {
  const v = pairView(app);
  const {
    pair, a, b, rel, meta, sit, voice, fightPoint, point, bans, cheats, together,
    fightBans, fightCheats, fightAfter, closerPoint, closerCheats, roleLine, origin, meet,
    golden, mode, day, rem, praiseLine,
  } = v;
  const situations = meta.situations || SITUATIONS;
  const sitLabel = situations.find((s) => s.key === sit)?.label || '';

  /* 두 사람 문구가 이름만 다르고 같으면 한 줄로 — 같은 말 두 번 쓰지 않는다 */
  const strip = (t, name) => String(t || '').split(name).join('').replace(/^\s*쪽은\s*/, '').trim();
  const workPlain = strip(origin.work.a, a.name);
  const lifePlain = strip(origin.life.a, a.name);
  const sameWork = Boolean(workPlain) && workPlain === strip(origin.work.b, b.name);
  const sameLife = Boolean(lifePlain) && lifePlain === strip(origin.life.b, b.name);

  const elA = a.dayElement;
  const elB = b.dayElement;
  const fA = EL_FACE[elA] || EL_FACE.수;
  const fB = EL_FACE[elB] || EL_FACE.수;

  const cards = [
    card({
      area: 'alias',
      key: 'alias',
      tone: 'c-duo',
      style: `--c1:${fA[0]};--c2:${fB[0]};--d1:${fA[1]};--d2:${fB[1]}`,
      label: meta.kicker,
      mid: voice.tag,
      big: `<span class="bn-nick">${es(voice.nickname)}</span>
        <span class="bn-tags on-face"><span class="bn-tag">나 · ${es(elLabel(elA))}</span><span class="bn-tag">${es(b.name)} · ${es(elLabel(elB))}</span></span>`,
      sub: `오늘 둘 케미 ${pair.todayScore}점`,
      cls: 'tall',
    }),
    card({
      area: 'index',
      key: 'index',
      tone: 'c-lime',
      label: '케미 지수',
      big: `<b data-count="${pair.score}">${pair.score}</b><i>점</i>`,
      sub: pair.band.label,
    }),
    card({
      area: 'topic',
      key: 'topic',
      tone: 'c-lav',
      label: '오늘의 대화 주제',
      big: `<span class="bn-q">${es(clip(day.talk.topic, 40))}</span>`,
      sub: golden ? `골든타임 ${golden}` : clip(day.talk.place, 26),
    }),
    card({
      area: 'fit',
      key: 'fit',
      tone: 'c-ink',
      label: '잘 맞는 것',
      big: `<span class="bn-q">${es(point)}</span>`,
      sub: together,
    }),
    card({
      area: 'clash',
      key: 'clash',
      tone: 'c-el',
      style: faceVars(elB),
      label: '부딪히는 것',
      big: `<span class="bn-q">${es(fightPoint)}</span>`,
      sub: `일지 ${pair.branchRelation} · 조율법 있어요`,
    }),
    card({
      area: 'closer',
      key: 'closer',
      tone: 'c-white',
      label: '친해지는 법',
      big: `<span class="bn-q">${es(closerCheats[0] || closerPoint)}</span>`,
      sub: '오늘 바로 쓸 한마디',
      glyph: 'arrow',
    }),
  ].join('');

  /* 상황별 대화 팁 — 평소·싸웠을 때·친해지고 싶을 때를 한 번에 다 보여준다 */
  const talkBlocks = SITUATIONS.map((s) => {
    const t = talkOf(pair, s.key);
    return BLOCK(s.label,
      PARA(t.point)
      + ROWS([
        { k: '이렇게 말하면 통해요', v: t.cheats[0] },
        { k: '한 번 더', v: t.cheats[1] },
        { k: '오늘은 아껴둘 말', v: t.bans[0] },
        { k: '같이 해볼 것', v: t.doTogether || t.fightTogether },
      ]));
  }).join('');

  /* 실전 처방 네 가지 */
  const rxItems = [
    { k: '지뢰', v: (rem.mines || [])[0], s: '이 말은 오늘 특히 세게 박혀요' },
    { k: '첫 마디', v: rem.opener, s: '이 한 줄로 말을 걸어 보세요', copy: true },
    { k: '기분 풀리는 한 방', v: praiseLine, s: '기분이 상했을 때 쓰는 말' },
    { k: '오늘 어울리는 자리', v: rem.place, s: '이 자리에서 만나면 편해요' },
  ].filter((x) => x.v);
  const rxHtml = `<div class="bn-rx">${rxItems.map((x) => `<div class="bn-rx-i">
      <p class="bn-rx-k">${es(x.k)}</p>
      <p class="bn-rx-v">${es(x.v)}</p>
      <p class="bn-rx-s">${es(x.s)}</p>
      ${x.copy ? `<button type="button" class="bn-btn" data-act="copy-first" data-text="${es(x.v)}">복사</button>` : ''}
    </div>`).join('')}</div>`;

  const sections = [
    section('alias', '01', '두 사람 기운 · 관계 결', meet.title || voice.nickname,
      PARA(meet.line)
      + ROWS([
        { k: '나', v: `${a.name} · ${a.dayStem}${a.dayBranch} 일주 · ${elLabel(elA)}` },
        { k: b.name, v: `${b.dayStem}${b.dayBranch} 일주 · ${elLabel(elB)}` },
        { k: '이 사이의 요령', v: meet.tip },
        { k: '채워주는 자리', v: (origin.fill || []).slice(0, 2).join(' · ') },
        { k: '관계 주도권', v: `나 · ${roleLine.me} / ${b.name} · ${roleLine.other}` },
      ])
      + PARA(roleLine.line)
      + (origin.joins?.length ? BLOCK('기둥이 만나는 자리', LIST(origin.joins)) : '')
      + `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="chemi-2"')}</div>`),

    section('origin', '02', '일할 때 vs 사석에서', '같은 사람인데 자리가 바뀌면 결도 바뀌어요',
      `<div class="bn-vs">
        <div>
          <b>일할 때</b>
          ${sameWork
    ? `<p>둘 다 ${es(workPlain)}</p>`
    : `<p>${es(origin.work.a)}</p><p>${es(origin.work.b)}</p>`}
          <p class="dim">${es(origin.work.diff)}</p>
        </div>
        <div>
          <b>사석에서</b>
          ${sameLife
    ? `<p>둘 다 ${es(lifePlain)}</p>`
    : `<p>${es(origin.life.a)}</p><p>${es(origin.life.b)}</p>`}
          <p class="dim">${es(origin.life.diff)}</p>
        </div>
      </div>`
      + BLOCK('사석에서 편해지는 법', PARA(origin.life.comfort))
      + BLOCK('말투', ROWS([{ k: '나', v: origin.life.talkA }, { k: b.name, v: origin.life.talkB }]))),

    section('index', '03', '케미 지수', `${pair.score}점 · ${pair.band.label}`,
      PARA(pair.band.line)
      + ROWS([
        { k: '오늘 케미', v: `${pair.todayScore}점 · ${pair.todayBand?.label || ''}` },
        { k: '계산 범위', v: pair.how?.label },
        { k: '일간 관계', v: `${a.dayStem} · ${b.dayStem} → 상대는 내게 ${pair.tenGod}` },
        { k: '일지 관계', v: `${a.dayBranch} · ${b.dayBranch} → ${pair.branchRelation}` },
        { k: '오행 관계', v: `${elLabel(elA)} · ${elLabel(elB)} → ${pair.elementRelation?.type === '생' ? '낳는 사이' : pair.elementRelation?.type === '극' ? '누르는 사이' : '같은 결'}` },
      ])
      + PARA(pair.todayBand?.line)
      + `<div class="bn-act">${BTN('포스터 저장', 'open-share')}${BTN('사주 근거', 'open-why', 'data-why="chemi-3"')}</div>`),

    section('topic', '04', '오늘의 대화 주제', day.talk.topic,
      PARA('이 주제로 먼저 말을 걸면 오늘 대화가 잘 풀려요.')
      + ROWS([
        { k: '어울리는 자리', v: clip(day.talk.place, 44) },
        ...(golden ? [{ k: '골든타임', v: golden }] : []),
        { k: '둘 사이', v: clip(day.between.bonds, 60) },
        { k: '오늘은 아낄 말', v: clip(day.between.avoid, 52) },
        { k: '상대 오늘 상태', v: day.state?.line },
      ])
      + PARA(day.state?.tip)
      + (day.verdict === 'caution' ? `<p class="bn-note">${es(CALM.pair)}</p>` : '')),

    section('fit', '05', '잘 맞는 점 상세', point,
      PARA(closerPoint)
      + ROWS([
        { k: '같이 하면 좋은 것', v: together },
        { k: '이렇게 말하면 통해요', v: cheats[0] },
        { k: '한 번 더', v: cheats[1] },
        { k: '오늘은 아껴둘 말', v: bans[0] },
      ])
      + BLOCK('내가 보는 쪽 · 상대 눈에 비친 나', ROWS([
        { k: '내가 보는 쪽', v: clip(voice.lens.myLens, 60) },
        { k: `${b.name} 눈에 비친 나`, v: clip(voice.lens.theirLens, 60) },
        { k: '이 말로 옮기면', v: clip(voice.lens.translated, 54) },
      ]))
      + `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="chemi-4"')}</div>`),

    section('talk', '06', '상황별 대화 팁', '평소 · 싸웠을 때 · 친해지고 싶을 때',
      talkBlocks
      + `<div class="bn-act">${BTN('케미 요약 복사', 'copy-chemi')}</div>`),

    section('clash', '07', '부딪히는 점과 조율법', fightPoint,
      PARA(day.between.advice)
      + ROWS([
        { k: '이 말은 금지', v: fightBans[0] },
        { k: '한 번 더', v: fightBans[1] },
        { k: '조율법', v: fightCheats[0] },
        { k: '한 번 더', v: fightCheats[1] },
        { k: '정리한 다음', v: fightAfter },
        { k: '오늘 기운', v: clip(day.between.bonds, 60) },
      ])
      + `<p class="bn-note">${es(CALM.friction)}</p>`
      + `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="chemi-5"')}</div>`),

    section('rx', '08', '실전 처방 4가지', '오늘 그대로 써도 되는 네 가지',
      rxHtml
      + ROWS([{ k: '오늘은 아낄 말', v: rem.avoid }])
      + `<div class="bn-act">${BTN('케미 요약 복사', 'copy-chemi')}</div>`),

    section('closer', '09', '저장 · 공유', '한 장으로 남기고, 다음 사람도 볼 수 있게',
      PARA('포스터로 저장하거나, 요약을 복사해서 보내거나, 링크로 초대할 수 있어요.')
      + `<div class="bn-say"><p>${es(rem.opener)}</p><button type="button" class="bn-btn" data-act="copy-first" data-text="${es(rem.opener)}">복사</button></div>`
      + `<div class="bn-act">${BTN('포스터 저장', 'open-share')}${BTN('케미 요약 복사', 'copy-chemi')}${BTN('초대장', 'open-invite')}${BTN('다음 사람', 'next-person')}${BTN('새 사람', 'open-add')}</div>`
      + `<p class="bn-note">초대 링크에는 내가 넣은 이름·생일·시간·성별만 담겨요. 계정 정보는 없어요.</p>`),

    whySection(app, '10', 'chemi-2'),
  ].join('');

  const chips = CHIP('상대 바꾸기', 'close-pair')
    + CHIP('정보 수정', 'open-edit-person', `data-id="${d.esc(b.id)}"`)
    + CHIP('포스터', 'open-share');

  return pageShell(
    app,
    'chemi',
    { title: '오늘의 케미', sub: `${d.todayLabel(app.todayDate)} · ${rel}`, chips },
    'g-chemi',
    cards,
    sections,
    app.ui.bentoOpen?.chemi,
  );
}

/* ── 내 사람들 (상대 선택·추가·관리) ──────────────────────── */

function relOf(p) {
  const r = p?.raw?.relation || p?.relation;
  return RELATIONS.includes(r) ? r : '친구';
}

/** 사람 한 명 — 벤토 카드 한 장. 누르면 그 사람 케미가 열린다 */
function personCard(app, p, i) {
  const score = app.scores?.[p.id]?.score;
  const selecting = Boolean(app.ui.selectMode);
  const on = selecting && (app.ui.selected || []).includes(p.id);
  const face = EL_FACE[p.dayElement] || EL_FACE.수;
  return `<button type="button" class="bn-card c-white bn-person ${on ? 'on' : ''}" style="--c1:${face[0]};--c2:${face[1]}"
    data-act="${selecting ? 'select' : 'open-person'}" data-id="${p.id}" aria-pressed="${on ? 'true' : 'false'}"
    aria-label="${d.esc(p.name)} · ${d.esc(relOf(p))} · 케미 ${score ?? '-'}점">
    <span class="bn-k">${es(relOf(p))} · ${es(d.birthLabel(p.raw))}</span>
    ${p.preset ? '<span class="bn-p-tag">예시</span>' : ''}
    <span class="bn-big"><span class="bn-nick">${es(p.name)}</span></span>
    <span class="bn-p-foot">
      <span class="bn-p-el"><i style="background:${face[0]}" aria-hidden="true"></i>${es(elLabel(p.dayElement))} 기운 · ${p.dayStem}${p.dayBranch}</span>
      <span class="bn-p-score"><b>${score ?? '–'}</b><i>점</i></span>
    </span>
    <span class="bn-tap ${selecting ? '' : 'arrow'}" aria-hidden="true">${selecting ? (on ? '✓' : '') : '↗'}</span>
  </button>`;
}

export function renderPeopleBento(app) {
  const all = app.people;
  const rel = app.ui.rel || 'all';
  const list = all.filter((p) => rel === 'all' || relOf(p) === rel);
  const selecting = Boolean(app.ui.selectMode);

  const chips = CHIP('+ 사람', 'open-add') + CHIP('초대장', 'open-invite')
    + (all.length >= 2 ? CHIP('여러 명 비교', 'toggle-select') : '');
  const filters = `<div class="bn-filters">
    ${['all', ...RELATIONS].map((r) => CHIP(r === 'all' ? `전체 ${all.length}` : r, 'rel', `data-rel="${r}" data-on="${rel === r ? '1' : '0'}"`)).join('')}
  </div>`;

  const addCard = `<button type="button" class="bn-card c-white bn-person bn-add" data-act="open-add">
    <span class="bn-k">새 사람</span>
    <span class="bn-big"><span class="bn-plus" aria-hidden="true">＋</span></span>
    <span class="bn-s">생일만 알면 돼요</span>
  </button>`;

  const grid = list.length
    ? `<div class="bn-grid g-people">${list.map((p) => personCard(app, p, all.indexOf(p))).join('')}${addCard}</div>`
    : '';

  const emptyCard = !all.length
    ? `<div class="bn-card c-white bn-empty">
        <span class="bn-k">첫 사람</span>
        <span class="bn-big"><span class="bn-face">생일만 알면 케미가 열려요</span></span>
        <span class="bn-s">이름과 생일만 넣으면 오늘 둘 사이가 바로 나와요. 시간은 몰라도 돼요.</span>
      </div>`
    : '';

  const filterEmpty = all.length && !list.length
    ? `<div class="bn-card c-white bn-empty"><span class="bn-k">${es(rel)}</span><span class="bn-big"><span class="bn-face">${es(rel)}으로 등록된 사람이 없어요</span></span><span class="bn-s">＋ 사람을 눌러 ${es(rel)}을 추가하면 바로 케미가 열려요.</span></div>`
    : '';

  const sampleChips = `<div class="bn-chips bn-samples">
    ${SAMPLE_PEOPLE.map((s) => CHIP(`${s.name} · ${s.role}`, 'add-sample', `data-key="${s.key}"`)).join('')}
  </div>`;

  const sections = [
    section('sample', '01', '예시로 먼저 볼까요', '누르면 예시 사람이 올라가고 케미가 바로 열려요',
      sampleChips
      + `<p class="bn-note">예시 사람은 가상의 인물이에요. 정보 수정에서 언제든 지울 수 있어요.</p>`),

    section('guide', '02', '이렇게 읽으면 돼요', '생일 하나로 보는 세 가지',
      ROWS([
        { k: '오늘 케미', v: '두 사람 기운이 오늘 날짜와 만나는 방식으로 매일 새로 계산해요.' },
        { k: '잘 맞는 것 · 부딪히는 것', v: '일주와 오행이 만나는 자리에서 갈려요. 안 맞는다는 뜻은 아니에요.' },
        { k: '실전 처방', v: '오늘 바로 쓸 첫 마디와 아낄 말을 네 가지로 정리해 드려요.' },
      ])
      + `<p class="bn-note">재미로 보는 콘텐츠예요. 사람을 단정하지 않아요.</p>`),

    section('invite', '03', '초대 링크 보내기', '상대가 자기 생일만 넣으면 바로 케미가 나와요',
      PARA('링크에는 내가 넣은 이름·생일·출생시간·성별만 담겨요. 계정 정보는 없어요.')
      + `<div class="bn-act">${BTN('초대 링크', 'open-invite')}${BTN('상대 추가', 'open-add')}</div>`),
  ].join('');

  const body = `${topbar(app, { meta: false })}
  <main class="bento" data-page="people" data-bento-page="people">
    <div class="bn-head">
      <div class="bn-head-l">
        <h1 class="bn-h1">케미</h1>
        <p class="bn-sub">${all.length ? `${all.length}명 · 카드를 누르면 오늘 케미가 열려요` : '생일만 알면 바로 열려요'}</p>
      </div>
      <div class="bn-chips">${chips}</div>
    </div>
    ${filters}
    ${grid}
    ${emptyCard}
    <div class="bn-sections">${sections}</div>
    ${selecting ? `<div class="bn-selectbar">
      <span>${(app.ui.selected || []).length}명 선택</span>
      <button type="button" class="bn-btn" data-act="open-compare" ${(app.ui.selected || []).length >= 2 ? '' : 'disabled'}>둘 사이 케미</button>
      <button type="button" class="bn-btn" data-act="toggle-select">그만두기</button>
    </div>` : ''}
  </main>
  ${tabbar('chemi')}`;
  return body;
}

/* ── 달력 ───────────────────────────────────────────────── */

export function renderCalendarBento(app) {
  if (!app.me) return renderHome(app);
  const cal = app.calendar;
  const sel = app.calendarDay;
  const chips = `<span class="bn-nav">
      <button type="button" class="bn-mini" data-act="month-prev" aria-label="이전 달">‹</button>
      <button type="button" class="bn-mini" data-act="month-next" aria-label="다음 달">›</button>
      <button type="button" class="bn-mini" data-act="year-sheet">12달</button>
    </span>`;

  const monthCard = `<div class="bn-card c-white bn-cal" data-area="month">
    <div class="bn-cal-top">
      <span class="bn-k">이달 달력</span>
      <button type="button" class="bn-mini bn-cal-more" data-act="bento" data-bento="month" aria-controls="bn-s-month">이달 흐름 ↗</button>
    </div>
    ${cal ? `${legendHtml()}<div class="bn-calgrid">${monthGrid(cal, sel, { cls: 'compact' })}</div>` : '<p class="bn-p">생일을 넣으면 하루하루 흐름이 열려요.</p>'}
  </div>`;

  const dayCard = `
    <button type="button" class="bn-card c-lime bn-day" id="cal-day" data-bento="day" data-act="bento" aria-controls="bn-s-day" style="grid-area:day">
      ${dayCardInner(sel)}
      <span class="bn-tap" aria-hidden="true">＋</span>
    </button>`;

  const chips12 = (app.yearChips || []).map((m) => `<div class="bn-row"><span class="bn-rk">${es(m.label)}</span><span class="bn-rv">${es(m.word)} · ${es(m.pillar)} ${es(m.stemGod)} · ${m.score}점</span></div>`).join('');

  const sections = [
    section('day', '01', '고른 날 하루', sel ? `${sel.month}월 ${sel.day}일 · ${sel.levelWord}` : '달력에서 날짜를 눌러 보세요',
      dayDetailInner(app, sel)
      + `<div class="bn-act">${BTN('12달 보기', 'year-sheet')}${BTN('사주 근거', 'open-why', 'data-why="today-1"')}</div>`),

    section('month', '02', '이달 흐름 요약', cal ? `${cal.label} · 좋은 날 ${cal.good}일` : '좋은 날 · 조심할 날',
      PARA(cal?.monthLine)
      + ROWS([
        { k: '좋은 날', v: `${cal?.good || 0}일` },
        { k: '조심할 날', v: `${cal?.caution || 0}일` },
        { k: '날짜 읽는 법', v: '좋은 날은 금색, 조심할 날은 빨간 칸이에요' },
      ])
      + BLOCK('12달 흐름', chips12)
      + `<div class="bn-act">${BTN('12달 보기', 'year-sheet')}</div>`),
  ].join('');

  return pageShell(
    app,
    'calendar',
    { title: '달력', sub: cal ? `${cal.label} · 좋은 날 ${cal.good}일` : '좋은 날 · 조심할 날', chips },
    'g-cal',
    `${monthCard}${dayCard}`,
    sections,
    app.ui.bentoOpen?.calendar,
  );
}

/** 날짜 칸 안쪽 — 날짜를 누를 때마다 갈아끼운다 */
export function dayCardInner(sel) {
  if (!sel) return '<span class="bn-k">고른 날</span><span class="bn-big"><span class="bn-q">날짜를 눌러 보세요</span></span>';
  const red = sel.level === 'bad' || sel.level === 'caution';
  return `<span class="bn-k">${sel.month}월 ${sel.day}일 · 하루 점수</span>
    <span class="bn-mid">${es(sel.relLine)}</span>
    <span class="bn-big"><b data-count="${sel.score}">${sel.score}</b><i>점</i><em class="bn-word">${es(sel.levelWord)}</em></span>
    <span class="bn-s">${es(sel.line)}</span>
    <span class="bn-tags"><span class="bn-tag">${es(sel.iljinLabel)}</span><span class="bn-tag">${decMark(sel.decision.code)} ${es(sel.decision.label)}</span>${red ? '<span class="bn-tag care">조심할 날</span>' : '<span class="bn-tag good">좋은 날</span>'}</span>`;
}

export function dayDetailInner(app, sel) {
  if (!sel) return PARA('달력에서 날짜를 하나 눌러 보세요. 그날 하루를 여기서 풀어 드려요.');
  const red = sel.level === 'bad' || sel.level === 'caution';
  const check = red ? pick(DAY_CHECK[sel.level === 'bad' ? 'bad' : 'caution'], `${sel.date}|check`) : '';
  const doLine = pick(DAY_DO[sel.level] || DAY_DO.normal, `${sel.date}|do`);
  const avoidLine = (DAY_AVOID[sel.level] || DAY_AVOID.normal).join(' · ');
  return [
    PARA(sel.decision?.why || sel.relLine),
    ROWS([
      { k: '일진', v: `${sel.iljinLabel} · ${sel.elementLabel} 기운` },
      { k: '결정', v: `${decMark(sel.decision.code)} ${sel.decision.label}` },
      { k: '해야 할 것', v: doLine },
      { k: '피할 것', v: avoidLine },
      check ? { k: '이날 챙길 것', v: check } : null,
      { k: '그날의 결', v: sel.relLine },
    ]),
    red ? `<p class="bn-note">${es(CALM.calendar)}</p>` : '',
  ].join('');
}
