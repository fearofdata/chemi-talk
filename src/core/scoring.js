/**
 * 케미 스코어링 + 조립 (사주 100%)
 * 생일(＋출생시간)만으로 완결된다. MBTI 입력은 받지 않는다.
 */
import { branchRelation, stemRelation, elementRelation, tenGod, iljinAffinity, ELEMENTS, STEMS, GENERATES } from './saju.js';
import { ARCHETYPES, SITUATIONS, scoreBand } from '../content/archetype.js';
import { DAILY, ILJIN_RELATION_LINE } from '../content/daily.js';

export function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function pick(arr, seed) {
  if (!arr || !arr.length) return '';
  return arr[hashStr(seed) % arr.length];
}

/** 두 개를 뽑되 같은 문장이 두 번 나오지 않게 */
function pickTwo(arr, seedA, seedB) {
  if (!arr || !arr.length) return [];
  const first = pick(arr, seedA);
  let second = pick(arr, seedB);
  if (arr.length > 1 && second === first) {
    const others = arr.filter((x) => x !== first);
    second = others[hashStr(seedB) % others.length];
  }
  return [first, second];
}

const HARMONY = new Set(['육합', '삼합']);
const FRICTION = new Set(['충', '형', '파', '해']);

export function archetypeOf(a, b) {
  const el = elementRelation(a.dayElement, b.dayElement).type;
  const br = branchRelation(a.dayBranch, b.dayBranch);
  const harmony = HARMONY.has(br);
  const friction = FRICTION.has(br);
  if (el === '생') return harmony ? 'bond' : friction ? 'spark' : 'magnet';
  if (el === '비') return harmony ? 'mirror' : friction ? 'rival' : 'comfy';
  return harmony ? 'pushpull' : friction ? 'clash' : 'tension';
}

const TEN_GOD_POINTS = {
  정관: 5, 정재: 5, 정인: 4, 식신: 4, 비견: 1, 편인: 1, 편관: 0, 편재: -1, 겁재: -2, 상관: -3,
};

export function sajuScoreOf(a, b) {
  const el = elementRelation(a.dayElement, b.dayElement);
  let s = 60;
  s += el.type === '생' ? 12 : el.type === '비' ? 6 : -7;
  if (el.direction === 'theirsToMine') s += 2;

  const br = branchRelation(a.dayBranch, b.dayBranch);
  s += br === '육합' ? 15 : br === '삼합' ? 11 : br === '무관' ? 2 : br === '충' ? -13 : br === '형' ? -7 : br === '파' ? -5 : -4;

  const st = stemRelation(a.dayStem, b.dayStem);
  s += st === '합' ? 5 : st === '충' ? -5 : 0;

  const sameYinYang = (STEMS.indexOf(a.dayStem) % 2) === (STEMS.indexOf(b.dayStem) % 2);
  s += sameYinYang ? 1 : 4;

  s += TEN_GOD_POINTS[tenGod(a.dayStem, b.dayStem)] ?? 0;
  if (a.lacking && b.dominant === a.lacking) s += 3;
  if (b.lacking && a.dominant === b.lacking) s += 3;

  if (a.hourBranch && b.hourBranch) {
    const hb = branchRelation(a.hourBranch, b.hourBranch);
    s += HARMONY.has(hb) ? 4 : hb === '충' ? -5 : FRICTION.has(hb) ? -3 : 1;
  }
  return Math.max(32, Math.min(97, Math.round(s)));
}

function chipsOf(a, b, arch) {
  const br = branchRelation(a.dayBranch, b.dayBranch);
  const st = stemRelation(a.dayStem, b.dayStem);
  const rel = elementRelation(a.dayElement, b.dayElement);
  const relChip = rel.type === '생' ? `#${a.dayElement}생${b.dayElement}` : rel.type === '극' ? `#${a.dayElement}극${b.dayElement}` : `#같은_${a.dayElement}`;
  const out = [
    `#일간_${a.dayStem}${a.dayElement}`,
    `#일간_${b.dayStem}${b.dayElement}`,
    relChip,
    `#일지_${br}`,
  ];
  out.push(`#${arch.tag.replace(/\s/g, '')}`);
  out.push('#사주케미');
  return out;
}

/**
 * 두 사람 케미 분석
 * @param {object} a 내 사주 프로필 (computeSaju 결과 + name)
 * @param {object} b 상대
 * @param {object} today computeTodayIljin 결과
 */
export function analyzePair(a, b, today) {
  const archKey = archetypeOf(a, b);
  const arch = ARCHETYPES[archKey];
  const score = sajuScoreOf(a, b);
  const pairKey = `${a.key}|${b.key}`;
  const band = scoreBand(score);
  const elRel = elementRelation(a.dayElement, b.dayElement);

  const deltaA = today ? iljinAffinity(a, today) : 0;
  const deltaB = today ? iljinAffinity(b, today) : 0;
  const todayScore = Math.max(20, Math.min(99, Math.round(score + (deltaA + deltaB) * 0.7)));
  const todayBand = scoreBand(todayScore);
  const bothTime = !a.timeUnknown && !b.timeUnknown;

  return {
    a,
    b,
    pairKey,
    archKey,
    arch,
    score,
    sajuScore: score,
    todayScore,
    todayBand,
    band,
    how: {
      label: bothTime ? '출생시간까지 본 케미' : '생년월일로 본 케미',
      badge: bothTime ? '사주 케미 · 시간까지' : '사주 케미',
    },
    elementRelation: elRel,
    branchRelation: branchRelation(a.dayBranch, b.dayBranch),
    stemRelation: stemRelation(a.dayStem, b.dayStem),
    tenGod: tenGod(a.dayStem, b.dayStem),
    nickname: arch.nickname,
    tag: arch.tag,
    factBomb: pick(arch.factBomb, `${pairKey}|fact`),
    oneLine: band.line,
    chips: chipsOf(a, b, arch),
    today: today
      ? {
        iljin: today,
        deltaA,
        deltaB,
        topic: pick(DAILY[today.stemElement].topic, `${pairKey}|topic|${today.date}`),
        place: pick(DAILY[today.stemElement].place, `${pairKey}|place|${today.date}`),
        mood: DAILY[today.stemElement].mood,
        relationLine: ILJIN_RELATION_LINE[elementRelation(today.stemElement, a.dayElement).type] || '',
      }
      : null,
  };
}

