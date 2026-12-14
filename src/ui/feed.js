/**
 * 풀스크린 피드 지면 — 세로 스냅 · 한 화면 한 콘텐츠
 * 인스타 릴스처럼 스크롤하면 비주얼이 올라오며 다음 지면으로 넘어간다.
 * 상단 제호·하단 탭바는 고정, 지면은 100dvh 한 장.
 */
import * as d from './dom.js';
import { hanjaNote } from '../content/hanja.js';

export const pad2 = (n) => String(n).padStart(2, '0');

const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

/** 상단 오른쪽 호수 표기 — DEC 2026 */
export function issueStamp(date = new Date()) {
  return `${MON[date.getMonth()]} ${date.getFullYear()}`;
}

export const TABS = [
  { key: 'today', label: '오늘' },
  { key: 'me', label: '내 사주' },
  { key: 'calendar', label: '달력' },
  { key: 'chemi', label: '케미' },
];

/** 상단 고정 헤더 — 왼쪽 ■ SAJU-CHEMI, 오른쪽 날짜 · 페이지 인디케이터 · 야간 토글 */
export function topbar(app, opts = {}) {
  const dark = app.ui.theme === 'dark';
  const index = opts.index || 1;
  const total = opts.total || 1;
  const meta = opts.meta || `${pad2(index)} / ${pad2(total)}`;
  return `<header class="topbar">
    <div class="topbar-brand">
      ${opts.back ? `<button class="mini tback" data-act="${opts.backAct || 'close-pair'}">${d.esc(opts.back)}</button>` : ''}
      <span class="mark" aria-hidden="true"></span><button class="brand" data-act="home" aria-label="사주케미 메인으로">SAJU-CHEMI</button>
    </div>
    <div class="topbar-meta">
      <span class="issue">${issueStamp(app.todayDate)}</span>
      <span class="dot" aria-hidden="true">·</span>
      <span class="pind" id="page-ind" data-total="${pad2(total)}">${meta}</span>
      <button class="tog" data-act="theme" aria-pressed="${dark}" aria-label="${dark ? '낮 지면으로 보기' : '밤 지면으로 보기'}">${dark ? 'DAY' : 'NIGHT'}</button>
    </div>
  </header>`;
}

/** 하단 고정 탭바 — 아이콘 없이 텍스트만 */
export function tabbar(active) {
  return `<nav class="tabbar" aria-label="주요 화면">
    ${TABS.map((t) => `<button data-act="tab" data-tab="${t.key}" class="tab ${active === t.key ? 'on' : ''}" aria-current="${active === t.key ? 'page' : 'false'}">${t.label}</button>`).join('')}
  </nav>`;
}

/** 피드 화면 전체 틀 */
export function feedShell(app, tab, pages, opts = {}) {
  return `${topbar(app, { total: pages.length, ...opts })}
  <main class="feed" data-feed="${tab}" aria-label="${TABS.find((t) => t.key === tab)?.label || ''}">
    ${pages.join('')}
  </main>
  ${tabbar(tab)}`;
}

/** 지면 한 장 — 키커(번호·라벨) · 비주얼 · 헤드라인 · 설명(2줄 이내)
 *  body 를 넣으면 '리치 지면': 포스터는 위에 고정, 아래 본문만 자기 높이에서 스크롤된다. */
export function page(o) {
  const rich = Boolean(o.body);
  return `<section class="page ${rich ? 'rich' : ''} ${o.cls || ''}" data-idx="${o.no}" data-page-no="${pad2(o.no)}">
    <div class="page-kick">
      <span class="no">${pad2(o.no)}</span>
      <span class="lab">${d.esc(o.label)}</span>
      ${o.action ? `<span class="kick-tools">${o.action}</span>` : ''}
    </div>
    <div class="visual">${o.visual || ''}</div>
    <div class="copy">
      ${o.head ? `<h1 class="hl">${o.head}</h1>` : ''}
      ${o.desc ? `<p class="desc">${o.desc}</p>` : ''}
      ${o.note ? `<p class="ide">${o.note}</p>` : ''}
      ${o.foot ? `<div class="foot">${o.foot}</div>` : ''}
    </div>
    ${rich ? `<div class="rbody" data-rbody>${o.body}</div>` : ''}
  </section>`;
}

