/**
 * chemi-talk v17.0.0 — 진단 대시보드 계산 (오늘 / 케미 / 나)
 *
 *  1) 오늘 5일 추이 — 그제·어제·오늘·내일·모레의 실제 todayScore(나, 일진) 값
 *     · 어제 대비 증감 · 내일/모레 2일 창에서 가장 높은 날(반등) 배지
 *  2) 항목별 진단 4개(일·집중 / 컨디션 / 사람 / 돈·소비) — 엔진의 오늘 점수(score)에
 *     오늘 일진 관계(relationKey) · 아래 글자 관계(branchRel) · 컨디션 등급(self.balance.tier) ·
 *     십성 분포(재성 개수)에서 나온 보정을 더해 결정론적으로 계산한다. 고정 상수 없음.
 *  3) 시간대별 공략 — 엔진의 골든타임 창(GOLDEN_HOURS → hub.golden)을 그대로 쓰고,
 *     같은 말이 겹치지 않게 갈래(relationKey)마다 서로 다른 짧은 문구를 고른다.
 *  4) 생활 처방 — 엔진의 행운 3종(색·방향) + 부족 기운의 음식(FOOD) + 오행의 수(1·6 …)
 *  5) 나 — 다섯 기운 밸런스(십성 5갈래 개수) · 상태(강함/보통/약함/보완) · 한 줄 진단
 *  6) 케미 — 궁합 항목 점수 3개(대화·호흡 / 생활 습관 / 갈등 회복)를 쌍의 실제 값
 *     (score · 아래 글자 관계 · 나를 뜻하는 글자 관계 · 기운 관계 · 열매 기운)으로 계산
 */
import { computeTodayIljin, GENERATES, TEN_GOD_GROUP } from './saju.js';
import { todayScore } from './todayFortune.js';
import { FOOD } from '../content/todayHub.js';

const clamp = (n, lo = 30, hi = 97) => Math.max(lo, Math.min(hi, Math.round(n)));

/* 오행의 수 — 수 1·6, 화 2·7, 목 3·8, 금 4·9, 토 5·10 (전통 배속) */
export const ELEMENT_NUM = { 수: '1, 6', 화: '2, 7', 목: '3, 8', 금: '4, 9', 토: '5, 10' };

/* ── v17.1.0 항목별 진단 — 편차 보정 ──────────────────────────
   v17.0.0 은 네 항목 모두 '오늘 점수 + 작은 보정(±6)'이라 1~2점 차로 뭉쳐 막대 색이 한 가지로 보였다.
   이제 항목마다 다른 엔진 신호를 넣는다 (v17.0.0 신호에 더해 오늘 위 글자의 십성 갈래·타고난 분포·
   오늘 기운이 내 빈 기운/넘치는 기운을 채우는지까지). 신호 크기는 항목별로 다르게 잡아,
   같은 날이라도 '일은 되는데 컨디션은 낮은' 식의 편차가 자연스럽게 드러나게 했다. */
