/**
 * chemi-talk v18.5.0 — 「오늘 · 케미 명리 해독 뎁스 확장」 화면 (CD1 벤토 × 키네틱)
 *
 *  · 오늘 탭 (다크 히어로 바로 아래, [data-v185todaywrap]):
 *      ① 오늘 글자 × 내 8글자 충돌 보드 — 오늘 천간·지지(자연 이미지·한글+한자·십성) × 내 4기둥 합·충·형·해·파
 *      ② 오늘 점수 분해 — 엔진 todayScore(60 기준 ± KEY_BASE·BRANCH_ADJ) ±칩 + 가운데 0축 가로 미니 막대
 *      ③ 오늘 시간대별 기운 4구간(아침·점심·저녁·밤) — 대표 간지·십성·오행 · 힘이 몰리는 때/조심할 때 배지 + 한 줄 가이드
 *  · 테마 상세 시트 — 「이 테마를 움직이는 오늘의 명리 근거」(관련 십성·오행·오늘 글자 연결·추천 시간대)
 *  · 케미 탭 (오늘 케미, [data-v185chemiwrap]):
 *      두 사람 기둥 보드(상대 기둥 4칸 탭 → 명리 1장 해독 시트) · 8글자 만남 핵심 3장 · 오늘의 삼각 역학 카드
 *  · 기본 궁합 사주 풀이(pairNodeBoard) 아래 상대 기둥 4칸 스트립(탭 → 해독 시트)
 *  · 상황별 6종 상세 시트 — 관련 오행·십성 1단
 *  · 상대 기둥 해독 시트 — v18.4.0과 같은 결(4단 · 8칸 미니 탭 · 닫기 단독), ③은 '나(일간) 기준 십성'
 *
 *  디자인: CD1 (#F5F7FA / #0A0A0A / #BFFF00) · 모든 값은 core/decoder185.js · saju 엔진 계산값
 */
import * as d from './dom.js';
import {
  todayIljinDecode, todayScoreDecode, todayTimeWindows, themeMyeongriBasis,
  pairDecoderCards, pairTriangleDynamics, sitMyeongriBand, EL_HANJA,
} from '../core/decoder185.js';
import {
  stemDecode, branchDecode, PILLAR_MEANING, CELL_COLS, cellTabs, decodePartnerCell,
} from '../content/myeongriDecoder.js';
import {
  TODAY_DECODER, SCORE_DECODE, WINDOW_PAGE, THEME_BASIS, PAIR_DECODER, TRIANGLE,
} from '../content/decoder185.js';

const es = (t) => d.esc(t == null ? '' : String(t));
const signed = (d0) => (d0 < 0 ? `− ${Math.abs(d0)}` : d0 > 0 ? `+ ${d0}` : '0');
const signedShort = (d0) => (d0 < 0 ? `−${Math.abs(d0)}` : `+${d0}`);

/* ── ① 오늘 글자 × 내 8글자 충돌 보드 ─────────────────────────────── */
function todayGlyphHtml(kind, g, label) {
  return `<div class="v185-tglyph ${kind}" data-v185tglyph="${kind}">
      <span class="v185-tk">${es(label)}</span>
      <span class="v185-tmain"><i aria-hidden="true">${es(g.icon)}</i><b>${es(g.glyph)}</b><em>${es(g.hanja)}</em></span>
      <span class="v185-ttag">십성 · ${es(g.god)}(${es(g.godHanja)})</span>
      <span class="v185-tplain">${es(g.godPlain)}</span>
      <span class="v185-tnat">${es(g.nature)}</span>
    </div>`;
}

