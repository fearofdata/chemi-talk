/**
 * 화면 렌더 — 풀스크린 피드 (순수 문자열 템플릿). 이벤트는 main.js 위임 처리.
 * 탭 3개: 내 사람들(카탈로그) · 케미 토크(7쪽 피드) · 나(오늘·원국·달력·흐름 서사 피드)
 * 지면 한 장은 100dvh 안에서 끝난다 — 안쪽 스크롤 없이 지면을 나눠 담는다.
 */
import { powerDynamic, originOf, todayPairView, remedyOf, analyzeGroup } from '../core/scoring.js';
import { SITUATIONS } from '../content/archetype.js';
import { SAMPLE_PEOPLE } from '../content/samples.js';
import { ELEMENT_LABEL } from '../core/saju.js';
import { lunarNote } from '../core/lunar.js';
import { STEM_IMAGE, BRANCH_IMAGE, ELEMENT_TRAIT, GOD_GROUP_LABEL } from '../content/sajuReport.js';
import {
  RELATIONS, RELATION_META, relationOf, metaOf, WORK_GROUP, WORK_VOICE, WORK_ROLE,
  WORK_MEET, WORK_PRAISE, FRIEND_LABEL, LOVE_LINE, friendTone,
} from '../content/relation.js';
import {
  page, vField, vTodayScore, vNum, vGlyph, vDuo, vBars, vPillars, vMonth, vSplit, vFlow, vClock, vMoves, vPoster,
  feedShell, topbar, tabbar, clip, clip2, clipLines, safe, makeLedger, pad2, colorHex, colorSoft, hjNote,
  EL_HANJA,
} from './feed.js';
import { birthText, timeParts } from '../core/parseInput.js';
import * as d from './dom.js';

const hanjaOfStem = (stem) => (STEM_IMAGE[stem] || {}).hanja || '';
const hanjaOfBranch = (branch) => (BRANCH_IMAGE[branch] || {}).hanja || '';
const elLabel = (e) => ELEMENT_LABEL[e] || e || '';
const es = (t) => d.esc(safe(t));

/** 헤드라인과 설명이 같은 말로 시작하면 설명에서 그 말을 덜어낸다 */
function dedupeLead(head = '', desc = '') {
  const tokens = ['오늘은 ', '오늘 ', '이 사이는 ', '지금은 '];
  for (const t of tokens) {
    if (head.startsWith(t) && desc.startsWith(t)) return desc.slice(t.length);
  }
  return desc;
}

/** 결정 표시 — O / △ / X 를 기호로 */
const decMark = (code) => ({ O: '○', X: '×', '△': '△' }[code] || code || '');

function josa(name, withJong, withoutJong) {
  const ch = Array.from(String(name || '')).pop() || '';
  const code = ch.charCodeAt(0);
  const has = code >= 0xac00 && code <= 0xd7a3 ? (code - 0xac00) % 28 !== 0 : false;
  return `${name}${has ? withJong : withoutJong}`;
}

const themeMeta = (app, meta, opts = {}) => topbar(app, { meta, ...opts });

/* ── 본문 조각 ─────────────────────────────────────────── */
const BB = (label, lines, cls = '') => `<div class="bb ${cls}">
  ${label ? `<div class="bb-k">${es(label)}</div>` : ''}
  ${(lines || []).filter(Boolean).map((l) => (/^\s*</.test(l) ? l : `<p class="bb-l">${l}</p>`)).join('')}
</div>`;

const ROWS = (items) => `<div class="brows">${items.filter((x) => x && x.v).map((x) => `<div class="brow">
  <span class="br-k">${es(x.k)}</span><span class="br-v">${es(x.v)}</span>
</div>`).join('')}</div>`;

const KEYLINE = (k, v) => `<p class="bb-l"><span class="k">${es(k)}</span>${es(v)}</p>`;

/* ---------------- 메인(랜딩) ---------------- */
export function renderLanding(app) {
  return `${themeMeta(app, '표지')}
  <main class="docpage landing" data-page="landing">
    <section class="doc-cover">
      <div class="kick"><span>SAJU-CHEMI</span><span class="kick-sep"></span><span>생일 하나로</span></div>
      <h1 class="doc-h">오늘의 나부터,<br/>사람 사이까지</h1>
      <p class="doc-lead">생일만 넣으면 오늘 흐름과 내 사주, 사람과의 케미가 열려요. 가입 없이 이 기기에만 저장돼요.</p>
    </section>
    <div class="stack mt24">
      <button class="btn primary" data-act="start">생일 넣고 시작하기</button>
    </div>
  </main>
  ${tabbar('me')}`;
}

/* ---------------- 입력 (3단계) ---------------- */
function genderSeg(prefix, value = 'F') {
  return `<div class="seg" data-seg="${prefix}">
    <button type="button" data-act="gender" data-target="${prefix}" data-value="F" class="${value === 'F' ? 'on' : ''}">여성</button>
    <button type="button" data-act="gender" data-target="${prefix}" data-value="M" class="${value === 'M' ? 'on' : ''}">남성</button>
  </div>
  <input type="hidden" id="${prefix}-gender" value="${value}"/>`;
}

function relationSeg(prefix, value = '친구') {
  return `<div class="seg" data-rel-seg="${prefix}">
    ${RELATIONS.map((r) => `<button type="button" data-act="relation" data-target="${prefix}" data-value="${r}" class="${value === r ? 'on' : ''}">${r}</button>`).join('')}
  </div>
  <input type="hidden" id="${prefix}-relation" value="${value}"/>`;
}

export function timeField(prefix, value = '') {
  const t = timeParts(value);
  return `<div class="label">출생시간 <span class="opt">모르면 넘어가도 됨</span></div>
    <div class="time-row">
      <div class="seg seg-sm ampm" data-seg="${prefix}-ampm">
        <button type="button" data-act="ampm" data-target="${prefix}" data-value="AM" class="${t.ampm === 'AM' ? 'on' : ''}">오전</button>
        <button type="button" data-act="ampm" data-target="${prefix}" data-value="PM" class="${t.ampm === 'PM' ? 'on' : ''}">오후</button>
      </div>
      <div class="inputwrap">
        <input class="input typing" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-time" value="${d.esc(t.text)}" placeholder="예: 0930" maxlength="5"/>
        <span class="input-hint">여기에 입력</span>
      </div>
      <button type="button" class="btn ghost sm tgl" data-act="time-none" data-target="${prefix}">시간 모름</button>
    </div>
    <input type="hidden" id="${prefix}-ampm" value="${t.ampm}"/>
    <p class="input-guide">0930이나 9:30처럼 넣으면 돼요.</p>`;
}

