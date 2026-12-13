/**
 * '내 사주' 헤더 조립 — 내 별명·타고난 결·오늘 컨디션
 * 사주 100%. MBTI 입력은 받지 않는다.
 */
import { pick } from './scoring.js';
import { ELEMENT_LABEL } from './saju.js';
import { todayScore } from './todayFortune.js';
import { SELF_CHARACTER, SELF_FACT, SELF_INNATE, SELF_BALANCE, SELF_BALANCE_LABEL } from '../content/self.js';

export function buildSelfReport(me, today) {
  const stem = me.dayStem || '갑';
  const character = SELF_CHARACTER[stem] || SELF_CHARACTER.갑;
  const seed = `${me.key}|self`;
  const tier = today ? todayScore(me, today).tier : 'flat';

  return {
    name: me.name || '나',
    character: {
      nickname: character.nickname,
      tag: character.tag,
      fact: pick(SELF_FACT[stem] || SELF_FACT.갑, `${seed}|fact`),
    },
    innate: SELF_INNATE[stem] || SELF_INNATE.갑,
    balance: {
      tier,
      label: SELF_BALANCE_LABEL[tier],
      tip: pick(SELF_BALANCE[tier], `${seed}|balance|${today?.date || ''}`),
    },
    chips: [
      `#일간_${stem}${me.dayElement}`,
      `#일지_${me.dayBranch}${me.dayBranchElement}`,
      `#중심_${ELEMENT_LABEL[me.dominant] || me.dominant}`,
      `#부족_${ELEMENT_LABEL[me.lacking] || me.lacking}`,
    ].filter(Boolean),
  };
}
