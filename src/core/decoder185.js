/**
 * chemi-talk v18.5.0 — 「오늘 · 케미 명리 해독 뎁스 확장」 엔진 계산
 *
 *  · todayIljinDecode(app)      오늘 일진(천간·지지) × 내 4기둥(천간·지지) = 합·충·형·해·파 닿는 곳 + 오늘 십성
 *  · todayScoreDecode(app)      엔진 todayScore = KEY_BASE[key] + BRANCH_ADJ[branchRel] 를 60점 기준 ±칩으로 분해
 *  · todayTimeWindows(app)      아침·점심·저녁·밤 4구간 대표 간지(오수둔) · 십성 · 오행 · 기운 점수(관계 가감)
 *  · themeMyeongriBasis(app,..) 테마 상세 시트의 「오늘의 명리 근거」 — 십성·오행·오늘 글자·추천 시간대
 *  · pairDecoderCards(app,..)   두 사람 8글자 만남 핵심 3장(가장 센 합 · 가장 센 충/형/해/파 · 서로 빈 기운 채움)
 *  · pairTriangleDynamics(..)   기본 궁합 + 오늘 일진 온도(ΔA·ΔB×0.7) = 오늘 케미, 차이의 이유
 *  · sitMyeongriBand(person,pair) 상황별 시트의 관련 오행·십성 1단
 *
 * 모든 숫자·글자·관계는 saju 엔진 계산값만 쓴다 (고정 더미 0).
 */
import {
  tenGod, branchRelation, stemRelation, elementRelation, elementRelationText,
  GOD_PLAIN, GOD_GROUP_PLAIN, TEN_GOD_GROUP, STEMS, BRANCHES, STEM_ELEMENT, BRANCH_ELEMENT,
  ELEMENTS, ELEMENT_LABEL, iljinAffinity,
} from './saju.js';
import { todayScore, TODAY_KEY_BASE, TODAY_BRANCH_ADJ } from './todayFortune.js';
import { GOD_THEME } from './diversity.js';
import { RELATION_PLAIN } from '../content/sajuReport.js';
import {
  stemDecode, branchDecode, STEM_META, BRANCH_META, PILLAR_MEANING, PILLAR_ORDER, KIND_MEANING, GOD_SHEET, EL_NAME,
} from '../content/myeongriDecoder.js';
import {
  ILJIN_HIT_HANJA, ILJIN_HIT_WORD, ILJIN_HIT_TITLE, HIT_ADVICE, TODAY_DECODER,
  SCORE_DECODE, KEY_TERM_TEXT, KEY_TERM_EL, BR_TERM_TEXT, EL_NOTE, CLAMP_NOTE,
  WINDOW_META, WINDOW_PAGE, WIN_REASON, WIN_CLOSE,
  THEME_BASIS, THEME_GOD, THEME_EL_NOTE,
  PAIR_DECODER, PAIR_CARD_LINE, FILL_LINE, BR_SHORT_PLAIN, THEME_WIN_TIP, TRIANGLE, SIT_BAND,
} from '../content/decoder185.js';

const EL_HANJA = { 목: '木', 화: '火', 토: '土', 금: '金', 수: '水' };

/* 받침 유무로 조사 고르기 */
function batchimOf(word) {
  const s = String(word || '').trim();
  if (!s) return false;
  const c = s.charCodeAt(s.length - 1);
  if (c < 0xac00 || c > 0xd7a3) return false;
  return (c - 0xac00) % 28 !== 0;
}
function josaOf(word) {
  const b = batchimOf(word);
  return { subj: b ? '이' : '가', obj: b ? '을' : '를', and: b ? '과' : '와', topic: b ? '은' : '는' };
}
const tok = (glyph, hanja) => `${glyph}(${hanja})`;
/* 받침 유무로 '으로/로' 고르기 (ㄹ 받침은 로) */
function roOf(word) {
  const s = String(word || '').trim();
  const c = s.charCodeAt(s.length - 1);
  const fin = c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0;
  return fin && fin !== 8 ? '으로' : '로';
}
const fmtDelta = (d) => (d < 0 ? `− ${Math.abs(d)}` : `+ ${d}`);
const elTok = (e) => `${ELEMENT_LABEL[e] || e}(${EL_HANJA[e] || ''})`;

/* 기둥 목록을 엔진(pillarsDetail)에서 꺼낸다 — 시 미상이면 hour 없음 */
function pillarMapOf(person) {
  const out = {};
  ((person && person.pillarsDetail) || []).forEach((p) => {
    out[p.key] = {
      key: p.key,
      stem: p.stem, branch: p.branch,
      stemHanja: stemDecode(p.stem).hanja, branchHanja: branchDecode(p.branch).hanja,
      stemIcon: stemDecode(p.stem).icon, branchIcon: branchDecode(p.branch).icon,
      stemEl: STEM_ELEMENT[STEMS.indexOf(p.stem)], branchEl: BRANCH_ELEMENT[BRANCHES.indexOf(p.branch)],
    };
  });
  return out;
}

/* ══════════════════════════════════════════════════════════
   1) 오늘 글자 × 내 8글자 — 충돌 보드
   ══════════════════════════════════════════════════════════ */
const REL_TO_HIT = {
  육합: '합', 삼합: '합', 반합: '합', 합: '합',
  충: '충', 형: '형', 해: '해', 파: '파',
};

