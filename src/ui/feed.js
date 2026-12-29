/**
 * 풀스크린 피드 지면 — 세로 스냅 · 한 화면 한 콘텐츠
 * 탭 3개: 내 사람들 · 케미 토크 · 나
 * 원칙: 지면 한 장은 100dvh 안에서 끝난다(안쪽 스크롤 없음).
 *       비주얼이 남는 높이를 흡수해 지면 아래가 비지 않는다.
 *       숫자·막대는 지면이 열릴 때 한 번 올라온다.
 */
import * as d from './dom.js';
import { hanjaNote } from '../content/hanja.js';
import { PILLAR_SHORT } from '../core/saju.js';

export const pad2 = (n) => String(n).padStart(2, '0');

const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export function issueStamp(date = new Date()) {
  return `${MON[date.getMonth()]} ${date.getFullYear()}`;
}

export const TABS = [
  { key: 'home', label: '홈' },
  { key: 'today', label: '오늘' },
  { key: 'me', label: '내 사주' },
  { key: 'chemi', label: '케미' },
  { key: 'calendar', label: '달력' },
];

/** ── 글 다듬기 ───────────────────────────────────────────── */

/** 빈칸 템플릿·깨진 따옴표를 화면에 내보내지 않는다 (짝이 안 맞는 따옴표 한 글자만 지운다) */
function dropStrayQuote(s, q) {
  let open = false;
  let last = -1;
  for (let i = 0; i < s.length; i += 1) {
    if (s[i] !== q) continue;
    open = !open;
    last = i;
  }
  if (!open) return s;
  return s.slice(0, last) + s.slice(last + 1);
}

