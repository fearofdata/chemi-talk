/**
 * chemi-talk v18.6.0 — 오늘 탭 하단 5블록 시각화 개편 (CD1 벤토 × 시각화)
 *
 *  · ① 이번 달 좋은 날 · 조심할 날 Top 3 — 이달 캘린더 미니 히트맵(엔진 dayOf 점수·등급)
 *       좋은 날 Top 3 라임 #BFFF00 · 조심할 날 Top 3 로즈 #FFE4E9/#BE123C · 오늘 #0A0A0A 핀·테두리
 *       + 1·2·3등 순위 카드(점수 가로 미니 게이지 · 일진 칩 · 날짜/요일 · 누르면 v15-day 시트)
 *  · ② 오늘 내 하루 전체 이야기 — 3단계 타임라인(오전 → 핵심 → 결정) + 다크 부적 인용 배너(#0B0D10)
 *  · ③ 사주 풀이 — 나 ↔ 오늘 1줄 노드 요약 + CD1 2×2 타일(행운 방향 · 어울리는 곳 · 오늘 결정 · 골든타임)
 *  · ④ 잠들기 전 — 밤 무드 다크 벤토 카드 3칸(#0B0D10 · 라임/스카이/앰버 포인트): 비울 것 · 한 생각 · 은근한 기회
 *  · ⑤ 내 사주 속사정 6가지 — 2×3 시각 벤토 타일(아이콘 + 짧은 제목 + 1줄 핵심 키워드 + ›)
 *       타일을 누르면 상세 바텀 시트(엔진 전체 내용 + 닫기 단독 #0A0A0A/#BFFF00)
 *
 *  모든 날짜·점수·간지·추천·키워드는 엔진 계산값(todayHub · todayFortune · monthTops · todaySelfDetailDeck/PopupOf)만 쓴다.
 */
import * as d from './dom.js';
import { safe } from './feed.js';
import { todaySelfDetailPopupOf } from '../core/todayHub.js';
import { MONTH_TOP_LABEL } from '../content/diversity.js';

const es = (t) => d.esc(safe(t));
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

/* ══════════════════════════════════════════════════════════
   ① 이번 달 좋은 날 · 조심할 날 — 미니 히트맵 + 순위 카드
   ══════════════════════════════════════════════════════════ */

/** 한 달 달력 미니 히트맵 — 날짜마다 엔진 점수·등급, Top 3 강조, 오늘 검정 핀. 셀을 누르면 v15-day 시트 */
export function monthHeatmapHtml(tops) {
  const days = tops?.days || [];
  const cells = [];
  const lead = days.length ? (days[0].dow || 0) : 0;
  for (let i = 0; i < lead; i += 1) cells.push('<span class="v186-cal-blank" aria-hidden="true"></span>');
  days.forEach((x) => {
    const topTxt = x.top === 'good' ? ' · 좋은 날 Top 3' : x.top === 'bad' ? ' · 조심할 날 Top 3' : '';
    const cls = `v186-cal-cell lv-${x.level}${x.top ? ` top-${x.top}` : ''}${x.isToday ? ' is-today' : ''}${x.past ? ' is-past' : ''}`;
    cells.push(`<button type="button" class="${cls}" data-act="v15-day" data-date="${es(x.iso)}" data-score="${x.score}" data-level="${es(x.level)}" data-top="${es(x.top || '')}"${x.isToday ? ' aria-current="date"' : ''} aria-label="${x.month}월 ${x.day}일 ${es(x.iljin)} ${x.score}점${topTxt}${x.isToday ? ' · 오늘' : ''}"><span class="v186-cal-d">${x.day}</span><span class="v186-cal-s">${x.score}</span>${x.isToday ? '<i aria-hidden="true" class="v186-cal-pin"></i>' : ''}</button>`);
  });
  while (cells.length % 7 !== 0) cells.push('<span class="v186-cal-blank" aria-hidden="true"></span>');
  const head = WEEK.map((w, i) => `<span class="v186-cal-w${i === 0 ? ' sun' : i === 6 ? ' sat' : ''}">${w}</span>`).join('');
  return `<div class="v186-cal" data-v186cal data-month="${tops.year}-${String(tops.month).padStart(2, '0')}">
      <div class="v186-cal-head" aria-hidden="true">${head}</div>
      <div class="v186-cal-grid" role="group" aria-label="${tops.month}월 한 달 운세 달력 · 날짜를 누르면 그날 풀이가 열려요">${cells.join('')}</div>
      <div class="v186-cal-leg" aria-hidden="true">
        <span class="v186-leg"><i class="sw good"></i>좋은 날 Top 3</span>
        <span class="v186-leg"><i class="sw bad"></i>조심할 날 Top 3</span>
        <span class="v186-leg"><i class="sw today"></i>오늘</span>
      </div>
    </div>`;
}