export function todayIljinCardHtml(app) {
  const m = todayIljinDecode(app);
  const hitsHtml = m.hits.map((h) => `<div class="v185-hit t-${es(h.tone)}" data-v185hit="${es(h.key)}" data-rel="${es(h.relType)}" data-tone="${es(h.tone)}">
      <span class="v185-hitbadge">${es(h.hanja)} ${es(h.ko)}</span>
      <div class="v185-hitbody">
        <div class="v185-hithead"><i aria-hidden="true">${es(h.myIcon)}</i><b>내 ${es(h.pillarName)} ${es(h.kindName)} ${es(h.myGlyph)}(${es(h.myHanja)})</b></div>
        <p class="v185-hitline">${es(h.line)}</p>
      </div>
    </div>`).join('');
  const emptyHtml = m.empty
    ? `<div class="v185-empty" data-v185empty><b>${es(m.emptyTitle)}</b><span>${es(m.emptyLine)}</span></div>`
    : '';
  return `<section class="v17-card v185-card" data-v185iljin>
    <div class="v17-sec-head">
      <div class="v17-sec-title">${es(TODAY_DECODER.title)}</div>
      <div class="v17-sec-meta">${es(m.iljinLabel)}이 내 4기둥에 닿는 곳</div>
    </div>
    <div class="v185-tdays">
      ${todayGlyphHtml('stem', m.todayStem, TODAY_DECODER.stemLabel)}
      ${todayGlyphHtml('branch', m.todayBranch, TODAY_DECODER.branchLabel)}
    </div>
    ${m.empty ? '' : `<p class="v185-sum" data-v185sum>${es(m.summary)}</p>`}
    ${emptyHtml}
    ${m.empty ? '' : `<div class="v185-hits" data-v185hits>${hitsHtml}</div>`}
  </section>`;
}

/* ── ② 오늘 점수 분해 ──────────────────────────────────────────── */
export function todayScoreCardHtml(app) {
  const s = todayScoreDecode(app);
  const barOf = (delta) => {
    const w = delta === 0 ? 0 : Math.max(12, Math.round((Math.abs(delta) / s.maxAbs) * 50));
    const side = delta < 0 ? 'right:50%' : 'left:50%';
    const cls = delta < 0 ? 'dn' : delta > 0 ? 'up' : 'zero';
    return `<div class="v185-sbar" data-v185sbar data-delta="${delta}" aria-hidden="true"><span class="v185-sbar-mid"></span><i class="${cls}" style="${side};width:${w}%"></i></div>`;
  };
  const rows = s.rows.map((r) => `<div class="v185-sc-row" data-v185scrow="${es(r.key)}" data-delta="${r.delta}">
      <div class="v185-sc-head">
        <span class="v185-sc-k">${es(r.k)}</span>
        <span class="v185-sc-name">${es(r.name)}</span>
        <span class="v185-sc-chip ${r.delta < 0 ? 'dn' : r.delta > 0 ? 'up' : 'zero'}">${es(signed(r.delta))}</span>
      </div>
      ${barOf(r.delta)}
      <p class="v185-sc-text">${es(r.text)}</p>
    </div>`).join('');
  return `<section class="v17-card v185-card" data-v185score>
    <div class="v17-sec-head">
      <div class="v17-sec-title">${es(SCORE_DECODE.title)}</div>
      <div class="v17-sec-meta">${es(SCORE_DECODE.anchorName)} 기준 ±</div>
    </div>
    <div class="v185-sc-anchor" data-v185anchor><span class="v185-sc-ak">${es(SCORE_DECODE.anchorK)}</span><b>${es(SCORE_DECODE.anchorName)}</b><span>${es(SCORE_DECODE.anchorText)}</span></div>
    <div class="v185-sc-rows" data-v185scrows>${rows}</div>
    <div class="v185-sc-sum" data-v185scsum><span>${es(SCORE_DECODE.sumLabel)}</span><b>${es(s.sumText)}</b></div>
    ${s.clampNote ? `<p class="v185-sc-note">${es(s.clampNote)}</p>` : ''}
    <div class="v185-sc-context">
      <div class="v185-sc-ctx" data-v185scctx="god"><span>${es(SCORE_DECODE.godK)}</span>${es(s.godLine)}</div>
      <div class="v185-sc-ctx" data-v185scctx="el"><span>${es(SCORE_DECODE.elK)}</span>${es(s.elLine)}</div>
    </div>
  </section>`;
}

