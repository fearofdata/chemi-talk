/**
 * '나' 리포트 조립 — 2단계 점진 해금
 * 1단계(생일만): 사주 100% 기본 리포트 — 타고난 기질·관계 결·오늘 컨디션
 * 2단계(MBTI 추가): 사주(속) × MBTI(겉) 교차 분석 + 실전 행동·갈등·관계 매뉴얼 해금
 * 가중치: 출생시간 반영(4주) 사주 80 : MBTI 20, 생일만(3주) 사주 70 : MBTI 30, MBTI 없으면 사주 100
 */
import { pick } from './scoring.js';
import { normalizeMbti } from './mbti.js';
import { stackOf, stackChips, typeProfileOf } from './functions.js';
import { ELEMENT_CROSS } from '../content/cognitive.js';
import { iljinAffinity, ELEMENT_LABEL } from './saju.js';
import {
  SELF_CHARACTER, SELF_FACT, SELF_INNATE, MBTI_AXIS_LINE,
  SELF_EASY, SELF_TIRING, SELF_FIGHT, SELF_CHEAT,
  SELF_BALANCE, SELF_BALANCE_LABEL,
} from '../content/self.js';

const YANG_OUT = ['갑', '병', '무', '경', '임'];
const WARM_ELEMENT = { 목: true, 화: true, 토: true, 금: false, 수: false };
const FAST_ELEMENT = { 목: true, 화: true, 토: false, 금: false, 수: false };

export const LOCK_TEASERS = {
  core: [
    '에너지 · 말투 · 속도, 3축으로 겉과 속이 얼마나 다른지',
    '내가 밖에서 쓰는 말투와 안에서 굴러가는 마음의 갭',
  ],
  manual: [
    '결정할 때 · 싸울 때 · 감정 표현 · 실행 속도, 실제로 움직이는 방식',
    '상대가 나를 여는 말과 확실히 닫히는 말',
  ],
  pair: [
    '상대가 결정·갈등·감정·속도에서 실제로 움직이는 방식',
    '둘의 작동 방식이 어디서 맞물리고 어디서 부딪히는지',
    '상대를 여는 말과 닫히는 말',
  ],
};

export function selfWeights(me) {
  const mbti = normalizeMbti(me?.mbti);
  if (!mbti) {
    return {
      saju: 100, mbti: 0, mode: 'saju',
      label: me?.timeUnknown ? '생일만 · 사주 100' : '출생시간 반영 · 사주 100',
      badge: '사주 100',
    };
  }
  return me?.timeUnknown
    ? { saju: 70, mbti: 30, mode: '3ju', label: '생일만 반영', badge: '사주 70 : MBTI 30' }
    : { saju: 80, mbti: 20, mode: '4ju', label: '출생시간 반영', badge: '사주 80 : MBTI 20' };
}

export function buildSelfReport(me, today) {
  const stem = me.dayStem || '갑';
  const character = SELF_CHARACTER[stem] || SELF_CHARACTER.갑;
  const mbti = normalizeMbti(me.mbti);
  const profile = typeProfileOf(mbti);
  const stack = stackOf(mbti);
  const seed = `${me.key}|${mbti || 'nombti'}`;
  const weights = selfWeights(me);
  const stage = mbti ? 'full' : 'saju';

  const outward = YANG_OUT.includes(stem);
  const warm = WARM_ELEMENT[me.dayElement] !== false;
  const fast = FAST_ELEMENT[me.dayElement] === true;
  const el = me.dayElement || '목';

  const axisLines = mbti ? [
    MBTI_AXIS_LINE.EI[`${outward ? 'out' : 'in'}_${mbti[0]}`],
    MBTI_AXIS_LINE.TF[`${warm ? 'warm' : 'cool'}_${mbti[2]}`],
    MBTI_AXIS_LINE.JP[`${fast ? 'fast' : 'slow'}_${mbti[3]}`],
  ].filter(Boolean) : [];
  const gaps = axisLines.filter((l) => l.kind === 'gap').length;
  const label = !mbti
    ? '사주 100% 기본 결과'
    : gaps === 0 ? '겉과 속이 같은 쪽' : gaps === 1 ? '한 군데만 어긋나는 쪽' : '겉과 속이 꽤 다른 쪽';

  const delta = today ? iljinAffinity(me, today) : 0;
  const tier = delta >= 4 ? 'good' : delta <= -4 ? 'low' : 'flat';

  const cards = [
    {
      key: 'easy',
      title: '내가 편해하는 사람 결',
      body: pick(SELF_EASY[me.dominant] || SELF_EASY.목, `${seed}|easy`),
    },
    {
      key: 'tiring',
      title: '내가 유독 지치는 유형',
      body: pick(SELF_TIRING[stem] || SELF_TIRING.갑, `${seed}|tiring`),
    },
    {
      key: 'fight',
      title: '싸울 때 내 패턴',
      body: pick(SELF_FIGHT[stem] || SELF_FIGHT.갑, `${seed}|fight`),
    },
    mbti ? {
      key: 'cheat',
      title: '나를 다루는 치트키',
      bullets: [SELF_CHEAT[mbti[0]], SELF_CHEAT[mbti[2]]].filter(Boolean),
    } : {
      key: 'cheat',
      title: '나를 다루는 치트키',
      locked: true,
      body: 'MBTI를 넣으면 나를 여는 말투와 닫히는 말이 같이 나옴.',
    },
  ];

  const manual = mbti && profile ? {
    headline: profile.headline,
    badge: `${mbti} · ${stack[0]}–${stack[1]}`,
    cards: [
      { key: 'decision', title: '결정할 때', outer: profile.decision, inner: ELEMENT_CROSS.decision[el] },
      { key: 'conflict', title: '싸울 때', outer: profile.conflict, inner: ELEMENT_CROSS.conflict[el] },
      { key: 'emotion', title: '감정 표현', outer: profile.emotion, inner: ELEMENT_CROSS.emotion[el] },
      { key: 'speed', title: '실행 속도', outer: profile.speed, inner: ELEMENT_CROSS.speed[el] },
    ],
    attack: {
      approach: profile.approach,
      avoid: profile.avoid,
      letters: [SELF_CHEAT[mbti[0]], SELF_CHEAT[mbti[2]], SELF_CHEAT[mbti[3]]].filter(Boolean),
    },
  } : null;

  return {
    stage,
    name: me.name || '나',
    mbti: mbti || '',
    character: {
      nickname: character.nickname,
      tag: character.tag,
      fact: pick(SELF_FACT[stem] || SELF_FACT.갑, `${seed}|fact`),
    },
    core: {
      label,
      gapCount: gaps,
      innate: SELF_INNATE[stem] || SELF_INNATE.갑,
      axes: axisLines,
      hasMbti: Boolean(mbti),
      headline: profile?.headline || '',
      stack: stack || null,
      locked: LOCK_TEASERS,
    },
    cards,
    manual,
    balance: {
      tier,
      label: SELF_BALANCE_LABEL[tier],
      tip: pick(SELF_BALANCE[tier], `${seed}|balance|${today?.date || ''}`),
    },
    weights,
    chips: [
      `#일간_${stem}${me.dayElement}`,
      `#일지_${me.dayBranch}${me.dayBranchElement}`,
      `#중심_${ELEMENT_LABEL[me.dominant] || me.dominant}`,
      `#부족_${ELEMENT_LABEL[me.lacking] || me.lacking}`,
      mbti ? `#${mbti}` : '#MBTI_미입력',
      ...(stack ? stackChips(mbti) : []),
      weights.mbti ? `#사주${weights.saju}_MBTI${weights.mbti}` : '#사주100',
    ],
  };
}