export function todayIljinDecode(app) {
  const t = app?.today || {};
  const me = app?.me || {};
  const sd = app?.sajuDetail || {};
  const dayStem = me.dayStem || sd.stem || '';
  const byKey = Object.fromEntries((sd.pillars || []).map((p) => [p.key, p]));
  const sDec = stemDecode(t.stem);
  const bDec = branchDecode(t.branch);
  const sMeta = STEM_META[t.stem] || {};
  const bMeta = BRANCH_META[t.branch] || {};
  const sGod = tenGod(dayStem, t.stem);
  const bGod = tenGod(dayStem, bMeta.main || '');
  const sGroup = TEN_GOD_GROUP[sGod] || '비겁';
  const bGroup = TEN_GOD_GROUP[bGod] || '비겁';
  const iljinLabel = app?.todayHub?.iljinLabel || `${t.stem || ''}${t.branch || ''}일`;

  const todayStem = {
    glyph: t.stem || '', hanja: sDec.hanja, icon: sDec.icon, el: t.stemElement || sMeta.el || '',
    elName: EL_NAME[t.stemElement] || '', yy: sMeta.yy || '', nature: sMeta.nature || '', mean: sDec.mean,
    god: sGod, godHanja: (GOD_SHEET[sGod] || {}).hanja || '', godPlain: GOD_PLAIN[sGod] || '',
    group: sGroup, groupPlain: GOD_GROUP_PLAIN[sGroup] || '',
    headline: `${t.stem || ''}(${sDec.hanja || ''}) · ${sGod} · ${GOD_PLAIN[sGod] || ''}`,
    tok: tok(t.stem || '', sDec.hanja || ''),
  };
  const todayBranch = {
    glyph: t.branch || '', hanja: bDec.hanja, icon: bDec.icon, el: t.branchElement || bMeta.el || '',
    elName: EL_NAME[t.branchElement] || '', yy: bMeta.yy || '', nature: bMeta.nature || '', mean: bDec.mean,
    main: bMeta.main || '',
    god: bGod, godHanja: (GOD_SHEET[bGod] || {}).hanja || '', godPlain: GOD_PLAIN[bGod] || '',
    group: bGroup, groupPlain: GOD_GROUP_PLAIN[bGroup] || '',
    headline: `${t.branch || ''}(${bDec.hanja || ''}) · ${bGod} · ${GOD_PLAIN[bGod] || ''}`,
    tok: tok(t.branch || '', bDec.hanja || ''),
  };

  /* 내 4기둥 × 오늘 글자 — 천간은 천간끼리, 지지는 지지끼리 합·충·형·해·파를 본다 */
  const hits = [];
  PILLAR_ORDER.forEach((key) => {
    const p = byKey[key];
    if (!p) return;
    const pos = PILLAR_MEANING[key];
    const pushHit = (kind, rawRel, myGlyph, myHanja, myIcon) => {
      const relType = REL_TO_HIT[rawRel];
      if (!relType) return;
      const kindName = KIND_MEANING[kind].name;
      const myTok = tok(myGlyph, myHanja);
      const todayTok = kind === 'stem' ? todayStem.tok : todayBranch.tok;
      const todayGlyph = kind === 'stem' ? todayStem.glyph : todayBranch.glyph;
      const open = `오늘 ${todayTok}${josaOf(todayGlyph).subj} 내 ${pos.name} ${kindName} ${myTok}${josaOf(myGlyph).and} ${ILJIN_HIT_TITLE[relType]}.`;
      hits.push({
        key: `${key}-${kind}`, pillarKey: key, pillarName: pos.name, pillarShort: pos.short,
        kind, kindName, myGlyph, myHanja, myIcon, rawRel, relType,
        hanja: ILJIN_HIT_HANJA[relType], ko: ILJIN_HIT_WORD[relType], tone: ILJIN_HIT_STYLE_TONE[relType],
        badge: `${ILJIN_HIT_HANJA[relType]} ${ILJIN_HIT_WORD[relType]}`,
        title: ILJIN_HIT_TITLE[relType],
        line: `${open} ${HIT_ADVICE[relType][key]}`,
      });
    };
    if (p.stem && t.stem) {
      const sRel = stemRelation(p.stem, t.stem);
      if (sRel !== '무관') pushHit('stem', sRel, p.stem, p.stemHanja || stemDecode(p.stem).hanja, stemDecode(p.stem).icon);
    }
    if (p.branch && t.branch) {
      const bRel = branchRelation(p.branch, t.branch);
      if (bRel !== '무관') pushHit('branch', bRel, p.branch, p.branchHanja || branchDecode(p.branch).hanja, branchDecode(p.branch).icon);
    }
  });

  /* 충 → 형 → 해/파 → 합 순으로 세게 닿는 것부터 */
  const RANK = { 충: 0, 형: 1, 해: 2, 파: 2, 합: 3 };
  hits.sort((a, b) => RANK[a.relType] - RANK[b.relType] || PILLAR_ORDER.indexOf(a.pillarKey) - PILLAR_ORDER.indexOf(b.pillarKey)
    || (a.kind === b.kind ? 0 : a.kind === 'stem' ? -1 : 1));

  const okN = hits.filter((h) => h.relType === '합').length;
  const badN = hits.length - okN;
  let summary = '';
  if (hits.length) {
    if (okN && badN) summary = `오늘은 내 4기둥 중 ${hits.length}곳에 닿아요 — 붙는 곳 ${okN} · 부딪히거나 걸리는 곳 ${badN}.`;
    else if (okN) summary = `오늘은 내 4기둥 중 ${hits.length}곳에 닿아요 — 모두 붙는 쪽이에요.`;
    else summary = `오늘은 내 4기둥 중 ${hits.length}곳에 닿아요 — 모두 부딪히거나 걸리는 쪽이에요.`;
  }
  const empty = hits.length === 0;
  return {
    iljinLabel, todayStem, todayBranch, hits, okN, badN,
    empty, summary,
    emptyTitle: TODAY_DECODER.emptyTitle, emptyLine: TODAY_DECODER.emptyLine,
  };
}
const ILJIN_HIT_STYLE_TONE = { 합: 'ok', 충: 'warn', 형: 'mid', 해: 'mid', 파: 'mid' };