/* ---------------- 글 다듬기 ---------------- */

/** 문장 단위로 자른다 (lookbehind 없이 — iOS 16.4 미만 대응) */
function sentences(text) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (!s) return [];
  const out = [];
  let buf = '';
  for (const ch of s) {
    buf += ch;
    if (ch === '.' || ch === '!' || ch === '?') {
      if (buf.trim()) out.push(buf.trim());
      buf = '';
    }
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}

/** 한 문장으로 줄이고 길면 단어 경계에서 자른다 — 설명 2줄 유지용.
 *  따옴표 안에서 끊기면 따옴표 앞까지만 남긴다(문장이 부러져 보이지 않게). */
export function clip(text, max = 46) {
  const list = sentences(text);
  if (!list.length) return '';
  const s = list[0];
  if (s.length <= max) return s;
  let cut = s.slice(0, max);
  const sp = cut.lastIndexOf(' ');
  if (sp > max * 0.6) cut = cut.slice(0, sp);
  const open = Math.max(cut.lastIndexOf('"'), cut.lastIndexOf('“'));
  if (open > 0) {
    const after = cut.slice(open + 1);
    const closed = /["”]/.test(after) || /["”]$/.test(cut);
    if (!closed) cut = cut.slice(0, open);
  }
  return `${cut.replace(/[,.·\s]+$/, '')}…`;
}

/** 두 문장까지 — 헤드라인이 문장 하나로 안 끝날 때 */
export function clip2(text, max = 60) {
  const list = sentences(text);
  if (!list.length) return '';
  const joined = list.slice(0, 2).join(' ');
  return joined.length <= max ? joined : clip(text, max);
}

/** '밤 8시~10시' → { start: '20:00', end: '22:00' } */
export function timeRange(text) {
  const nums = (String(text).match(/\d+/g) || []).map(Number);
  if (nums.length < 2) return null;
  let [a, b] = nums;
  const pm = /밤|오후|저녁/.test(text);
  if (pm && a < 12) {
    a += 12;
    if (b < 12) b += 12;
  }
  return { a, b, start: `${pad2(a)}:00`, end: `${pad2(b)}:00` };
}

export const EL_HANJA = { 목: '木', 화: '火', 토: '土', 금: '金', 수: '水' };

/** 한자 아래에 붙는 (발음) + 짧은 해석 — 한자가 덩그러니 나오지 않게 */
export function hjNote(text, cls = '') {
  const n = hanjaNote(text);
  if (!n) return '';
  return `<div class="hjnote ${cls}"><span class="hjread">(${d.esc(n.read)})</span><span class="hjmean">${d.esc(n.mean)}</span></div>`;
}

/* ---------------- 비주얼 ---------------- */

/** 비주얼 액자 — 옅은 지면 + 1px 테두리 안에 그래픽 한 덩이 */
export function vFrame(inner, cls = '') {
  return `<div class="vframe ${cls ? `v-${cls}` : ''}"><div class="visual-inner">${inner}</div></div>`;
}

/** 거대한 한자 1~2자 + 영문 서브라벨 */
export function vHanja(o) {
  const two = Array.from(o.glyph || '').length > 1;
  return vFrame(`
    <div class="vglyph ${two ? 'vtwo' : ''}" ${o.color ? `style="color:${o.color}"` : ''}>${d.esc(o.glyph || '')}</div>
    ${hjNote(o.glyph || '')}
    ${o.en ? `<div class="ven">${d.esc(o.en)}</div>` : ''}
    ${o.sub ? `<div class="vsub">${d.esc(o.sub)}</div>` : ''}
  `, o.cls || 'glyph');
}

