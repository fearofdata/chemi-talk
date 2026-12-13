/**
 * 만세력 계산 어댑터 + 명리 관계 테이블
 * - 원국/일진 계산: manseryeok (MIT, KASI 정본 기반) — 런타임 의존성 0, 브라우저 번들 약 40KB
 * - 여기서 나온 값(일간/오행/합충/십성)은 점수·별명·뼈대 판단에만 쓰고 화면 본문에는 노출하지 않는다.
 */
import { calculateFourPillars } from 'manseryeok';

export const STEMS = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
export const BRANCHES = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
export const STEM_ELEMENT = ['목', '목', '화', '화', '토', '토', '금', '금', '수', '수'];
export const BRANCH_ELEMENT = ['수', '토', '목', '목', '토', '화', '화', '토', '금', '금', '토', '수'];
export const ELEMENTS = ['목', '화', '토', '금', '수'];
export const ELEMENT_LABEL = { 목: '나무', 화: '불', 토: '흙', 금: '쇠', 수: '물' };
export const GENERATES = { 목: '화', 화: '토', 토: '금', 금: '수', 수: '목' };
export const CONTROLS = { 목: '토', 토: '수', 수: '화', 화: '금', 금: '목' };

const HAP_PAIRS = ['자축', '인해', '묘술', '진유', '사신', '오미'];
const CHUNG_PAIRS = ['자오', '축미', '인신', '묘유', '진술', '사해'];
const PA_PAIRS = ['자유', '축진', '인해', '묘오', '사신', '술미'];
const HAI_PAIRS = ['자미', '축오', '인사', '묘진', '신해', '유술'];
const HYEONG_GROUPS = [['인', '사', '신'], ['축', '술', '미'], ['자', '묘']];
const SAMHAP_GROUPS = [['신', '자', '진'], ['해', '묘', '미'], ['인', '오', '술'], ['사', '유', '축']];
const STEM_HAP = ['갑기', '을경', '병신', '정임', '무계'];
const STEM_CHUNG = ['갑경', '을신', '병임', '정계'];

const pairKey = (a, b) => [a, b].sort().join('');

/** 같은 조합인지 양방향 비교 */
function inPairs(list, a, b) {
  const k = pairKey(a, b);
  return list.some((p) => pairKey(p[0], p[1]) === k);
}

export function branchRelation(a, b) {
  if (!a || !b) return '무관';
  if (a === b) {
    if (['진', '오', '유', '해'].includes(a)) return '형';
    return '무관';
  }
  if (inPairs(HAP_PAIRS, a, b)) return '육합';
  if (SAMHAP_GROUPS.some((g) => g.includes(a) && g.includes(b))) return '삼합';
  if (inPairs(CHUNG_PAIRS, a, b)) return '충';
  if (HYEONG_GROUPS.some((g) => g.includes(a) && g.includes(b))) return '형';
  if (inPairs(PA_PAIRS, a, b)) return '파';
  if (inPairs(HAI_PAIRS, a, b)) return '해';
  return '무관';
}

export function stemRelation(a, b) {
  if (!a || !b) return '무관';
  if (inPairs(STEM_HAP, a, b)) return '합';
  if (inPairs(STEM_CHUNG, a, b)) return '충';
  return '무관';
}

/** 오행 관계: '생' | '비' | '극' + 방향 */
export function elementRelation(a, b) {
  if (a === b) return { type: '비', direction: 'same' };
  if (GENERATES[a] === b) return { type: '생', direction: 'mineToTheirs' };
  if (GENERATES[b] === a) return { type: '생', direction: 'theirsToMine' };
  if (CONTROLS[a] === b) return { type: '극', direction: 'mineToTheirs' };
  if (CONTROLS[b] === a) return { type: '극', direction: 'theirsToMine' };
  return { type: '무관', direction: 'none' };
}

const isYangStem = (stem) => STEMS.indexOf(stem) % 2 === 0;

/** 십성: 내 일간 기준 상대 천간 */
export function tenGod(myStem, otherStem) {
  if (!myStem || !otherStem) return '비견';
  const me = STEM_ELEMENT[STEMS.indexOf(myStem)];
  const you = STEM_ELEMENT[STEMS.indexOf(otherStem)];
  const sameYinYang = isYangStem(myStem) === isYangStem(otherStem);
  if (me === you) return sameYinYang ? '비견' : '겁재';
  if (GENERATES[me] === you) return sameYinYang ? '식신' : '상관';
  if (CONTROLS[me] === you) return sameYinYang ? '편재' : '정재';
  if (CONTROLS[you] === me) return sameYinYang ? '편관' : '정관';
  return sameYinYang ? '편인' : '정인';
}