/* ══════════════════════════════════════════════════════════
   2) 오늘 점수 분해 — 엔진 todayScore 그대로
   ══════════════════════════════════════════════════════════ */
export function todayScoreDecode(app) {
  const me = app?.me || {};
  const t = app?.today || {};
  const sd = app?.sajuDetail || {};
  const s = todayScore(me, t);
  const keyBase = TODAY_KEY_BASE[s.key] ?? 60;
  const brAdj = TODAY_BRANCH_ADJ[s.branchRel] ?? 0;
  const raw = keyBase + brAdj;
  const score = s.score;
  const keyDelta = keyBase - 60;
  const day = (sd.pillars || []).find((p) => p.isDay) || {};
  const dS = stemDecode(t.stem);
  const dB = branchDecode(t.branch);
  const dayBrHanja = day.branchHanja || branchDecode(day.branch).hanja;
  const todayElName = ELEMENT_LABEL[t.stemElement] || '';
  const myElName = ELEMENT_LABEL[me.dayElement] || '';
  const keyText = `${KEY_TERM_EL[s.key](todayElName, myElName)} ${KEY_TERM_TEXT[s.key]}`;
  const brText = `오늘 지지 ${tok(t.branch, dB.hanja)}${josaOf(t.branch).and} 내 날·지지 ${tok(day.branch || '', dayBrHanja)}${josaOf(day.branch || '').topic} ${RELATION_PLAIN[s.branchRel]}예요. ${BR_TERM_TEXT[s.branchRel]}`;
  const rows = [
    { key: 'key', k: SCORE_DECODE.keyRowK, name: app?.todayFortune?.relationLabel || '', delta: keyDelta, text: keyText },
    { key: 'br', k: SCORE_DECODE.brRowK, name: RELATION_PLAIN[s.branchRel] || '', delta: brAdj, text: brText },
  ];
  const god = tenGod(me.dayStem, t.stem);
  const grp = TEN_GOD_GROUP[god] || '비겁';
  const gs = GOD_SHEET[god] || {};
  const godLine = `오늘 들어오는 십성은 ${god}(${gs.hanja || ''}) · ${GOD_GROUP_PLAIN[grp]}(${grp}) · ${GOD_PLAIN[god] || ''}이에요.`;
  const els = [t.stemElement, t.branchElement];
  const fill = els.includes(me.lacking);
  const over = els.includes(me.dominant);
  const lackN = ELEMENT_LABEL[me.lacking] || me.lacking || '';
  const overN = ELEMENT_LABEL[me.dominant] || me.dominant || '';
  const elLine = fill && over ? EL_NOTE.both(lackN, overN)
    : fill ? EL_NOTE.fill(lackN)
      : over ? EL_NOTE.over(overN)
        : EL_NOTE.none(lackN, overN);
  const sumText = `60 ${fmtDelta(keyDelta)} ${fmtDelta(brAdj)} = ${score}점`;
  return {
    score, raw, keyBase, brAdj, keyDelta, rows, god, grp, godLine, elLine, fill, over,
    sumText, clampNote: raw !== score ? CLAMP_NOTE(score, raw) : '',
    maxAbs: Math.max(1, ...rows.map((r) => Math.abs(r.delta))),
  };
}

/* ══════════════════════════════════════════════════════════
   3) 오늘 시간대별 기운 — 4구간 (아침·점심·저녁·밤)
   ══════════════════════════════════════════════════════════ */
const BR_TODAY_ADJ = { 육합: 8, 삼합: 8, 반합: 5, 합: 3, 무관: 0, 해: -4, 파: -5, 형: -7, 충: -10 };
const BR_ME_ADJ = { 육합: 6, 삼합: 6, 반합: 4, 합: 2, 무관: 0, 해: -3, 파: -3, 형: -5, 충: -8 };
const GOOD_GROUPS = ['인성', '식상', '재성'];
const HARD_GROUPS = ['관성', '비겁'];

/** 오수둔 규칙 — 오늘 일간(일진 천간) 기준으로 각 12시진의 천간을 정한다 */
export function hourStemOf(dayStem, branch) {
  const d = STEMS.indexOf(dayStem);
  const b = BRANCHES.indexOf(branch);
  if (d < 0 || b < 0) return '';
  return STEMS[(((d % 5) * 2) + b) % 10];
}

