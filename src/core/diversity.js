/**
 * chemi-talk v17.2.0 — 콘텐츠 다양성 계산 (오늘 테마 6종 + 상세 시트 · 이달 Top 3 · 케미 상황별 6종 + 상세 시트 · 나 인생 리포트 4종)
 *
 * 원칙: 새 숫자와 문장 선택은 전부 엔진 값에서만 나온다 (고정 더미 없음).
 *  · 테마 운세 — 오늘 점수(score)에 ① 오늘 일진 갈래(relationKey) ② 오늘 위 글자가 내게 오는 십성 갈래
 *    ③ 일진 아래 글자와 내 날 글자의 합·충 ④ 타고난 십성 분포·컨디션 등급·오늘 기운이 내 빈 기운/넘치는 기운을
 *    채우는지 — 넷을 테마마다 다른 가중치로 더한다 (같은 신호가 모든 테마를 똑같이 올리지 않게).
 *    v17.2.0 — 같은 네 갈래를 '왜 이 점수인지' 상세 시트의 근거 행(기여 점수 + 쉬운 풀이)으로 그대로 꺼낸다.
 *  · 이달 Top 3 — core/calendarMonth.dayOf(나, 날짜) 의 실제 점수(todayScore)로 그 달을 정렬한다.
 *  · 상황별 처방 — 관계 13종의 톤(직장/연애/가족/친구)과 두 사람 사주 결(기운 생·극·비 + 아래 글자 합·충)으로 고른다.
 *    v17.2.0 — 상황 6종(싸웠을 때 / 데이트·점심 / 부탁할 때 / 회의·업무 / 연락·답장 / 돈·지출) 상세 시트:
 *    '왜 이런지'는 두 사람의 기운 관계(생·극·비) · 아래 글자 관계 · 위 글자 관계 · 상대가 내게 오는 기운을 그대로 풀고,
 *    '건넬 말 · 피할 말 · 바로 할 행동'은 톤 × 상황 × 사주 결로 고른다.
 *  · 인생 리포트 — 십성 분포·격·강약·오행 특성·올해/내년 연운(computeFlow)을 그대로 엮는다.
 */
import { tenGod, TEN_GOD_GROUP, GOD_GROUP_PLAIN, computeFlow, godPlain, ELEMENT_LABEL, branchRelation, elementRelation, stemRelation } from './saju.js';
import { dayOf } from './calendarMonth.js';
import { pick } from './scoring.js';
import { scoreColor, goldenWindow } from './diagnostic.js';
import { TODAY_RELATION } from '../content/today.js';
import { relationOf, metaOf } from '../content/relation.js';
import { RELATION_PLAIN } from '../content/sajuReport.js';
import {
  THEME_META, THEME_STATES, THEME_LINES,
  THEME_WHY_LABEL, THEME_WHY, THEME_NATAL, THEME_DO, THEME_AVOID, THEME_TIP, THEME_TIME,
  SIT_TITLES, SIT_ICON, SIT_KEYS, SIT_COMBO_TAG, SITUATION_LINES, SIT_TALK, SIT_AVOID, SIT_ACT,
  PAIR_WHY_EL, PAIR_WHY_BR, PAIR_WHY_STEM, PAIR_WHY_GOD, PAIR_WHY_HEAD,
  LIFE_WORK, LIFE_MONEY, LIFE_WORK_HEAD, LIFE_LOVE, LIFE_LOVE_HEAD, LIFE_LOVE_ELEMENT,
  LIFE_PEOPLE, LIFE_PEOPLE_HEAD, YEAR_STORY, YEAR_SHORT,
} from '../content/diversity.js';

const clamp = (n, lo = 30, hi = 97) => Math.max(lo, Math.min(hi, Math.round(n)));
const elLab = (e) => ELEMENT_LABEL[e] || e || '';
const fillTpl = (tpl, vars) => String(tpl || '').replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m));

/* ── 1) 오늘의 테마 운세 6종 ───────────────────────────────── */

