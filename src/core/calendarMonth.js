/**
 * 달력 탭 조립 — 월간 일진 × 내 사주 상성
 * 좋은 날 = 파스텔 금색 / 조심할 날 = 파스텔 빨간색
 * 날짜를 누르면 그날의 일진·지수·한 줄·결정 신호등이 열린다.
 */
import { computeTodayIljin, computeFlow, elementRelation, branchRelation } from './saju.js';
import { todayScore } from './todayFortune.js';
import { pick } from './scoring.js';
import { DAY_LEVEL, DECISION, REL_LINE, DAY_LINE, WEEK_HEAD, MONTH_CHIP, MONTH_LINE } from '../content/calendar.js';

const BRANCH_ADJ = { 육합: 8, 삼합: 6, 합: 5, 무관: 0, 해: -3, 파: -4, 형: -6, 충: -9 };

function isoOf(y, m, d) {
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}

export function levelOf(score) {
  if (score >= 78) return 'good';
  if (score >= 62) return 'normal';
  if (score >= 52) return 'caution';
  return 'bad';
}

/** 그날 하루치 — 일진·지수·관계 (오늘 탭과 같은 계산을 쓴다) */
export function dayOf(me, date) {
  const iljin = computeTodayIljin(date);
  const t = todayScore(me, iljin);
  const level = levelOf(t.score);
  const seed = `${me.key}|${iljin.date}`;
  return {
    date: iljin.date,
    day: date.getDate(),
    month: date.getMonth() + 1,
    iljin,
    iljinLabel: `${iljin.stem}${iljin.branch}일`,
    elementLabel: `${iljin.stemElement}`,
    relKey: t.key,
    branchRel: t.branchRel,
    score: t.score,
    level,
    levelWord: DAY_LEVEL[level].word,
    line: pick(DAY_LINE[level], `${seed}|day`),
    decision: DECISION[level === 'good' ? 'good' : level === 'normal' ? 'normal' : 'caution'],
    relLine: REL_LINE[t.key] || REL_LINE.same,
  };
}

/** 한 달치 격자 */
export function buildMonth(me, year, month) {
  const first = new Date(year, month - 1, 1);
  const last = new Date(year, month, 0);
  const days = last.getDate();
  const startDow = first.getDay();
  const todayIso = isoOf(new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate());

  const cells = [];
  for (let i = 0; i < startDow; i += 1) cells.push({ blank: true, key: `b${i}` });

  const rows = [];
  let good = 0;
  let caution = 0;
  for (let d = 1; d <= days; d += 1) {
    const date = new Date(year, month - 1, d);
    const info = dayOf(me, date);
    if (info.level === 'good') good += 1;
    if (info.level === 'bad' || info.level === 'caution') caution += 1;
    cells.push({
      key: info.date,
      date: info.date,
      day: d,
      level: info.level,
      isToday: info.date === todayIso,
      iljin: info.iljinLabel,
    });
  }
  while (cells.length % 7 !== 0) cells.push({ blank: true, key: `e${cells.length}` });
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));

  const monthLevel = good >= 12 ? 'good' : caution >= 15 ? 'caution' : 'normal';
  return {
    year,
    month,
    label: `${year}년 ${month}월`,
    head: WEEK_HEAD,
    rows,
    good,
    caution,
    monthLevel,
    monthLine: MONTH_LINE[monthLevel],
  };
}

/** 올해 12개월 흐름 칩 — 월운(월주)이 내 사주와 만나는 방식 */
export function buildYearChips(me, year) {
  const out = [];
  for (let m = 1; m <= 12; m += 1) {
    const mid = new Date(year, m - 1, 15);
    const flow = computeFlow(me, mid);
    const piece = flow.month;
    const rel = elementRelation(piece.stemElement, me.dayElement);
    const br = branchRelation(piece.branch, me.dayBranch);
    let s = 66;
    s += rel.type === '생' ? (rel.direction === 'theirsToMine' ? 12 : 8) : rel.type === '비' ? 4 : -8;
    s += BRANCH_ADJ[br] ?? 0;
    const level = levelOf(s);
    out.push({
      month: m,
      label: `${m}월`,
      level,
      word: MONTH_CHIP[level === 'bad' ? 'caution' : level],
      pillar: piece.pillar,
      stemGod: piece.stemGod,
      score: Math.max(30, Math.min(96, s)),
    });
  }
  return out;
}

export { WEEK_HEAD };