export function todayTimeWindows(app) {
  const t = app?.today || {};
  const me = app?.me || {};
  const dayStem = t.stem || '';
  const myEl = me.dayElement || '목';
  const myElName = ELEMENT_LABEL[myEl] || '';
  const list = WINDOW_META.map((m) => {
    const bIdx = BRANCHES.indexOf(m.branch);
    const stem = hourStemOf(dayStem, m.branch);
    const stemEl = STEM_ELEMENT[STEMS.indexOf(stem)];
    const branchEl = BRANCH_ELEMENT[bIdx];
    const god = tenGod(me.dayStem, stem);
    const grp = TEN_GOD_GROUP[god] || '비겁';
    const gs = GOD_SHEET[god] || {};
    const sDec = stemDecode(stem);
    const bDec = branchDecode(m.branch);
    const brGod = tenGod(me.dayStem, (BRANCH_META[m.branch] || {}).main || '');
    /* ── 기운 점수 — 엔진 관계(오행 생·극, 합·충·형·해·파, 빈 기운·넘치는 기운) 가감 ── */
    const rel = elementRelation(stemEl, myEl);
    let elTerm = 0;
    let elReason = '';
    if (rel.type === '생' && rel.direction === 'mineToTheirs') { elTerm = 12; elReason = WIN_REASON.elGive; }
    else if (rel.type === '생') { elTerm = 6; elReason = WIN_REASON.elSend; }
    else if (rel.type === '비') { elTerm = 4; elReason = WIN_REASON.elSame; }
    else if (rel.type === '극' && rel.direction === 'mineToTheirs') { elTerm = -12; elReason = WIN_REASON.elPress; }
    else if (rel.type === '극') { elTerm = -4; elReason = WIN_REASON.elPush; }
    const brToday = branchRelation(m.branch, t.branch);
    const brTodayTerm = BR_TODAY_ADJ[brToday] ?? 0;
    const brTodayReason = brTodayTerm > 0 ? WIN_REASON.brTodayOk : brTodayTerm < 0 ? WIN_REASON.brTodayBad : '';
    const brMe = branchRelation(m.branch, me.dayBranch);
    const brMeTerm = BR_ME_ADJ[brMe] ?? 0;
    const brMeReason = brMeTerm > 0 ? WIN_REASON.brMeOk : brMeTerm < 0 ? WIN_REASON.brMeBad : '';
    const fill = stemEl === me.lacking || branchEl === me.lacking;
    const over = stemEl === me.dominant || branchEl === me.dominant;
    const fillTerm = fill ? 4 : 0;
    const overTerm = over ? -3 : 0;
    const fillReason = fill ? WIN_REASON.fill(ELEMENT_LABEL[me.lacking] || me.lacking) : '';
    const overReason = over ? WIN_REASON.over(ELEMENT_LABEL[me.dominant] || me.dominant) : '';
    const score = 50 + elTerm + brTodayTerm + brMeTerm + fillTerm + overTerm;
    const pos = [elTerm > 0 ? elReason : '', brTodayTerm > 0 ? brTodayReason : '', brMeTerm > 0 ? brMeReason : '', fillTerm > 0 ? fillReason : ''].filter(Boolean);
    const neg = [elTerm < 0 ? elReason : '', brTodayTerm < 0 ? brTodayReason : '', brMeTerm < 0 ? brMeReason : '', overTerm < 0 ? overReason : ''].filter(Boolean);
    const posW = Math.max(0, elTerm) + Math.max(0, brTodayTerm) + Math.max(0, brMeTerm) + Math.max(0, fillTerm);
    const negW = Math.max(0, -elTerm) + Math.max(0, -brTodayTerm) + Math.max(0, -brMeTerm) + Math.max(0, -overTerm);
    const reasons = (posW >= negW ? [...pos, ...neg] : [...neg, ...pos]).slice(0, 2);
    return {
      key: m.key, label: m.label, range: m.range, branch: m.branch, branchHanja: bDec.hanja, branchIcon: bDec.icon,
      stem, stemHanja: sDec.hanja, stemIcon: sDec.icon,
      ganzhi: `${stem}${m.branch}`, hanja: `${sDec.hanja}${bDec.hanja}`,
      stemEl, branchEl, elText: `${elTok(stemEl)} · ${elTok(branchEl)}`,
      god, godHanja: gs.hanja || '', godPlain: GOD_PLAIN[god] || '', grp, brGod,
      score, reasons, reasonsRaw: [...pos, ...neg], pos, neg, posW, negW,
      terms: { elTerm, brTodayTerm, brMeTerm, fillTerm, overTerm },
      badge: '', badgeKey: '', guide: '',
    };
  });
  /* 힘이 몰리는 때 = 가장 높은 구간 · 조심할 때 = 차이가 8점 이상 벌어진 가장 낮은 구간 */
  let bestI = 0;
  let worstI = 0;
  list.forEach((w, i) => {
    if (w.score > list[bestI].score) bestI = i;
    if (w.score < list[worstI].score) worstI = i;
  });
  list[bestI].badge = WINDOW_PAGE.best;
  list[bestI].badgeKey = 'best';
  if (worstI !== bestI && list[bestI].score - list[worstI].score >= 8) {
    list[worstI].badge = WINDOW_PAGE.caution;
    list[worstI].badgeKey = 'caution';
  }
  list.forEach((w) => {
    const close = WIN_CLOSE[w.badgeKey || 'normal'];
    /* 배지에 맞는 쪽 이유만 — 힘이 몰리는 때는 플러스 이유, 조심할 때는 마이너스 이유, 나머지는 무게가 큰 쪽 */
    let pickReasons;
    if (w.badgeKey === 'best') pickReasons = w.pos.slice(0, 2);
    else if (w.badgeKey === 'caution') pickReasons = w.neg.slice(0, 2);
    else pickReasons = (w.posW >= w.negW ? (w.pos.length ? w.pos : w.neg) : (w.neg.length ? w.neg : w.pos)).slice(0, 2);
    w.reasons = pickReasons;
    /* 한 구간 = 한 문장 (구간 이름이 앞에 붙어 다른 구간과 문장이 겹치지 않는다) */
    const body = pickReasons.length ? `${pickReasons.join(' · ')} — ` : '크게 치우친 데가 없어요 — ';
    w.guide = `${w.label}에는 ${body}${close}`;
    w.tone = w.badgeKey === 'best' ? 'ok' : w.badgeKey === 'caution' ? 'warn' : 'calm';
    w.strongGroup = GOOD_GROUPS.includes(w.grp) ? 'good' : HARD_GROUPS.includes(w.grp) ? 'hard' : 'mid';
  });
  return { windows: list, best: list[bestI], worst: list[worstI] };
}