export function birthField(prefix, p = {}) {
  const cal = p.cal === 'lunar' ? 'lunar' : 'solar';
  const leap = p.leap ? '1' : '0';
  const note = cal === 'lunar' ? lunarNote({ birth: p.birth, cal, leap: Boolean(p.leap) }) : '';
  return `<div class="field" data-birth-field="${prefix}">
      <div class="label"><span data-cal-label>${cal === 'lunar' ? '음력 생년월일' : '생년월일'}</span>
        <span class="opt">이거 하나로 사주가 나옴</span></div>
      <div class="seg seg-sm" data-seg="${prefix}-cal">
        <button type="button" data-act="cal" data-target="${prefix}" data-value="solar" class="${cal === 'solar' ? 'on' : ''}">양력</button>
        <button type="button" data-act="cal" data-target="${prefix}" data-value="lunar" class="${cal === 'lunar' ? 'on' : ''}">음력</button>
      </div>
      <div class="inputwrap mt8">
        <input class="input typing" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-birth" value="${d.esc(birthText(p.birth))}" placeholder="예: 19920514" maxlength="10"/>
        <span class="input-hint">여기에 입력</span>
      </div>
      <div class="seg seg-sm mt8" data-leap-seg="${prefix}" ${cal === 'lunar' ? '' : 'hidden'}>
        <button type="button" data-act="leap" data-target="${prefix}" data-value="0" class="${leap === '0' ? 'on' : ''}">평달</button>
        <button type="button" data-act="leap" data-target="${prefix}" data-value="1" class="${leap === '1' ? 'on' : ''}">윤달</button>
      </div>
      <input type="hidden" id="${prefix}-cal" value="${cal}"/>
      <input type="hidden" id="${prefix}-leap" value="${leap}"/>
      <p class="input-guide">숫자 8자리로 넣으면 1992.05.14로 정리돼요.</p>
      <p class="birth-note ${note ? '' : 'hidden'}" id="${prefix}-cal-note" data-cal-note>${d.esc(note)}</p>
    </div>`;
}

const STEP_LABELS = ['기본 정보', '생년월일', '시간'];

/** 3단계 입력 틀 — 한 번에 다 보여주지 않고 한 단계씩 */
function stepForm({ id, prefix, person, submitLabel, step = 1, withRelation = false, extra = '', alwaysSubmit = false, attrs = '' }) {
  const s = Math.min(3, Math.max(1, Number(step) || 1));
  const showSubmit = alwaysSubmit || s === 3;
  return `<form id="${id}" autocomplete="off" data-step="${s}" data-always-submit="${alwaysSubmit ? '1' : '0'}" ${attrs}>
    <div class="fsteps" data-fsteps>
      ${STEP_LABELS.map((lab, i) => `<span class="fstep-pill ${s === i + 1 ? 'on' : ''} ${s > i + 1 ? 'done' : ''}" data-step-pill="${i + 1}">
        <b>${pad2(i + 1)}</b>${lab}</span>`).join('')}
    </div>
    <div class="fstep" data-fstep="1">
      <div class="field">
        <div class="label">이름 / 별명 <span class="opt">결과에 이 이름으로 나옴</span></div>
        <div class="inputwrap">
          <input class="input" id="${prefix}-name" placeholder="${withRelation ? '예: 김대리' : '나'}" value="${d.esc(person.name || (withRelation ? '' : '나'))}" maxlength="16"/>
          <span class="input-hint">여기에 입력</span>
        </div>
      </div>
      ${withRelation ? `<div class="field"><div class="label">관계 <span class="opt">말투가 여기서 갈려요</span></div>${relationSeg(prefix, person.relation || '친구')}</div>` : ''}
      <div class="field"><div class="label">성별</div>${genderSeg(prefix, person.gender || 'F')}</div>
      ${extra}
    </div>
    <div class="fstep" data-fstep="2" ${s === 2 ? '' : 'hidden'}>
      ${birthField(prefix, person)}
    </div>
    <div class="fstep" data-fstep="3" ${s === 3 ? '' : 'hidden'}>
      <div class="field">${timeField(prefix, person.time || '')}</div>
      <p class="fstep-note">시간을 넣으면 네 번째 기둥까지 채워져요. 몰라도 지금 결과는 나와요.</p>
    </div>
    <div class="fstep-nav">
      <button type="button" class="btn ghost" data-act="step-back" ${s === 1 ? 'disabled' : ''}>이전</button>
      <button type="button" class="btn primary" data-act="step-next" ${s === 3 ? 'hidden' : ''}>다음</button>
      <button type="submit" class="btn primary" ${showSubmit ? '' : 'hidden'}>${es(submitLabel)}</button>
    </div>
  </form>`;
}

export function renderOnboarding(app) {
  const me = app.state.me || {};
  return `${themeMeta(app, '시작')}
  <main class="docpage onboard" data-page="onboarding">
    <section class="doc-cover">
      <div class="kick"><span>SAJU-CHEMI</span><span class="kick-sep"></span><span>생일 하나로</span></div>
      <h1 class="doc-h">생일만 넣으면<br/>내 사주가 통째로 열려요</h1>
      <p class="doc-lead">오늘 운세부터 내 사주 판, 사람과의 케미까지. 가입 없이 이 기기에만 저장돼요.</p>
    </section>
    ${stepForm({ id: 'form-start', prefix: 'me', person: me, submitLabel: '내 사주 열기', step: app.ui.formStep || 1 })}
    <p class="colophon">내 정보는 이 기기에만 저장돼요. 재미로 보는 콘텐츠이고 사람을 단정하지 않아요.</p>
  </main>
  ${tabbar('me')}`;
}

/* ---------------- 공통 조각 ---------------- */
export function tenGodPanelHtml(sd, key) {
  const p = sd && sd.panels ? sd.panels[key] : null;
  if (!p) return '';
  const head = `<div class="tghead"><span class="tgpill">${es(p.label)}</span><span class="tgstage">${es(p.stageText)}</span></div>
    <p class="tglead">${es(p.lead)}</p>`;
  if (p.empty) {
    return `<div class="tengod" data-tengod-panel data-pillar="${p.key}">
      ${head}
      <div class="tgempty">
        <p>출생시간을 넣으면 말년·속마음 자리까지 채워져요.</p>
        <button type="button" class="btn ghost sm" data-act="edit-me-time">출생시간 입력하기</button>
      </div>
    </div>`;
  }
  const rows = p.rows.map((r) => `<div class="tgrow">
      <div class="tgtag">${es(r.tag)}</div>
      <div class="tgtop"><span class="tgname">${es(r.name)}</span><span class="tgplain">${es(r.plain)}</span></div>
      <p class="tgdesc">${es(r.desc)}</p>
      <p class="tgread">${es(r.read)}</p>
    </div>`).join('');
  return `<div class="tengod" data-tengod-panel data-pillar="${p.key}">${head}<div class="tgrows">${rows}</div></div>`;
}