/** 1·2·3등 순위 카드 한 장 — 점수 가로 미니 게이지 + 일진 칩 + 날짜/요일 · 클래스는 기존 v171-daypill 유지 */
function rankCardHtml(x, tone, rank) {
  return `<button type="button" class="v171-daypill ${tone}${x.isToday ? ' today' : ''}" data-act="v15-day" data-date="${es(x.iso)}" data-score="${x.score}" data-rank="${rank}" data-tone="${tone}" aria-label="${tone === 'good' ? '좋은 날' : '조심할 날'} ${rank}위 · ${x.month}월 ${x.day}일 ${es(x.iljin)} ${x.score}점${x.isToday ? ' · 오늘' : ''}">
        <span class="v186-rank-no" aria-hidden="true">${rank}</span>
        <span class="v186-rank-date">${x.month}.${x.day}<em>${WEEK[x.dow]}</em>${x.isToday ? `<em class="v186-rank-today">${es(MONTH_TOP_LABEL.today)}</em>` : ''}</span>
        <span class="v186-rank-iljin">${es(x.iljin)}</span>
        <span class="v186-rank-gauge" aria-hidden="true"><i style="width:${Math.max(4, Math.min(100, x.score))}%"></i></span>
        <b class="v186-rank-score">${x.score}<small>점</small></b>
      </button>`;
}

/** 이번 달 Top 3 카드 본문 — 히트맵 → 좋은 날 1·2·3등 → 조심할 날 1·2·3등 → 안내 (순위는 점수로 매긴다) */
export function monthTop3BodyHtml(tops) {
  const goodRank = (tops.good || []).slice().sort((a, b) => b.score - a.score || a.day - b.day);
  const badRank = (tops.bad || []).slice().sort((a, b) => a.score - b.score || a.day - b.day);
  return `${monthHeatmapHtml(tops)}
    <div class="v171-top3-k good">${es(MONTH_TOP_LABEL.good)}</div>
    <div class="v171-top3 v186-top3" data-top3="good">${goodRank.map((x, i) => rankCardHtml(x, 'good', i + 1)).join('')}</div>
    <div class="v171-top3-k bad">${es(MONTH_TOP_LABEL.bad)}</div>
    <div class="v171-top3 v186-top3" data-top3="bad">${badRank.map((x, i) => rankCardHtml(x, 'bad', i + 1)).join('')}</div>
    <p class="v17-note v17-mt8">${es(MONTH_TOP_LABEL.hint)}</p>`;
}

/* ══════════════════════════════════════════════════════════
   ② 오늘 내 하루 전체 이야기 — 3단계 타임라인 + 다크 부적 배너
   ══════════════════════════════════════════════════════════ */

export const V186_STEPS = [
  { key: 'morning', no: 1, label: '오전', sub: '하루를 여는 결', icon: '🌅' },
  { key: 'core', no: 2, label: '핵심', sub: '가운데를 가르는 것', icon: '🎯' },
  { key: 'decide', no: 3, label: '결정', sub: '저녁에 남는 선택', icon: '🧭' },
];

/** 엔진 이야기(3문장)를 오전 → 핵심 → 결정 3단계로 나눈다. 문장이 모자라면 빈 칸으로 둔다 */
export function splitStorySteps(story) {
  const parts = String(story || '').split(/(?<=[.?!])\s+/).map((s) => s.trim()).filter(Boolean);
  if (parts.length >= 3) return [parts[0], parts.slice(1, -1).join(' '), parts[parts.length - 1]];
  if (parts.length === 2) return [parts[0], parts[1], ''];
  return [parts[0] || '', '', ''];
}

/** 3단계 타임라인 카드 + 하단 다크 부적 인용 배너(#0B0D10 · 라임 `오늘 한마디` + `골든타임` 배지) */
export function storyTimelineHtml(story, hub) {
  const h = hub || {};
  const texts = splitStorySteps(story);
  const steps = V186_STEPS.map((s, i) => `<li class="v186-tl-step" data-v186step="${s.key}">
      <span class="v186-tl-badge" aria-hidden="true">${s.no}</span>
      <div class="v186-tl-body">
        <div class="v186-tl-head"><i class="v186-tl-ico" aria-hidden="true">${s.icon}</i><b class="v186-tl-label">${s.label}</b><span class="v186-tl-sub">${s.sub}</span></div>
        <p class="v186-tl-text">${es(texts[i] || '')}</p>
      </div>
    </li>`).join('');
  const golden = h.golden || '';
  const move = h.summary?.move || '';
  return `<ol class="v186-tl" data-v186tl>${steps}</ol>
    <div class="v186-amulet" data-v186amulet>
      <div class="v186-amulet-top">
        <span class="v186-amulet-k">오늘 한마디</span>
        <span class="v186-amulet-gold"><i aria-hidden="true">⏰</i>골든타임 <b>${es(golden)}</b></span>
      </div>
      <p class="v186-amulet-q">${es(h.amulet || '')}</p>
      ${move ? `<p class="v186-amulet-sub"><b>오늘 챙길 것</b> · ${es(move)}</p>` : ''}
    </div>`;
}