/* ① 오늘 일진 갈래(relationKey)가 항목마다 다르게 작용하는 폭 */
const KEY_W = {
  in: { work: 12, cond: 8, people: 6, money: 2 },
  out: { work: 4, cond: -6, people: 2, money: -8 },
  same: { work: 0, cond: 2, people: 0, money: 0 },
  press: { work: -12, cond: -12, people: -10, money: -10 },
  push: { work: 4, cond: -4, people: -4, money: 10 },
};
/* ② 오늘 위 글자가 내게 오는 십성 갈래(비겁/식상/재성/관성/인성) */
const GOD_W = {
  비겁: { work: -2, cond: 2, people: 6, money: -8 },
  식상: { work: 8, cond: -4, people: 8, money: 4 },
  재성: { work: 4, cond: -2, people: 2, money: 12 },
  관성: { work: 10, cond: -6, people: 0, money: -4 },
  인성: { work: 6, cond: 8, people: -4, money: -2 },
};
/* ③ 일진 아래 글자와 내 날 글자의 합·충 */
const BR_W = {
  육합: { work: 4, cond: 6, people: 10, money: 2 },
  삼합: { work: 6, cond: 4, people: 8, money: 2 },
  반합: { work: 4, cond: 3, people: 5, money: 1 },
  합: { work: 4, cond: 5, people: 8, money: 2 },
  무관: { work: 0, cond: 0, people: 0, money: 0 },
  해: { work: -3, cond: -6, people: -8, money: -2 },
  파: { work: -4, cond: -5, people: -7, money: -4 },
  형: { work: -5, cond: -7, people: -8, money: -3 },
  충: { work: -8, cond: -10, people: -12, money: -6 },
};
/* 가중치 합을 그대로 다 더하면 상·하한(30·97)에 뭉치는 날이 많아, 90%만 반영해 폭을 정규화한다 */
const METRIC_GAIN = 0.9;

function addDays(date, n) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
}

/** 날짜 한 칸의 실제 오늘 점수 */
export function dayScoreOf(me, date) {
  const iljin = computeTodayIljin(date);
  const dt = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return {
    iso: iljin.date,
    md: `${dt.getMonth() + 1}.${dt.getDate()}`,
    score: todayScore(me, iljin).score,
    iljin,
  };
}

/** 그제·어제·오늘·내일·모레 — 실제 계산 점수 5개 */
export function trendFive(me, date = new Date()) {
  const out = [];
  for (let i = -2; i <= 2; i += 1) {
    const dt = addDays(date, i);
    const d = dayScoreOf(me, dt);
    out.push({
      iso: d.iso,
      md: d.md,
      label: i === -2 ? d.md : i === -1 ? '어제' : i === 0 ? '오늘' : i === 1 ? '내일' : '모레',
      score: d.score,
      kind: i < 0 ? 'past' : i === 0 ? 'today' : 'future',
    });
  }
  return out;
}

/** 어제 대비 배지 — `어제보다 -8점` / `어제보다 +5점` / `어제와 비슷` */
export function yesterdayDeltaOf(trend) {
  const today = trend.find((p) => p.kind === 'today');
  const past = trend.filter((p) => p.kind === 'past');
  const y = past[past.length - 1];
  if (!today || !y) return null;
  const diff = today.score - y.score;
  if (diff === 0) return { dir: 'same', diff: 0, text: '어제와 비슷' };
  return { dir: diff > 0 ? 'up' : 'down', diff, text: `어제보다 ${diff > 0 ? '+' : ''}${diff}점` };
}

/** 내일·모레 2일 창에서 제일 높은 날 — 반등 배지 */
export function lookaheadOf(trend) {
  const today = trend.find((p) => p.kind === 'today');
  const next = trend.filter((p) => p.kind === 'future');
  if (!today || !next.length) return null;
  const best = next.reduce((a, b) => (b.score > a.score ? b : a), next[0]);
  const diff = best.score - today.score;
  if (diff > 0) return { dir: 'up', label: best.label, score: best.score, diff, text: `${best.label} ${best.score}점 반등 ↑` };
  if (diff === 0) return { dir: 'same', label: best.label, score: best.score, diff: 0, text: `${best.label} ${best.score}점 그대로` };
  return { dir: 'down', label: best.label, score: best.score, diff, text: `${best.label} ${best.score}점` };
}

/** 점수 → 막대 색 (기능색: 좋음 틸 · 무난 파랑 · 주의 앰버 · 경계 코랄) */
export function scoreColor(score) {
  if (score >= 78) return '#0d9488';
  if (score >= 66) return '#3b82f6';
  if (score >= 56) return '#f59e0b';
  return '#e11d48';
}