/* ══════════════════════════════════════════════════════════
   4) 테마 상세 시트 — 이 테마를 움직이는 오늘의 명리 근거
   ══════════════════════════════════════════════════════════ */
export function themeMyeongriBasis(app, themeKey, detail) {
  const me = app?.me || {};
  const t = app?.today || {};
  const sd = app?.sajuDetail || {};
  const day = (sd.pillars || []).find((p) => p.isDay) || {};
  const d = detail || {};
  const godRow = ((d.why && d.why.rows) || []).find((r) => r.key === 'god') || {};
  const god = tenGod(me.dayStem, t.stem);
  const grp = TEN_GOD_GROUP[god] || '비겁';
  const gs = GOD_SHEET[god] || {};
  const godPlain = GOD_PLAIN[god] || '';
  const godLine = `${tok(t.stem, stemDecode(t.stem).hanja)}${josaOf(t.stem).subj} 내게 ${god}(${gs.hanja || ''}) · ${godPlain}${roOf(godPlain)} 들어와요. ${THEME_GOD[themeKey]?.[grp] || ''}`.trim();
  const myEl = me.dayElement || '';
  const elText = elementRelationText(myEl, t.stemElement);
  const els = [t.stemElement, t.branchElement];
  const fill = els.includes(me.lacking);
  const over = els.includes(me.dominant);
  const lackN = ELEMENT_LABEL[me.lacking] || me.lacking || '';
  const overN = ELEMENT_LABEL[me.dominant] || me.dominant || '';
  const elNote = fill && over ? EL_NOTE.both(lackN, overN)
    : fill ? EL_NOTE.fill(lackN)
      : over ? EL_NOTE.over(overN)
        : EL_NOTE.none(lackN, overN);
  const todayElStr = t.stemElement === t.branchElement
    ? elTok(t.stemElement)
    : `${elTok(t.stemElement)}·${elTok(t.branchElement)}`;
  const elLine = `오늘 오행은 ${todayElStr}이고, ${THEME_EL_NOTE(elText, elNote)}`;
  const iljinLabel = app?.todayHub?.iljinLabel || `${t.stem || ''}${t.branch || ''}일`;
  const brRel = app?.todayFortune?.branchRel || branchRelation(t.branch, me.dayBranch);
  const iljinLine = `오늘 ${iljinLabel} — 오늘 천간 ${tok(t.stem, stemDecode(t.stem).hanja)}${josaOf(t.stem).subj} 내게 ${god}(${gs.hanja || ''})로 들어오고, 오늘 지지 ${tok(t.branch, branchDecode(t.branch).hanja)}${josaOf(t.branch).topic} 내 날·지지 ${tok(day.branch || me.dayBranch, day.branchHanja || branchDecode(me.dayBranch).hanja)}${josaOf(day.branch || me.dayBranch).and} ${BR_SHORT_PLAIN[brRel] || ''}예요.`;
  /* 추천 시간대 — 4구간 점수 + 테마 십성 가중(GOD_THEME)으로 고른다 */
  const ww = todayTimeWindows(app);
  let pick = ww.windows[0];
  let pickScore = -Infinity;
  ww.windows.forEach((w) => {
    const s = w.score + (GOD_THEME[w.grp]?.[themeKey] ?? 0);
    if (s > pickScore) { pickScore = s; pick = w; }
  });
  const time = {
    label: `${pick.label} ${pick.range}`, key: pick.key,
    ganzhi: `${pick.ganzhi}(${pick.hanja})`, god: pick.god, godPlain: pick.godPlain,
    line: `${pick.label} ${pick.range}에는 ${pick.god}(${pick.godHanja}) · ${pick.godPlain} 기운이 들어와요. ${THEME_WIN_TIP[themeKey] || ''}`,
    badge: pick.badge, badgeKey: pick.badgeKey,
  };
  return {
    title: THEME_BASIS.title,
    god: { k: THEME_BASIS.godK, god, hanja: gs.hanja || '', plain: GOD_PLAIN[god] || '', group: grp, groupPlain: GOD_GROUP_PLAIN[grp] || '', delta: Number(godRow.delta) || 0, line: godLine },
    el: { k: THEME_BASIS.elK, el: todayElStr, line: elLine, fill, over },
    iljin: { k: THEME_BASIS.iljinK, iljinLabel, line: iljinLine },
    time: { k: THEME_BASIS.timeK, ...time },
  };
}