/* 오늘 일진 갈래(relationKey)가 테마마다 다르게 작용하는 폭 — 도와주는 날/퍼주는 날/누르는 날… */
const KEY_THEME = {
  in: { love: 10, work: 12, study: 8, health: 8, move: 8, spend: -2 },
  out: { love: 2, work: 4, study: 2, health: -6, move: 2, spend: -8 },
  same: { love: 0, work: 0, study: 2, health: 2, move: 0, spend: 0 },
  press: { love: -12, work: -12, study: -6, health: -12, move: -8, spend: -10 },
  push: { love: -4, work: 4, study: 2, health: -4, move: -2, spend: 8 },
};

/* 오늘 위 글자가 내게 오는 십성 갈래(비겁/식상/재성/관성/인성) — v18.5.0 테마 추천 시간대 계산에도 쓴다 */
export const GOD_THEME = {
  비겁: { love: -2, work: 0, study: 0, health: 2, move: 2, spend: -8 },
  식상: { love: 10, work: 6, study: 4, health: -4, move: 4, spend: 2 },
  재성: { love: 5, work: 4, study: -2, health: -2, move: 2, spend: 10 },
  관성: { love: -3, work: 12, study: 6, health: -5, move: 3, spend: -4 },
  인성: { love: -4, work: 6, study: 12, health: 6, move: -2, spend: -2 },
};

/* 일진 아래 글자와 내 날 글자의 합·충이 테마에 닿는 폭 */
const BR_THEME = {
  육합: { love: 8, work: 4, study: 2, health: 4, move: 6, spend: 0 },
  삼합: { love: 5, work: 5, study: 3, health: 3, move: 4, spend: 0 },
  반합: { love: 4, work: 3, study: 2, health: 2, move: 2, spend: 0 },
  합: { love: 6, work: 4, study: 2, health: 3, move: 5, spend: 0 },
  무관: { love: 0, work: 0, study: 0, health: 0, move: 0, spend: 0 },
  해: { love: -5, work: -3, study: -2, health: -5, move: -6, spend: -2 },
  파: { love: -6, work: -4, study: -2, health: -3, move: -8, spend: -4 },
  형: { love: -7, work: -5, study: -3, health: -6, move: -4, spend: -4 },
  충: { love: -10, work: -8, study: -4, health: -8, move: -12, spend: -6 },
};

/** 테마 점수 → 상태 4단계 (scoreColor 경계 78 / 66 / 56 과 같은 구간) */
export function themeStateOf(score) {
  const key = score >= 78 ? 'good' : score >= 66 ? 'ok' : score >= 56 ? 'warn' : 'low';
  return { key, ...THEME_STATES[key] };
}

/** 네 갈래 신호를 한 번에 꺼낸다 — 테마 타일과 상세 시트가 같은 값을 쓴다 */
function themeContext(app) {
  const me = app.me || {};
  const today = app.today || {};
  const hub = app.todayHub || {};
  const f = app.todayFortune || {};
  const g = me.godCount || {};
  const n = (k) => Number(g[k] || 0);
  const key = f.relationKey || hub.key || 'same';
  const br = f.branchRel || '무관';
  const god = tenGod(me.dayStem, today.stem);
  const grp = TEN_GOD_GROUP[god] || '비겁';
  const tier = app.self?.balance?.tier || 'flat';
  const spouse = me.gender === 'M' ? '재성' : '관성';
  const fill = today.stemElement === me.lacking || today.branchElement === me.lacking;
  const over = today.stemElement === me.dominant || today.branchElement === me.dominant;
  const natal = {
    love: n(spouse) >= 2 ? 5 : n(spouse) === 0 ? -4 : 0,
    work: (n('관성') >= 2 ? 4 : n('관성') === 0 ? -4 : 0) + (n('식상') >= 2 ? 3 : 0),
    study: (n('인성') >= 2 ? 6 : n('인성') === 0 ? -5 : 0) - (n('식상') >= 3 ? 2 : 0),
    health: (tier === 'good' ? 6 : tier === 'low' ? -8 : 0) + (fill ? 5 : 0) + (over ? -4 : 0),
    move: (fill ? 3 : 0) + (over ? -2 : 0),
    spend: (n('재성') >= 2 ? 4 : n('재성') === 0 ? -4 : 0) - (n('비겁') >= 3 ? 5 : 0),
  };
  const seed = `${me.key}|${today.date}`;
  const base = Number(hub.score ?? f.score ?? 50);
  return { me, today, hub, f, g, n, key, br, god, grp, tier, spouse, fill, over, natal, seed, base };
}