/* ══════════════════════════════════════════════════════════
   ③ 사주 풀이 — 나 ↔ 오늘 1줄 노드 요약 + CD1 2×2 타일
   ══════════════════════════════════════════════════════════ */

const DEC_TAG = { O: 'GO', '△': '주의', X: '보류' };
const DEC_TONE = { O: 'go', '△': 'hold', X: 'stop' };
const DEC_ICON = { O: '🟢', '△': '🟡', X: '🔴' };
const decMarkOf = (code) => ({ O: '○', X: '×', '△': '△' }[code] || code || '');

function nodeEndHtml(who, cls, side) {
  const st = side?.stem || {};
  const br = side?.branch || {};
  return `<div class="v186-node-end ${cls}">
      <span class="v186-node-who">${es(who)}</span>
      <span class="v186-node-chars">
        <span class="v186-ng"><b>${es(st.ch || '')}</b><em>${es(st.el || '')}</em></span>
        <i class="v186-node-dot" aria-hidden="true">·</i>
        <span class="v186-ng"><b>${es(br.ch || '')}</b><em>${es(br.el || '')}</em></span>
      </span>
    </div>`;
}

/** 1줄 노드 요약(나 정(불)·유(금) ↔ 관계 배지 ↔ 오늘 임(수)·오(화)) + 2×2 CD1 타일 4개 */
export function sajuBoardHtml(saju, lucky, dec, golden) {
  const badge = saju.badge || {};
  const lk = lucky || {};
  const dc = dec || {};
  const tone = DEC_TONE[dc.code] || 'stop';
  const gyul = (saju.rows || []).find((r) => r[0] === '오늘의 결');
  return `<div class="v186-node" data-v186node data-badge="${es(badge.key || '')}">
      ${nodeEndHtml('나', 'me', saju.left)}
      <div class="v186-node-mid">
        <span class="v173-rel ${es(badge.tone || 'gray')}" data-rel-badge="${es(badge.key || '')}">${es(badge.label || '')}</span>
        <span class="v186-node-link" aria-hidden="true">↔</span>
      </div>
      ${nodeEndHtml('오늘', 'today', saju.right)}
    </div>
    <div class="v186-tiles" data-v186tiles>
      <div class="v186-tile" data-v186tile="direction">
        <div class="v186-tile-top"><span class="v186-tile-ico" aria-hidden="true">🧭</span><span class="v186-tile-k">행운 방향</span></div>
        <b class="v186-tile-v">${es(lk.direction || '')}</b>
      </div>
      <div class="v186-tile" data-v186tile="place">
        <div class="v186-tile-top"><span class="v186-tile-ico" aria-hidden="true">📍</span><span class="v186-tile-k">어울리는 곳</span></div>
        <b class="v186-tile-v">${es(lk.place || '')}</b>
      </div>
      <div class="v186-tile t-${tone}" data-v186tile="decision" data-code="${es(dc.code || '')}">
        <div class="v186-tile-top"><span class="v186-tile-ico" aria-hidden="true">${DEC_ICON[dc.code] || '🚦'}</span><span class="v186-tile-k">오늘 결정</span><span class="v186-tile-tag">${es(DEC_TAG[dc.code] || '')}</span></div>
        <b class="v186-tile-v">${es(decMarkOf(dc.code))} ${es(dc.label || '')}</b>
      </div>
      <div class="v186-tile t-dark" data-v186tile="golden">
        <div class="v186-tile-top"><span class="v186-tile-ico" aria-hidden="true">⏰</span><span class="v186-tile-k">골든타임</span></div>
        <b class="v186-tile-v">${es(golden || '')}</b>
      </div>
    </div>
    ${gyul ? `<p class="v186-node-note" data-v186nodenote><span>오늘의 결</span> ${es(gyul[1])}</p>` : ''}
    ${dc.why ? `<p class="v186-dec-note" data-v186decnote><b>결정 기준</b> ${es(dc.why)}</p>` : ''}`;
}

/* ══════════════════════════════════════════════════════════
   ④ 잠들기 전 — 밤 무드 다크 벤토 카드 3칸
   ══════════════════════════════════════════════════════════ */

export const V186_NIGHT = [
  { key: 'empty', label: '비울 것', icon: '🫧', tone: 'lime' },
  { key: 'night', label: '한 생각', icon: '🌙', tone: 'sky' },
  { key: 'chance', label: '은근한 기회', icon: '✨', tone: 'amber' },
];

