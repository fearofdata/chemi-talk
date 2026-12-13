/**
 * 케미 스코어링 + 조립
 * 1단계(생일만) = 사주 100% 기본 케미 · 2단계(MBTI 추가) = 사주 뼈대 × 8기능 상호작용
 * 출생시간이 양쪽 다 있으면 사주 75 : MBTI 25, 아니면 사주 65 : MBTI 35
 */
import { branchRelation, stemRelation, elementRelation, tenGod, iljinAffinity, ELEMENTS, STEMS } from './saju.js';
import { normalizeMbti, toneKeyOf, axisDiffs } from './mbti.js';
import { functionInteraction, stackChips, typeProfileOf } from './functions.js';
import { ARCHETYPES, SITUATIONS, scoreBand } from '../content/archetype.js';
import { TONES, UNKNOWN_TONE } from '../content/tone.js';
import { TYPE_TONE } from '../content/cognitive.js';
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

/**
 * 데이터 단계별 가중치
 * - 양쪽 MBTI가 있으면 사주 75:MBTI 25 (시간 반영) / 65:35 (생일만)
 * - 한쪽이라도 MBTI가 없으면 사주 100 — 없는 정보를 기본값으로 채우지 않는다
 */
export function weightsFor(a, b) {
  const bothMbti = Boolean(normalizeMbti(a.mbti) && normalizeMbti(b.mbti));
  const bothTime = !a.timeUnknown && !b.timeUnknown;
  if (!bothMbti) {
    return {
      saju: 100, mbti: 0, mode: 'saju',
      label: bothTime ? '사주 기본 · 출생시간 반영' : '사주 기본 · 생일만',
      badge: '사주 100',
    };
  }
  return bothTime
    ? { saju: 75, mbti: 25, mode: '4ju', label: '출생시간 반영', badge: '사주 75 : MBTI 25' }
    : { saju: 65, mbti: 35, mode: '3ju', label: '생일만 반영', badge: '사주 65 : MBTI 35' };
}

function chipsOf(a, b, arch, tone, fn) {
  const elA = a.dayElement;
  const elB = b.dayElement;
  const elName = { 목: '목', 화: '화', 토: '토', 금: '금', 수: '수' };
  const br = branchRelation(a.dayBranch, b.dayBranch);
  const st = stemRelation(a.dayStem, b.dayStem);
  const rel = elementRelation(elA, elB);
  const relChip = rel.type === '생' ? `#${elA}생${elB}` : rel.type === '극' ? `#${elA}극${elB}` : `#비화_${elA}`;
  const out = [
    `#일간_${a.dayStem}${elName[elA]}`,
    `#일간_${b.dayStem}${elName[elB]}`,
    relChip,
    `#일지_${br}`,
  ];
  if (st !== '무관') out.push(`#천간_${st}`);
  out.push(`#${arch.tag.replace(/\s/g, '')}`);

  const ma = normalizeMbti(a.mbti);
  const mb = normalizeMbti(b.mbti);
  if (ma) out.push(`#${ma}`);
  if (mb) out.push(`#${mb}`);
  if (!ma) out.push('#내MBTI_미입력');
  if (!mb) out.push('#상대MBTI_미입력');
  if (ma && mb) {
    out.push(...stackChips(ma).slice(0, 2));
    out.push(...stackChips(mb).slice(0, 2));
    if (fn) out.push(fn.chips[fn.chips.length - 1]);
  } else {
    out.push('#사주기본케미');
  }
  out.push(`#${tone.label.replace(/\s/g, '')}`);
  return out;
}

/** 한 사람의 실제 작동 매뉴얼 (MBTI가 있을 때만) */
export function manualOf(person) {
  const mbti = normalizeMbti(person?.mbti);
  const p = typeProfileOf(mbti);
  if (!p) return null;
  return {
    mbti,
    name: person.name,
    headline: p.headline,
    rows: [
      { k: '결정', v: p.decision },
      { k: '갈등', v: p.conflict },
      { k: '감정', v: p.emotion },
      { k: '속도', v: p.speed },
    ],
    approach: p.approach,
    avoid: p.avoid,
  };
}

/**
 * 두 사람 케미 분석
 * @param {object} a 내 사주 프로필 (computeSaju 결과 + nickname/mbti)
 * @param {object} b 상대
 * @param {object} today computeTodayIljin 결과
 */