/* ── ③ 오늘 시간대별 기운 4구간 ─────────────────────────────────── */
export function todayWindowsCardHtml(app) {
  const ww = todayTimeWindows(app);
  const tiles = ww.windows.map((w) => `<div class="v185-win ${es(w.badgeKey || 'normal')}" data-v185win="${es(w.key)}" data-score="${w.score}" data-badge="${es(w.badgeKey)}" data-tone="${es(w.tone)}">
      <div class="v185-win-top"><b class="v185-win-l">${es(w.label)}</b><span class="v185-win-r">${es(w.range)}</span></div>
      <div class="v185-win-gz"><span class="v185-win-ico" aria-hidden="true">${es(w.stemIcon)}${es(w.branchIcon)}</span><b>${es(w.ganzhi)}</b><em>${es(w.hanja)}</em></div>
      <div class="v185-win-meta"><span class="v185-win-god">${es(WINDOW_PAGE.rowGod)} · ${es(w.god)}(${es(w.godHanja)}) ${es(w.godPlain)}</span><span class="v185-win-el">${es(WINDOW_PAGE.rowEl)} · ${es(w.elText)}</span></div>
      ${w.badge ? `<span class="v185-win-badge ${es(w.badgeKey)}">${es(w.badge)}</span>` : ''}
      <p class="v185-win-guide">${es(w.guide)}</p>
    </div>`).join('');
  return `<section class="v17-card v185-card" data-v185windows>
    <div class="v17-sec-head">
      <div class="v17-sec-title">${es(WINDOW_PAGE.title)}</div>
      <div class="v17-sec-meta">${es(WINDOW_PAGE.sub)}</div>
    </div>
    <div class="v185-wins" data-v185wins>${tiles}</div>
  </section>`;
}

/* 오늘 탭 — 세 카드를 한 묶음으로 (라이브 캡처 390-today-decoder.png 영역) */
export function todayDecoderWrapHtml(app) {
  return `<div class="v185-todaywrap" data-v185todaywrap>${todayIljinCardHtml(app)}${todayScoreCardHtml(app)}${todayWindowsCardHtml(app)}</div>`;
}

/* ── ④ 테마 상세 시트 — 오늘의 명리 근거 ─────────────────────────── */
export function themeBasisBlockHtml(app, themeKey, detail) {
  const b = themeMyeongriBasis(app, themeKey, detail);
  return `<div class="pd-b v185-tb" data-v185themebasis>
    <div class="pd-k">${es(THEME_BASIS.title)}</div>
    <div class="v185-tb-row" data-v185tb="god">
      <div class="v185-tb-head"><span class="v185-tb-k">${es(b.god.k)}</span><span class="v185-tb-pill">${es(b.god.god)}(${es(b.god.hanja)}) · ${es(b.god.groupPlain)}(${es(b.god.group)})</span><span class="v185-tb-delta ${b.god.delta > 0 ? 'up' : b.god.delta < 0 ? 'dn' : 'zero'}">${es(THEME_BASIS.godDelta(b.god.delta))}</span></div>
      <p class="v185-tb-line">${es(b.god.line)}</p>
    </div>
    <div class="v185-tb-row" data-v185tb="el">
      <div class="v185-tb-head"><span class="v185-tb-k">${es(b.el.k)}</span><span class="v185-tb-pill">${es(b.el.el)}</span></div>
      <p class="v185-tb-line">${es(b.el.line)}</p>
    </div>
    <div class="v185-tb-row" data-v185tb="iljin">
      <div class="v185-tb-head"><span class="v185-tb-k">${es(b.iljin.k)}</span><span class="v185-tb-pill">${es(b.iljin.iljinLabel)}</span></div>
      <p class="v185-tb-line">${es(b.iljin.line)}</p>
    </div>
    <div class="v185-tb-row" data-v185tb="time">
      <div class="v185-tb-head"><span class="v185-tb-k">${es(b.time.k)}</span><span class="v185-tb-pill lime">${es(b.time.label)}</span><span class="v185-tb-pill2">${es(b.time.ganzhi)} · ${es(b.time.god)}</span></div>
      <p class="v185-tb-line">${es(b.time.line)}</p>
    </div>
  </div>`;
}

/* ── ⑤ 케미 — 두 사람 기둥 보드 (상대 기둥 4칸 탭) ───────────────── */
const BOARD_COLS = CELL_COLS; /* 때·날·달·해 */

