/**
 * 케미 스코어링 + 조립 (사주 100%)
 * 생일(＋출생시간)만으로 완결된다. MBTI 입력은 받지 않는다.
 */
import { branchRelation, stemRelation, elementRelation, tenGod, iljinAffinity, dayFocusOf, ELEMENTS, STEMS, BRANCHES, BRANCH_ELEMENT, GENERATES, ELEMENT_LABEL, stemRelationText, elementRelationText } from './saju.js';
import { ARCHETYPES, SITUATIONS, scoreBand } from '../content/archetype.js';
import { DAILY, ILJIN_RELATION_LINE } from '../content/daily.js';
import * as PD from '../content/pairDeep.js';
import { RELATION_PLAIN } from '../content/sajuReport.js';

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

const HARMONY = new Set(['육합', '삼합', '반합']);
const FRICTION = new Set(['충', '형', '파', '해']);
const BAD_BRANCH = FRICTION;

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
  s += br === '육합' ? 15 : br === '삼합' ? 11 : br === '반합' ? 8 : br === '무관' ? 2 : br === '충' ? -13 : br === '형' ? -7 : br === '파' ? -5 : -4;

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
  /* 방향을 뒤집어 쓰지 않는다 — 土가 金을 낳으면 #토생금 */
  const from = rel.direction === 'theirsToMine' ? b.dayElement : a.dayElement;
  const to = rel.direction === 'theirsToMine' ? a.dayElement : b.dayElement;
  const elKo = (e) => ELEMENT_LABEL[e] || e || '';
  const relChip = rel.type === '생' ? `#${elKo(from)}이_${elKo(to)}를_낳는_쪽` : rel.type === '극' ? `#${elKo(from)}이_${elKo(to)}를_누르는_쪽` : `#같은_${elKo(a.dayElement)}_기운`;
  const out = [
    `#나를_뜻하는_글자_${a.dayStem}${elKo(a.dayElement)}`,
    `#나를_뜻하는_글자_${b.dayStem}${elKo(b.dayElement)}`,
    relChip,
    `#아래_글자_${RELATION_PLAIN[br] || br}`,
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
  /* 점수대 문구도 쌍마다 다른 문장을 고른다 — 같은 등급이 늘 같은 말을 하지 않게 */
  const bandBase = scoreBand(score);
  const band = { ...bandBase, line: pick(bandBase.lines || [bandBase.line], `${pairKey}|band`) };
  const elRel = elementRelation(a.dayElement, b.dayElement);

  const deltaA = today ? iljinAffinity(a, today) : 0;
  const deltaB = today ? iljinAffinity(b, today) : 0;
  const todayScore = Math.max(20, Math.min(99, Math.round(score + (deltaA + deltaB) * 0.7)));
  const todayBase = scoreBand(todayScore);
  const todayBand = { ...todayBase, line: pick(todayBase.lines || [todayBase.line], `${pairKey}|todayband|${today?.date || ''}`) };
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
    stemLine: stemRelationText(a.dayStem, b.dayStem),
    elementLine: elementRelationText(a.dayElement, b.dayElement),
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

/* ---------------- 케미 7쪽 디벨롭(v9) ---------------- */

const elLabel = (e) => ELEMENT_LABEL[e] || e || '';
const fmt = (text, vars) => String(text || '').replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m));

/** 일하는 속도와 감정을 꺼내는 속도 — 사람 사이 차이를 짚는 기준 */
const SPEED = { 화: 5, 목: 4, 금: 3, 토: 2, 수: 1 };
const EXPRESS = { 화: 5, 목: 4, 금: 3, 토: 2, 수: 1 };

/**
 * 01 커버 — 관계 주도권 역학
 * 상대가 내게 들어오는 자리(십성)로 누가 끌고 누가 받치는지 정한다.
 */
export function powerDynamic(a, b) {
  const god = tenGod(a.dayStem, b.dayStem);
  const r = PD.ROLE[god] || PD.ROLE.비견;
  return {
    god,
    me: r.me,
    other: r.other,
    line: fmt(r.line, { a: a.name, b: b.name }),
    tip: fmt(r.tip, { a: a.name, b: b.name }),
  };
}