/* ══════════════════════════════════════════════════════════
   5) 케미 — 8글자 만남 핵심 3장
   ══════════════════════════════════════════════════════════ */
const ATTRACT_TITLE = { 육합: '자석처럼 붙어요', 삼합: '한 방향으로 모여요', 반합: '같은 방향을 봐요', 합: '서로 맞물려요' };
const CLASH_TITLE = { 충: '정면으로 부딪혀요', 형: '서로 예민해져요', 해: '타이밍이 어긋나요', 파: '은근히 걸려요' };
const ATTRACT_W = { 육합: 10, 삼합: 10, 반합: 7, 합: 8 };
const CLASH_W = { 충: 10, 형: 6, 해: 4, 파: 4 };
const STEM_CLASH_W = 8;
const DAY_BOOST = 1.5;
const PKEY_ORD = ['year', 'month', 'day', 'hour'];

export function pairDecoderCards(app, person, pair) {
  const me = app?.me || {};
  const other = person || {};
  const name = String(other.name || '').trim() || '상대';
  const myP = pillarMapOf(me);
  const otP = pillarMapOf(other);
  const attract = [];
  const clash = [];
  PKEY_ORD.forEach((mk) => {
    if (!myP[mk]) return;
    PKEY_ORD.forEach((ok) => {
      if (!otP[ok]) return;
      const boost = mk === 'day' && ok === 'day' ? DAY_BOOST : 1;
      const my = myP[mk];
      const ot = otP[ok];
      /* 천간 × 천간 */
      const sRel = stemRelation(my.stem, ot.stem);
      if (sRel === '합' || sRel === '충') {
        const isA = sRel === '합';
        const base = isA ? ATTRACT_W.합 : STEM_CLASH_W;
        const item = buildPairItem({
          relType: isA ? '합' : '충', rawRel: sRel, isStem: true, isDayBoth: mk === 'day' && ok === 'day',
          myKey: mk, theirKey: ok, my, ot, name, score: base * boost,
        });
        (isA ? attract : clash).push(item);
      }
      /* 지지 × 지지 */
      const bRel = branchRelation(my.branch, ot.branch);
      if (bRel && bRel !== '무관') {
        const isA = ['육합', '삼합', '반합', '합'].includes(bRel);
        const base = isA ? (ATTRACT_W[bRel] ?? 7) : (CLASH_W[bRel] ?? 4);
        const item = buildPairItem({
          relType: isA ? '합' : bRel, rawRel: bRel, isStem: false, isDayBoth: mk === 'day' && ok === 'day',
          myKey: mk, theirKey: ok, my, ot, name, score: base * boost,
        });
        (isA ? attract : clash).push(item);
      }
    });
  });
  const pickBest = (arr) => arr.slice().sort((a, b) => b.score - a.score
    || (a.isDayBoth === b.isDayBoth ? 0 : a.isDayBoth ? -1 : 1)
    || (PKEY_ORD.indexOf(a.myKey) - PKEY_ORD.indexOf(b.myKey))
    || (PKEY_ORD.indexOf(a.theirKey) - PKEY_ORD.indexOf(b.theirKey)))[0] || null;

  /* 서로 비어 있는 기운을 채우는 곳 — me.lacking ← other 글자, other.lacking ← my 글자 */
  const fillItems = [];
  const fillFrom = (fromP, toPerson, toWho, fromWho) => {
    const lack = toPerson.lacking;
    const n = Number(toPerson.elementCount?.[lack] || 0);
    const cands = [];
    PKEY_ORD.forEach((k) => {
      const p = fromP[k];
      if (!p) return;
      const pw = k === 'day' ? 4 : k === 'month' ? 3 : k === 'year' ? 2 : 1;
      if (p.stemEl === lack) cands.push({ k, kind: 'stem', glyph: p.stem, hanja: p.stemHanja, icon: p.stemIcon, w: pw + 0.5 });
      if (p.branchEl === lack) cands.push({ k, kind: 'branch', glyph: p.branch, hanja: p.branchHanja, icon: p.branchIcon, w: pw });
    });
    if (!cands.length) return;
    cands.sort((a, b) => b.w - a.w);
    const c = cands[0];
    const who = fromWho === 'me' ? `내 ${PILLAR_MEANING[c.k].name} ${KIND_MEANING[c.kind].name} ${tok(c.glyph, c.hanja)}` : `${name}님의 ${PILLAR_MEANING[c.k].name} ${KIND_MEANING[c.kind].name} ${tok(c.glyph, c.hanja)}`;
    const elName = ELEMENT_LABEL[lack] || lack;
    const subj = fromWho === 'me' ? josaOf(c.glyph).subj : josaOf(c.glyph).subj;
    fillItems.push({
      dir: fromWho === 'me' ? 'meToOther' : 'otherToMe',
      pillarKey: c.k, kind: c.kind, glyph: c.glyph, hanja: c.hanja, icon: c.icon,
      ref: who, el: lack, elName, n, count: n,
      line: `${who}${subj} ${toWho === 'me' ? '내' : `${name}님의`} 빈 기운인 ${elName}(${n}글자)${josaOf(elName).obj} 채워 줘요.`,
    });
  };
  fillFrom(myP, other, 'other', 'me');
  fillFrom(otP, me, 'me', 'other');

  const topA = pickBest(attract);
  const topC = pickBest(clash);
  return {
    title: PAIR_DECODER.title, sub: PAIR_DECODER.sub,
    cards: [
      {
        key: 'attract', label: PAIR_DECODER.card1, badgeHanja: '合', badgeKo: '합', tone: 'ok',
        empty: !topA, emptyTitle: PAIR_DECODER.card1Empty, emptyLine: PAIR_DECODER.card1EmptyLine,
        items: topA ? [topA] : [],
      },
      {
        key: 'clash', label: PAIR_DECODER.card2, badgeHanja: (topC && topC.hanja) || '沖', badgeKo: (topC && topC.ko) || '충',
        tone: topC && topC.relType === '충' ? 'warn' : 'mid',
        empty: !topC, emptyTitle: PAIR_DECODER.card2Empty, emptyLine: PAIR_DECODER.card2EmptyLine,
        items: topC ? [topC] : [],
      },
      {
        key: 'fill', label: PAIR_DECODER.card3, badgeHanja: '', badgeKo: PAIR_DECODER.fillBadge, tone: 'lime',
        empty: fillItems.length === 0, emptyTitle: PAIR_DECODER.card3Empty, emptyLine: PAIR_DECODER.card3EmptyLine,
        items: fillItems,
      },
    ],
  };
}

