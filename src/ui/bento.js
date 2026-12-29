/**
 * 벤토 지면 (v11.7) — 오늘 · 내 사주 · 케미 · 달력 · 내 사람들
 *
 * 원칙
 *  · 첫 화면(위 한 화면)은 카드 그리드 하나 — 스크롤 없이도 그날의 결론이 다 보인다.
 *  · 그 아래로 스크롤을 내리면 그 탭의 나머지 콘텐츠가 같은 벤토 카드(24px·10px)로 이어진다.
 *  · 카드를 누르면 그 카드의 자세한 칸으로 내려간다(보조 동작) — 콘텐츠는 누르지 않아도 다 읽힌다.
 *  · 로직·데이터·계산은 core/ 그대로 쓴다 — 여기서는 껍데기만 벤토로 바꾼다.
 */
import { ELEMENT_LABEL, PILLAR_SHORT } from '../core/saju.js';
import { RELATION_PLAIN } from '../content/sajuReport.js';
import {
  topbar, tabbar, clip, clip2, safe, legendHtml, monthGrid,
} from './feed.js';
import { pairView, renderHome, RELATIONS } from './views.js';
import {
  flowToday, flowMe, flowChemi, flowCalendar, flowPeople, calDayCards,
} from './flow.js';
import * as d from './dom.js';

const es = (t) => d.esc(safe(t));
const relPlain = (r) => RELATION_PLAIN[r] || r || '';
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
    <div class="bn-flow">${sections}</div>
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
  /* 항목은 body 한 줄이거나 rows 여러 줄이다 — 카드에도 상세에도 같은 값이 오게 한 곳에서 뽑는다 */
  const line = (it) => it.body || (it.rows || []).map((r) => `${r.k} ${r.v}`).join(' · ') || '';
  /* 카드 한 줄은 첫 문장만 — 잘린 말줄임표가 카드에 남지 않게 */
  const firstLine = (t) => { const s = String(t || '').trim(); const m = s.match(/^[^.!?]*[.!?]/); return m ? m[0] : s; };
  const el = app.today.stemElement || sd.dayElement || '수';
  const week = item('day', 'week');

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
        label: '오늘 컨디션',
        big: `<span class="bn-face">${es(w.label)} 체질</span>`,
        sub: clip(w.today?.condition?.line, 30),
      })
      : card({
        area: 'body',
        key: 'body',
        tone: 'c-white',
        label: '오늘 컨디션',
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

  const sections = flowToday(app);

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
    if (!p) return '<span class="bn-pil is-empty"><b>?</b><i>때</i></span>';
    return `<span class="bn-pil ${k === 'day' ? 'is-day' : ''}"><b>${es(p.stemHanja)}${es(p.branchHanja)}</b><i>${es(PILLAR_SHORT[k] || p.label)}</i></span>`;
  }).join('');
  const areas = Object.fromEntries((sd.areas || []).map((a) => [a.key, a]));
  const year = sd.year || {};

  const cards = [
    card({
      area: 'pillars',
      key: 'pillars',
      tone: 'c-el',
      style: faceVars(sd.dayElement),
      label: '사주 네 기둥',
      mid: sd.geukguk.plain,
      big: `<span class="bn-pils">${pills}</span>`,
      sub: `${day.stem || ''}${day.branch || ''} 날 기둥 · ${sd.geukguk.name}`,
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
      label: '올해 · 운세',
      big: `<span class="bn-q">${es(year.label || '올해 운세')}</span>`,
      sub: clip(year.head, 30),
      glyph: 'arrow',
    }),
  ].join('');

  const sections = flowMe(app);

  return pageShell(
    app,
    'me',
    { title: '내 사주', sub: `${app.state.me.name || '나'} · ${d.birthLabel(app.state.me)}`, chips: CHIP('오늘', 'go-today') + CHIP('케미', 'go-chemi') },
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
    pair, a, b, rel, meta, voice, fightPoint, point, together,
    closerPoint, closerCheats, golden, day,
  } = v;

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
      sub: `아래 글자 ${relPlain(pair.branchRelation)} · 조율법 있어요`,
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

  const sections = flowChemi(app);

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
    + (all.length >= 2 ? CHIP('비교', 'toggle-select') : '');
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

  const sections = flowPeople(app);

  const body = `${topbar(app, { meta: false })}
  <main class="bento" data-page="people" data-bento-page="people">
    <div class="bn-head">
      <div class="bn-head-l">
        <h1 class="bn-h1">케미</h1>
        <p class="bn-sub">${all.length ? `${all.length}명 · 카드를 누르면 케미가 열려요` : '생일만 알면 바로 열려요'}</p>
      </div>
      <div class="bn-chips">${chips}</div>
    </div>
    ${filters}
    ${grid}
    ${emptyCard}
    <div class="bn-flow">${sections}</div>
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
      <button type="button" class="bn-mini" data-act="month-prev" aria-label="이전 달"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" style="display:block;margin:0 auto"><path d="M7.5 2 L3.5 6 L7.5 10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button type="button" class="bn-mini" data-act="month-next" aria-label="다음 달"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" style="display:block;margin:0 auto"><path d="M4.5 2 L8.5 6 L4.5 10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button type="button" class="bn-mini" data-act="year-sheet">12달</button>
    </span>`;

  const monthCard = `<div class="bn-card c-white bn-cal" data-area="month">
    <div class="bn-cal-top">
      <span class="bn-k">이달 달력</span>
      <button type="button" class="bn-mini bn-cal-more" data-act="bento" data-bento="month" aria-controls="bn-s-month">이달 운세 ↗</button>
    </div>
    ${cal ? `${legendHtml()}<div class="bn-calgrid">${monthGrid(cal, sel, { cls: 'compact' })}</div>` : '<p class="bn-p">생일을 넣으면 하루하루 운세가 열려요.</p>'}
  </div>`;

  const dayCard = `
    <button type="button" class="bn-card c-lime bn-day" id="cal-day" data-bento="day" data-act="bento" aria-controls="bn-s-day" style="grid-area:day">
      ${dayCardInner(sel)}
      <span class="bn-tap" aria-hidden="true">＋</span>
    </button>`;

  const sections = flowCalendar(app);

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



/* 달력 — 날짜를 누르면 아래 카드 무리(.bn-fg)만 갈아끼운다 */
export { calDayCards };