/* ── 오늘 ─────────────────────────────────────────────── */
function pageTodayCover(app, h, sd) {
  const ij = app.today || {};
  const glyph = `${hanjaOfStem(ij.stem)}${hanjaOfBranch(ij.branch)}`;
  return page({
    no: 1,
    label: '오늘',
    first: true,
    cls: 'cover-today',
    visual: vTodayScore({
      score: h.score,
      tierWord: h.tierWord,
      bandLabel: '오늘 지수',
      dateLabel: h.dateLabel,
      iljinLabel: `${h.iljinLabel} · ${glyph}`,
      elementLabel: h.elementLabel,
      who: `${app.state.me?.name || '나'}의 오늘`,
      bars: sd?.bars,
    }),
    head: es(clip2(h.summary.headline || `${h.tierWord} 쪽으로 기운 날이에요.`, 46)),
    desc: es(dedupeLead(clip2(h.summary.headline || '', 46), clip(h.summary.line, 64))),
    body: `<div class="chips">
      <span class="chip ac">${decMark(h.summary.decision.code)} ${es(h.summary.decision.label)}</span>
      <span class="chip">${es(h.golden)}</span>
    </div>`,
    foot: `<span class="foot-note">오늘 지수는 내 원국과 오늘 날짜로 계산했어요.</span>`,
  });
}

const TODAY_CAUSE = {
  in: '받는 쪽으로 기운이 열린 날이라, 거절을 잘 못 하고 다 받아버려요.',
  out: '내 힘이 밖으로 나가는 날이라, 챙겨주다가 정작 내 몫이 비어요.',
  same: '평소와 같은 기운이 들어와서, 하던 습관이 그대로 나와요.',
  press: '누르는 기운이 들어와서, 예민한 지점이 먼저 튀어나와요.',
  push: '내가 밀어야 하는 날이라, 말이 세게 나가기 쉬워요.',
};

function pageTodayMistake(app, h) {
  const item = (ch, key) => h.chapters?.find((c) => c.key === ch)?.items?.find((i) => i.key === key);
  const distract = item('work', 'distract');
  const words = item('people', 'words');
  const dcs = h.summary.decision;
  return page({
    no: 2,
    label: '피할 실수',
    visual: vGlyph({ glyph: '忌', en: 'AVOID TODAY', sub: `${dcs.code} ${dcs.label} · ${h.tierWord}`, bars: [{ n: 1, pct: 70, color: 'var(--el-hwa)' }, { n: 1, pct: 30, color: 'var(--el-to)' }] }),
    head: es(clip(h.summary.mistake, 46)),
    desc: es(clip(dcs.why, 64)),
    body: [
      BB('왜 오늘인가', [`<span class="k">오늘 기운</span>${es(TODAY_CAUSE[h.key] || '')}`]),
      `<div class="chips"><span class="chip">${es(dcs.code === 'X' ? '×' : dcs.code === 'O' ? '○' : dcs.code)} ${es(dcs.label)}</span></div>`,
    ].join(''),
  });
}

function pageTodayMove(app, h) {
  const item = (ch, key) => h.chapters?.find((c) => c.key === ch)?.items?.find((i) => i.key === key);
  const golden = item('day', 'golden');
  return page({
    no: 3,
    label: '먹히는 한 수',
    visual: vClock({ label: h.golden }),
    head: es(clip(h.summary.move, 46)),
    desc: es(clip(golden?.body, 64)),
  });
}

function pageBodyOne(app, w, sd) {
  if (!w) return page({ no: 4, label: '오늘 몸', visual: vGlyph({ glyph: '身', en: 'BODY' }), head: '오늘 몸을 먼저 챙겨요', desc: '생일을 넣으면 체질에 맞춰 하루를 짚어줘요.' });
  const tags = [
    { k: '체질', v: w.label },
    { k: '오늘', v: w.today?.label || '' },
    { k: '받쳐주는 기운', v: elLabel(sd?.yongsin?.element || w.element) },
  ].filter((t) => t.v);
  return page({
    no: 4,
    label: '오늘 몸',
    visual: vField(`
      <div class="vglyph mid" style="color:${w.color || 'var(--ink)'}">${es(EL_HANJA[w.element] || '身')}</div>
      ${hjNote(EL_HANJA[w.element] || '')}
      <div class="vsub">${es(w.label)} 체질 · ${es(w.today?.condition?.label || '')}</div>
      <div class="velg in">${tags.map((t) => `<span>${es(t.k)}<em>${es(t.v)}</em></span>`).join('')}</div>
    `, { bars: sd?.bars, cls: 'v-body' }),
    head: es(clip(w.today?.condition?.line, 46)),
    desc: es(clip(w.strength?.line, 64)),
    body: ROWS((w.meals || []).slice(0, 3).map((m) => ({ k: m.when, v: clip(m.menu, 30) }))),
    foot: `<span class="foot-note">한 접시는 오늘 기운에 맞춰 골랐어요.</span>`,
  });
}

function pageBodyTwo(app, w) {
  if (!w) return page({ no: 5, label: '오늘 몸', visual: vGlyph({ glyph: '身', en: 'BODY' }), head: '오늘 몸을 먼저 챙겨요', desc: '생일을 넣으면 체질에 맞춰 하루를 짚어줘요.' });
  const avoid = (w.avoid || []).slice(0, 3).join(' · ');
  return page({
    no: 5,
    label: '오늘 몸',
    cls: 'invert',
    visual: vGlyph({ glyph: '養', en: 'CARE', sub: `${w.label} 체질 · 오늘 ${w.today?.label || ''}`, bars: [{ n: 1, pct: 50, color: colorHex(w.today?.element || w.element) }, { n: 1, pct: 50, color: colorHex(w.today?.branchElement || w.element) }] }),
    head: es(clip(w.today?.relation?.line || w.today?.condition?.line, 46)),
    desc: es(clip((w.activity || []).join(' · '), 64)),
    body: [
      ROWS([
        { k: '움직임', v: clip(w.workout || (w.activity || [])[0] || '', 46) },
        { k: '리듬', v: clip(w.rhythm, 46) },
        { k: '덜어낼 것', v: clip(avoid || w.eat, 46) },
        { k: '잠', v: clip(w.sleep, 46) },
      ]),
    ].join(''),
  });
}

function pageOrigin(app, sd, r) {
  const day = sd.pillars.find((p) => p.isDay);
  const glyph = day ? `${day.stemHanja}${day.branchHanja}` : '';
  const actions = `<button class="mini" data-act="open-edit-me">내 정보</button><button class="mini" data-act="ilju-detail">자세히</button>`;
  return page({
    no: 6,
    label: '내 원국',
    action: actions,
    visual: vPillars(sd.pillars, sd.hasHour),
    head: es(clip2(`${r.character.nickname} · ${sd.geukguk.name}`, 34)),
    desc: es(clip(`${r.character.tag} · ${sd.strength.plain}`, 64)),
    body: [
      BB('일주 한 줄', [`${es(glyph)} ${es(day ? `${day.stem}${day.branch}` : '')} — ${es(clip(sd.panels?.day?.rows?.[0]?.read || sd.dayPoint, 68))}`]),
    ].join(''),
    foot: `<span class="foot-note">${es(r.name)} · ${es(d.birthLabel(app.state.me))} 기준</span>`,
  });
}