function buildPairItem({ relType, rawRel, isStem, isDayBoth, myKey, theirKey, my, ot, name, score }) {
  const myKind = isStem ? 'stem' : 'branch';
  const myGlyph = isStem ? my.stem : my.branch;
  const otGlyph = isStem ? ot.stem : ot.branch;
  const myH = isStem ? my.stemHanja : my.branchHanja;
  const otH = isStem ? ot.stemHanja : ot.branchHanja;
  const myI = isStem ? my.stemIcon : my.branchIcon;
  const otI = isStem ? ot.stemIcon : ot.branchIcon;
  const kindName = KIND_MEANING[myKind].name;
  const myRef = `내 ${PILLAR_MEANING[myKey].name} ${kindName} ${tok(myGlyph, myH)}`;
  const otRef = `${name}님의 ${PILLAR_MEANING[theirKey].name} ${kindName} ${tok(otGlyph, otH)}`;
  const isAttract = relType === '합';
  const title = isAttract ? (isStem ? '서로 맞물려요' : (ATTRACT_TITLE[rawRel] || '자석처럼 붙어요')) : (CLASH_TITLE[relType] || '부딪혀요');
  const tip = isAttract
    ? (isStem ? (isDayBoth ? PAIR_CARD_LINE.합stem.day : PAIR_CARD_LINE.합stem.other) : (isDayBoth ? PAIR_CARD_LINE.합.day : PAIR_CARD_LINE.합.other))
    : (PAIR_CARD_LINE[relType] || '');
  const line = `${myRef}${josaOf(myGlyph).and} ${otRef}${josaOf(otGlyph).subj} ${title}. ${tip}`;
  return {
    relType, rawRel, hanja: ILJIN_HIT_HANJA[relType] || '', ko: ILJIN_HIT_WORD[relType] || '',
    tone: isAttract ? 'ok' : relType === '충' ? 'warn' : 'mid',
    isStem, isDayBoth, myKey, theirKey, score,
    myGlyph, myHanja: myH, myIcon: myI, otGlyph, otHanja: otH, otIcon: otI,
    myPillar: PILLAR_MEANING[myKey].name, theirPillar: PILLAR_MEANING[theirKey].name,
    kindName, myRef, otRef, title, tip, line,
    tag: `${myGlyph}(${myH}) ↔ ${otGlyph}(${otH})`,
  };
}

/* ══════════════════════════════════════════════════════════
   6) 오늘의 삼각 역학 — 기본 궁합 + 오늘 일진 온도
   ══════════════════════════════════════════════════════════ */
