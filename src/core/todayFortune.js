/**
 * 오늘의 운세 조립 — 오늘 일진 × 내 사주 → '나' 탭 최상단 카드 값
 * 계산은 core/saju.js(일진·관계), 문구는 content/today.js 풀에서 날짜로 골라 쓴다.
 */
import { GENERATES, CONTROLS, ELEMENT_LABEL, branchRelation } from './saju.js';
import { TODAY_ELEMENT, TODAY_RELATION, TODAY_POINTS, TODAY_AVOID, TODAY_BRANCH } from '../content/today.js';
import { pick } from './scoring.js';

const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];
const KEY_BASE = { in: 86, out: 80, same: 74, press: 50, push: 57 };
const BRANCH_ADJ = { 육합: 6, 삼합: 5, 반합: 3, 합: 4, 무관: 0, 해: -2, 파: -3, 형: -5, 충: -8 };
/* v18.5.0 — 오늘 점수 분해(점수 카드)가 엔진의 실제 가감 항목을 그대로 보여 줄 수 있게 공개한다 */
export const TODAY_KEY_BASE = KEY_BASE;
export const TODAY_BRANCH_ADJ = BRANCH_ADJ;

/** 날짜 등급 — 오늘 탭·달력·상세 시트가 모두 이 한 함수만 쓴다 */
export function levelOf(score) {
  if (score >= 78) return 'good';
  if (score >= 62) return 'normal';
  if (score >= 52) return 'caution';
  return 'bad';
}

/** 결정 신호등 — 등급에서만 나온다 (관계 키로 따로 정하지 않는다) */
export function decisionOf(score) {
  const level = levelOf(score);
  return level === 'good' ? 'O' : level === 'normal' ? '△' : 'X';
}
/** 내 기운을 받쳐주는(나를 낳는) 기운 — 오늘의 행운 포인트로 쓴다 */
const MOTHER = { 목: '수', 화: '목', 토: '화', 금: '토', 수: '금' };

/** 받침에 따라 '와/과' */
function waGwa(word) {
  const last = word.charCodeAt(word.length - 1) - 0xac00;
  return last >= 0 && last <= 11171 && last % 28 !== 0 ? '과' : '와';
}

/** 오늘 일진이 내 사주와 어떤 호흡인지 + 오늘 지수 */
export function todayScoreKeyOf(saju, iljin) {
  const mine = saju.dayElement || '목';
  const theirs = iljin?.stemElement || '목';
  if (theirs === mine) return 'same';
  if (GENERATES[theirs] === mine) return 'in';
  if (GENERATES[mine] === theirs) return 'out';
  if (CONTROLS[theirs] === mine) return 'press';
  if (CONTROLS[mine] === theirs) return 'push';
  return 'same';
}

export function todayScore(saju, iljin) {
  const mine = saju.dayElement || '목';
  const theirs = iljin?.stemElement || '목';

  const key = todayScoreKeyOf(saju, iljin);

  const branchRel = branchRelation(iljin?.branch, saju.dayBranch);
  const raw = KEY_BASE[key] + (BRANCH_ADJ[branchRel] ?? 0);
  const score = Math.max(38, Math.min(96, raw));
  const tier = score >= 78 ? 'good' : score >= 62 ? 'flat' : 'low';

  return { key, score, tier, branchRel };
}

function dateLabelOf(date) {
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${DAY_NAMES[date.getDay()]}요일`;
}

/**
 * @param {object} saju  내 원국(computeSaju 결과 + name)
 * @param {object} iljin 오늘 일진 (computeTodayIljin)
 * @param {object} balance 내 리포트의 오늘 컨디션 { tier, label, tip }
 * @param {Date} date 오늘 날짜
 */
export function buildToday(saju, iljin, balance, date = new Date()) {
  const { key, score, tier, branchRel } = todayScore(saju, iljin);
  const seed = `${saju.key}|${iljin.date}`;
  const stemEl = iljin.stemElement;
  const branchEl = iljin.branchElement;
  const meta = TODAY_ELEMENT[stemEl] || TODAY_ELEMENT.목;

  const elementLine = stemEl === branchEl
    ? meta.line
    : `${ELEMENT_LABEL[stemEl]}${waGwa(ELEMENT_LABEL[stemEl])} ${ELEMENT_LABEL[branchEl]} 기운이 같이 도는 날`;

  const luckyEl = GENERATES[stemEl] || MOTHER[saju.dayElement] || '수';
  const luckyMeta = TODAY_ELEMENT[luckyEl] || TODAY_ELEMENT.수;

  const points = [
    { k: '일', v: pick(TODAY_POINTS[key].work, `${seed}|work`) },
    { k: '돈', v: pick(TODAY_POINTS[key].money, `${seed}|money`) },
    { k: '사람·연애', v: pick(TODAY_POINTS[key].people, `${seed}|people`) },
  ];

  return {
    date: iljin.date,
    dateLabel: dateLabelOf(date),
    iljinLabel: `${iljin.stem}${iljin.branch}일`,
    elementLabel: stemEl === branchEl ? `${ELEMENT_LABEL[stemEl]} 기운` : `${ELEMENT_LABEL[stemEl]} · ${ELEMENT_LABEL[branchEl]}`,
    elementLine,
    elementImage: meta.image,
    relationKey: key,
    relationLabel: TODAY_RELATION[key].label,
    score,
    tier,
    tierLabel: balance?.label || '',
    headline: pick(TODAY_RELATION[key].lines, `${seed}|head`),
    tip: balance?.tip || '',
    points,
    branchRel,
    branchLine: TODAY_BRANCH[branchRel] || TODAY_BRANCH.무관,
    lucky: {
      color: luckyMeta.color,
      colorHex: luckyMeta.colorHex,
      direction: luckyMeta.direction,
      place: luckyMeta.place,
      avoid: TODAY_AVOID[key],
    },
  };
}