const clip1 = (text, max = 34) => {
  const s = String(text || '').split(/(?<=[.!?])\s/)[0].replace(/\s+/g, ' ').trim();
  if (!s) return '';
  if (s.length <= max) return s.replace(/[.!?]$/, '');
  return `${s.slice(0, max - 1).trim()}…`;
};

/**
 * 항목별 진단 4개 — 엔진 값에서만 나온다
 * @param {{score:number, key:string, branchRel:string}} base hub.score · todayFortune.relationKey · branchRel
 * @param {{tier:string}} balance self.balance
 * @param {Array} godBars sajuDetail.godBars ([{group,n}])
 * @param {Array} points todayFortune.points ([{k,v}])
 * @param {string} tip self.balance.tip
 */
export function metricOf({ score, key, branchRel, balance, godBars, points, tip, god, todayEl, todayBrEl, me }) {
  const k = KEY_W[key] || KEY_W.same;
  const gw = GOD_W[TEN_GOD_GROUP[god] || '비겁'];
  const bw = BR_W[branchRel] || BR_W.무관;
  const tier = balance?.tier || 'flat';
  const g = me?.godCount || {};
  const n = (x) => Number(g[x] || 0);
  /* ④ 타고난 분포 — 항목마다 다른 갈래를 본다 */
  const pan = godBars || [];
  const godN = (x) => (pan.length ? (pan.find((b) => b.group === x)?.n ?? n(x)) : n(x));
  const natal = {
    work: (godN('관성') >= 2 ? 6 : godN('관성') === 0 ? -5 : 0) + (godN('식상') >= 2 ? 4 : 0),
    cond: tier === 'good' ? 8 : tier === 'low' ? -8 : 0,
    people: (godN('비겁') >= 3 ? 5 : 0) + (godN('식상') >= 2 ? 4 : 0) - (godN('인성') >= 2 ? 2 : 0),
    money: (godN('재성') >= 2 ? 8 : godN('재성') === 0 ? -6 : 0) - (godN('비겁') >= 3 ? 6 : 0) + (godN('식상') >= 1 && godN('재성') >= 1 ? 3 : 0),
  };
  /* ⑤ 오늘 기운이 내 빈 기운을 채우면 올리고, 넘치는 기운이면 내린다 (컨디션·사람에 반영) */
  const fills = (todayEl && todayEl === me?.lacking) || (todayBrEl && todayBrEl === me?.lacking) ? 5 : 0;
  const over = (todayEl && todayEl === me?.dominant) || (todayBrEl && todayBrEl === me?.dominant) ? -4 : 0;
  const adj = {
    work: k.work + gw.work + bw.work + natal.work,
    cond: k.cond + gw.cond + bw.cond + natal.cond + fills + over,
    people: k.people + gw.people + bw.people + natal.people,
    money: k.money + gw.money + bw.money + natal.money,
  };
  const pt = (name) => (points || []).find((x) => String(x.k).includes(name))?.v || '';
  const rows = [
    { key: 'work', label: '일·집중', score: clamp(score + adj.work * METRIC_GAIN), note: clip1(pt('일')) },
    { key: 'cond', label: '컨디션', score: clamp(score + adj.cond * METRIC_GAIN), note: clip1(tip, 30) },
    { key: 'people', label: '사람', score: clamp(score + adj.people * METRIC_GAIN), note: clip1(pt('사람')) },
    { key: 'money', label: '돈·소비', score: clamp(score + adj.money * METRIC_GAIN), note: clip1(pt('돈')) },
  ];
  return rows.map((r) => ({ ...r, color: scoreColor(r.score) }));
}