function pagePillars(app, sd) {
  const story = sd.story;
  const order = ['year', 'month', 'day', 'hour'];
  const cards = order.map((key) => {
    const p = story?.pillars?.find((x) => x.key === key);
    if (!p) return '';
    return `<div class="pcard ${key === 'day' ? 'is-day' : ''}">
      <div class="pc-top"><span class="pc-key">${es(p.label)}</span><span class="pc-field">${es(p.field)}</span><span class="pc-stage">${es(p.stageLabel || p.stage || '')}</span></div>
      <p class="pc-h">${es(clip(p.headline, 34))}</p>
    </div>`;
  }).join('');
  return page({
    no: 7,
    label: '네 기둥 이야기',
    visual: vGlyph({ glyph: '四柱', en: 'FOUR PILLARS', sub: sd.hasHour ? '연 · 월 · 일 · 시 네 자리' : '연 · 월 · 일 세 자리' }),
    head: es(clip2(story?.pillars?.find((x) => x.key === 'day')?.headline || sd.dayPoint, 40)),
    desc: es(clip(story?.summary?.paragraphs?.[0] || sd.dayPoint, 64)),
    body: `<div class="pcards">${cards}</div>`,
  });
}

function pageElements(app, sd) {
  return page({
    no: 8,
    label: '오행과 기운',
    visual: vBars({ bars: sd.bars }),
    head: es(clip2(`강한 쪽은 ${sd.strong.label}, 비어 있는 쪽은 ${sd.weak.label}`, 34)),
    desc: es(clip(sd.weak.text, 64)),
    body: [
      ROWS([
        { k: '넘치는 기운', v: `${sd.strong.label} — ${clip(sd.strong.text, 40)}` },
        { k: '비어 있는 기운', v: `${sd.weak.label} — ${clip(sd.weak.text, 40)}` },
        { k: '살리는 기운', v: `${clip(sd.yongsin.label, 20)} — ${(sd.yongsin.how || []).slice(0, 2).join(', ')}` },
      ]),
    ].join(''),
    foot: `<span class="foot-note">${es(sd.geukguk.name)} · ${es(sd.strength.label)}</span>`,
  });
}

function pageCalendar(app) {
  const cal = app.calendar;
  const sel = app.calendarDay;
  const actions = `<button class="mini" data-act="month-prev" aria-label="이전 달">‹</button><button class="mini" data-act="month-next" aria-label="다음 달">›</button><button class="mini" data-act="year-sheet">12달</button>`;
  if (!cal || !sel) {
    return page({ no: 9, label: '달력', action: actions, visual: vGlyph({ glyph: '月', en: 'CALENDAR' }), head: '달력', desc: '생일을 넣으면 하루하루 흐름이 열려요.' });
  }
  return page({
    no: 9,
    label: '달력',
    cls: 'cal',
    action: actions,
    visual: vMonth(cal, sel),
    head: es(`${sel.month}월 ${sel.day}일 · ${sel.iljinLabel}`),
    desc: es(clip(`${sel.levelWord} · ${sel.line}`, 64)),
    body: `<div class="chips">
      <span class="chip ac">지수 ${sel.score}</span>
      <span class="chip">${decMark(sel.decision.code)} ${es(sel.decision.label)}</span>
      <span class="chip">${es(sel.levelWord)}</span>
    </div>`,
    foot: `<span class="foot-note">좋은 날은 금색, 조심할 날은 빨간색 칸이에요. 날짜를 누르면 그날로 바뀌어요.</span>`,
  });
}

function pageFlow(app, sd) {
  const cur = sd.daeun?.current;
  const next = sd.daeun?.next;
  const year = sd.year || {};
  const month = sd.month || {};
  const glyphOf = (o) => (o ? `${hanjaOfStem(o.stem)}${hanjaOfBranch(o.branch)}` : '');
  return page({
    no: 10,
    label: '지금과 앞으로',
    visual: vFlow({
      rows: [
        { k: '지금', glyph: glyphOf(cur), title: cur ? `${cur.ganzhi} · ${cur.startAge}–${cur.endAge}살` : '지금 흐름' },
        { k: '올해', glyph: '', title: `${year.label || ''} ${year.stemGod || ''}`.trim() },
        { k: '이달', glyph: '', title: `${month.label || ''} ${month.stemGod || ''}`.trim() },
      ],
      sub: cur ? `${cur.stemGod} · ${cur.startAge}살부터 이어진 자리` : '',
    }),
    head: es(clip2(cur ? `지금은 ${cur.stemGod} 흐름` : `${year.label || '올해'}의 결`, 30)),
    desc: es(clip(cur?.tip || year.head || '', 64)),
    body: [
      ROWS([
        { k: '올해', v: clip(year.body || year.head || '', 46) },
        { k: '이달', v: clip(month.body || month.head || '', 46) },
        next ? { k: '다음', v: `${next.ganzhi} · ${next.stemGod} · ${next.startAge}살부터` } : null,
      ]),
    ].join(''),
  });
}

/** 처방 항목 키 → 포스터에 쓸 짧은 이름 */
const RX_DESC = [
  '오늘 하루는 이 네 가지로 정리했어요.',
  '일과 돈은 이렇게 챙기면 돼요.',
  '사람을 만날 때 이 여섯 가지만 기억하세요.',
  '자기 전에 이 하나만 챙기면 돼요.',
];

const RX_WORD = {
  week: '이번 주에서 오늘', time: '오전 · 오후 · 밤', golden: '골든타임', tomorrow: '내일',
  worktime: '일·결정 타이밍', money: '지갑 조심', focus: '집중 자리', distract: '새는 포인트',
  gap: '겉과 속', talk: '톡 말투', 'people-match': '잘 붙는 사람', attract: '끌리는 쪽 · 도움', handle: '넘기는 법', words: '입 밖에 낼 말',
  chance: '들어오는 기회', checks: '작게 해치울 것', empty: '비울 것', bite: '한 입 · 소품', amulet: '부적', night: '털고 갈 생각',
};

/** 20개 처방 — 4챕터를 한 장씩 */
function pagePrescription(app, h, idx, sd) {
  const ch = (h.chapters || [])[idx];
  if (!ch) return '';
  const items = ch.items.filter((it) => it.key !== 'amulet');
  const rows = items.map((it) => {
    if (it.checks) {
      return `<div class="rx">
        <p class="rx-t">${es(it.title)}</p>
        ${it.checks.map((c) => {
    const on = Boolean(app.checks?.[c.id]);
    return `<button class="chk ${on ? 'on' : ''}" data-act="check-item" data-check="${c.id}" aria-pressed="${on ? 'true' : 'false'}">
          <span class="box" aria-hidden="true"></span><span class="tx">${es(c.text)}</span></button>`;
  }).join('')}
      </div>`;
    }
    const bodyText = it.key === 'golden' ? '' : it.body;
    const lines = it.rows
      ? it.rows.map((r) => `<p class="rx-b"><span class="k">${es(r.k)}</span>${es(clip(r.v, 40))}</p>`).join('')
      : (bodyText ? `<p class="rx-b">${es(clip(bodyText, 74))}</p>` : '');
    const links = (it.links || []).map((l) => `<p class="rx-b"><span class="k">${es(l.name)} ${l.score}점</span>${es(clip(l.line, 36))}</p>`).join('');
    const chips = (it.chips || []).map((c) => `<span class="achip">${es(c.k)} ${es(c.v)}</span>`).join('');
    return `<div class="rx"><p class="rx-t">${es(it.title)}</p>${lines}${links}${chips ? `<div class="rx-chips">${chips}</div>` : ''}${it.chip ? `<div class="rx-chips"><span class="achip">${es(it.chip)}</span></div>` : ''}</div>`;
  }).join('');
  return page({
    no: 10 + idx + 1,
    label: `오늘의 처방 ${pad2(idx + 1)}`,
    visual: vPoster({
      big: pad2(idx + 1),
      en: 'PRESCRIPTION',
      rows: items.map((it) => ({ v: RX_WORD[it.key] || it.title })),
      sub: h.dateLabel,
      bands: sd.bars.map((b) => b.color),
    }),
    head: es(ch.title),
    desc: es(RX_DESC[idx] || ''),
    body: `<div class="rx-list">${rows}</div>`,
  });
}