/**
 * 생년월일시 → 원국 정보
 * @param {{birth:string, time?:string|null, gender?:'F'|'M', timeUnknown?:boolean}} person
 */
export function computeSaju({ birth, time, gender = 'F', timeUnknown = false }) {
  const [y, m, d] = birth.split('-').map(Number);
  const hasTime = Boolean(time) && !timeUnknown;
  const [hh, mm] = hasTime ? time.split(':').map(Number) : [12, 0];
  const res = calculateFourPillars({
    year: y,
    month: m,
    day: d,
    hour: hh,
    minute: mm,
    gender: gender === 'M' ? 'male' : 'female',
    // 일 경계는 자정 기준(기본). 진태양시 보정은 쓰지 않아 사용자가 아는 시각 그대로 계산한다.
    dayBoundary: 'midnight',
  });
  const o = res.toObject();
  const dayStem = o.day[0];
  const dayBranch = o.day[1];
  const stems = [o.year[0], o.month[0], o.day[0], hasTime ? o.hour[0] : null].filter(Boolean);
  const branches = [o.year[1], o.month[1], o.day[1], hasTime ? o.hour[1] : null].filter(Boolean);

  const elementCount = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  stems.forEach((s) => { elementCount[STEM_ELEMENT[STEMS.indexOf(s)]] += 1; });
  branches.forEach((b) => { elementCount[BRANCH_ELEMENT[BRANCHES.indexOf(b)]] += 1; });

  const sorted = [...ELEMENTS].sort((a, b) => elementCount[b] - elementCount[a]);
  return {
    birth,
    time: hasTime ? time : null,
    timeUnknown: !hasTime,
    gender,
    pillars: { year: o.year, month: o.month, day: o.day, hour: hasTime ? o.hour : null },
    dayStem,
    dayBranch,
    dayElement: STEM_ELEMENT[STEMS.indexOf(dayStem)],
    dayBranchElement: BRANCH_ELEMENT[BRANCHES.indexOf(dayBranch)],
    hourBranch: hasTime ? o.hour[1] : null,
    hourStem: hasTime ? o.hour[0] : null,
    elementCount,
    dominant: sorted[0],
    lacking: sorted[sorted.length - 1],
    tenGods: res.tenGods || null,
    key: `${o.year}${o.month}${o.day}${hasTime ? o.hour : ''}`,
  };
}

/** 오늘 일진 (날짜별 1회 계산 후 캐시) */
const dayCache = new Map();
export function computeTodayIljin(date = new Date()) {
  const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  if (dayCache.has(iso)) return dayCache.get(iso);
  const [y, m, d] = iso.split('-').map(Number);
  const res = calculateFourPillars({ year: y, month: m, day: d, hour: 12, minute: 0 });
  const o = res.toObject();
  const info = {
    date: iso,
    pillar: o.day,
    stem: o.day[0],
    branch: o.day[1],
    stemElement: STEM_ELEMENT[STEMS.indexOf(o.day[0])],
    branchElement: BRANCH_ELEMENT[BRANCHES.indexOf(o.day[1])],
    monthPillar: o.month,
    yearPillar: o.year,
    index: (STEMS.indexOf(o.day[0]) - BRANCHES.indexOf(o.day[1]) + 120) % 10, // 60갑자 내 순번 보조값
  };
  dayCache.set(iso, info);
  return info;
}

/** 일진과 한 사람의 만남 온도 (-10 ~ +10) */
export function iljinAffinity(saju, iljin) {
  const el = elementRelation(iljin.stemElement, saju.dayElement);
  let v = el.type === '생' ? 5 : el.type === '비' ? 2 : -4;
  const br = branchRelation(iljin.branch, saju.dayBranch);
  v += br === '육합' || br === '삼합' ? 5 : br === '충' ? -6 : br === '형' ? -3 : br === '파' || br === '해' ? -2 : 0;
  return Math.max(-10, Math.min(10, v));
}

/** 원국 오행 분포에서 가장 부족한 기운 */
export function lackingOf(list) {
  const sum = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  list.forEach((s) => ELEMENTS.forEach((e) => { sum[e] += s.elementCount[e]; }));
  return [...ELEMENTS].sort((a, b) => sum[a] - sum[b]);
}
