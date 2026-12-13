/**
 * 인지기능 8기능 스택 기반 상호작용 엔진
 * 단순 4축 일치 감산 대신, 주기능·부기능·3차·열등기능이 서로 어떤 관계인지로 궁합을 계산한다.
 *  - 같은 재료를 반대 방향으로 쓰면(mirror) 시너지
 *  - 정반대 기능이면(opposite) 초반 마찰, 대신 크게 보완
 *  - 서로의 열등기능을 상대 주기능이 채우면 가점
 */
import { STACKS, FUNC, SLOT_LABEL, RELATION_TEXT, TYPE_PROFILE } from '../content/cognitive.js';

export function stackOf(mbti) {
  const s = String(mbti || '').toUpperCase();
  return STACKS[s] ? [...STACKS[s]] : null;
}

/** 두 기능의 관계: same / mirror / opposite / compete / cross */
export function functionRelation(a, b) {
  if (!FUNC[a] || !FUNC[b]) return 'cross';
  if (a === b) return 'same';
  const fa = FUNC[a];
  const fb = FUNC[b];
  if (fa.axis === fb.axis) return 'mirror'; // Ne·Ni / Se·Si / Te·Ti / Fe·Fi
  if (fa.family !== fb.family) return 'cross'; // 인식 ↔ 판단
  if (fa.attitude === fb.attitude) return 'compete'; // Ne·Se / Ni·Si / Te·Fe / Ti·Fi
  return 'opposite'; // Ne·Si / Ni·Se / Te·Fi / Ti·Fe
}

const WEIGHTS = {
  domDom: { same: 4, mirror: 8, opposite: -6, compete: -4, cross: 2 },
  domAux: { same: 3, mirror: 4, opposite: -3, compete: -2, cross: 1 },
  auxAux: { same: 2, mirror: 3, opposite: -3, compete: -2, cross: 1 },
  domTer: { same: 1, mirror: 2, opposite: -1, compete: -1, cross: 0 },
  infInf: { same: -3, mirror: 2, opposite: -2, compete: -1, cross: 1 },
};

function headlineOf(bonus, rDom, rAux) {
  if (bonus >= 13) return '서로 없는 걸 정확히 채워주는 조합';
  if (rDom === 'mirror' && bonus >= 7) return '같은 재료를 반대 방향으로 쓰는 조합';
  if (rDom === 'mirror' || rAux === 'mirror') return '말이 통하는데 결론이 반대인 조합';
  if (bonus <= -11) return '쓰는 방식이 정면으로 겹치는 조합';
  if (bonus <= -4) return '같은 자리에서 자꾸 부딪히는 조합';
  if (bonus >= 5) return '한쪽이 다른 쪽을 받쳐주는 조합';
  return '겹치는 것과 다른 것이 반반인 조합';
}

/**
 * 두 유형의 8기능 상호작용
 * @returns {{bonus:number, score:number, headline:string, synergy:string[], friction:string[], chips:string[], relDom:string}}
 */
export function functionInteraction(ma, mb, nameA = '나', nameB = '상대') {
  const sa = stackOf(ma);
  const sb = stackOf(mb);
  if (!sa || !sb) return null;
  const [da, aa, ta, ia] = sa;
  const [db, ab, tb, ib] = sb;

  const rDom = functionRelation(da, db);
  const rAux = functionRelation(aa, ab);
  let bonus = WEIGHTS.domDom[rDom] + WEIGHTS.auxAux[rAux];
  bonus += WEIGHTS.domAux[functionRelation(da, ab)] + WEIGHTS.domAux[functionRelation(aa, db)];
  bonus += WEIGHTS.domTer[functionRelation(da, tb)] + WEIGHTS.domTer[functionRelation(aa, tb)];
  bonus += WEIGHTS.infInf[functionRelation(ia, ib)];
  if (aa === db && da === ab) bonus += 3; // 서로 역할을 바꿔 받쳐줌
  if (da === ib) bonus += 3; // 상대가 제일 약한 자리를 내가 자연스럽게 채움
  if (ia === db) bonus += 3; // 내가 제일 약한 자리를 상대가 채움

  const synergy = [];
  const friction = [];

  if (WEIGHTS.domDom[rDom] >= 0) synergy.push(RELATION_TEXT[rDom].synergy);
  else friction.push(RELATION_TEXT[rDom].friction);

  if (ab === da) synergy.push(`${nameA}가 ${FUNC[da].plain} 쪽으로 나가면, ${nameB}가 ${FUNC[ab].plain} 쪽으로 받쳐줌.`);
  else if (aa === db) synergy.push(`${nameB}가 ${FUNC[db].plain} 쪽으로 나가면, ${nameA}가 ${FUNC[aa].plain} 쪽으로 받쳐줌.`);

  if (da === ib || ia === db) synergy.push('한쪽이 제일 약한 자리를 다른 쪽의 제일 센 자리가 정확히 채워줌. 이건 오래 가는 조합의 특징임.');
  if (rAux === 'mirror') synergy.push('속으로 판단할 때 쓰는 재료도 같아서, 한 명이 정리한 걸 다른 한 명이 같은 언어로 받아줌.');

  if (WEIGHTS.auxAux[rAux] < 0) friction.push(`${FUNC[aa].plain} 쪽과 ${FUNC[ab].plain} 쪽이 정반대라, 같은 결정도 이유가 다름. 그래서 한 명이 맞다고 한 걸 다른 한 명이 왜인지부터 따짐.`);
  if (rDom === 'opposite') friction.push(`출발점이 ${FUNC[da].plain} 쪽과 ${FUNC[db].plain} 쪽으로 갈려서, 같은 상황을 다르게 읽음. 설명 없이 결론만 주고받으면 오해가 남음.`);
  if (ia === ib) friction.push(`둘 다 ${FUNC[ia].plain} 쪽이 제일 약해서, 그게 필요한 순간에 아무도 안 나섬.`);
  if (rDom === 'compete') friction.push('먼저 나가려는 쪽이 둘이라 초반에 주도권 싸움이 생김. 역할만 나누면 빨라짐.');

  const score = Math.max(30, Math.min(97, Math.round(66 + bonus * 1.4)));
  const chipTag = bonus >= 7 ? '기능_보완' : bonus <= -5 ? '기능_부딪힘' : '기능_반반';
  const chips = [
    `#${da}_주기능`, `#${aa}_부기능`,
    `#${db}_주기능`, `#${ab}_부기능`,
    `#${chipTag}`,
  ];

  return {
    bonus,
    score,
    relDom: rDom,
    headline: headlineOf(bonus, rDom, rAux),
    synergy: synergy.slice(0, 3),
    friction: friction.slice(0, 3),
    chips,
  };
}

/** 유형의 스택을 근거 칩으로 */
export function stackChips(mbti) {
  const st = stackOf(mbti);
  if (!st) return [];
  return st.map((f, i) => `#${f}_${SLOT_LABEL[i]}`);
}

/** 유형의 실제 작동 방식 (없으면 null) */
export function typeProfileOf(mbti) {
  const s = String(mbti || '').toUpperCase();
  return TYPE_PROFILE[s] || null;
}