function partnerCellsHtml(person, key, p) {
  const pid = person.id || '';
  const name = person.name || '상대';
  const pos = PILLAR_MEANING[key];
  if (!p) {
    return `<div class="v185-pb-empty" data-v185pcell="${es(key)}-none"><span>?</span><em>시간 모름</em></div>`;
  }
  const mk = (kind, glyph) => {
    const dec = kind === 'stem' ? stemDecode(glyph) : branchDecode(glyph);
    const kindName = kind === 'stem' ? '천간' : '지지';
    return `<button type="button" class="v185-pb-cell${kind}" data-act="v185-pcell" data-pid="${es(pid)}" data-key="${es(key)}" data-kind="${kind}" aria-label="${es(name)}님 ${es(pos.name)} ${es(kindName)} ${es(glyph)} 해독 보기">
        <i aria-hidden="true">${es(dec.icon)}</i><b>${es(glyph)}</b><em>${es(dec.hanja)}</em>
      </button>`;
  };
  return `<div class="v185-pb-cells">${mk('stem', p.stem)}${mk('branch', p.branch)}</div>`;
}

/** 상대 기둥 4칸 스트립 — pairNodeBoard(기본 궁합)에서 사용 */
export function partnerPillarStripHtml(me, other) {
  const name = (other && other.name) || '상대';
  const byKey = Object.fromEntries(((other && other.pillarsDetail) || []).map((p) => [p.key, p]));
  const cols = BOARD_COLS.map((key) => {
    const pos = PILLAR_MEANING[key];
    return `<div class="v185-pb-col${key === 'day' ? ' me' : ''}" data-v185pbcol="${es(key)}">
        <div class="v185-pb-phead">${key === 'day' ? '★ ' : ''}${es(pos.short)}</div>
        ${partnerCellsHtml(other, key, byKey[key])}
      </div>`;
  }).join('');
  return `<div class="v185-opillar" data-v185opillar>
    <div class="v185-op-head"><b>${es(name)}님 기둥 4칸</b><span>아이콘이나 글자를 누르면 명리 해독이 열려요</span></div>
    <div class="v185-pb-row other" data-v185pbrow="other">${cols}</div>
  </div>`;
}

/** 두 사람 기둥 보드 —케미 오늘 케미 탭의 명리 해독 묶음 맨 위 */
export function pairPillarBoardHtml(me, other) {
  const name = (other && other.name) || '상대';
  const myBy = Object.fromEntries(((me && me.pillarsDetail) || []).map((p) => [p.key, p]));
  const otBy = Object.fromEntries(((other && other.pillarsDetail) || []).map((p) => [p.key, p]));
  const myCols = BOARD_COLS.map((key) => {
    const pos = PILLAR_MEANING[key];
    const p = myBy[key];
    const cell = (kind) => {
      if (!p) return `<span class="v185-pb-cell is-empty ${kind}">?</span>`;
      const glyph = kind === 'stem' ? p.stem : p.branch;
      const dec = kind === 'stem' ? stemDecode(glyph) : branchDecode(glyph);
      return `<span class="v185-pb-cell ${kind}"><i aria-hidden="true">${es(dec.icon)}</i><b>${es(glyph)}</b><em>${es(dec.hanja)}</em></span>`;
    };
    return `<div class="v185-pb-col${key === 'day' ? ' me' : ''}" data-v185pbcol="${es(key)}">
        <div class="v185-pb-phead">${key === 'day' ? '★ ' : ''}${es(pos.short)}</div>
        <div class="v185-pb-cells">${cell('stem')}${cell('branch')}</div>
      </div>`;
  }).join('');
  const otCols = BOARD_COLS.map((key) => {
    const pos = PILLAR_MEANING[key];
    return `<div class="v185-pb-col${key === 'day' ? ' me' : ''}" data-v185pbcol="${es(key)}">
        <div class="v185-pb-phead">${key === 'day' ? '★ ' : ''}${es(pos.short)}</div>
        ${partnerCellsHtml(other, key, otBy[key])}
      </div>`;
  }).join('');
  return `<div class="v185-board" data-v185board>
    <div class="v185-op-head"><b>두 사람 기둥 보드</b><span>${es(name)}님 기둥은 눌러서 해독</span></div>
    <div class="v185-pb-person me"><span class="v185-pb-who">나</span><div class="v185-pb-row" data-v185pbrow="me">${myCols}</div></div>
    <div class="v185-pb-person other"><span class="v185-pb-who">${es(name)}</span><div class="v185-pb-row other" data-v185pbrow="other">${otCols}</div></div>
  </div>`;
}

