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
export const TEN_GODS = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];
/** 십성 10 → 5묶음(비겁·식상·재성·관성·인성) */
export const TEN_GOD_GROUP = {
  비견: '비겁', 겁재: '비겁', 식신: '식상', 상관: '식상',
  편재: '재성', 정재: '재성', 편관: '관성', 정관: '관성', 편인: '인성', 정인: '인성',
  일간: '비겁',
};
export const GOD_GROUPS = ['비겁', '식상', '재성', '관성', '인성'];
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

/** 기둥 위치를 화면에 보여줄 때 쓰는 쉬운 이름 (때 → 날 → 달 → 해 순서로 보여준다) */
export const PILLAR_LABEL = { hour: '때 기둥', day: '날 기둥', month: '달 기둥', year: '해 기둥' };
/** 기둥 위치를 한 글자로 줄인 이름 — 원국표 머리글 */
export const PILLAR_SHORT = { hour: '때', day: '날', month: '달', year: '해' };

/** 십성 10종을 화면에 보여줄 때 쓰는 쉬운 이름 (계산·조회 키는 그대로 십성 이름을 쓴다) */
export const GOD_PLAIN = {
  비견: '나와 같은 기운', 겁재: '겨루는 기운',
  식신: '편하게 짓는 재주', 상관: '톡 쏘는 재주',
  편재: '넓게 도는 돈', 정재: '꾸준히 모으는 돈',
  편관: '밀어붙이는 기운', 정관: '반듯한 규칙',
  편인: '남다른 눈', 정인: '품는 배움',
};
/** 십성 5묶음을 화면에 보여줄 때 쓰는 쉬운 이름 */
export const GOD_GROUP_PLAIN = { 비겁: '내 힘', 식상: '표현', 재성: '돈', 관성: '규칙', 인성: '배움' };
export const godPlain = (g) => GOD_PLAIN[g] || g || '';
export const godGroupPlain = (g) => GOD_GROUP_PLAIN[g] || g || '';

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
  /* 두 글자만 만난 것은 반합이다 — 삼합은 세 글자가 다 모였을 때만 쓴다 */
  if (SAMHAP_GROUPS.some((g) => g.includes(a) && g.includes(b))) return '반합';
  if (inPairs(CHUNG_PAIRS, a, b)) return '충';
  if (HYEONG_GROUPS.some((g) => g.includes(a) && g.includes(b))) return '형';
  if (inPairs(PA_PAIRS, a, b)) return '파';
  if (inPairs(HAI_PAIRS, a, b)) return '해';
  return '무관';
}

/** 원국처럼 여러 글자가 한 사주에 있을 때 — 세 글자가 다 모이면 그 자리들은 삼합 */
export function samhapGroupsIn(branches = []) {
  return SAMHAP_GROUPS.filter((g) => g.every((x) => branches.includes(x)));
}

/** 두 글자 관계 + 원국 전체를 같이 봐서 삼합/반합을 가른다 */
export function branchRelationIn(branches, a, b) {
  const rel = branchRelation(a, b);
  if (rel !== '반합') return rel;
  return samhapGroupsIn(branches).some((g) => g.includes(a) && g.includes(b)) ? '삼합' : '반합';
}

/** 받침에 따라 조사를 고른다 (흙이 / 쇠를) */
function withJosa(word, kind) {
  const ch = Array.from(String(word || '')).pop() || '';
  const code = ch.charCodeAt(0);
  const hasJong = code >= 0xac00 && code <= 0xd7a3 ? (code - 0xac00) % 28 !== 0 : false;
  const table = { 이: ['이', '가'], 을: ['을', '를'], 은: ['은', '는'], 과: ['과', '와'] };
  const [withJ, withoutJ] = table[kind] || ['', ''];
  return `${word}${hasJong ? withJ : withoutJ}`;
}

/** 오행 관계를 화면 문장으로 — 방향을 뒤집어 쓰지 않는다 (예: 흙이 쇠를 낳는) */
export function elementRelationText(a, b) {
  const rel = elementRelation(a, b);
  const A = ELEMENT_LABEL[a] || a || '';
  const B = ELEMENT_LABEL[b] || b || '';
  if (rel.type === '비') return `${A}·${B}, 같은 기운`;
  const from = rel.direction === 'mineToTheirs' ? A : B;
  const to = rel.direction === 'mineToTheirs' ? B : A;
  return rel.type === '생'
    ? `${withJosa(from, '이')} ${withJosa(to, '을')} 낳는 쪽`
    : `${withJosa(from, '이')} ${withJosa(to, '을')} 누르는 쪽`;
}