export function pairTriangleDynamics(app, person, pair) {
  const me = app?.me || pair?.a || {};
  const other = person || pair?.b || {};
  const name = String(other.name || '').trim() || '상대';
  const t = app?.today || pair?.today?.iljin || {};
  const iljinLabel = app?.todayHub?.iljinLabel || `${t.stem || ''}${t.branch || ''}일`;
  const base = Number(pair?.score) || 0;
  const today = Number(pair?.todayScore) || 0;
  const diff = today - base;
  const deltaA = pair?.today?.deltaA ?? iljinAffinity(me, t);
  const deltaB = pair?.today?.deltaB ?? iljinAffinity(other, t);
  const rawVal = Math.round((base + (deltaA + deltaB) * 0.7) * 10) / 10;
  const myDayHanja = branchDecode(me.dayBranch).hanja;
  const otDayHanja = branchDecode(other.dayBranch).hanja;

  /* 사람별 오늘 온도 = 오늘 천간 오행 관계(생 +5 · 비 +2 · 극 −4) + 오늘 지지 관계(육합·삼합 +5 · 반합 +3 · 충 −6 · 형 −3 · 파·해 −2) */
  const sideOf = (who, p, delta) => {
    const elRel = elementRelation(t.stemElement, p.dayElement);
    const elDelta = elRel.type === '생' ? 5 : elRel.type === '비' ? 2 : -4;
    const br = branchRelation(t.branch, p.dayBranch);
    const brDelta = ['육합', '삼합'].includes(br) ? 5 : br === '반합' ? 3 : br === '충' ? -6 : br === '형' ? -3 : ['파', '해'].includes(br) ? -2 : 0;
    const god = tenGod(p.dayStem, t.stem);
    const gs = GOD_SHEET[god] || {};
    const elText = `${elementRelationText(t.stemElement, p.dayElement)}이에요.`;
    const gp = GOD_PLAIN[god] || '';
    return {
      who, name: who === 'me' ? '나' : name,
      dayStem: p.dayStem, dayStemHanja: stemDecode(p.dayStem).hanja, dayElement: p.dayElement, dayElName: ELEMENT_LABEL[p.dayElement] || '',
      dayBranch: p.dayBranch, dayBranchHanja: branchDecode(p.dayBranch).hanja,
      god, godHanja: gs.hanja || '', godPlain: GOD_PLAIN[god] || '',
      elDelta, br, brDelta, brPlain: RELATION_PLAIN[br] || '', delta,
      elText, brText: `오늘 지지는 ${who === 'me' ? '내 날 글자' : `${name}님의 날 글자`}와 ${BR_SHORT_PLAIN[br] || ''}예요.`,
      godLine: who === 'me'
        ? `${tok(t.stem, stemDecode(t.stem).hanja)}${josaOf(t.stem).subj} 내게 ${god}(${gs.hanja || ''}) · ${gp}${roOf(gp)} 들어와요.`
        : `${tok(t.stem, stemDecode(t.stem).hanja)}${josaOf(t.stem).subj} ${name}님께 ${god}(${gs.hanja || ''}) · ${gp}${roOf(gp)} 들어와요.`,
    };
  };
  const sideA = sideOf('me', me, deltaA);
  const sideB = sideOf('other', other, deltaB);

  let reason = '';
  if (diff === 0) reason = TRIANGLE.reasonFlat(iljinLabel, base);
  else if (deltaA > 0 && deltaB > 0) reason = TRIANGLE.reasonBoth(iljinLabel, base, today);
  else if (deltaA < 0 && deltaB < 0) reason = TRIANGLE.reasonDown(iljinLabel, name, base, today);
  else if (Math.abs(deltaB) > Math.abs(deltaA) || (Math.abs(deltaB) === Math.abs(deltaA) && deltaB > deltaA)) {
    reason = TRIANGLE.reasonOne(iljinLabel, name, 'other', base, today, diff);
  } else {
    reason = TRIANGLE.reasonOne(iljinLabel, name, 'me', base, today, diff);
  }

  return {
    iljinLabel, base, today, diff, deltaA, deltaB, rawVal,
    a: sideA, b: sideB, reason,
    pill: TRIANGLE.pill(diff),
    formula: TRIANGLE.formulaLine(base,
      deltaA < 0 ? `−${Math.abs(deltaA)}` : `+${deltaA}`,
      deltaB < 0 ? `− ${Math.abs(deltaB)}` : `+ ${deltaB}`, today, rawVal),
    roundedNote: rawVal !== today ? TRIANGLE.rounded(rawVal, today) : '',
    iljinStemTok: tok(t.stem, stemDecode(t.stem).hanja),
    iljinBranchTok: tok(t.branch, branchDecode(t.branch).hanja),
    iljinStemIcon: stemDecode(t.stem).icon, iljinBranchIcon: branchDecode(t.branch).icon,
    iljinStemEl: t.stemElement, iljinBranchEl: t.branchElement,
    t,
  };
}

/* ══════════════════════════════════════════════════════════
   7) 상황별 시트 — 관련 오행·십성 한 단
   ══════════════════════════════════════════════════════════ */
export function sitMyeongriBand(person, pair) {
  const name = String(person?.name || pair?.b?.name || '').trim() || '상대';
  const a = pair?.a || {};
  const b = pair?.b || person || {};
  const elRel = pair?.elementRelation || { type: '비', direction: 'same' };
  const myEl = a.dayElement || '';
  const otEl = b.dayElement || '';
  const elLine = `나 ${elTok(myEl)} × ${name} ${elTok(otEl)} · ${elementRelationText(myEl, otEl)}`;
  const god = pair?.tenGod || '';
  const gs = GOD_SHEET[god] || {};
  const godLine = `${name}님은 내게 ${god}(${gs.hanja || ''}) · ${GOD_PLAIN[god] || ''}`;
  const tone = elRel.type === '생' || elRel.type === '비' ? 'ok' : elRel.type === '극' ? 'warn' : 'calm';
  return { title: SIT_BAND.title, elLine, godLine, tone, god, godHanja: gs.hanja || '' };
}

export { EL_HANJA };