/* ── ⑥ 케미 — 8글자 만남 핵심 3장 ──────────────────────────────── */
export function pairDecoderCardHtml(app, person, pair) {
  const m = pairDecoderCards(app, person, pair);
  const cardBody = (c) => {
    if (c.empty) {
      return `<div class="v185-pempty" data-v185pempty><b>${es(c.emptyTitle)}</b><p>${es(c.emptyLine)}</p></div>`;
    }
    const items = c.items.map((it) => {
      if (c.key === 'fill') {
        return `<div class="v185-pitem" data-v185pitem="fill-${es(it.dir)}">
          <div class="v185-pglyphs"><span class="v185-pg"><i aria-hidden="true">${es(it.icon)}</i>${es(it.glyph)}(${es(it.hanja)})</span><i class="v185-parrow" aria-hidden="true">→</i><span class="v185-pg target">${es(it.elName)}(${es(EL_HANJA[it.el] || '')}) ${it.n}글자</span></div>
          <div class="v185-ptags"><span>${es(it.ref)}</span></div>
          <p class="v185-ptext">${es(it.line)}</p>
        </div>`;
      }
      return `<div class="v185-pitem" data-v185pitem="${es(it.myKey)}-${es(it.theirKey)}-${es(it.relType)}">
          <div class="v185-pglyphs"><span class="v185-pg"><i aria-hidden="true">${es(it.myIcon)}</i>${es(it.myGlyph)}(${es(it.myHanja)})</span><i class="v185-parrow" aria-hidden="true">${c.key === 'attract' ? '↔' : '✕'}</i><span class="v185-pg"><i aria-hidden="true">${es(it.otIcon)}</i>${es(it.otGlyph)}(${es(it.otHanja)})</span></div>
          <div class="v185-ptags"><span>내 ${es(it.myPillar)} ${es(it.kindName)}</span><span>${es((person && person.name) || '상대')}님의 ${es(it.theirPillar)} ${es(it.kindName)}</span></div>
          <p class="v185-ptext">${es(it.line)}</p>
        </div>`;
    }).join('');
    return items;
  };
  const cards = m.cards.map((c) => `<div class="v185-pcard t-${es(c.tone)}" data-v185pcard="${es(c.key)}" data-tone="${es(c.tone)}">
      <div class="v185-pcard-head"><span class="v185-pcard-k">${es(c.label)}</span><span class="v185-pbadge">${es(c.badgeHanja)} ${es(c.badgeKo)}</span></div>
      ${cardBody(c)}
    </div>`).join('');
  return `<section class="v17-card v185-card" data-v185pairdec>
    <div class="v17-sec-head">
      <div class="v17-sec-title">${es(PAIR_DECODER.title)}</div>
      <div class="v17-sec-meta">${es(PAIR_DECODER.sub)}</div>
    </div>
    <div class="v185-pcards" data-v185pcards>${cards}</div>
  </section>`;
}

/* ── ⑦ 케미 — 오늘의 삼각 역학 카드 (클릭 → 해독 시트) ───────────── */
export function triangleCardHtml(app, person, pair) {
  const tr = pairTriangleDynamics(app, person, pair);
  const pid = (person && person.id) || '';
  const dCls = tr.diff > 0 ? 'up' : tr.diff < 0 ? 'dn' : 'zero';
  return `<div class="v17-card v185-card v185-tri" role="button" tabindex="0" data-v185tri data-act="v185-tri" data-pid="${es(pid)}" aria-label="오늘의 삼각 역학 해독 보기">
    <div class="v185-tri-head"><span class="v185-tri-title">${es(TRIANGLE.title)}</span><span class="v185-tri-go" aria-hidden="true">›</span></div>
    <div class="v185-tri-nodes">
      <span class="v185-tri-node me">${es(tr.a.name)} · ${es(tr.a.dayStem)}(${es(tr.a.dayStemHanja)}) ${es(tr.a.dayElName)}</span>
      <span class="v185-tri-x" aria-hidden="true">×</span>
      <span class="v185-tri-node today"><i aria-hidden="true">${es(tr.iljinStemIcon)}${es(tr.iljinBranchIcon)}</i>${es(tr.iljinLabel)}</span>
      <span class="v185-tri-x" aria-hidden="true">×</span>
      <span class="v185-tri-node other">${es(tr.b.name)} · ${es(tr.b.dayStem)}(${es(tr.b.dayStemHanja)}) ${es(tr.b.dayElName)}</span>
    </div>
    <div class="v185-tri-score"><span class="v185-tri-base">기본 ${tr.base}점</span><i aria-hidden="true">→</i><b class="v185-tri-today">오늘 ${tr.today}점</b><em class="v185-tri-pill ${dCls}">${es(tr.pill)}</em></div>
    <p class="v185-tri-reason" data-v185trireason>${es(tr.reason)}</p>
  </div>`;
}

