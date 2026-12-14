/**
 * 웰빙 조립 — 내 체질(채워야 하는 기운) + 오늘 일진(들어온 기운)을 겹쳐 '오늘' 탭의 몸 챙기기 섹션을 만든다.
 * 날짜마다 일진이 바뀌므로 식단·활동·컨디션 문장도 매일 달라진다.
 */
import { ELEMENT_LABEL, GENERATES, CONTROLS } from './saju.js';
import { ELEMENT_COLOR, ELEMENT_SOFT } from '../content/sajuReport.js';
import {
  WELL_ELEMENT, WELL_STRENGTH, WELL_MEAL_PLAN,
  DAILY_ELEMENT, DAILY_BRANCH, DAILY_RELATION, DAILY_TIER,
} from '../content/wellbeing.js';
import { todayScore } from './todayFortune.js';

/** 오늘 기운과 내 중심 기운이 만나는 방식 — 오늘 탭과 같은 다섯 갈래 */
export function relationKeyOf(todayEl, myEl) {
  if (!todayEl || !myEl) return 'same';
  if (todayEl === myEl) return 'same';
  if (GENERATES[todayEl] === myEl) return 'in';
  if (GENERATES[myEl] === todayEl) return 'out';
  if (CONTROLS[todayEl] === myEl) return 'press';
  if (CONTROLS[myEl] === todayEl) return 'push';
  return 'same';
}

/**
 * @param {object} me    내 원국(computeSaju)
 * @param {object} adv   심화 값(computeAdvanced)
 * @param {object} iljin 오늘 일진(computeTodayIljin) — 없으면 체질만으로 계산
 * @param {Date}   date  기준 날짜
 */
export function buildWellbeing(me, adv, iljin = null, date = new Date()) {
  if (!me) return null;
  const lack = me.lacking || '수';
  const yong = adv && adv.ok ? adv.yongsin.element : '';
  const target = yong || lack;
  const info = WELL_ELEMENT[target] || WELL_ELEMENT.수;
  const strengthKey = adv && adv.ok ? adv.strength : 'neutral';
  const strength = WELL_STRENGTH[strengthKey] || WELL_STRENGTH.neutral;

  const todayEl = iljin ? iljin.stemElement : '';
  const branchEl = iljin ? iljin.branchElement : '';
  const dEl = DAILY_ELEMENT[todayEl] || null;
  const dBranch = DAILY_BRANCH[branchEl] || null;
  const relKey = relationKeyOf(todayEl, me.dayElement);
  const rel = DAILY_RELATION[relKey] || DAILY_RELATION.same;
  const tier = iljin ? todayScore(me, iljin).tier : 'flat';
  const dt = DAILY_TIER[tier] || DAILY_TIER.flat;

  /* 오늘의 한 접시는 뒤 글자 기운에 따라 아침·점심·저녁 중 한 끼에 붙는다 */
  const SLOT = { 목: 0, 화: 1, 토: 1, 금: 2, 수: 0 };
  const slotIdx = SLOT[branchEl] ?? 1;
  const meals = Object.entries(WELL_MEAL_PLAN).map(([when, table], i) => {
    const base = table[target] || '';
    const extra = i === slotIdx && dEl ? [dEl.dish, dBranch ? dBranch.dish : ''].filter(Boolean).join(' + ') : '';
    return { when, menu: extra ? `${base} + ${extra}` : base, base, extra };
  });

  const avoid = dEl ? [dEl.avoid, ...info.avoid.slice(0, 1)] : info.avoid.slice(0, 2);
  const activity = dEl
    ? [dEl.activity, dBranch ? dBranch.activity : '', info.hobby[0]].filter(Boolean)
    : info.hobby;
  const sleep = dEl ? `${info.sleep} ${dt.sleep}` : info.sleep;
  const conditionLine = dEl
    ? `${dt.line} ${dBranch ? dBranch.line : ''}`
    : dt.line;

  return {
    element: target,
    label: ELEMENT_LABEL[target] || target,
    color: ELEMENT_COLOR[target],
    soft: ELEMENT_SOFT[target],
    from: yong ? 'yongsin' : 'lack',
    body: info.body,
    meals,
    eat: info.eat,
    avoid,
    activity,
    hobby: info.hobby,
    sleep,
    workout: info.workout,
    rhythm: info.rhythm,
    strength: {
      key: strengthKey,
      label: strength.label,
      line: strength.line,
    },
    today: {
      date: iljin ? iljin.date : '',
      dateLabel: `${date.getMonth() + 1}월 ${date.getDate()}일`,
      element: todayEl,
      label: dEl ? `${dEl.name} 기운` : '',
      line: dEl ? dEl.line : '',
      branchElement: branchEl,
      branchLabel: branchEl ? `${ELEMENT_LABEL[branchEl]} 기운` : '',
      branchLine: dBranch ? dBranch.line : '',
      relation: { key: relKey, label: rel.label, line: rel.line },
      tier,
      condition: { label: dt.label, line: conditionLine },
      dish: dEl ? dEl.dish : '',
      avoid: dEl ? dEl.avoid : '',
      activity: dEl ? dEl.activity : '',
      header: `${ELEMENT_LABEL[target]} 체질 + 오늘 ${dEl ? dEl.name : ''} 기운`,
    },
  };
}