/** nightItem(key) → { body } 를 받아 다크 벤토 3칸(첫 칸 전체 폭 + 두 칸 반반)으로 그린다 */
export function nightBentoHtml(nightItem) {
  const get = typeof nightItem === 'function' ? nightItem : () => ({});
  const tiles = V186_NIGHT.map((x) => {
    const body = get(x.key)?.body || '';
    return `<div class="v186-night-tile tone-${x.tone}" data-v186night="${x.key}">
        <div class="v186-night-top"><span class="v186-night-ico" aria-hidden="true">${x.icon}</span><b class="v186-night-k">${x.label}</b></div>
        <p class="v186-night-t">${es(body)}</p>
      </div>`;
  }).join('');
  return `<div class="v186-night" data-v186nights>${tiles}</div>`;
}

/* ══════════════════════════════════════════════════════════
   ⑤ 내 사주 속사정 6가지 — 2×3 시각 벤토 타일 + 상세 시트
   ══════════════════════════════════════════════════════════ */

export const V186_TIP_META = [
  { no: 1, icon: '🎯', short: '중심 기운', chip: 0 },
  { no: 2, icon: '⚡', short: '변수·헛수고', chip: 1 },
  { no: 3, icon: '🍀', short: '도운 기운', chip: 0 },
  { no: 4, icon: '💬', short: '말·협상', chip: 1 },
  { no: 5, icon: '💰', short: '돈·큰 결정', chip: 1 },
  { no: 6, icon: '🌅', short: '내일 예고', chip: 0 },
];

/** 타일 1장 — 기존 클래스 `v17-taprow` 그대로 두고(스타일은 .v186-tips 하위에서 덮어쓴다) 누르면 v17-tip 시트 */
export function tipsGridHtml(details) {
  const tiles = (details || []).map((s) => {
    const meta = V186_TIP_META[s.no - 1] || { icon: '📌', short: s.title, chip: 0 };
    const kw = (s.chips && (s.chips[meta.chip] ?? s.chips[0])) || '';
    return `<button type="button" class="v17-taprow" data-act="v17-tip" data-no="${s.no}" data-v186tip="${s.no}" aria-label="${es(s.title)} 자세히 보기">
        <span class="v186-tip-ico" aria-hidden="true">${meta.icon}</span>
        <i class="v186-tip-go" aria-hidden="true">›</i>
        <b class="v186-tip-title">${es(meta.short)}</b>
        <span class="v186-tip-key">${es(kw)}</span>
      </button>`;
  }).join('');
  return `<div class="v186-tips" data-v186tips>${tiles}</div>`;
}

/** 속사정 상세 시트 — 엔진 전체 내용(todaySelfDetailPopupOf) + 닫기 단독(#0A0A0A · #BFFF00) */
export function tipSheetHtml(app, no) {
  const n = Number(no);
  if (!Number.isInteger(n) || n < 1 || n > 6) return '';
  const p = todaySelfDetailPopupOf(app, n);
  if (!p) return '';
  const meta = V186_TIP_META[p.no - 1] || { icon: '📌', short: p.title };
  const rowLabel = (k) => (k === '위 글자' ? '천간 (위 글자·겉기운)' : k === '아래 글자' ? '지지 (아래 글자·속기운)' : k);
  const blocks = (p.blocks || []).map((b, i) => `<div class="pd-b v186-ts-blk" data-v186tsblk="${i}">
        <div class="pd-k">${es(b.k)}</div>
        ${b.v ? `<div class="v186-ts-v">${es(b.v)}</div>` : ''}
        ${b.rows ? `<div class="pd-rows">${b.rows.map(([k, v]) => `<div class="pd-row"><span class="pd-rk">${es(rowLabel(k))}</span><span class="pd-rv">${es(v)}</span></div>`).join('')}</div>` : ''}
        ${b.p ? `<p class="pd-p">${es(b.p)}</p>` : ''}
        ${b.hand ? `<p class="v186-ts-hand">${es(b.hand)}</p>` : ''}
      </div>`).join('');
  return `<h2 data-v186tip-title>${meta.icon} ${es(p.title)}</h2>
    <p class="sub" data-v186tip-sub>${es(p.sub)}</p>
    <div class="v186-ts-hero" data-v186tshero>
      <div class="v186-ts-top"><span class="v186-ts-no">${p.no} / ${p.total}</span><b>${es(meta.short)}</b></div>
      <p class="v186-ts-lead">${es(p.lead || '')}</p>
    </div>
    <div class="v186-ts-blocks" data-v186tsblocks>${blocks}</div>
    <button type="button" class="btn ghost mt8 v186-close" data-act="close-sheet">닫기</button>`;
}