/** 케미 오늘 케미 탭 — 명리 해독 묶음 (기둥 보드 + 핵심 3장 + 삼각 역학) */
export function chemiDecoderWrapHtml(app, active) {
  const person = active.person;
  const pair = active.pair;
  return `<div class="v185-chemiwrap" data-v185chemiwrap>${pairPillarBoardHtml(app.me, person)}${pairDecoderCardHtml(app, person, pair)}${triangleCardHtml(app, person, pair)}</div>`;
}

/* ── ⑧ 상황별 시트 — 관련 오행·십성 1단 ─────────────────────────── */
export function sitBandHtml(person, pair) {
  const b = sitMyeongriBand(person, pair);
  return `<div class="v185-sitband" data-v185sitband>
    <div class="v185-sb-title">${es(b.title)}</div>
    <div class="v185-sb-chips">
      <span class="v185-sb-chip t-${es(b.tone)}" data-v185sb="el"><b>오행</b> ${es(b.elLine)}</span>
      <span class="v185-sb-chip t-${es(b.tone)}" data-v185sb="god"><b>십성</b> ${es(b.godLine)}</span>
    </div>
  </div>`;
}

/* ── ⑨ 오늘의 삼각 역학 — 해독 시트 ─────────────────────────────── */
export function triangleSheetHtml(app, person, pair) {
  const tr = pairTriangleDynamics(app, person, pair);
  const name = tr.b.name;
  const partRow = (label, val, cls) => `<div class="v185-tf-partrow"><span class="v185-tf-k">${es(label)}</span><em class="v185-tf-delta ${cls}">${es(signed(val))}점</em></div>`;
  const sideBlock = (s, label, cls) => `<div class="v185-tf-side" data-v185tfside="${es(s.who)}">
      <div class="v185-tf-shead"><b>${es(label)}</b><span class="v185-tf-sday">${es(s.dayStem)}(${es(s.dayStemHanja)}) · ${es(s.dayElName)}</span><em class="v185-tf-delta ${cls}">${es(signed(s.delta))}점</em></div>
      <p class="v185-tf-why">${es(s.godLine)}</p>
      <div class="v185-tf-factors" data-v185tffactors>
        <div class="v185-tf-factor" data-v185tffactor="el"><span class="v185-tf-fk">${es(s.dayElName)} 기운</span><span class="v185-tf-ft">${es(s.elText)}</span><em class="v185-tf-delta ${s.elDelta < 0 ? 'dn' : s.elDelta > 0 ? 'up' : 'zero'}">${es(signed(s.elDelta))}</em></div>
        <div class="v185-tf-factor" data-v185tffactor="br"><span class="v185-tf-fk">오늘 지지</span><span class="v185-tf-ft">${es(s.brText)}</span><em class="v185-tf-delta ${s.brDelta < 0 ? 'dn' : s.brDelta > 0 ? 'up' : 'zero'}">${es(signed(s.brDelta))}</em></div>
      </div>
      ${partRow('합산', s.delta, cls)}
    </div>`;
  return `<h2 data-v185trititle>${es(TRIANGLE.sheetTitle(tr.iljinLabel))}</h2>
    <p class="sub" data-v185trisub>${es(TRIANGLE.sheetSub(name, tr.iljinLabel))}</p>
    <div class="v185-tr-hero" data-v185trihero>
      <div class="v185-tr-hero-top"><span class="v185-tr-base">기본 ${tr.base}점</span><i aria-hidden="true">→</i><b class="v185-tr-today">오늘 ${tr.today}점</b><em class="${tr.diff > 0 ? 'up' : tr.diff < 0 ? 'dn' : 'zero'}">${es(tr.pill)}</em></div>
      <p class="v185-tr-reason">${es(tr.reason)}</p>
    </div>
    <div class="pd-b" data-v185triformula>
      <div class="pd-k">${es(TRIANGLE.formulaK)} — 기본 궁합 + 오늘 온도</div>
      <div class="v185-tf-main" data-v185tfformula>${es(tr.formula)}</div>
      ${tr.roundedNote ? `<p class="v185-tf-note">${es(tr.roundedNote)}</p>` : ''}
      <div class="v185-tf-sides" data-v185tfsides>
        ${sideBlock(tr.a, '나', tr.deltaA < 0 ? 'dn' : tr.deltaA > 0 ? 'up' : 'zero')}
        ${sideBlock(tr.b, name, tr.deltaB < 0 ? 'dn' : tr.deltaB > 0 ? 'up' : 'zero')}
      </div>
    </div>
    <div class="pd-b" data-v185trinodes>
      <div class="pd-k">세 글자가 만난 자리</div>
      <div class="v185-tr-nodes">
        <div class="v185-tr-node me" data-v185trnode="me"><b>${es(tr.a.name)}</b><span>${es(tr.a.dayStem)}(${es(tr.a.dayStemHanja)}) · ${es(tr.a.dayElName)} · ${es(tr.a.god)}(${es(tr.a.godHanja)})</span></div>
        <div class="v185-tr-node today" data-v185trnode="today"><b>오늘 · ${es(tr.iljinLabel)}</b><span>${es(tr.iljinStemTok)} ${es(tr.iljinStemEl)} · ${es(tr.iljinBranchTok)} ${es(tr.iljinBranchEl)}</span></div>
        <div class="v185-tr-node other" data-v185trnode="other"><b>${es(tr.b.name)}</b><span>${es(tr.b.dayStem)}(${es(tr.b.dayStemHanja)}) · ${es(tr.b.dayElName)} · ${es(tr.b.god)}(${es(tr.b.godHanja)})</span></div>
      </div>
      <p class="v185-tr-plain">오늘 하루만 얹히는 기운이라 내일은 점수가 다시 달라져요.</p>
    </div>
    <button type="button" class="btn ghost mt8" data-act="close-sheet">닫기</button>`;
}