/* ── 시간대별 공략 — 갈래(relationKey)마다 서로 다른 짧은 문구 ── */
const SLOT_COPY = {
  in: {
    morning: ['기운 받아 시작', '머리가 맑은 때예요. 미뤄둔 정리부터.'],
    golden: ['핵심 결정', '집중이 올라와요. 중요한 판단은 여기서.'],
    evening: ['욕심 없이 마무리', '내일 할 일 한 줄만 적고 접기.'],
  },
  out: {
    morning: ['무거운 것 하나', '오전에 제일 큰 일부터 끝내세요.'],
    golden: ['한 장으로 정리', '설명은 줄이고 한 장으로 보여주기.'],
    evening: ['일찍 빠지기', '약속은 짧게, 집에 가면 내 것부터.'],
  },
  same: {
    morning: ['평소 속도로', '하던 일 이어서 가볍게 굴리기.'],
    golden: ['확인 하나', '실수 막기 좋은 때예요. 한 번 더 확인.'],
    evening: ['새로 벌이지 않기', '하던 것만 마무리하고 내려놓기.'],
  },
  press: {
    morning: ['작게 시작', '무리한 약속·부탁은 아침에도 사양.'],
    golden: ['답장은 여기서', '그 전엔 보내지 말고, 정리만 하세요.'],
    evening: ['빨리 식히기', '결정은 내일로. 오늘은 말 아끼기.'],
  },
  push: {
    morning: ['밀어붙일 것 하나', '오전에 밀어야 할 하나를 붙잡기.'],
    golden: ['조건 정리', '조건·일정을 말로 넘기지 말고 적기.'],
    evening: ['느슨하게 풀기', '잘된 것 하나만 적고 마무리.'],
  },
};

/** `오후 1시~3시` → `13~15시` */
export function goldenWindow(hub) {
  const golden = hub?.golden || '';
  const m = golden.match(/(오전|오후|밤)\s*(\d{1,2})시~(\d{1,2})시/);
  const day = String(hub?.chapters?.[0]?.items?.find((i) => i.key === 'golden')?.chip || '');
  const src = m ? golden : day;
  const mm = src.match(/(오전|오후|밤)\s*(\d{1,2})시~(\d{1,2})시/);
  if (!mm) return golden || '잘 풀리는 시간';
  const to24 = (p, h) => (p === '오전' ? (h === 12 ? 0 : h) : p === '오후' ? (h === 12 ? 12 : h + 12) : h >= 12 ? h : h + 12);
  const s = to24(mm[1], Number(mm[2]));
  const e = to24(mm[1], Number(mm[3]));
  const eFix = e <= s ? e + 12 : e;
  return `${s}~${eFix}시`;
}

/** 시간대별 공략 3칸 — 오전 · 골든타임(엔진 골든 창) · 저녁 */
export function slotPlan(hub, fortune) {
  const key = fortune?.relationKey || hub?.key || 'same';
  const copy = SLOT_COPY[key] || SLOT_COPY.same;
  const win = goldenWindow(hub);
  return [
    { key: 'am', time: '오전', title: copy.morning[0], tip: copy.morning[1], best: false },
    { key: 'golden', time: `${win} ★`, title: copy.golden[0], tip: copy.golden[1], best: true },
    { key: 'pm', time: '저녁', title: copy.evening[0], tip: copy.evening[1], best: false },
  ];
}

/** 오늘의 생활 처방 — 행운 3종(색·방향) + 부족 기운 음식 + 오행의 수 */
export function prescriptionOf(me, fortune, iljin) {
  const lucky = fortune?.lucky || {};
  const luckyEl = GENERATES[iljin?.stemElement] || '수';
  const food = FOOD[me?.lacking || '수'] || '';
  return {
    color: { label: '🎨 입을 색', value: lucky.color || '', hex: lucky.colorHex || '#e5e7eb' },
    food: { label: '🍽️ 추천 식사', value: food },
    numberDir: { label: '🧭 숫자·방향', value: `${ELEMENT_NUM[luckyEl] || ''}`, sub: lucky.direction || '' },
  };
}