export function safe(text) {
  let s = String(text == null ? '' : text);
  s = s.replace(/\b(undefined|null|NaN)\b/g, '');
  s = s.replace(/\{\w+\}/g, '');
  s = s.replace(/["']\s*["']/g, '');
  s = dropStrayQuote(s, '"');
  s = dropStrayQuote(s, "'");
  return s.replace(/\s{2,}/g, ' ').trim();
}

function sentences(text) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (!s) return [];
  const out = [];
  let buf = '';
  let quote = false;
  for (const ch of s) {
    buf += ch;
    if (ch === '"' || ch === '“' || ch === '”') quote = ch === '“' ? true : ch === '”' ? false : !quote;
    if (!quote && (ch === '.' || ch === '!' || ch === '?')) {
      if (buf.trim()) out.push(buf.trim());
      buf = '';
    }
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}

/** 한 문장으로 줄이고 길면 단어 경계에서 자른다 · 따옴표 중간에서 끊지 않는다 */
export function clip(text, max = 46) {
  const list = sentences(safe(text));
  if (!list.length) return '';
  const s = list[0];
  if (s.length <= max) return s;
  let cut = s.slice(0, max);
  const sp = cut.lastIndexOf(' ');
  if (sp > max * 0.6) cut = cut.slice(0, sp);
  const open = Math.max(cut.lastIndexOf('"'), cut.lastIndexOf('“'));
  if (open > 0 && !/["”]/.test(cut.slice(open + 1))) cut = cut.slice(0, open);
  return `${cut.replace(/[,.·\s]+$/, '')}…`;
}

export function clip2(text, max = 60) {
  const list = sentences(safe(text));
  if (!list.length) return '';
  const joined = list.slice(0, 2).join(' ');
  return joined.length <= max ? joined : clip(text, max);
}

/** 문장을 max자 안에서 n개까지 — 카드 본문용 */
export function clipLines(text, max = 46, n = 1) {
  const list = sentences(safe(text));
  const out = [];
  let budget = max * n;
  for (const s of list) {
    if (budget <= 0) break;
    if (s.length <= budget) { out.push(s); budget -= s.length; } else { out.push(clip(s, Math.max(20, budget))); budget = 0; }
  }
  return out;
}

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
const ELEMENT_LABEL_PAIR = (x, y) => [x, y].filter(Boolean).join(' · ');
const EL_COLOR = { 목: 'var(--el-mok)', 화: 'var(--el-hwa)', 토: 'var(--el-to)', 금: 'var(--el-geum)', 수: 'var(--el-su)' };
const EL_SOFT = { 목: 'var(--el-mok-soft)', 화: 'var(--el-hwa-soft)', 토: 'var(--el-to-soft)', 금: 'var(--el-geum-soft)', 수: 'var(--el-su-soft)' };
export const colorHex = (el) => EL_COLOR[el] || 'var(--ink)';
export const colorSoft = (el) => EL_SOFT[el] || 'var(--surface)';

export function hjNote(text, cls = '') {
  const n = hanjaNote(text);
  if (!n) return '';
  return `<div class="hjnote ${cls}"><span class="hjread">(${d.esc(n.read)})</span><span class="hjmean">${d.esc(n.mean)}</span></div>`;
}

/* ── 중복 문장 막기 — 한 번 쓴 문장은 다음 지면에서 다시 쓰지 않는다 ── */
const normText = (s) => String(s || '').replace(/[\s.,!?~·"'“”‘’]/g, '');

function h32(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function makeLedger() {
  const seen = new Set();
  return {
    seen,
    has: (t) => seen.has(normText(t)),
    add: (t) => { if (t) seen.add(normText(t)); },
    /** 풀에서 아직 안 쓴 문장을 고른다. 다 썼으면 그중 가장 안 쓴 걸 돌려준다 */
    pick(pool, seed = '') {
      const arr = (pool || []).filter((x) => x);
      if (!arr.length) return '';
      const start = h32(String(seed)) % arr.length;
      for (let k = 0; k < arr.length; k += 1) {
        const cand = arr[(start + k) % arr.length];
        if (!seen.has(normText(cand))) { seen.add(normText(cand)); return cand; }
      }
      return arr[start];
    },
    pickMany(pool, n, seed = '') {
      const out = [];
      for (let i = 0; i < n; i += 1) {
        const v = this.pick(pool, `${seed}|${i}`);
        if (v && !out.includes(v)) out.push(v);
      }
      return out;
    },
  };
}

/* ── 상단·하단 고정 틀 ───────────────────────────────────── */

export function topbar(app, opts = {}) {
  const total = pad2(opts.total || 1);
  const index = pad2(opts.index || 1);
  /* meta: false — 지면 번호 없는 화면(벤토)은 날짜만 남긴다 */
  const meta = opts.meta === false ? '' : (opts.meta || `${index} / ${total}`);
  /* 왼쪽 제호·이름을 누르면 홈 입력으로 돌아간다 — '수정'만 내 정보 수정 */
  const brand = opts.who
    ? `<span class="mark" aria-hidden="true"></span>
      <button class="who" data-act="go-home" aria-label="${d.esc(opts.who)} · 홈으로"><span class="who-n">${d.esc(opts.who)}</span></button>
      <button class="who-e" data-act="who-me" aria-label="내 정보 수정">수정</button>`
    : `<button class="topbar-home" data-act="go-home" aria-label="홈으로"><span class="mark" aria-hidden="true"></span><span class="brand">SAJU-CHEMI</span></button>`;
  /* 지면은 라이트 고정 — 예전 'NIGHT' 토글은 오터치로 화면이 뒤집혀서 없엔다 */
  return `<header class="topbar">
    <div class="topbar-brand">${brand}</div>
    <div class="topbar-meta">
      <span class="issue">${issueStamp(app.todayDate)}</span>
      ${meta ? `<span class="dot" aria-hidden="true">·</span>
      <span class="pind" id="page-ind" data-total="${total}">${meta}</span>` : ''}
    </div>
  </header>`;
}

export function tabbar(active) {
  return `<nav class="tabbar" aria-label="주요 화면" data-active="${active}">
    ${TABS.map((t) => `<button data-act="tab" data-tab="${t.key}" class="tab ${active === t.key ? 'on is-active' : ''}" aria-current="${active === t.key ? 'page' : 'false'}">${t.label}</button>`).join('')}
  </nav>`;
}

export function feedShell(app, tab, pages, opts = {}) {
  const label = TABS.find((t) => t.key === tab)?.label || '';
  return `${topbar(app, { total: pages.length, ...opts })}
  <main class="feed" data-feed="${tab}" aria-label="${label}">
    ${pages.join('')}
  </main>
  ${tabbar(tab)}`;
}

/**
 * 지면 한 장 — kick · 비주얼 · 헤드라인/설명 · 바로 할 것 · 본문 · 발
 * 읽는 순서를 어디서나 같게 둔다: ① 쉬운 결론(p-h) ② 바로 할 행동(p-act) ③ 사주 근거(p-tools의 '사주 근거' 버튼).
 */
export function page(o) {
  const first = o.first ? 'is-active' : '';
  const vis = o.visualSize ? `vis-${o.visualSize}` : '';
  const whyBtn = o.why
    ? `<button class="mini mini-why" data-act="open-why" data-why="${d.esc(o.why)}" aria-label="사주 근거 보기">사주 근거</button>`
    : '';
  return `<section class="page ${o.cls || ''} ${vis} ${first}" data-idx="${o.no}" data-page-no="${pad2(o.no)}" data-label="${d.esc(o.label || '')}">
    <div class="p-kick">
      <span class="p-no">${pad2(o.no)}</span>
      <span class="p-lab">${d.esc(o.label || '')}</span>
      ${o.action || whyBtn ? `<span class="p-tools">${o.action || ''}${whyBtn}</span>` : ''}
    </div>
    <div class="p-visual">${o.visual || ''}</div>
    <div class="p-copy">
      ${o.head ? `<h1 class="p-h">${o.head}</h1>` : ''}
      ${o.desc ? `<p class="p-d">${o.desc}</p>` : ''}
      ${o.act ? `<p class="p-act"><span class="pa-k">${d.esc(o.actLabel || '바로 할 것')}</span><span class="pa-v">${o.actHtml ? o.act : d.esc(safe(o.act))}</span></p>` : ''}
    </div>
    ${o.body ? `<div class="p-body ${o.bodyFill ? 'fill' : ''}">${o.body}</div>` : ''}
    ${o.foot ? `<div class="p-foot">${o.foot}</div>` : ''}
  </section>`;
}

/* ── 비주얼 ──────────────────────────────────────────────── */

/** 오행 색면 — 다섯 칸을 비율만큼. 안쪽에 큰 글자를 얹는다 */
export function vField(inner, opts = {}) {
  const bars = (opts.bars || []).map((b) => `<i style="--c:${b.color};--w:${Math.max(6, b.pct || b.n * 20)}">${b.e ? `<b>${d.esc(EL_HANJA[b.e] || '')}</b>` : ''}</i>`).join('');
  return `<div class="vfield ${opts.cls || ''}">
    ${bars ? `<div class="vfield-bands" aria-hidden="true">${bars}</div>` : ''}
    <div class="vfield-inner">${inner}</div>
  </div>`;
}

/** 오늘 표지 — 지수 + 날짜 + 일진 + 오행 색면 + 오행 비율 */
export function vTodayScore(o) {
  return vField(`
    ${o.who ? `<div class="vwho">${d.esc(o.who)}</div>` : ''}
    <div class="vscore" data-count="${o.score}">${o.score}<i>점</i></div>
    <div class="vband">${d.esc(o.tierWord || '')} · ${d.esc(o.bandLabel || '오늘 지수')}</div>
    <div class="vline" aria-hidden="true"></div>
    <div class="vdate">${d.esc(o.dateLabel || '')}</div>
    <div class="vmeta">${d.esc(o.iljinLabel || '')}${o.elementLabel ? ` · ${d.esc(o.elementLabel)}` : ''}</div>
    ${o.bars ? `<div class="velg">${o.bars.map((b) => `<span class="${b.n === 0 ? 'none' : ''}"><i style="background:${b.color}"></i>${d.esc(EL_HANJA[b.e] || '')}<em>${b.pct}%</em></span>`).join('')}</div>` : ''}
  `, { bars: o.bars, cls: 'v-today' });
}

/** 골든타임 — 시작·끝 + 24시간 눈금 */
export function vClock(o) {
  const range = timeRange(o.label) || { start: '20:00', end: '22:00', a: 20, b: 22 };
  const ticks = Array.from({ length: 24 }, (_, h) => `<i class="${h >= range.a && h < range.b ? 'on' : ''}">${h % 6 === 0 ? `<b>${h}</b>` : ''}</i>`).join('');
  return `<div class="vclock">
    <div class="vc-top"><span class="ven">GOLDEN HOURS</span><span class="vc-lab">${d.esc(o.label || '')}</span></div>
    <div class="vc-mid">
      <div class="vc-range"><b>${d.esc(range.start)}</b><span>—</span><b>${d.esc(range.end)}</b></div>
      <div class="vc-scale">${ticks}</div>
    </div>
    <div class="vc-foot">${d.esc(o.sub || '이 두 시간이 제일 잘 풀려요')}</div>
  </div>`;
}

/** 포스터 — 큰 글자 + 제목 + 짧은 항목 줄. 남는 높이를 스스로 채운다 */
export function vPoster(o) {
  return `<div class="vposter">
    <div class="vp-top">
      <span class="vp-big ${Array.from(o.big || '').length > 1 ? 'two' : ''}">${d.esc(o.big || '')}</span>
      ${o.en ? `<span class="ven">${d.esc(o.en)}</span>` : ''}
    </div>
    ${o.title ? `<div class="vp-title">${d.esc(o.title)}</div>` : ''}
    <div class="vp-rows">${(o.rows || []).map((r) => (r.k
    ? `<div class="vp-row"><span class="vp-k">${d.esc(r.k)}</span><span class="vp-v">${d.esc(r.v)}</span></div>`
    : `<div class="vp-row"><span class="vp-v alone">${d.esc(r.v)}</span></div>`)).join('')}</div>
    ${o.sub ? `<p class="vp-sub">${d.esc(o.sub)}</p>` : ''}
    ${o.bands ? `<div class="vp-spine" aria-hidden="true">${o.bands.map((c) => `<i style="background:${c}"></i>`).join('')}</div>` : ''}
  </div>`;
}

/** 네 가지 수 — 피할 말 · 건넬 말 · 기분 풀기 · 어울리는 곳 */
export function vMoves(rows, sub) {
  return `<div class="vmoves">
    ${rows.map((r) => `<div class="vm-row"><span class="vm-no">${d.esc(r.no)}</span><span class="vm-k">${d.esc(r.k)}</span><span class="vm-s">${d.esc(r.s || '')}</span></div>`).join('')}
    ${sub ? `<p class="vm-sub">${d.esc(sub)}</p>` : ''}
  </div>`;
}
export function vNum(o) {
  return vField(`
    ${o.who ? `<div class="vwho">${d.esc(o.who)}</div>` : ''}
    <div class="vnum ${o.small ? 'sm' : ''}" ${typeof o.num === 'number' ? `data-count="${o.num}"` : ''}>${d.esc(String(o.num))}${o.unit ? `<i>${d.esc(o.unit)}</i>` : ''}</div>
    ${o.en ? `<div class="ven">${d.esc(o.en)}</div>` : ''}
    ${o.sub ? `<div class="vsub">${d.esc(o.sub)}</div>` : ''}
  `, { bars: o.bars, cls: `v-num ${o.cls || ''}` });
}

/** 큰 한자 하나 + 발음·해석 */
export function vGlyph(o) {
  return vField(`
    <div class="vglyph ${Array.from(o.glyph || '').length > 1 ? 'two' : ''}" ${o.color ? `style="color:${o.color}"` : ''}>${d.esc(o.glyph || '')}</div>
    ${hjNote(o.glyph || '')}
    ${o.en ? `<div class="ven">${d.esc(o.en)}</div>` : ''}
    ${o.sub ? `<div class="vsub">${d.esc(o.sub)}</div>` : ''}
  `, { bars: o.bars, cls: `v-glyph ${o.cls || ''}` });
}

/** 두 사람 대비 — 왼쪽 내 기운 색, 오른쪽 상대 기운 색 */
export function vDuo(o) {
  return `<div class="vduo">
    <div class="vduo-half left" style="--c:${o.colorA};--s:${o.softA}">
      <span class="vduo-who">나</span>
      <span class="vduo-name">${d.esc(o.a)}</span>
      <span class="vduo-el">${d.esc(o.elA)}</span>
    </div>
    <div class="vduo-half right" style="--c:${o.colorB};--s:${o.softB}">
      <span class="vduo-who">${d.esc(o.relLabel || '상대')}</span>
      <span class="vduo-name">${d.esc(o.b)}</span>
      <span class="vduo-el">${d.esc(o.elB)}</span>
    </div>
    <div class="vduo-core">
      <div class="vduo-score" data-count="${o.score}">${o.score}<i>점</i></div>
      <div class="vduo-band">${d.esc(o.band || '')}</div>
      <div class="vduo-title">${d.esc(o.title || '')}</div>
      <div class="vduo-line">${d.esc(o.line || '')}</div>
      <div class="vduo-date">${d.esc(o.dateLabel || '')}</div>
    </div>
  </div>`;
}

/** 오행 분포 — 세로 막대 5개 */
export function vBars(o) {
  const bars = o.bars || [];
  return `<div class="vbars ${o.cls || ''}">
    <div class="vbars-track">
      ${bars.map((b) => `<div class="vbar-col">
        <span class="vbar-n">${b.n}</span>
        <span class="vbar ${b.n === 0 ? 'none' : ''}" style="--h:${Math.max(6, Math.min(100, b.pct || b.n * 20))}%;--c:${b.color}"></span>
      </div>`).join('')}
    </div>
    <div class="vbars-lab">
      ${bars.map((b) => `<span class="vbl ${b.n === 0 ? 'none' : ''}"><i style="background:${b.color}"></i>${d.esc(EL_HANJA[b.e] || '')}<em>${d.esc(b.label)}</em></span>`).join('')}
    </div>
  </div>`;
}

/** 원국 네 기둥 — 일주(나)에 빨간 1px 테두리 + 연한 바탕 */
export function vPillars(pillars, hasHour) {
  const order = ['hour', 'day', 'month', 'year'].filter((k) => k !== 'hour' || hasHour);
  const byKey = Object.fromEntries(pillars.map((p) => [p.key, p]));
  const head = order.map((k) => {
    const p = byKey[k];
    return `<div class="vpillar-head ${k === 'day' ? 'is-day' : ''}">${p ? d.esc(PILLAR_SHORT[k] || p.label) : '때'}</div>`;
  }).join('');
  const body = order.map((k) => {
    const p = byKey[k];
    if (!p) {
      return `<button class="vpillar is-empty ${k === 'day' ? 'is-day' : ''}" data-act="pillar-sheet" data-key="hour" aria-label="때 기둥 풀이">
        <span class="vp-hj">?</span><span class="vp-hg">시간 모름</span>
      </button>`;
    }
    return `<button class="vpillar ${k === 'day' ? 'is-day' : ''}" data-act="pillar-sheet" data-key="${k}" aria-label="${d.esc(p.label)} ${d.esc(p.stem)}${d.esc(p.branch)} 풀이">
      <span class="vp-bar" style="background:${colorHex(p.stemElement)}"></span>
      <span class="vp-hj" style="color:${colorHex(p.stemElement)}">${d.esc(p.stemHanja)}</span>
      <span class="vp-hg">(${d.esc(p.stem)})</span>
      <span class="vp-sep" aria-hidden="true"></span>
      <span class="vp-hj" style="color:${colorHex(p.branchElement)}">${d.esc(p.branchHanja)}</span>
      <span class="vp-hg">(${d.esc(p.branch)})</span>
      <span class="vp-el">${ELEMENT_LABEL_PAIR(p.stemElement, p.branchElement)}</span>
      ${k === 'day' ? '<span class="vp-me">나</span>' : ''}
    </button>`;
  }).join('');
  return `<div class="vpillars">
    <div class="vpillar-row head">${head}</div>
    <div class="vpillar-row">${body}</div>
    <p class="vp-note">${hasHour ? '태어난 시간까지 넣은 네 기둥' : '시간을 모르면 세 기둥으로 봐요'} · 빨간 칸이 나를 뜻하는 날 기둥이에요</p>
  </div>`;
}

/** 달력 범례 — 격자보다 위에 두어 색을 먼저 읽게 한다 */
export function legendHtml() {
  return `<div class="vcal-legend">
    <span class="lg good"><i></i>좋은 날</span>
    <span class="lg care"><i></i>조심할 날</span>
    <span class="lg today"><i></i>오늘</span>
    <span class="lg sel"><i></i>고른 날</span>
  </div>`;
}

/** 한 달 격자 — 날짜 칸 하나하나가 누를 수 있는 버튼 */
export function monthGrid(cal, sel, opts = {}) {
  const rows = cal.rows.map((row) => `<div class="vcal-row">${row.map((c) => {
    if (c.blank) return '<span class="vcal-cell blank" aria-hidden="true"></span>';
    const on = sel && sel.date === c.date;
    const cls = [
      'vcal-cell',
      c.level === 'good' ? 'good' : '',
      c.level === 'bad' ? 'care' : '',
      c.level === 'caution' ? 'warn' : '',
      c.isToday ? 'today' : '',
      on ? 'sel' : '',
    ].filter(Boolean).join(' ');
    return `<button class="${cls}" data-act="day" data-date="${c.date}" aria-pressed="${Boolean(on)}" aria-label="${c.day}일 ${d.esc(c.iljin || '')}">
      <span class="vcal-n">${c.day}</span>
      ${c.isToday ? '<span class="vcal-today">오늘</span>' : ''}
    </button>`;
  }).join('')}</div>`).join('');
  return `<div class="vcal-head">${cal.head.map((h, i) => `<span class="${i === 0 ? 'sun' : i === 6 ? 'sat' : ''}">${d.esc(h)}</span>`).join('')}</div>
    <div class="vcal-body ${opts.cls || ''}">${rows}</div>`;
}

/** 월간 달력 — 좋은 날 금색 · 조심할 날 빨간색 · 오늘/고른 날 구분 */
export function vMonth(cal, sel, opts = {}) {
  return `<div class="vmonth ${opts.cls || ''}">
    <div class="vmonth-head">
      <span class="vm-title">${d.esc(cal.label)}</span>
      <span class="vm-sub">좋은 날 ${cal.good}일 · 조심할 날 ${cal.caution}일</span>
    </div>
    ${legendHtml()}
    ${monthGrid(cal, sel, opts)}
  </div>`;
}

/** 일할 때 / 사석에서 — 두 색면 대비 */
export function vSplit(o) {
  return `<div class="vsplit">
    <div class="vsplit-half" style="--c:${o.leftColor || 'var(--el-mok)'};--s:${o.leftSoft || 'var(--surface)'}"><span>${d.esc(o.left)}</span></div>
    <div class="vsplit-half" style="--c:${o.rightColor || 'var(--el-hwa)'};--s:${o.rightSoft || 'var(--surface)'}"><span>${d.esc(o.right)}</span></div>
    <div class="vsplit-core"><b>${d.esc(o.big || '')}</b><span>${d.esc(o.sub || '')}</span></div>
  </div>`;
}

/** 대운·올해·이달 — 지금 계절 · 올해 · 이달을 세 줄 큰 글자로 */
export function vFlow(o) {
  return `<div class="vflow">
    ${(o.rows || []).map((r, i) => `<div class="vflow-row ${i === 0 ? 'now' : ''}">
      <span class="vf-k">${d.esc(r.k)}</span>
      <span class="vf-g">${d.esc(r.glyph || '')}</span>
      <span class="vf-t">${d.esc(r.title || '')}</span>
    </div>`).join('')}
    ${o.sub ? `<p class="vf-sub">${d.esc(o.sub)}</p>` : ''}
  </div>`;
}