/** 리치 지면용 가로 포스터 — 왼쪽 큰 글자/숫자, 오른쪽 영문·설명 */
export function vBand(o) {
  return vFrame(`
    <div class="vband-mainbox">
      <div class="vband-main ${o.size || ''}">${d.esc(o.big || '')}</div>
      ${hjNote(o.big || '')}
    </div>
    <div class="vband-side">
      ${o.en ? `<div class="ven">${d.esc(o.en)}</div>` : ''}
      ${o.sub ? `<div class="vsub">${d.esc(o.sub)}</div>` : ''}
    </div>
  `, 'band');
}

/** 거대한 숫자 (지수·점수) */
export function vNum(o) {
  return vFrame(`
    <div class="vnum">${d.esc(String(o.num))}</div>
    ${o.en ? `<div class="ven">${d.esc(o.en)}</div>` : ''}
    ${o.sub ? `<div class="vsub">${d.esc(o.sub)}</div>` : ''}
  `, o.cls || 'num');
}

/** 지수 + 일진 한자를 한 액자에 */
export function vToday(o) {
  return vFrame(`
    <div class="vnum sm">${d.esc(String(o.num))}</div>
    <div class="vdiv" aria-hidden="true"></div>
    <div class="vglyph small">${d.esc(o.glyph || '')}</div>
    ${hjNote(o.glyph || '')}
    <div class="ven">${d.esc(o.en || '')}</div>
    ${o.sub ? `<div class="vsub">${d.esc(o.sub)}</div>` : ''}
  `, 'today');
}

/** 오늘의 둘 — 점수와 오늘 일진 한자를 한 줄에 (리치 지면 포스터 높이에 맞춘 압축형) */
export function vDay(o) {
  return vFrame(`
    <div class="vday-main">
      <div class="vnum sm">${d.esc(String(o.num))}<i>점</i></div>
      <div class="ven">${d.esc(o.en || '')}</div>
      <div class="vsub">${d.esc(o.sub || '')}</div>
    </div>
    <div class="vday-hanja">
      <div class="vglyph small">${d.esc(o.glyph || '')}</div>
      ${hjNote(o.glyph || '')}
    </div>
  `, 'day');
}

/** 거대한 시간 숫자 */
export function vTime(o) {
  return vFrame(`
    <div class="vclock">${d.esc(o.start)}</div>
    <div class="ven">${d.esc(o.en || 'GOLDEN HOURS')}</div>
    ${o.range ? `<div class="vsub">${d.esc(o.range)}</div>` : ''}
  `, 'clock');
}

/** 오행 5색 색면 — 세로 막대를 비율만큼 */
export function vElements(bars) {
  return vFrame(`
    <div class="vbars">
      ${bars.map((b) => `<span class="vbar" style="--h:${Math.max(8, Math.min(100, b.n * 22))}%;--c:${b.color}">
        <b>${b.n}</b>
      </span>`).join('')}
    </div>
    <div class="vlabels">
      ${bars.map((b) => `<span class="vlabel ${b.n === 0 ? 'none' : ''}"><i style="background:${b.color}"></i>${d.esc(EL_HANJA[b.e] || '')}<em>${d.esc(b.label)}</em></span>`).join('')}
    </div>
  `, 'elements');
}

/** 큰 질문 문장 — 검은 지면 반전 */
export function vQuestion(text) {
  return `<div class="visual-inner vquestion-wrap"><h1 class="vquestion">${d.esc(text)}</h1></div>`;
}