/** 상황별 수다 카드 조립 (평소/싸웠을 때/친해지고 싶을 때) */
export function talkOf(pair, situationKey) {
  const { arch, pairKey, b } = pair;
  const sit = arch[situationKey] || arch.usual;
  const seed = `${pairKey}|${situationKey}`;
  return {
    situation: SITUATIONS.find((s) => s.key === situationKey) || SITUATIONS[0],
    point: pick(sit.point, `${seed}|point`),
    bans: pickTwo(sit.ban, `${seed}|ban1`, `${seed}|ban2`).filter(Boolean),
    cheats: pickTwo(sit.cheat, `${seed}|cheat`, `${seed}|cheat2`).filter(Boolean),
    doTogether: pick(sit.doTogether, `${seed}|do`),
    fightTogether: pick(sit.fightTogether, `${seed}|fight`),
    toneLine: null,
    label: b?.name || '상대',
  };
}

export function lensOf(pair) {
  const { arch, pairKey } = pair;
  const seed = `${pairKey}|lens`;
  return {
    myLens: pick(arch.lens.myLens, `${seed}|my`),
    theirLens: pick(arch.lens.theirLens, `${seed}|their`),
    translated: pick(arch.lens.translated, `${seed}|tr`),
    experiment: pick(arch.lens.experiment, `${seed}|exp`),
  };
}

/** 오늘의 나이스/워스트 (내 사람들 기준) */
export function dailyMatches(me, people, today) {
  if (!people.length) return { nice: null, worst: null };
  const scored = people.map((p) => {
    const pair = analyzePair(me, p, today);
    return { person: p, pair, score: pair.todayScore };
  }).sort((x, y) => y.score - x.score);
  return { nice: scored[0], worst: scored[scored.length - 1] };
}

/** 그룹 토크 분석 */
export function analyzeGroup(me, people, today) {
  const members = [me, ...people];
  const pairs = [];
  for (let i = 0; i < members.length; i += 1) {
    for (let j = i + 1; j < members.length; j += 1) {
      pairs.push(analyzePair(members[i], members[j], today));
    }
  }
  pairs.sort((x, y) => y.score - x.score);

  const moodPerson = [...people].sort((x, y) => {
    const sx = (x.dayElement === '화' ? 3 : x.dayElement === '목' ? 2 : x.dayElement === '토' ? 1 : 0);
    const sy = (y.dayElement === '화' ? 3 : y.dayElement === '목' ? 2 : y.dayElement === '토' ? 1 : 0);
    return sy - sx;
  })[0];

  const elementGap = ELEMENTS.map((e) => ({
    e,
    n: members.reduce((acc, m) => acc + m.elementCount[e], 0),
  })).sort((x, y) => x.n - y.n)[0];

  const avg = Math.round(pairs.reduce((acc, p) => acc + p.score, 0) / pairs.length);
  return {
    members,
    pairs,
    avg,
    best: pairs[0],
    conflict: pairs[pairs.length - 1],
    moodPerson,
    elementGap: elementGap.e,
    totalScore: avg,
  };
}

/** 나를 낳아주는(채워주는) 기운 */
function motherOf(el) {
  return Object.keys(GENERATES).find((k) => GENERATES[k] === el) || '수';
}

/**
 * 나를 살리는 최적 파트너 — 내 용신·부족한 오행을 가장 잘 채워주는 사람 1명
 * @param {object} me
 * @param {Array} people  decorate된 사람들 (elementCount 보유)
 */
export function bestPartner(me, people) {
  if (!me || !people.length) return null;
  const lack = me.lacking || '수';
  const yong = me.yongsin?.element || motherOf(me.dayElement);
  const targets = [...new Set([yong, lack].filter(Boolean))];

  const ranked = people.map((p) => {
    const pair = analyzePair(me, p, null);
    let supply = 0;
    targets.forEach((el, idx) => {
      supply += (p.elementCount?.[el] || 0) * (idx === 0 ? 3 : 2);
    });
    if (p.dominant && targets.includes(p.dominant)) supply += 2;
    const fit = Math.round(supply * 7 + pair.score * 0.35);
    return { person: p, pair, supply, fit };
  }).sort((x, y) => y.fit - x.fit || y.pair.score - x.pair.score);

  const top = ranked[0];
  const filled = targets.filter((el) => (top.person.elementCount?.[el] || 0) > 0);
  return {
    person: top.person,
    pair: top.pair,
    fits: filled,
    supply: top.supply,
    rest: ranked.slice(1),
  };
}