function pageClosing(app, h, sd) {
  return page({
    no: 10 + (h.chapters || []).length + 1,
    label: '한 줄 부적',
    cls: 'invert',
    visual: vGlyph({ glyph: '符', en: 'TALISMAN', sub: `${h.dateLabel} · 오늘 ${h.score}점` }),
    head: es(clip(h.amulet, 46)),
    desc: es('하루 한 번, 문득 떠올려 보세요.'),
    body: BB('오늘 정리', [`${decMark(h.summary.decision.code)} ${es(h.summary.decision.label)} 쪽으로 하루를 잡았어요.`]),
    foot: `<div class="ctas">
      <button class="btn ghost" data-act="open-today-share">오늘 부적 저장</button>
      <button class="btn ghost" data-act="open-self-share">내 사주 카드</button>
    </div>`,
  });
}

export function renderMe(app) {
  const h = app.todayHub;
  const sd = app.sajuDetail;
  const r = app.self;
  if (!app.me || !h || !sd || !r) return renderOnboarding(app);
  const L = makeLedger();
  const pages = [
    pageTodayCover(app, h, sd),
    pageTodayMistake(app, h),
    pageTodayMove(app, h),
    pageBodyOne(app, app.dailyWellbeing, sd),
    pageBodyTwo(app, app.dailyWellbeing),
    pageOrigin(app, sd, r),
    pagePillars(app, sd),
    pageElements(app, sd),
    pageCalendar(app),
    pageFlow(app, sd),
    pagePrescription(app, h, 0, sd),
    pagePrescription(app, h, 1, sd),
    pagePrescription(app, h, 2, sd),
    pagePrescription(app, h, 3, sd),
    pageClosing(app, h, sd),
  ].filter(Boolean);
  return feedShell(app, 'me', pages);
}

/* ---------------- 달력 12달 시트 ---------------- */
export function yearSheetHtml(app) {
  const chips = app.yearChips || [];
  const y = app.ui.month?.y ?? app.todayDate.getFullYear();
  if (!chips.length) return '<p class="sub">아직 달력을 준비하고 있어요.</p>';
  return `<h2>${y}년 12달</h2>
    <p class="sub">달마다 흐름만 짚었어요. 달을 누르면 그 달 달력으로 가요.</p>
    <div class="ychips">
      ${chips.map((c) => `<button class="ychip ${c.level}" data-act="jump-month" data-month="${c.month}"><b>${c.month}월</b><span>${es(c.word)}</span><span>${es(c.pillar)} · ${es(c.stemGod)}</span></button>`).join('')}
    </div>
    <button class="btn ghost mt16" data-act="close-sheet">닫기</button>`;
}

/* ---------------- 케미 토크 ---------------- */
const FIT_GLYPH = {
  bond: { g: '結', en: 'TIED CLOSE' },
  spark: { g: '火', en: 'SPARK' },
  magnet: { g: '引', en: 'PULL' },
  mirror: { g: '鏡', en: 'MIRROR' },
  rival: { g: '競', en: 'RIVALS' },
  comfy: { g: '安', en: 'EASY' },
  pushpull: { g: '推', en: 'PUSH & PULL' },
  clash: { g: '衝', en: 'CLASH' },
  tension: { g: '張', en: 'TENSION' },
};

const CLASH_GLYPH = {
  bond: { g: '緩', en: 'TOO CLOSE' },
  spark: { g: '燥', en: 'BURNS FAST' },
  magnet: { g: '偏', en: 'ONE SIDED' },
  mirror: { g: '同', en: 'TOO SAME' },
  rival: { g: '較', en: 'COMPARE' },
  comfy: { g: '鈍', en: 'GETS DULL' },
  pushpull: { g: '累', en: 'TIRING' },
  clash: { g: '異', en: 'DIFFERENT' },
  tension: { g: '緊', en: 'TIGHT' },
};

/** 같은 결이라도 관계에 따라 다른 목소리 — 동료는 업무 톤 전용 풀을 쓴다 */
function voiceOf(pair, relation, L) {
  const arch = pair.arch;
  const seed = pair.pairKey;
  if (relation === '동료') {
    const g = WORK_VOICE[WORK_GROUP[pair.archKey] || 'fit'];
    return {
      nickname: g.nickname,
      tag: g.tag,
      fact: L.pick(g.fact, `${seed}|wfact`),
      lens: {
        myLens: L.pick(g.lens.myLens, `${seed}|wmy`),
        theirLens: L.pick(g.lens.theirLens, `${seed}|wtheir`),
        translated: L.pick(g.lens.translated, `${seed}|wtr`),
        experiment: L.pick(g.lens.experiment, `${seed}|wexp`),
      },
      sit: (key) => g[key] || g.usual,
    };
  }
  const fix = relation === '친구' ? friendTone : (t) => t;
  const label = relation === '친구' ? FRIEND_LABEL[pair.archKey] : null;
  return {
    nickname: label ? label.nickname : arch.nickname,
    tag: label ? label.tag : arch.tag,
    fact: fix(L.pick(arch.factBomb, `${seed}|fact`)),
    lens: {
      myLens: fix(L.pick(arch.lens.myLens, `${seed}|my`)),
      theirLens: fix(L.pick(arch.lens.theirLens, `${seed}|their`)),
      translated: fix(L.pick(arch.lens.translated, `${seed}|tr`)),
      experiment: fix(L.pick(arch.lens.experiment, `${seed}|exp`)),
    },
    sit: (key) => arch[key] || arch.usual,
  };
}

function sitTabs(meta, current) {
  const list = meta.situations || SITUATIONS;
  return `<div class="sit" role="tablist" aria-label="상황 고르기">
    ${list.map((s) => `<button data-act="situation" data-key="${s.key}" class="${current === s.key ? 'on' : ''}" role="tab" aria-selected="${current === s.key}">${es(s.label)}</button>`).join('')}
  </div>`;
}