/** 타고난 분포(또는 오늘 컨디션·기운) 한 칸의 이름과 풀이 — 엔진 값으로만 고른다 */
function natalNote(theme, ctx) {
  const { me, n, tier, fill, over, spouse } = ctx;
  const el = (e) => elLab(e);
  const t = THEME_NATAL[theme];
  if (theme === 'love') {
    const k = n(spouse) >= 2 ? 'many' : n(spouse) === 0 ? 'none' : 'one';
    return { name: t[k][0], text: t[k][1] };
  }
  if (theme === 'work') {
    const reg = n('관성') >= 2 ? 'regMany' : n('관성') === 0 ? 'regZero' : 'regOne';
    const expr = n('식상') >= 2;
    return {
      name: expr ? `${t[reg][0]} · ${t.exprPlus[0]}` : t[reg][0],
      text: `${t[reg][1]}${expr ? ` ${t.exprPlus[1]}` : ''}`,
    };
  }
  if (theme === 'study') {
    const k = n('인성') >= 2 ? 'many' : n('인성') === 0 ? 'zero' : 'one';
    const pen = n('식상') >= 3;
    return {
      name: pen ? `${t[k][0]} · ${t.exprPenalty[0]}` : t[k][0],
      text: `${t[k][1]}${pen ? ` ${t.exprPenalty[1]}` : ''}`,
    };
  }
  if (theme === 'health') {
    const tk = tier === 'good' ? 'good' : tier === 'low' ? 'low' : 'flat';
    const bits = [t[tk]];
    if (fill) bits.push(t.fill);
    if (over) bits.push(t.over);
    return {
      name: bits.map((b) => b[0]).join(' · '),
      text: [
        t[tk][1],
        fill ? fillTpl(t.fill[1], { lack: el(me.lacking) }) : '',
        over ? fillTpl(t.over[1], { over: el(me.dominant) }) : '',
      ].filter(Boolean).join(' '),
    };
  }
  if (theme === 'move') {
    if (fill && over) {
      return {
        name: `${t.fill[0]} · ${t.over[0]}`,
        text: `${fillTpl(t.fill[1], { lack: el(me.lacking) })} ${fillTpl(t.over[1], { over: el(me.dominant) })}`,
      };
    }
    if (fill) return { name: t.fill[0], text: fillTpl(t.fill[1], { lack: el(me.lacking) }) };
    if (over) return { name: t.over[0], text: fillTpl(t.over[1], { over: el(me.dominant) }) };
    return { name: t.none[0], text: t.none[1] };
  }
  if (theme === 'spend') {
    const k = n('재성') >= 2 ? 'many' : n('재성') === 0 ? 'zero' : 'one';
    const big = n('비겁') >= 3;
    return {
      name: big ? `${t[k][0]} · ${t.manyBigeop[0]}` : t[k][0],
      text: `${t[k][1]}${big ? ` ${t.manyBigeop[1]}` : ''}`,
    };
  }
  return { name: '', text: '' };
}

/** 테마 한 줄 — 타일과 상세 시트가 같은 점수·상태·조언·이유를 쓴다 */
function themeRow(ctx, m) {
  const { key, grp, br, natal, base, seed } = ctx;
  const dKey = KEY_THEME[key]?.[m.key] || 0;
  const dGod = GOD_THEME[grp]?.[m.key] || 0;
  const dBr = BR_THEME[br]?.[m.key] || 0;
  const dNatal = natal[m.key] || 0;
  const raw = base + dKey + dGod + dBr + dNatal;
  const score = clamp(raw);
  const st = themeStateOf(score);
  const nat = natalNote(m.key, ctx);
  const relLabel = TODAY_RELATION[key]?.label || '';
  const whyRows = [
    { key: 'key', k: '오늘 하루 결', name: relLabel, delta: dKey, text: THEME_WHY[m.key].key[key] || '' },
    { key: 'god', k: '오늘 들어오는 기운', name: GOD_GROUP_PLAIN[grp] || grp, delta: dGod, text: THEME_WHY[m.key].god[grp] || '' },
    { key: 'br', k: '지지 결', kSub: '아래 글자·속기운', name: RELATION_PLAIN[br] || br, delta: dBr, text: THEME_WHY[m.key].br[br] || '' },
    { key: 'natal', k: THEME_WHY_LABEL[m.key] || '타고난 분포', name: nat.name, delta: dNatal, text: nat.text },
  ];
  const sumParts = [String(base), ...whyRows.map((r) => (r.delta < 0 ? `- ${Math.abs(r.delta)}` : `+ ${r.delta}`))];
  const clampNote = raw > 97
    ? `다 더하면 ${raw}점이지만, 오늘 점수는 최고 97점까지라 97점으로 맞췄어요.`
    : raw < 30
      ? `다 더하면 ${raw}점이지만, 오늘 점수는 최저 30점부터라 30점으로 맞췄어요.`
      : '';
  return {
    ...m,
    score,
    color: scoreColor(score),
    state: st.label,
    stateKey: st.key,
    tone: st.tone,
    advice: pick(THEME_LINES[m.key][st.key], `${seed}|theme|${m.key}`),
    why: {
      base,
      raw,
      clamped: raw !== score,
      lead: `오늘 종합 ${base}점에서 시작해, 이 주제에 닿는 네 가지를 더하고 뺐어요.`,
      rows: whyRows,
      sumText: `${sumParts.join(' ')} = ${score}점`,
      clampNote,
    },
  };
}