/** 원국 네 기둥 표 — 이 지면의 표 하나. bare 면 액자 없이 본문 안에 바로 놓는다. */
export function vPillars(pillars, hasHour, opts = {}) {
  const order = ['year', 'month', 'day', 'hour'];
  const byKey = Object.fromEntries(pillars.map((p) => [p.key, p]));
  const cols = order.filter((k) => k !== 'hour' || hasHour);
  const head = cols.map((k) => `<th scope="col">${byKey[k] ? d.esc(byKey[k].label.replace('주', '')) : '시'}</th>`).join('');
  const cell = (k, field, cls) => {
    const p = byKey[k];
    if (!p) {
      return `<td class="${cls}"><button class="ptd empty" data-act="pillar-sheet" data-key="hour" aria-label="시주 자리 풀이"><span class="pglyph">?</span><span class="phg">시간 모름</span></button></td>`;
    }
    const hanja = field === 'stem' ? p.stemHanja : p.branchHanja;
    const hangul = field === 'stem' ? p.stem : p.branch;
    const color = field === 'stem' ? p.stemElement : p.branchElement;
    const note = hanjaNote(hanja);
    return `<td class="${cls}"><button class="ptd" data-act="pillar-sheet" data-key="${k}" aria-label="${d.esc(p.label)} ${d.esc(hangul)} 자리 풀이">
      <span class="pglyph" style="color:${d.esc(colorHex(color))}">${d.esc(hanja)}</span>
      <span class="phg">(${d.esc(hangul)})</span>
      ${note ? `<span class="pmean">${d.esc(note.mean)}</span>` : ''}
    </button></td>`;
  };
  const table = `<table class="vtable vpillars">
      <thead><tr><th scope="col" class="corner">자리</th>${head}</tr></thead>
      <tbody>
        <tr><th scope="row">위</th>${cols.map((k) => cell(k, 'stem', 'r1')).join('')}</tr>
        <tr><th scope="row">아래</th>${cols.map((k) => cell(k, 'branch', 'r2')).join('')}</tr>
      </tbody>
    </table>`;
  if (opts.bare) return table;
  return vFrame(table, 'table');
}

const COLOR = { 목: 'var(--el-mok)', 화: 'var(--el-hwa)', 토: 'var(--el-to)', 금: 'var(--el-geum)', 수: 'var(--el-su)' };
export function colorHex(el) {
  return COLOR[el] || 'var(--ink)';
}

/** 월간 격자 달력 — 1px 헤어라인 표 하나 */
export function vCalendar(cal, sel) {
  const rows = cal.rows.map((row) => `<tr>${row.map((c) => {
    if (c.blank) return '<td class="vblank"></td>';
    const on = sel && sel.date === c.date;
    const cls = ['vday', c.level === 'good' ? 'good' : '', (c.level === 'bad' || c.level === 'caution') ? 'care' : '', c.isToday ? 'today' : '', on ? 'sel' : ''].filter(Boolean).join(' ');
    return `<td><button class="${cls}" data-act="day" data-date="${c.date}" aria-label="${c.day}일 ${d.esc(c.iljin || '')}" aria-pressed="${Boolean(on)}">
      <span class="vday-n">${c.day}</span><span class="vday-dot"></span>
    </button></td>`;
  }).join('')}</tr>`).join('');
  return vFrame(`
    <table class="vtable vcal">
      <caption>${d.esc(cal.label)}</caption>
      <thead><tr>${cal.head.map((h, i) => `<th scope="col" class="${i === 0 ? 'sun' : i === 6 ? 'sat' : ''}">${d.esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
  `, 'table');
}

/** 대운·올해 — 거대한 타이포 한 덩이 */
export function vFlow(o) {
  return vFrame(`
    ${o.glyph ? `<div class="vglyph vtwo" ${o.color ? `style="color:${o.color}"` : ''}>${d.esc(o.glyph)}</div>` : ''}
    ${o.glyph ? hjNote(o.glyph) : ''}
    <div class="vyear">${d.esc(o.year)}</div>
    <div class="ven">${d.esc(o.en || '')}</div>
    ${o.sub ? `<div class="vsub">${d.esc(o.sub)}</div>` : ''}
  `, 'flow');
}

/** 케미 표지 — 점수 + 두 이름 */
export function vCover(o) {
  return vFrame(`
    <div class="vcovscore">${d.esc(String(o.score))}<i>점</i></div>
    <div class="ven">SAJU-CHEMI · ${d.esc(o.band)}</div>
    <div class="vduo">
      <span>${d.esc(o.a)}</span><b aria-hidden="true">×</b><span>${d.esc(o.b)}</span>
    </div>
    ${o.sub ? `<div class="vsub">${d.esc(o.sub)}</div>` : ''}
  `, 'cover');
}