/**
 * 02 사주로 본 두 사람 — 어떻게 맞고 어떻게 다른가
 * 기운 관계(생극) · 빈자리 보완 · 태어난 날 자리/기운의 합과 부딪힘 · 일할 때/사석에서
 */
export function originOf(a, b) {
  const rel = elementRelation(a.dayElement, b.dayElement);
  const key = rel.type === '비' ? 'same' : `${rel.type}:${rel.direction}`;
  const meet = PD.MEET[key] || PD.MEET.same;
  const vars = { meEl: elLabel(a.dayElement), otherEl: elLabel(b.dayElement), a: a.name, b: b.name };

  const fill = [];
  if (b.dominant === a.lacking) fill.push(fmt(PD.FILL.gives, { b: b.name, lack: elLabel(a.lacking) }));
  if (a.dominant === b.lacking) fill.push(fmt(PD.FILL.takes, { b: b.name, over: elLabel(a.dominant) }));
  if (!fill.length) {
    fill.push(a.lacking === b.lacking
      ? fmt(PD.FILL.sameLack, { lack: elLabel(a.lacking) })
      : fmt(PD.FILL.else, { b: b.name, lack: elLabel(a.lacking) }));
  }

  const br = branchRelation(a.dayBranch, b.dayBranch);
  const st = stemRelation(a.dayStem, b.dayStem);
  const joins = [PD.BRANCH_MEET[br] || PD.BRANCH_MEET.무관];
  if (PD.STEM_MEET[st]) joins.push(PD.STEM_MEET[st]);

  const workOf = (p) => `${p.name} 쪽은 ${PD.WORK[p.dayElement].speed}. 보고할 땐 ${PD.WORK[p.dayElement].report}.`;
  const speedA = SPEED[a.dayElement] || 3;
  const speedB = SPEED[b.dayElement] || 3;
  const gap = Math.abs(speedA - speedB);
  const fast = speedA > speedB ? a.name : b.name;
  const slow = speedA > speedB ? b.name : a.name;
  const workDiff = fmt(PD.WORK_GAP[gap >= 2 ? 'far' : gap === 1 ? 'near' : 'same'], { fast, slow });

  const lifeOf = (p) => `${p.name} 쪽은 ${PD.LIFE[p.dayBranchElement] || PD.LIFE[p.dayElement]}.`;
  const talkOf2 = (p) => `${p.name} 쪽 말투는 ${PD.TALK[p.godDominant] || PD.TALK.비견}이에요.`;
  const exA = EXPRESS[a.dayBranchElement] || 3;
  const exB = EXPRESS[b.dayBranchElement] || 3;
  const lifeDiff = Math.abs(exA - exB) >= 2
    ? '서운한 날 표현 속도가 달라서, 한쪽은 벌써 말했는데 한쪽은 아직 정리 중이에요. 말이 나올 때까지 기다려 주는 쪽이 이겨요.'
    : '감정을 꺼내는 속도가 비슷해서, 서운함이 오래 남지 않아요.';

  return {
    elementKey: key,
    meet: { title: meet.title, line: fmt(meet.line, vars), tip: fmt(meet.tip, vars) },
    fill,
    joins,
    work: { a: workOf(a), b: workOf(b), diff: workDiff },
    life: {
      a: lifeOf(a),
      b: lifeOf(b),
      talkA: talkOf2(a),
      talkB: talkOf2(b),
      diff: lifeDiff,
      comfort: `${b.name} 쪽은 ${PD.COMFORT[b.godDominant] || PD.COMFORT.비견} 편해져요.`,
    },
  };
}

/** 오늘 상대의 컨디션 단계 */
function dayLevel(v) {
  if (v >= 4) return 'up';
  if (v >= 1) return 'ok';
  if (v >= -3) return 'low';
  return 'spent';
}