export function renderPairFeed(app) {
  const pair = app.pair;
  const { a, b } = pair;
  const rel = relationOf(b);
  const meta = metaOf(rel);
  const L = makeLedger();
  const voice = voiceOf(pair, rel, L);
  const sit = app.ui.situation || 'usual';
  const sitPool = voice.sit(sit) || voice.sit('usual');
  const fightPool = voice.sit('fight');
  const closerPool = voice.sit('closer');
  const fightPoint = L.pick(fightPool.point, `${pair.pairKey}|fight|p`);

  const point = L.pick(sitPool.point, `${pair.pairKey}|${sit}|p`);
  const bans = L.pickMany(sitPool.ban, 2, `${pair.pairKey}|${sit}|ban`);
  const cheats = L.pickMany(sitPool.cheat, 2, `${pair.pairKey}|${sit}|cheat`);
  const together = L.pick(sitPool.doTogether, `${pair.pairKey}|${sit}|do`);
  const fightBans = L.pickMany(fightPool.ban, 2, `${pair.pairKey}|fight|ban`);
  const fightCheats = L.pickMany(fightPool.cheat, 2, `${pair.pairKey}|fight|cheat`);
  const fightAfter = L.pick(fightPool.doTogether || fightPool.fightTogether, `${pair.pairKey}|fight|after`);
  const closerPoint = L.pick(closerPool.point, `${pair.pairKey}|closer|p`);
  const closerCheats = L.pickMany(closerPool.cheat, 2, `${pair.pairKey}|closer|cheat`);

  const role = powerDynamic(a, b);
  const roleLine = rel === '동료'
    ? { ...role, ...(WORK_ROLE[role.god] || WORK_ROLE.비견) }
    : role;
  const origin = originOf(a, b);
  const meet = rel === '동료' ? (WORK_MEET[origin.elementKey] || WORK_MEET.same) : origin.meet;
  const golden = app.todayHub?.golden || '';
  const mode = app.ui.pairMode === 'life' ? 'life' : 'work';
  const day = todayPairView(pair, app.today, golden);
  const rem = remedyOf(pair, day.verdict);
  const fit = FIT_GLYPH[pair.archKey] || { g: '速', en: 'SAME SPEED' };
  const clash = CLASH_GLYPH[pair.archKey] || { g: '異', en: 'DIFFERENT' };
  const praise = rel === '동료' ? (WORK_PRAISE[b.godDominant] || WORK_PRAISE.비겁) : rem.praise;
  const praiseLine = String(praise.say || '').replace(/\{b\}/g, b.name);
  const loveLine = rel === '연인' ? LOVE_LINE[pair.archKey] || '' : '';

  const rail = `<div class="prail" role="list" aria-label="사람 바꾸기">
    ${app.people.map((p) => `<button class="prail-item ${p.id === b.id ? 'on' : ''}" data-act="open-person" data-id="${p.id}" role="listitem">${es(p.name)}</button>`).join('')}
    <button class="prail-item add" data-act="close-pair">목록</button>
  </div>`;

  const modeTabs = `<div class="mtabs" role="tablist" aria-label="보는 방식">
    ${[['work', '일할 때'], ['life', '사석에서']].map(([k, l]) => `<button data-act="pair-mode" data-key="${k}" class="${mode === k ? 'on' : ''}" role="tab" aria-selected="${mode === k}">${l}</button>`).join('')}
  </div>`;

  const workA = origin.work.a.split(a.name).join('').trim();
  const workB = origin.work.b.split(b.name).join('').trim();
  const sameWork = workA === workB;
  const modeBody = mode === 'work'
    ? [
      sameWork
        ? `<p class="bb-l">${es(a.name)}·${es(b.name)} 둘 다 ${es(clip(workA.replace(/^쪽은\s*/, ''), 46))}</p>`
        : `<p class="bb-l">${es(clip(origin.work.a, 58))}</p><p class="bb-l">${es(clip(origin.work.b, 58))}</p>`,
      KEYLINE('부딪히는 지점', clip(origin.work.diff, 42)),
    ].join('')
    : [
      `<p class="bb-l">${es(clip(origin.life.a, 52))}</p>`,
      `<p class="bb-l">${es(clip(origin.life.b, 52))}</p>`,
      KEYLINE('서운한 날', clip(origin.life.diff, 44)),
      KEYLINE('편해지는 법', clip(origin.life.comfort, 40)),
    ].join('');

  const pages = [
    page({
      no: 1,
      label: '케미 커버',
      first: true,
      action: `<button class="mini" data-act="open-edit-person" data-id="${b.id}">정보</button><button class="mini" data-act="open-share">표지</button>`,
      visual: vDuo({
        score: pair.score,
        band: `${pair.band.label} · 오늘 ${pair.todayScore}점`,
        title: voice.nickname,
        line: meta.voiceLabel,
        a: a.name,
        b: b.name,
        elA: elLabel(a.dayElement),
        elB: elLabel(b.dayElement),
        relLabel: meta.kicker,
        colorA: colorHex(a.dayElement),
        softA: colorSoft(a.dayElement),
        colorB: colorHex(b.dayElement),
        softB: colorSoft(b.dayElement),
        dateLabel: d.todayLabel(app.todayDate),
      }),
      head: es(clip(pair.band.line, 46)),
      desc: es(clip(`${voice.tag} · ${pair.how.label}`, 60)),
      body: [
        rail,
        BB('관계 주도권', [
          `<p class="bb-l"><span class="k">나 · ${es(roleLine.me)}</span> ${es(pair.b.name)} · ${es(roleLine.other)}</p>`,
          `<p class="bb-l">${es(clip(roleLine.line, 56))}</p>`,
        ]),
      ].join(''),
      foot: `<div class="ctas">
        <button class="btn primary" data-act="open-share">표지 저장</button>
        <button class="btn ghost" data-act="copy-chemi">요약 복사</button>
      </div>`,
    }),
    page({
      no: 2,
      label: '사주로 본 두 사람',
      visual: vGlyph({ glyph: `${EL_HANJA[a.dayElement] || ''}${EL_HANJA[b.dayElement] || ''}`, en: 'TWO CHARTS', sub: `${elLabel(a.dayElement)} × ${elLabel(b.dayElement)}`, bars: [{ n: 1, pct: 50, color: colorHex(a.dayElement) }, { n: 1, pct: 50, color: colorHex(b.dayElement) }] }),
      head: es(clip2(meet.title, 30)),
      desc: es(clip(meet.line, 64)),
      body: [
        BB('이 사이의 요령', [`<p class="bb-l">${es(clip(meet.tip, 62))}</p>`]),
        BB('채워주는 자리', origin.fill.slice(0, 2).map((t) => `<p class="bb-l">${es(clip(t, 58))}</p>`)),
        BB('이 사이 한 가지', [`<p class="bb-l">${es(clip(voice.fact, 62))}</p>`]),
        BB('MODE', [`${modeTabs}<div class="mode-body">${modeBody}</div>`]),
      ].join(''),
    }),
    page({
      no: 3,
      label: '오늘 둘의 케미',
      cls: 'invert',
      visual: vNum({ num: pair.todayScore, unit: '점', en: 'TODAY', who: `${a.name} × ${b.name}`, sub: `${app.todayHub?.dateLabel || d.todayLabel(app.todayDate)} · ${pair.todayBand.label}` }),
      head: es(clip(day.between.head, 34)),
      desc: es(clip(day.state.line, 64)),
      body: [
        ROWS([
          { k: '둘 사이', v: clip(day.between.bonds, 66) },
          { k: '오늘 할 것', v: clip(day.state.tip, 42) },
          { k: '대화 주제', v: clip(day.talk.topic, 40) },
          { k: golden ? '골든타임' : '자리', v: golden || clip(day.talk.place, 40) },
        ]),
      ].join(''),
    }),
    page({
      no: 4,
      label: '잘 맞는 것',
      visual: vPoster({
        big: fit.g,
        en: `SYNC · ${fit.en}`,
        title: `${(meta.situations || SITUATIONS).find((s) => s.key === sit)?.label || ''}에 맞는 결`,
        rows: [
          { k: '관계', v: meta.kicker },
          { k: '오늘', v: `${pair.todayScore}점 · ${pair.todayBand.label}` },
        ],
        sub: pair.how.label,
        bands: [colorHex(a.dayElement), colorHex(b.dayElement)],
      }),
      head: es(clip(point, 46)),
      desc: es(clip(closerPoint, 64)),
      body: [
        sitTabs(meta, sit),
        BB('같이 하면 좋은 것', [`<p class="bb-l">${es(clip(together, 62))}</p>`]),
        BB('이렇게 말하면 통해요', cheats.map((t) => `<p class="bb-l">${es(clip(t, 56))}</p>`)),
        sit === 'fight' ? '' : BB('오늘은 아껴둘 말', bans.slice(0, 1).map((t) => `<p class="bb-l">${es(clip(t, 56))}</p>`)),
      ].join(''),
    }),
    page({
      no: 5,
      label: '부딪히는 것',
      visual: vPoster({
        big: clash.g,
        en: `FRICTION · ${clash.en}`,
        title: '부딪히는 지점과 조율법',
        rows: [
          { k: '관계', v: meta.kicker },
          { k: '총점', v: `${pair.score}점 · ${pair.band.label}` },
        ],
        bands: [colorHex(a.dayElement), colorHex(b.dayElement)],
      }),
      head: es(clip(fightPoint, 46)),
      desc: es(clip(day.between.advice, 64)),
      body: [
        BB('이 말은 금지', fightBans.map((t) => `<p class="bb-l">${es(clip(t, 56))}</p>`)),
        BB('조율법', fightCheats.map((t) => `<p class="bb-l">${es(clip(t, 56))}</p>`)),
        BB('정리한 다음', [`<p class="bb-l">${es(clip(fightAfter, 60))}</p>`]),
      ].join(''),
    }),
    page({
      no: 6,
      label: '서로를 보는 시선',
      visual: vGlyph({ glyph: '眼', en: 'BOTH LENSES', sub: `내가 보는 ${b.name} · ${josa(b.name, '이', '가')} 보는 나` }),
      head: es(clip(voice.lens.myLens, 46)),
      desc: es('같은 장면을 저쪽에서 보면 이렇게 보여요.'),
      body: [
        BB(`그 사람 눈에 비친 나`, [`<p class="bb-l">${es(clip(voice.lens.theirLens, 64))}</p>`]),
        BB('이 말로 옮기면', [`<p class="bb-l">${es(clip(voice.lens.translated, 54))}</p>`]),
        BB('이번 주에 해볼 것', [`<p class="bb-l">${es(clip(voice.lens.experiment, 62))}</p>`]),
        loveLine ? BB('마음 한 줄', [`<p class="bb-l">${es(clip(loveLine, 60))}</p>`]) : '',
      ].join(''),
    }),
    page({
      no: 7,
      label: '실전 처방',
      visual: vMoves([
        { no: '01', k: '지뢰', s: '꺼내면 안 되는 말' },
        { no: '02', k: '첫 마디', s: '오늘 바로 던질 한마디' },
        { no: '03', k: '한 방', s: '기분 풀리는 말' },
        { no: '04', k: '자리', s: '어울리는 곳·피할 약속' },
      ], '오늘 쓸 네 가지만'),
      head: es(clip(closerCheats[0] || closerPoint, 46)),
      desc: es(clip('오늘 쓸 네 가지만 한 장에 모았어요.', 40)),
      body: [
        `<div class="rx"><p class="rx-k">01 지뢰</p><p class="rx-b">${es(clip(day.between.avoid, 62))}</p></div>`,
        `<div class="rx"><p class="rx-k">02 첫 마디</p><div class="say"><p>${es(rem.opener)}</p><button class="mini" data-act="copy-first" data-text="${es(rem.opener)}">복사</button></div></div>`,
        `<div class="rx"><p class="rx-k">03 한 방</p><p class="rx-b">${es(clip(praiseLine, 62))}</p></div>`,
        `<div class="rx"><p class="rx-k">04 자리</p><p class="rx-b">${es(clip(rem.place, 62))}</p></div>`,
      ].join(''),
      foot: `<div class="ctas three">
        <button class="btn primary" data-act="open-share">표지 저장</button>
        <button class="btn ghost" data-act="copy-chemi">공유</button>
        <button class="btn ghost" data-act="next-person">다음 사람</button>
      </div>`,
    }),
  ];
  return feedShell(app, 'chemi', pages, { total: pages.length });
}