/* ── ⑩ 상대 기둥 — 명리 1장 해독 시트 (나 기준 십성) ─────────────── */
function partnerSdOf(person) {
  const pillars = ((person && person.pillarsDetail) || []).map((p) => ({
    key: p.key, label: p.label, stem: p.stem, branch: p.branch,
    stemHanja: stemDecode(p.stem).hanja, branchHanja: branchDecode(p.branch).hanja,
    stemElement: p.stemElement, branchElement: p.branchElement, isDay: p.key === 'day',
  }));
  return { stem: (person && person.dayStem) || '', pillars };
}

const PSEC_TITLES = {
  1: '① 이 자리의 의미',
  2: '② 글자 원형',
  3: '③ 나 기준 십성(十星)',
  4: '④ 이 자리에 놓였을 때의 해석',
};
const EL_HANJA_P = EL_HANJA;
const YY_HANJA_P = { 양: '陽', 음: '陰' };

export function partnerPillarSheetHtml(app, person, key, kind) {
  if (!app || !app.me || !person) return '';
  const k = kind === 'branch' ? 'branch' : 'stem';
  const sd = partnerSdOf(person);
  if (!sd.stem) return '';
  const c = decodePartnerCell(sd, app.me.dayStem, key, k);
  if (!c) return '';
  const name = String(person.name || '').trim() || '상대';
  const pid = person.id || '';
  const tabs = cellTabs(sd).map((t) => {
    const on = t.key === key && t.kind === k;
    const cls = `v184-tab${on ? ' on' : ''}${t.key === 'day' ? ' me' : ''}${t.empty ? ' is-empty' : ''}`;
    const col = `${t.key === 'day' ? '★' : ''}${t.pos.short} ${t.kindName}`;
    return `<button type="button" class="${cls}" role="tab" aria-selected="${on ? 'true' : 'false'}" data-act="v185-pcell" data-pid="${es(pid)}" data-key="${t.key}" data-kind="${t.kind}" data-v184tab="${t.id}" data-v185pcell="${t.id}">`
      + `<span class="v184-tab-top">${es(col)}</span><b class="v184-tab-ch">${es(t.glyph)}</b></button>`;
  }).join('');
  const tabsHtml = `<div class="v184-tabs" data-v185ptabs data-v184tabs role="tablist" aria-label="${es(name)}님 8글자 해독 빠른 이동">${tabs}</div>`;
  const sec = (n, inner) => `<div class="pd-b v184-sec" data-v184sec="${n}"><div class="pd-k">${es(PSEC_TITLES[n])}</div>${inner}</div>`;
  const head = c.empty
    ? `<h2 data-v184title>${es(c.pos.name)} · 시간 모름</h2>`
    : `<h2 data-v184title>${es(c.title)}</h2>`;
  const sub = `<p class="sub" data-v184sub>${es(name)}님 · ${es(c.empty ? c.sub : c.sub)}</p>`;
  let body;
  if (c.empty) {
    body = `<div class="v184-sheet" data-v184sheet data-v185psheet data-key="${es(c.key)}" data-kind="${es(c.kind)}" data-empty="1" data-glyph="" data-god="">
      ${sec(1, `<div class="v184-role"><span class="v184-role-pill">${es(c.sec1.pill)}</span><span class="v184-role-stage">${es(c.sec1.role)}</span></div>${c.sec1.lines.map((x) => `<p class="v184-p">${es(x)}</p>`).join('')}`)}
      ${sec(2, c.sec2.lines.map((x) => `<p class="v184-p">${es(x)}</p>`).join(''))}
      ${sec(3, `<div class="v184-god" data-v184god="none"><span class="v184-god-badge"><b>?</b><small></small></span><span class="v184-god-txt"><b data-v184godtitle>${es(c.sec3.head)}</b><em>${es(name)}님은 태어난 시를 알아야 이 칸이 열려요</em></span></div><p class="v184-p" data-v184godbody>${es(c.sec3.body)}</p>`)}
      ${sec(4, c.sec4.lines.map((x) => `<p class="v184-p">${es(x)}</p>`).join(''))}
    </div>`;
  } else {
    const s2 = c.sec2;
    const origin = `<div class="v184-origin" data-v184origin data-el="${es(s2.el)}" data-yy="${es(s2.yy)}">
        <span class="v184-origin-ico" aria-hidden="true">${es(s2.icon)}</span>
        <span class="v184-origin-ch"><b>${es(s2.glyph)}</b><em>${es(s2.hanja)}</em></span>
        <span class="v184-origin-tags">
          <span class="v184-tag t-el">오행 · ${es(s2.el)}(${es(EL_HANJA_P[s2.el] || '')}) ${es(s2.elName)}</span>
          <span class="v184-tag t-yy">음양 · ${es(s2.yy)}(${es(YY_HANJA_P[s2.yy] || '')})</span>
          <span class="v184-tag t-mean">뜻 · ${es(s2.mean)}</span>
        </span>
      </div>
      <p class="v184-nature" data-v184nature>${es(s2.nature)}</p>
      <p class="v184-p">${es(s2.trait)}</p>
      <p class="v184-p">${es(s2.desc)}</p>`;
    const s3 = c.sec3;
    const god = `<div class="v184-god" data-v184god="${es(s3.god || '')}">
        <span class="v184-god-badge"><b>${es(s3.god || '')}</b><small>${es(s3.godHanja || '')}</small></span>
        <span class="v184-god-txt"><b data-v184godtitle>${es(s3.plain || '')}</b><em>${es('내 일간 ' + (app.me.dayStem || '') + ' 기준으로 읽어요')}</em></span>
      </div>
      <p class="v184-p" data-v184godbody>${es(s3.body || '')}</p>
      <p class="v184-note" data-v184godnote>${es(s3.note || '')}</p>`;
    body = `<div class="v184-sheet" data-v184sheet data-v185psheet data-pid="${es(pid)}" data-key="${es(c.key)}" data-kind="${es(c.kind)}" data-glyph="${es(c.glyph)}" data-god="${es(c.god || '')}" data-daystem="0">
      ${sec(1, `<div class="v184-role"><span class="v184-role-pill">${es(c.sec1.pill)}</span><span class="v184-role-stage">${es(c.sec1.role)}</span></div>${c.sec1.lines.map((x) => `<p class="v184-p">${es(x)}</p>`).join('')}`)}
      ${sec(2, origin)}
      ${sec(3, god)}
      ${sec(4, `<div class="v184-lines" data-v184lines>${c.sec4.lines.map((x) => `<p class="v184-p">${es(x)}</p>`).join('')}</div>`)}
    </div>`;
  }
  return `${head}${sub}${tabsHtml}${body}
    <button type="button" class="btn ghost mt8" data-act="close-sheet">닫기</button>`;
}