const BAD_BONDS = ['부딪히기 쉬워요', '예민한 데가 올라와요', '작은 오해가 남기 쉬워요', '같은 말도 다르게 들려요'];

/** 오늘 둘 사이의 결론 — smooth | mixed | caution */
export function todayVerdict(pair, today) {
  if (!today) return 'mixed';
  const { a, b } = pair;
  const bondKeys = [branchRelation(today.branch, a.dayBranch), branchRelation(today.branch, b.dayBranch)];
  const bad = bondKeys.filter((k) => BAD_BRANCH.has(k)).length;
  const sum = (pair.today?.deltaA || 0) + (pair.today?.deltaB || 0);
  const score = pair.todayScore || 0;
  if (bad >= 2 || sum <= -6 || score < 55) return 'caution';
  /* 점수가 보통 이하인 날을 "힘이 실리는 날"이라고 쓰지 않는다 */
  if (bad === 0 && sum >= 4 && score >= 70) return 'smooth';
  return 'mixed';
}

/**
 * 03 오늘 둘의 케미 — 상대의 오늘 상태 · 오늘 둘 사이 · 대화 주제와 골든타임
 * 날짜가 바뀌면 이 세 가지가 매일 새로 나온다.
 */
export function todayPairView(pair, today, golden = '') {
  const { a, b } = pair;
  const deltaB = pair.today?.deltaB || 0;
  const bondKeyOf = (p) => {
    const k = branchRelation(today.branch, p.dayBranch);
    return PD.TODAY_BOND[k] ? k : '무관';
  };
  const bondOf = (p) => PD.TODAY_BOND[bondKeyOf(p)] || PD.TODAY_BOND.무관;
  const bondA = bondOf(a);
  const bondB = bondOf(b);
  const bondKeyA = bondKeyOf(a);
  const bondKeyB = bondKeyOf(b);
  const verdict = todayVerdict(pair, today);
  const between = PD.BETWEEN[verdict];
  /* 오늘 결론과 상대 컨디션이 서로 반대 말을 하지 않게 톤을 맞춘다 */
  let level = dayLevel(deltaB);
  /* 오늘 둘 사이가 좋은 날이면 한 사람 컨디션만으로 '내일로 미루세요'라고 하지 않는다 */
  if ((verdict === 'smooth' || pair.todayScore >= 78) && (level === 'spent' || level === 'low')) level = 'ok';
  if ((verdict === 'caution' || pair.todayScore < 62) && level === 'up') level = 'ok';
  const st = PD.THEIR_DAY[level];
  const soft = level === 'spent' || level === 'low';
  /* v14.3.0 — 오늘 일진이 내 사주(a)와 상대 사주(b)에 각각 얹히는 기운·십성·일지 관계 */
  const dayA = dayFocusOf(a, today, pair.today?.deltaA || 0);
  const dayB = dayFocusOf(b, today, pair.today?.deltaB || 0);
  /* 상대 온도는 오늘 결론과 말이 부딪히지 않게 조정된 level을 쓴다 */
  dayB.level = level;
  return {
    verdict,
    level,
    dayA,
    dayB,
    state: { line: fmt(st.line, { name: b.name }), tip: st.tip },
    between: {
      head: between.head,
      bonds: `오늘 ${a.name} 쪽은 ${bondA}, ${b.name} 쪽은 ${bondB} — 이렇게 갈려요.`,
      /* 카드에 짧은 키워드 두 개로 바로 보여준다 — 각자 오늘 어떤 자리인지
         (관계별 문구는 pairDaily가 이 키로 다시 쓴다) */
      bondA,
      bondB,
      bondKeyA,
      bondKeyB,
      advice: soft && verdict === 'mixed' ? '오늘은 길게 붙지 말고 짧게 안부만 나눠 보세요.' : between.line,
      avoid: soft ? PD.BETWEEN.caution.avoid : between.avoid,
    },
    talk: {
      topic: pair.today?.topic || '',
      mood: pair.today?.mood || '',
      place: pair.today?.place || '',
      golden,
    },
  };
}