export function renderChemi(app) {
  if (app.pair && app.ui.pairOpen) return renderPairFeed(app);
  return renderPeople(app);
}

/* ---------------- 내 사람들 (카탈로그) ---------------- */
function relOf(p) {
  const r = p?.raw?.relation || p?.relation;
  return RELATIONS.includes(r) ? r : '친구';
}

function catCard(app, p, i) {
  const score = app.scores?.[p.id]?.score;
  const selecting = Boolean(app.ui.selectMode);
  const on = selecting && (app.ui.selected || []).includes(p.id);
  return `<div class="citem ${on ? 'on' : ''}" data-name="${d.esc(p.name)}">
    <button class="citem-main" data-act="${selecting ? 'select' : 'open-person'}" data-id="${p.id}" aria-pressed="${on}">
      <span class="citem-no">No.${pad2(i + 1)}</span>
      <span class="citem-ini" aria-hidden="true">${d.esc(d.initials(p.name))}</span>
      <span class="citem-name">${d.esc(p.name)}${p.preset ? '<i class="pc-tag">예시</i>' : ''}</span>
      <span class="citem-meta">${relOf(p)} · ${d.esc(d.birthLabel(p.raw))}</span>
      <span class="citem-foot">
        <span class="citem-el"><i style="background:${colorHex(p.dayElement)}"></i>${d.esc(elLabel(p.dayElement))}</span>
        ${selecting ? `<span class="hbox ${on ? 'on' : ''}" aria-hidden="true"></span>` : (score != null ? `<span class="citem-score">${score}<i>점</i></span>` : '<span></span>')}
      </span>
    </button>
    ${selecting ? '' : `<button class="citem-cover" data-act="save-cover" data-id="${p.id}" aria-label="${d.esc(p.name)} 케미 표지 저장">표지</button>`}
  </div>`;
}