/** 십성 5갈래 → 다섯 기운 밸런스 (레이더) */
export function radarOf(sd) {
  const bars = (sd?.godBars || []).map((b) => ({ key: b.group, label: b.label, n: b.n }));
  const maxN = Math.max(1, ...bars.map((b) => b.n));
  const axes = bars.map((b) => {
    const status = b.n === 0 ? '보완' : b.n === 1 ? '약함' : b.n === 2 ? '보통' : '강함';
    return {
      ...b,
      maxN,
      frac: Math.max(0, Math.min(1, b.n / maxN)),
      status,
      tone: status === '강함' ? 'strong' : status === '보완' ? 'empty' : status === '약함' ? 'low' : 'normal',
    };
  });
  const top = axes.slice().sort((a, b) => b.n - a.n)[0];
  const zero = axes.filter((a) => a.n === 0);
  const low = axes.filter((a) => a.n === 1);
  let diag = '';
  if (top) {
    diag = `${top.label} 쪽이 제일 두꺼워요.`;
    if (zero.length) {
      diag += ` 다만 '${zero.map((a) => a.label).join('·')}'이 비어 있어요 — 그 자리를 채워 주는 사람이나 일을 옆에 두면 판이 훨씬 커져요.`;
    } else if (low.length) {
      diag += ` '${low.map((a) => a.label).join('·')}'은 조금 얇아요 — 의식해서 채워 주면 밸런스가 잡혀요.`;
    } else {
      diag += ' 다섯 갈래가 고르게 깔려 있어요. 어디 하나 막혀도 나머지가 받쳐 줘요.';
    }
  }
  return { axes, maxN, diag };
}

/* ── 케미 — 궁합 항목 점수 3개 ── */
const STEM_REL_ADJ = { 합: 6, 충: -6 };
const EL_REL_ADJ = { 생: 5, 비: 2, 극: -5 };
const TEN_GOD_ADJ = { 정관: 4, 정재: 4, 정인: 3, 식신: 3, 비견: 1, 편인: 1, 편관: 0, 편재: -1, 겁재: -2, 상관: -3 };
const BR_PAIR_ADJ = { 육합: 9, 삼합: 7, 반합: 5, 합: 6, 무관: 0, 해: -3, 파: -4, 형: -6, 충: -8 };

/**
 * 궁합 항목 점수 — 평생 기본 점수(score)에 쌍의 실제 관계값 보정을 가감
 * @param {{score:number, branchRelation:string, stemRelation:string, elementRelation:{type:string}, tenGod:string}} pair
 * @param {{dayElement:string, dayBranchElement:string}} a
 * @param {{dayElement:string, dayBranchElement:string}} b
 */
export function pairSubScores(pair, a, b) {
  const base = Number(pair?.score) || 0;
  const br = BR_PAIR_ADJ[pair?.branchRelation] ?? 0;
  const st = STEM_REL_ADJ[pair?.stemRelation] ?? 0;
  const elType = pair?.elementRelation?.type || '비';
  const el = EL_REL_ADJ[elType] ?? 0;
  const god = TEN_GOD_ADJ[pair?.tenGod] ?? 0;
  const sameBranchEl = a?.dayBranchElement && a.dayBranchElement === b?.dayBranchElement ? 3 : 0;
  const rows = [
    { key: 'talk', label: '대화·호흡', score: clamp(base - 2 + st + el + god), note: '' },
    { key: 'life', label: '생활 습관', score: clamp(base - 2 + Math.round(br * 0.8) + sameBranchEl + (elType === '비' ? 2 : 0)), note: '' },
    { key: 'heal', label: '갈등 회복', score: clamp(base - 4 + (br < 0 ? Math.round(br * 0.8) : Math.round(br * 0.6)) + (st < 0 ? -4 : st > 0 ? 3 : 0) + (['정관', '정인', '식신'].includes(pair?.tenGod) ? 3 : ['상관', '겁재'].includes(pair?.tenGod) ? -3 : 0)), note: '' },
  ];
  return rows.map((r) => ({ ...r, color: scoreColor(r.score) }));
}