/** 천간 관계 한 줄 — 합·충이 아니어도 오행·십성으로 근거를 남긴다 */
export function stemRelationText(a, b) {
  const st = stemRelation(a, b);
  if (st === '합') return '합';
  if (st === '충') return '충';
  const rel = elementRelation(STEM_ELEMENT[STEMS.indexOf(a)], STEM_ELEMENT[STEMS.indexOf(b)]);
  const el = elementRelationText(STEM_ELEMENT[STEMS.indexOf(a)], STEM_ELEMENT[STEMS.indexOf(b)]);
  const god = tenGod(a, b);
  if (rel.type === '비') return `같은 기운 · 상대는 내게 ${godPlain(god)}`;
  return `${el} · 상대는 내게 ${godPlain(god)}`;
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
  const pillars = { year: o.year, month: o.month, day: o.day, hour: hasTime ? o.hour : null };
  const tenGods = res.tenGods || null;

  // 원국 기둥 상세 (시·일·월·연 순서) — 화면 원국표·십성 분포에 쓴다
  const detail = ['hour', 'day', 'month', 'year']
    .filter((k) => pillars[k])
    .map((k) => ({
      key: k,
      label: PILLAR_LABEL[k],
      stem: pillars[k][0],
      branch: pillars[k][1],
      stemElement: STEM_ELEMENT[STEMS.indexOf(pillars[k][0])],
      branchElement: BRANCH_ELEMENT[BRANCHES.indexOf(pillars[k][1])],
      stemGod: k === 'day' ? null : (tenGods?.[k]?.stem || null),
      branchGod: tenGods?.[k]?.branch || null,
    }));

  // 십성 분포 — 천간 3(일간 제외) + 지지 4 = 7자리
  const godCount = { 비겁: 0, 식상: 0, 재성: 0, 관성: 0, 인성: 0 };
  detail.forEach((p) => {
    if (p.stemGod && TEN_GOD_GROUP[p.stemGod]) godCount[TEN_GOD_GROUP[p.stemGod]] += 1;
    if (p.branchGod && TEN_GOD_GROUP[p.branchGod]) godCount[TEN_GOD_GROUP[p.branchGod]] += 1;
  });
  const godTotal = GOD_GROUPS.reduce((acc, g) => acc + godCount[g], 0) || 1;
  const godSorted = [...GOD_GROUPS].sort((a, b) => godCount[b] - godCount[a]);

  // 원국 안의 합·충 (지지 6쌍 + 천간 6쌍)
  const allBranches = detail.map((p) => p.branch);
  const relations = [];
  for (let i = 0; i < detail.length; i += 1) {
    for (let j = i + 1; j < detail.length; j += 1) {
      const a = detail[i];
      const b = detail[j];
      const br = branchRelationIn(allBranches, a.branch, b.branch);
      if (br !== '무관') {
        relations.push({ kind: '지지', a: a.label, b: b.label, type: br });
      }
      const st = stemRelation(a.stem, b.stem);
      if (st !== '무관') {
        relations.push({ kind: '천간', a: a.label, b: b.label, type: st });
      }
    }
  }

  return {
    birth,
    time: hasTime ? time : null,
    timeUnknown: !hasTime,
    gender,
    pillars,
    pillarsDetail: detail,
    dayStem,
    dayBranch,
    dayElement: STEM_ELEMENT[STEMS.indexOf(dayStem)],
    dayBranchElement: BRANCH_ELEMENT[BRANCHES.indexOf(dayBranch)],
    hourBranch: hasTime ? o.hour[1] : null,
    hourStem: hasTime ? o.hour[0] : null,
    elementCount,
    dominant: sorted[0],
    lacking: sorted[sorted.length - 1],
    tenGods,
    godCount,
    godTotal,
    godDominant: godSorted[0],
    godLacking: godSorted[godSorted.length - 1],
    relations,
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

/** KST 기준 오늘의 연·월·일 — 기기 시간대와 상관없이 서울 날짜로 맞춘다 (v14.4.0) */
export function kstDateParts(now = new Date()) {
  try {
    const parts = {};
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(now).forEach((pt) => { parts[pt.type] = pt.value; });
    if (parts.year && parts.month && parts.day) {
      return { y: Number(parts.year), m: Number(parts.month), d: Number(parts.day) };
    }
  } catch (e) { /* 아래 계산으로 */ }
  const k = new Date(now.getTime() + 9 * 3600 * 1000);
  return { y: k.getUTCFullYear(), m: k.getUTCMonth() + 1, d: k.getUTCDate() };
}

const WEEK_KO = ['일', '월', '화', '수', '목', '금', '토'];

/** KST 날짜에서 offset일 떨어진 날의 일진 + 표시용 날짜 라벨 (v14.4.0 내일 미리보기 · 30일 변곡점) */
export function iljinAfterDays(offsetDays = 1, now = new Date()) {
  const base = kstDateParts(now);
  const dt = new Date(base.y, base.m - 1, base.d + Number(offsetDays), 12, 0, 0);
  const info = computeTodayIljin(dt);
  const md = `${dt.getMonth() + 1}.${dt.getDate()}`;
  const wd = WEEK_KO[dt.getDay()];
  return { ...info, month: dt.getMonth() + 1, day: dt.getDate(), md, wd, mdw: `${md}(${wd})` };
}

/** 내일 일진 (KST +1일) — 내일 케미 미리보기 */
export function tomorrowIljinOf(now = new Date()) {
  return iljinAfterDays(1, now);
}

/** 오늘 이후 days일 동안의 일진 (기본: 내일부터 30일) */
export function upcomingIljinDays(now = new Date(), days = 30) {
  const out = [];
  for (let i = 1; i <= days; i += 1) out.push(iljinAfterDays(i, now));
  return out;
}

/** 오늘 일진이 한 사람의 사주 위에 얹히는 결 (v14.3.0 오늘케미)
 *  - god: 오늘 천간이 그 사람의 일간에게 들어오는 십성
 *  - stemRel: 오늘 천간 오행이 그 사람의 일간 오행과 어떤 관계인지
 *      in(오늘이 나를 낳음) · out(내가 오늘로 뻗음) · same(같음) · press(오늘이 나를 누름) · push(내가 오늘을 누름)
 *  - branchRel: 오늘 일지와 그 사람의 일지 관계 (육합·삼합·반합·충·형·파·해·무관)
 *  - level: 오늘 기운의 온도 (up ≥4 · ok ≥1 · low ≥-3 · spent 그 아래)
 */
export function dayFocusOf(saju, iljin, delta = 0) {
  const god = tenGod(saju?.dayStem, iljin?.stem);
  const mine = saju?.dayElement || '';
  const dayEl = iljin?.stemElement || '';
  let stemRel = 'same';
  if (mine && dayEl && mine !== dayEl) {
    if (GENERATES[dayEl] === mine) stemRel = 'in';
    else if (GENERATES[mine] === dayEl) stemRel = 'out';
    else if (CONTROLS[dayEl] === mine) stemRel = 'press';
    else if (CONTROLS[mine] === dayEl) stemRel = 'push';
  }
  const d = Number(delta) || 0;
  const level = d >= 4 ? 'up' : d >= 1 ? 'ok' : d >= -3 ? 'low' : 'spent';
  return {
    name: saju?.name || '',
    god,
    group: TEN_GOD_GROUP[god] || '비겁',
    stemRel,
    branchRel: branchRelation(iljin?.branch, saju?.dayBranch),
    delta: d,
    level,
    fills: Boolean(saju?.lacking && saju.lacking === dayEl),
    dayElement: dayEl,
    branchElement: iljin?.branchElement || '',
  };
}

/** 일진과 한 사람의 만남 온도 (-10 ~ +10) */
export function iljinAffinity(saju, iljin) {
  const el = elementRelation(iljin.stemElement, saju.dayElement);
  let v = el.type === '생' ? 5 : el.type === '비' ? 2 : -4;
  const br = branchRelation(iljin.branch, saju.dayBranch);
  v += br === '육합' ? 5 : br === '삼합' ? 5 : br === '반합' ? 3 : br === '충' ? -6 : br === '형' ? -3 : br === '파' || br === '해' ? -2 : 0;
  return Math.max(-10, Math.min(10, v));
}

/**
 * 올해 세운 + 이번 달 월운
 * - 세운은 그 해 사주 기준(입춘 이후)으로 계산하려고 7월 1일 기준 연주를 쓴다
 * - 월운은 오늘 날짜의 월주
 */
export function computeFlow(saju, date = new Date()) {
  const y = date.getFullYear();
  const yearPillar = calculateFourPillars({ year: y, month: 7, day: 1, hour: 12, minute: 0 }).toObject().year;
  const monthPillar = calculateFourPillars({
    year: y, month: date.getMonth() + 1, day: date.getDate(), hour: 12, minute: 0,
  }).toObject().month;

  const piece = (pillar, label) => ({
    label,
    pillar,
    stem: pillar[0],
    branch: pillar[1],
    stemElement: STEM_ELEMENT[STEMS.indexOf(pillar[0])],
    branchElement: BRANCH_ELEMENT[BRANCHES.indexOf(pillar[1])],
    stemGod: tenGod(saju.dayStem, pillar[0]),
    godGroup: TEN_GOD_GROUP[tenGod(saju.dayStem, pillar[0])],
    branchRelation: branchRelation(pillar[1], saju.dayBranch),
    elementRelation: elementRelation(STEM_ELEMENT[STEMS.indexOf(pillar[0])], saju.dayElement),
  });

  return {
    year: piece(yearPillar, `${y}년 ${yearPillar}년`),
    month: piece(monthPillar, `${date.getMonth() + 1}월 ${monthPillar}월`),
  };
}

/** 원국 오행 분포에서 가장 부족한 기운 */
export function lackingOf(list) {
  const sum = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  list.forEach((s) => ELEMENTS.forEach((e) => { sum[e] += s.elementCount[e]; }));
  return [...ELEMENTS].sort((a, b) => sum[a] - sum[b]);
}