export function renderPeople(app) {
  const all = app.people;
  const rel = app.ui.rel || 'all';
  const list = all.filter((p) => rel === 'all' || relOf(p) === rel);
  const filters = `<div class="filters">
    <button class="fl ${rel === 'all' ? 'on' : ''}" data-act="rel" data-rel="all">전체</button>
    ${RELATIONS.map((r) => `<button class="fl ${rel === r ? 'on' : ''}" data-act="rel" data-rel="${r}">${r}</button>`).join('')}
  </div>`;

  const grid = all.length ? `<div class="cgrid">
    ${list.map((p) => catCard(app, p, all.indexOf(p))).join('')}
    <button class="citem add" data-act="open-add">
      <span class="citem-no">No.+</span>
      <span class="citem-plus" aria-hidden="true">+</span>
      <span class="citem-name">새 사람</span>
      <span class="citem-meta">생일만 알면 돼요</span>
    </button>
  </div>` : `<div class="empty-box">
    <b>아직 등록된 사람이 없어요</b>
    <p>첫 사람을 올려보세요. 상대 생일만 알면 바로 케미가 나와요.</p>
    <div class="cta-row">
      <button class="btn primary" data-act="open-add">상대 추가</button>
      <button class="btn ghost" data-act="open-invite">초대 링크</button>
    </div>
  </div>
  <div class="sample-box">
    <div class="sample-head"><b>예시로 먼저 볼까요</b><span>누르면 예시 사람이 올라가고 케미가 바로 열려요</span></div>
    <div class="cta-row">
      ${SAMPLE_PEOPLE.map((s) => `<button class="mini" data-act="add-sample" data-key="${s.key}">${d.esc(s.name)} · ${d.esc(s.role)}</button>`).join('')}
    </div>
  </div>`;

  return `${themeMeta(app, '내 사람들')}
  <main class="docpage people" data-page="people">
    <section class="doc-cover">
      <div class="kick"><span>내 사람들</span><span class="kick-sep"></span><span>생일만 알면</span></div>
      <h1 class="doc-h">사람마다,<br/>케미는 다르니까</h1>
      <p class="doc-lead">생일만 알면 그 사람과 내 사주가 어디서 맞고 어디서 부딪히는지 일곱 장으로 펼쳐 볼 수 있어요.</p>
    </section>
    ${filters}
    ${grid}
    ${all.length >= 2 ? `<div class="ppl-tools">
      ${app.ui.selectMode ? '<button class="btn ghost sm" data-act="toggle-select">선택 그만두기</button>' : '<button class="btn ghost sm" data-act="toggle-select">여러 명 비교하기</button>'}
      <button class="btn ghost sm" data-act="open-invite">초대 링크</button>
    </div>` : ''}
    ${app.ui.selectMode ? `<div class="compare-bar">
      <span>${app.ui.selected.length}명 선택</span>
      <button class="btn primary sm" data-act="open-group" ${app.ui.selected.length >= 2 ? '' : 'disabled'}>${app.ui.selected.length >= 3 ? '모임 케미 보기' : '둘 사이 케미'}</button>
    </div>` : ''}
    <p class="colophon">생일로 원국을 세우고, 두 사람의 기운이 만나는 방식으로 봤어요. 재미로 보는 콘텐츠이고 사람을 단정하지 않아요.</p>
  </main>
  ${tabbar('chemi')}`;
}

export function renderPeopleSelectable(app) {
  return renderPeople(app);
}

/* ---------------- 초대장 ---------------- */
export function renderInvite(app) {
  const inv = app.invite;
  if (!inv) return renderOnboarding(app);
  const done = app.invitePair;
  if (done) {
    const { pair } = done;
    return `${themeMeta(app, '초대장')}
    <main class="docpage" data-page="invite-result">
      <section class="doc-cover">
        <div class="kick"><span>SAJU-CHEMI</span><span class="kick-sep"></span><span>케미 초대장</span></div>
        <h1 class="doc-h">${es(pair.nickname)}</h1>
        <p class="doc-lead">${es(pair.a.name)} × ${es(pair.b.name)} · ${pair.score}점 · ${es(pair.band.label)}</p>
      </section>
      <div class="talk">
        <h3>둘이 만나면</h3>
        <p>${es(clip(pair.band.line, 70))}</p>
      </div>
      <div class="stack mt24">
        <button class="btn primary" data-act="invite-save">케미 목록에 저장하고 전체 보기</button>
        <button class="btn ghost" data-act="invite-restart">다른 사람으로 다시 보기</button>
      </div>
      <p class="colophon">초대장으로 만든 케미예요. 저장하면 이 기기 목록에 남아요.</p>
    </main>`;
  }
  return `${themeMeta(app, '초대장')}
  <main class="docpage" data-page="invite">
    <section class="doc-cover">
      <div class="kick"><span>SAJU-CHEMI</span><span class="kick-sep"></span><span>가입 없이 바로</span></div>
      <h1 class="doc-h">${es(inv.n)}님이<br/>케미 초대장을 보냈어요</h1>
      <p class="doc-lead">내 생일만 넣으면 케미가 바로 나와요. 시간은 몰라도 돼요.</p>
    </section>
    <form id="form-invite" autocomplete="off" class="mt24">
      <div class="form">
        <div class="field"><div class="label">내 별명</div>
          <div class="inputwrap">
            <input class="input" id="iv-name" placeholder="나" value="나" maxlength="12"/>
            <span class="input-hint">여기에 입력</span>
          </div></div>
        ${birthField('iv', {})}
        <div class="field">${timeField('iv', '')}</div>
        <div class="field"><div class="label">성별</div>${genderSeg('iv', 'F')}</div>
      </div>
      <button type="submit" class="btn primary mt16">케미 열기</button>
    </form>
    <p class="colophon">재미로 보는 콘텐츠예요. 내 정보는 이 기기에만 저장돼요.</p>
  </main>`;
}

export function stepFormHtml(o) {
  return stepForm(o);
}

/** 공유 카드에 쓸 한 벌 — 관계 톤이 적용된 이름·한 줄·금지말 */
export function shareVoiceFor(pair) {
  const rel = relationOf(pair.b);
  const meta = metaOf(rel);
  const L = makeLedger();
  const v = voiceOf(pair, rel, L);
  const sit = v.sit('usual') || {};
  const rawBan = L.pick(sit.ban, `${pair.pairKey}|share|ban`) || '';
  const ban = rel === '친구' ? friendTone(rawBan) : rawBan;
  return {
    relation: rel,
    kicker: meta.kicker,
    coverLabel: meta.coverLabel,
    nickname: v.nickname,
    tag: v.tag,
    fact: v.fact,
    ban,
  };
}

export { RELATIONS };
