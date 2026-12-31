/**
 * chemi-talk v17.1.0 — 콘텐츠 다양성 계산 (오늘 테마 6종 · 이달 Top 3 · 케미 상황별 처방 4종 · 나 인생 리포트 4종)
 *
 * 원칙: 새 숫자와 문장 선택은 전부 엔진 값에서만 나온다 (고정 더미 없음).
 *  · 테마 운세 — 오늘 점수(score)에 ① 오늘 일진 갈래(relationKey) ② 오늘 위 글자가 내게 오는 십성 갈래
 *    ③ 일진 아래 글자와 내 날 글자의 합·충 ④ 타고난 십성 분포·컨디션 등급·오늘 기운이 내 빈 기운/넘치는 기운을
 *    채우는지 — 넷을 테마마다 다른 가중치로 더한다 (같은 신호가 모든 테마를 똑같이 올리지 않게).
 *  · 이달 Top 3 — core/calendarMonth.dayOf(나, 날짜) 의 실제 점수(todayScore)로 그 달을 정렬한다.
 *  · 상황별 처방 — 관계 13종의 톤(직장/연애/가족/친구)과 두 사람 사주 결(기운 생·극·비 + 아래 글자 합·충)으로 고른다.
 *  · 인생 리포트 — 십성 분포·격·강약·오행 특성·올해/내년 연운(computeFlow)을 그대로 엮는다.
 */
import { tenGod, TEN_GOD_GROUP, computeFlow, godPlain, ELEMENT_LABEL } from './saju.js';
import { dayOf } from './calendarMonth.js';
import { pick } from './scoring.js';
import { scoreColor } from './diagnostic.js';
import { TODAY_RELATION } from '../content/today.js';
import { relationOf, metaOf } from '../content/relation.js';
import {
  THEME_META, THEME_STATES, THEME_LINES,
  SIT_TITLES, SIT_ICON, SIT_COMBO_TAG, SITUATION_LINES,
  LIFE_WORK, LIFE_MONEY, LIFE_WORK_HEAD, LIFE_LOVE, LIFE_LOVE_HEAD, LIFE_LOVE_ELEMENT,
  LIFE_PEOPLE, LIFE_PEOPLE_HEAD, YEAR_STORY, YEAR_SHORT,
} from '../content/diversity.js';

const clamp = (n, lo = 30, hi = 97) => Math.max(lo, Math.min(hi, Math.round(n)));
const elLab = (e) => ELEMENT_LABEL[e] || e || '';

/* ── 1) 오늘의 테마 운세 6종 ───────────────────────────────── */

/* 오늘 일진 갈래(relationKey)가 테마마다 다르게 작용하는 폭 — 도와주는 날/퍼주는 날/누르는 날… */
const KEY_THEME = {
  in: { love: 10, work: 12, study: 8, health: 8, move: 8, spend: -2 },
  out: { love: 2, work: 4, study: 2, health: -6, move: 2, spend: -8 },
  same: { love: 0, work: 0, study: 2, health: 2, move: 0, spend: 0 },
  press: { love: -12, work: -12, study: -6, health: -12, move: -8, spend: -10 },
  push: { love: -4, work: 4, study: 2, health: -4, move: -2, spend: 8 },
};

/* 오늘 위 글자가 내게 오는 십성 갈래(비겁/식상/재성/관성/인성) */
const GOD_THEME = {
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

export function themeFortunes(app) {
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
  return THEME_META.map((m) => {
    const raw = base + (KEY_THEME[key]?.[m.key] || 0) + (GOD_THEME[grp]?.[m.key] || 0)
      + (BR_THEME[br]?.[m.key] || 0) + (natal[m.key] || 0);
    const score = clamp(raw);
    const st = themeStateOf(score);
    return {
      ...m,
      score,
      color: scoreColor(score),
      state: st.label,
      stateKey: st.key,
      tone: st.tone,
      advice: pick(THEME_LINES[m.key][st.key], `${seed}|theme|${m.key}`),
    };
  });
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
  return {
    year: y,
    month: m,
    label: `${y}년 ${m}월`,
    good: byGood.slice(0, 3).sort((a, b) => a.day - b.day),
    bad: byBad.slice(0, 3).sort((a, b) => a.day - b.day),
  };
}

/* ── 3) 케미 — 상황별 한 줄 처방 4종 ───────────────────────── */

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

export function situationPrescriptions(app, person, pair) {
  const rel = relationOf(person);
  const meta = metaOf(rel);
  const tone = SITUATION_LINES[meta.tone] ? meta.tone : 'friend';
  const combo = situationCombo(pair);
  const name = person?.name || '상대';
  const rows = ['fight', 'meal', 'ask', 'work'].map((k) => ({
    key: k,
    icon: SIT_ICON[k],
    title: SIT_TITLES[tone][k],
    text: SITUATION_LINES[tone][k][combo].replace(/\{b\}/g, name),
  }));
  return { rel, tone, combo, comboTag: SIT_COMBO_TAG[combo], rows };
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
