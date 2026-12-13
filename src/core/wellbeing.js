/**
 * 웰빙 탭 조립 — 오행 균형 + 신강/신약 → 오행 체질 리포트
 * 채울 기운 = 용신(있으면) → 없으면 가장 부족한 오행
 */
import { ELEMENT_LABEL } from './saju.js';
import { ELEMENT_COLOR, ELEMENT_SOFT } from '../content/sajuReport.js';
import { WELL_ELEMENT, WELL_STRENGTH, WELL_MEAL_PLAN } from '../content/wellbeing.js';

export function buildWellbeing(me, adv) {
  if (!me) return null;
  const lack = me.lacking || '수';
  const yong = adv?.ok ? adv.yongsin.element : '';
  const target = yong || lack;
  const info = WELL_ELEMENT[target] || WELL_ELEMENT.수;
  const strengthKey = adv?.ok ? adv.strength : (me.dayStem ? 'neutral' : 'neutral');
  const strength = WELL_STRENGTH[strengthKey] || WELL_STRENGTH.neutral;

  const meals = Object.entries(WELL_MEAL_PLAN).map(([when, table]) => ({
    when,
    menu: table[target] || '',
  }));

  return {
    element: target,
    label: ELEMENT_LABEL[target],
    color: ELEMENT_COLOR[target],
    soft: ELEMENT_SOFT[target],
    from: yong ? 'yongsin' : 'lack',
    body: info.body,
    meals,
    eat: info.eat,
    avoid: info.avoid,
    hobby: info.hobby,
    sleep: info.sleep,
    workout: info.workout,
    rhythm: info.rhythm,
    strength: {
      key: strengthKey,
      label: strength.label,
      line: strength.line,
    },
  };
}