/**
 * 07 실전 처방 — 피할 말 · 건넬 말 · 기분 풀기 · 오늘 어울리는 곳
 */
export function remedyOf(pair, verdict = 'mixed') {
  const { b } = pair;
  const fight = talkOf(pair, 'fight');
  const closer = talkOf(pair, 'closer');
  const date = pair.today?.iljin?.date || '';
  const opener = pick(PD.OPENERS[b.dayElement] || PD.OPENERS.토, `${pair.pairKey}|opener|${date}`);
  const praise = PD.PRAISE[b.godDominant] || PD.PRAISE.비겁;
  return {
    mines: (fight.bans || []).filter(Boolean),
    opener,
    praise: { point: praise.point, say: praise.say },
    place: pair.today?.place || '조용히 오래 앉아 있을 수 있는 곳',
    avoid: (PD.BETWEEN[verdict] || PD.BETWEEN.mixed).avoid,
    action: (closer.cheats || [])[0] || '',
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

/* ── 두 사람에게 맞는 시간대 — 일지 합·충과 비어 있는 기운으로 고른다 ── */
const BRANCH_HOUR_START = (i) => (i * 2 + 23) % 24; /* 자시 23시 시작, 두 시간씩 */
function hourRangeLabel(start, end) {
  const prefix = start < 12 ? '오전' : start < 18 ? '오후' : '밤';
  const to12 = (h) => (h > 12 ? h - 12 : h);
  const a = start === 0 ? 12 : to12(start);
  const b = end === 0 ? 12 : to12(end);
  return `${prefix} ${a}시~${b}시`;
}

/**
 * 골든타임 — 오늘 일진만이 아니라 두 사람 일지·빈 기운까지 보고 시간대를 고른다.
 * 같은 날이라도 쌍이 다르면 시간대가 달라진다.
 */
export function pairGolden(pair, today) {
  const { a, b } = pair;
  const scores = BRANCHES.map((br, i) => {
    let s = 0;
    [a, b].forEach((p) => {
      const rel = branchRelation(br, p.dayBranch);
      s += HARMONY.has(rel) ? 3 : rel === '무관' ? 0 : -2;
    });
    const el = BRANCH_ELEMENT[i];
    if (el === a.lacking) s += 1;
    if (el === b.lacking) s += 1;
    if (today && br === today.branch) s += 1;
    return s;
  });
  let bestIdx = 0;
  let bestVal = -99;
  scores.forEach((s, i) => { if (s > bestVal) { bestVal = s; bestIdx = i; } });
  /* 오늘 피할 시간대 — 두 시간대가 겹치지 않게 제일 안 맞는 자리를 따로 고른다 */
  let worstIdx = (bestIdx + 6) % 12;
  let worstVal = 99;
  scores.forEach((s, i) => {
    if (i === bestIdx) return;
    if (s < worstVal) { worstVal = s; worstIdx = i; }
  });
  const start = BRANCH_HOUR_START(bestIdx);
  const end = (start + 2) % 24;
  const wStart = BRANCH_HOUR_START(worstIdx);
  const wEnd = (wStart + 2) % 24;
  const tone = (v) => (v >= 4 ? 'good' : v >= 1 ? 'ok' : 'low');
  return {
    label: hourRangeLabel(start, end),
    branch: BRANCHES[bestIdx],
    tone: tone(bestVal),
    avoid: hourRangeLabel(wStart, wEnd),
    avoidBranch: BRANCHES[worstIdx],
    avoidTone: tone(worstVal),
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
 * @param {object} today   오늘 일진 — 목록·카드의 점수가 같도록 함께 넘긴다
 */
export function bestPartner(me, people, today = null) {
  if (!me || !people.length) return null;
  const lack = me.lacking || '수';
  const yong = me.yongsin?.element || motherOf(me.dayElement);
  const targets = [...new Set([yong, lack].filter(Boolean))];

  const ranked = people.map((p) => {
    const pair = analyzePair(me, p, today);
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