export function themeFortunes(app) {
  const ctx = themeContext(app);
  return THEME_META.map((m) => themeRow(ctx, m));
}

/** v17.2.0 — 테마 상세 시트 값 (점수·상태·핵심 한 줄 · 왜 이 점수인지 · 해 볼 것 2 · 피할 것 · 잘 통하는 시간·팁) */
export function themeDetail(app, themeKey) {
  const ctx = themeContext(app);
  const m = THEME_META.find((x) => x.key === themeKey);
  if (!m) return null;
  const row = themeRow(ctx, m);
  const st = row.stateKey;
  return {
    ...row,
    do: THEME_DO[m.key][st] || [],
    avoid: THEME_AVOID[m.key][st] || '',
    tip: THEME_TIP[m.key][st] || '',
    timeText: THEME_TIME[m.key] || '',
    timeRange: goldenWindow(ctx.hub),
    timeLabel: '오늘의 골든타임',
  };
}

/* ── 2) 이번 달 좋은 날 · 조심할 날 Top 3 ─────────────────── */

function isoOf(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function monthTops(me, date = new Date()) {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const last = new Date(y, m, 0).getDate();
  const todayIso = isoOf(date);
  const days = [];
  for (let d = 1; d <= last; d += 1) {
    const dt = new Date(y, m - 1, d);
    const info = dayOf(me, dt);
    days.push({
      iso: info.date,
      day: d,
      month: m,
      dow: dt.getDay(),
      score: info.score,
      level: info.level,
      iljin: info.iljinLabel,
      relLabel: TODAY_RELATION[info.relKey]?.label || '',
      isToday: info.date === todayIso,
      past: info.date < todayIso,
    });
  }
  const byGood = days.slice().sort((a, b) => b.score - a.score || a.day - b.day);
  const byBad = days.slice().sort((a, b) => a.score - b.score || a.day - b.day);
  const goodTop = byGood.slice(0, 3).sort((a, b) => a.day - b.day);
  const badTop = byBad.slice(0, 3).sort((a, b) => a.day - b.day);
  /* v18.6.0 — 한 달 미니 히트맵용: 모든 날에 top(좋은 날/조심할 날 Top 3 여부)을 붙여 내보낸다 */
  const goodSet = new Set(goodTop.map((x) => x.day));
  const badSet = new Set(badTop.map((x) => x.day));
  days.forEach((x) => { x.top = goodSet.has(x.day) ? 'good' : badSet.has(x.day) ? 'bad' : ''; });
  return {
    year: y,
    month: m,
    label: `${y}년 ${m}월`,
    days,
    good: goodTop.map((x) => days[x.day - 1] || x),
    bad: badTop.map((x) => days[x.day - 1] || x),
  };
}

/* ── 3) 케미 — 상황별 처방 6종 (카드 그리드 + 상세 시트) ───── */

/** 두 사람의 사주 결 — 기운 생·극·비 + 아래 글자 합·충 */
export function situationCombo(pair) {
  const el = pair?.elementRelation?.type || '비';
  const br = pair?.branchRelation || '무관';
  const goodBr = ['육합', '삼합', '반합', '합'].includes(br);
  const badBr = ['충', '형', '파', '해'].includes(br);
  if (el === '극' || badBr) return 'sharp';
  if (el === '생' || goodBr) return 'warm';
  return 'steady';
}

const sitName = (person) => person?.name || '상대';

export function situationPrescriptions(app, person, pair) {
  const rel = relationOf(person);
  const meta = metaOf(rel);
  const tone = SITUATION_LINES[meta.tone] ? meta.tone : 'friend';
  const combo = situationCombo(pair);
  const name = sitName(person);
  const rows = SIT_KEYS.map((k) => ({
    key: k,
    icon: SIT_ICON[k],
    title: SIT_TITLES[tone][k],
    text: SITUATION_LINES[tone][k][combo].replace(/\{b\}/g, name),
  }));
  return { rel, tone, combo, comboTag: SIT_COMBO_TAG[combo], rows };
}

/** 두 사람 사주 결 → '왜 이런지' 네 줄 (생·극·비 방향 · 아래 글자 · 위 글자 · 상대가 내게 오는 기운) */
export function pairWhy(app, person, pair) {
  const me = app?.me || {};
  const a = pair?.a || me;
  const b = pair?.b || person || {};
  const name = b?.name || '상대';
  const meEl = elLab(a.dayElement);
  const otherEl = elLab(b.dayElement);
  const elRel = pair?.elementRelation || elementRelation(a.dayElement, b.dayElement);
  const elKey = `${elRel.type}:${elRel.direction || (elRel.type === '비' ? 'same' : 'none')}`;
  const elText = fillTpl(PAIR_WHY_EL[elKey] || PAIR_WHY_EL['무관:none'], { meEl, otherEl, b: name });
  const br = pair?.branchRelation || branchRelation(a.dayBranch, b.dayBranch);
  const st = pair?.stemRelation || stemRelation(a.dayStem, b.dayStem);
  const god = pair?.tenGod || tenGod(a.dayStem, b.dayStem);
  const grp = TEN_GOD_GROUP[god] || '비겁';
  const rows = [
    { key: 'el', k: '기운', name: `${meEl} · ${otherEl}`, text: elText },
    { key: 'br', k: '지지 (아래 글자·속기운)', name: RELATION_PLAIN[br] || '', text: PAIR_WHY_BR[br] || PAIR_WHY_BR.무관 },
    { key: 'stem', k: '천간 (위 글자·겉기운)', name: st === '합' ? '서로 합이 맞음' : st === '충' ? '서로 부딪힘' : '특별히 부딪히지 않음', text: PAIR_WHY_STEM[st] || PAIR_WHY_STEM.무관 },
    { key: 'god', k: '상대가 내게', name: `${GOD_GROUP_PLAIN[grp] || grp} 기운`, text: PAIR_WHY_GOD[grp] || '' },
  ];
  return { rows, elRel, br, stem: st, grp };
}

/** v17.2.0 — 상황 하나의 상세 시트 값 */
export function situationDetail(app, person, pair, sitKey) {
  const base = situationPrescriptions(app, person, pair);
  const key = SIT_KEYS.includes(sitKey) ? sitKey : 'fight';
  const { tone, combo, comboTag, rel } = base;
  const name = sitName(person);
  const row = base.rows.find((r) => r.key === key) || base.rows[0];
  const todayScore = Number(pair?.todayScore) || 0;
  const band = pair?.todayBand?.label || '';
  const bandLine = pair?.todayBand?.line || '';
  const why = pairWhy(app, person, pair);
  return {
    key,
    icon: row.icon,
    title: row.title,
    line: row.text,
    tone,
    combo,
    comboTag,
    rel,
    name,
    todayScore,
    band,
    bandLine,
    headline: fillTpl(PAIR_WHY_HEAD.lead, { b: name, comboTag, score: todayScore, band: band ? `(${band})` : '' }),
    talk: (SIT_TALK[tone][key][combo] || '').replace(/\{b\}/g, name),
    avoid: (SIT_AVOID[tone][key][combo] || '').replace(/\{b\}/g, name),
    act: (SIT_ACT[tone][key][combo] || '').replace(/\{b\}/g, name),
    why: {
      lead: `${name}님과 나의 사주가 만나는 방식을 네 가지로 풀어 봤어요.`,
      rows: why.rows,
    },
  };
}

/* ── 4) 나 탭 — 주제별 인생 리포트 4종 ─────────────────────── */

function loveKeyOf(g, gender) {
  const spouse = gender === 'M' ? '재성' : '관성';
  if (g[spouse] >= 2) return spouse;
  if (g.식상 >= 2) return '식상';
  if (g.인성 >= 2) return '인성';
  if (g.비겁 >= 2) return '비겁';
  return '균형';
}

function peopleKeyOf(g) {
  if (g.비겁 >= 3) return '비겁';
  if (g.식상 >= 2) return '식상';
  if (g.인성 >= 2) return '인성';
  if (g.관성 >= 2) return '관성';
  if (g.재성 >= 2) return '재성';
  return '균형';
}

export function lifeReports(app) {
  const me = app.me || {};
  const sd = app.sajuDetail || {};
  const g = me.godCount || { 비겁: 0, 식상: 0, 재성: 0, 관성: 0, 인성: 0 };
  const now = app.todayDate || new Date();
  /* 올해는 화면과 같은 flow(sd.year), 내년은 다음 해 연운을 엔진에서 새로 계산한다 */
  let nextYear = null;
  try { nextYear = computeFlow(me, new Date(now.getFullYear() + 1, 6, 15)).year; } catch (e) { nextYear = null; }

  const godTop = sd.godTopLabel || '내 힘';
  const moneyKey = g.재성 >= 2 ? 'many' : g.재성 === 1 ? 'one' : 'none';
  const strongEl = sd.strong?.e || '';
  const weakEl = sd.weak?.e || '';
  const lk = loveKeyOf(g, me.gender);
  const pk = peopleKeyOf(g);
  const thisGod = sd.year?.stemGod || '';
  const nextGod = nextYear?.stemGod || '';
  const cur = sd.daeun?.current;
  const fitBits = String(sd.geukguk?.fit || '').split(' · ').filter(Boolean);

  const workBody = [LIFE_WORK[godTop], sd.strong?.life?.work, LIFE_MONEY[moneyKey]].filter(Boolean).join(' ');
  const loveBody = [LIFE_LOVE[lk], LIFE_LOVE_ELEMENT[strongEl], sd.weak?.life?.relation].filter(Boolean).join(' ');
  const peopleBody = [LIFE_PEOPLE[pk], sd.strong?.life?.relation].filter(Boolean).join(' ');
  const yearParts = [
    `올해 ${sd.year?.label || ''}은 ${YEAR_STORY[thisGod] || ''}`,
    nextYear ? `내년 ${nextYear.label}은 ${YEAR_STORY[nextGod] || ''}` : '',
    cur ? `지금은 ${cur.startAge}~${cur.endAge}세 큰 운(${cur.ganzhi}) 안에 있어요.` : '',
    sd.month?.label ? `${sd.month.label}은 ${godPlain(sd.month.stemGod)} 쪽이 들어오는 달이에요.` : '',
  ].filter(Boolean);

  return [
    {
      key: 'workMoney',
      headline: LIFE_WORK_HEAD[godTop] || '내 방식으로 밀고 가는 쪽',
      body: workBody,
      tags: fitBits.slice(0, 2),
    },
    {
      key: 'love',
      headline: LIFE_LOVE_HEAD[lk] || '담담하게 오래 가는 사랑',
      body: loveBody,
      tags: [`${elLab(strongEl)} 기운`, `${elLab(weakEl)} 기운 채우기`],
    },
    {
      key: 'people',
      headline: LIFE_PEOPLE_HEAD[pk] || '무난하게 편한 사람',
      body: peopleBody,
      tags: [`${godTop} 쪽`, `${elLab(strongEl)} 기운`],
    },
    {
      key: 'yearly',
      headline: `올해는 ${YEAR_SHORT[thisGod] || '새로 정리하는 해'}, 내년은 ${YEAR_SHORT[nextGod] || '차근차근 쌓는 해'}`,
      body: yearParts.join(' '),
      tags: [sd.year?.pillar ? `올해 ${sd.year.pillar}` : '', nextYear?.pillar ? `내년 ${nextYear.pillar}` : ''].filter(Boolean),
    },
  ];
}