export function analyzePair(a, b, today) {
  const ma = normalizeMbti(a.mbti);
  const mb = normalizeMbti(b.mbti);
  const mbtiKnown = Boolean(ma && mb);
  const pairStage = mbtiKnown ? 'full' : (ma || mb) ? 'one' : 'saju';
  const archKey = archetypeOf(a, b);
  const arch = ARCHETYPES[archKey];
  const toneKey = mbtiKnown ? toneKeyOf(ma, mb) : 'unknown';
  const tone = mbtiKnown ? TONES[toneKey] : UNKNOWN_TONE;
  const fn = mbtiKnown ? functionInteraction(ma, mb, a.name, b.name) : null;
  const sajuScore = sajuScoreOf(a, b);
  const w = weightsFor(a, b);
  const mScore = mbtiKnown ? fn.score : null;
  const score = Math.max(20, Math.min(99, Math.round((sajuScore * w.saju + (mScore || 0) * w.mbti) / 100)));
  const pairKey = `${a.key}|${b.key}|${ma || '-'}|${mb || '-'}`;
  const band = scoreBand(score);
  const elRel = elementRelation(a.dayElement, b.dayElement);

  const deltaA = today ? iljinAffinity(a, today) : 0;
  const deltaB = today ? iljinAffinity(b, today) : 0;
  const todayScore = Math.max(20, Math.min(99, Math.round(score + (deltaA + deltaB) * 0.7)));
  const todayBand = scoreBand(todayScore);

  return {
    a,
    b,
    pairKey,
    archKey,
    arch,
    toneKey,
    tone,
    mbtiKnown,
    mbtiStage: pairStage,
    fn,
    manual: manualOf(b),
    myManual: manualOf(a),
    weights: w,
    score,
    todayScore,
    todayBand,
    sajuScore,
    mbtiScore: mScore,
    band,
    elementRelation: elRel,
    branchRelation: branchRelation(a.dayBranch, b.dayBranch),
    stemRelation: stemRelation(a.dayStem, b.dayStem),
    tenGod: tenGod(a.dayStem, b.dayStem),
    nickname: arch.nickname,
    tag: arch.tag,
    factBomb: pick(arch.factBomb, `${pairKey}|fact`),
    oneLine: band.line,
    chips: chipsOf(a, b, arch, tone, fn),
    axisDiffs: mbtiKnown ? axisDiffs(ma, mb) : [],
    mbA: ma,
    mbB: mb,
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
  const { arch, tone, pairKey, b } = pair;
  const sit = arch[situationKey] || arch.usual;
  const seed = `${pairKey}|${situationKey}`;
  const tonePart = tone.banExtra && tone.cheatExtra ? {
    banExtra: pick(tone.banExtra, `${seed}|tone|ban`),
    cheatExtra: pick(tone.cheatExtra, `${seed}|tone|cheat`),
  } : {};
  const typeTone = pair.mbtiKnown ? TYPE_TONE[normalizeMbti(b.mbti)] : null;
  return {
    situation: SITUATIONS.find((s) => s.key === situationKey) || SITUATIONS[0],
    point: pick(sit.point, `${seed}|point`),
    bans: [pick(sit.ban, `${seed}|ban1`), pick(sit.ban, `${seed}|ban2`), tonePart.banExtra, typeTone?.ban].filter(Boolean),
    cheats: [pick(sit.cheat, `${seed}|cheat`), tonePart.cheatExtra, typeTone?.cheat].filter(Boolean),
    doTogether: pick(sit.doTogether, `${seed}|do`),
    fightTogether: pick(sit.fightTogether, `${seed}|fight`),
    toneLine: situationKey === 'usual' ? tone.translated : null,
    label: b?.name || '상대',
  };
}

export function lensOf(pair) {
  const { arch, pairKey, tone } = pair;
  const seed = `${pairKey}|lens`;
  return {
    myLens: pick(arch.lens.myLens, `${seed}|my`),
    theirLens: pick(arch.lens.theirLens, `${seed}|their`),
    translated: pick(arch.lens.translated, `${seed}|tr`),
    toneTranslated: tone.translated,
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
    const sx = (x.dayElement === '화' ? 3 : x.dayElement === '목' ? 2 : x.dayElement === '토' ? 1 : 0) + (normalizeMbti(x.mbti)?.[0] === 'E' ? 3 : 0);
    const sy = (y.dayElement === '화' ? 3 : y.dayElement === '목' ? 2 : y.dayElement === '토' ? 1 : 0) + (normalizeMbti(y.mbti)?.[0] === 'E' ? 3 : 0);
    return sy - sx;
  })[0];

  const elementGap = ELEMENTS.map((e) => ({
    e,
    n: members.reduce((acc, m) => acc + m.elementCount[e], 0),
  })).sort((x, y) => x.n - y.n)[0];

  const mbtiList = members.map((m) => normalizeMbti(m.mbti)).filter(Boolean);
  let mbtiGap = null;
  if (mbtiList.length >= 2) {
    const letters = ['E', 'I', 'N', 'S', 'T', 'F', 'J', 'P'];
    for (let i = 0; i < 4; i += 1) {
      const a = letters[i * 2];
      const b = letters[i * 2 + 1];
      const hasA = mbtiList.some((m) => m[i] === a);
      const hasB = mbtiList.some((m) => m[i] === b);
      if (!hasA) { mbtiGap = a; break; }
      if (!hasB) { mbtiGap = b; break; }
    }
  }

  const avg = Math.round(pairs.reduce((acc, p) => acc + p.score, 0) / pairs.length);
  return {
    members,
    pairs,
    avg,
    best: pairs[0],
    conflict: pairs[pairs.length - 1],
    moodPerson,
    elementGap: elementGap.e,
    mbtiGap,
    totalScore: avg,
  };
}
