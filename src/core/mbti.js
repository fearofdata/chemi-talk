/** MBTI 축 해석 — 사주가 정한 뼈대 위에서 '실제 작동 방식'을 얹는 겉 레이어 */
export const AXES = [
  { key: 'EI', letters: ['E', 'I'], name: '에너지', diff: '충전 방식이 다름' },
  { key: 'NS', letters: ['N', 'S'], name: '관심사', diff: '관심사의 방향이 다름' },
  { key: 'TF', letters: ['T', 'F'], name: '말투', diff: '말투의 온도가 다름' },
  { key: 'JP', letters: ['J', 'P'], name: '속도', diff: '하루를 굴리는 속도가 다름' },
];

export function normalizeMbti(v) {
  const s = String(v || '').toUpperCase().replace(/[^A-Z]/g, '');
  return /^[EI][NS][TF][JP]$/.test(s) ? s : null;
}

/** MBTI가 없으면 null — 기본값으로 다른 유형을 가정하지 않는다 */
export function mbtiInfo(mbti) {
  const s = normalizeMbti(mbti);
  if (!s) return null;
  return {
    mbti: s,
    E: s[0] === 'E',
    N: s[1] === 'N',
    T: s[2] === 'T',
    J: s[3] === 'J',
    stack: null,
  };
}

export const MBTI_UNKNOWN_LABEL = 'MBTI 미입력';

export function mbtiLabel(v) {
  return normalizeMbti(v) || MBTI_UNKNOWN_LABEL;
}

/** 두 사람의 축 차이 */
export function axisDiffs(a, b) {
  return AXES.map((ax, i) => ({
    ...ax,
    a: a[i],
    b: b[i],
    same: a[i] === b[i],
  }));
}

/**
 * 톤 키 — 대사 번역에 쓰는 6가지 결
 * same: 네 축 다 같음 / alien: 3축 이상 다름 / interpreter: T·F 다름 / speed: J·P 다름
 * battery: E·I 다름 / interest: N·S 다름
 */
export function toneKeyOf(ma, mb) {
  const d = axisDiffs(ma, mb);
  const diffCount = d.filter((x) => !x.same).length;
  if (diffCount === 0) return 'same';
  if (diffCount >= 3) return 'alien';
  if (!d[2].same && !d[3].same) return 'alien';
  if (!d[2].same) return 'interpreter';
  if (!d[3].same) return 'speed';
  if (!d[0].same) return 'battery';
  if (!d[1].same) return 'interest';
  return 'same';
}

export const TONE_LABEL = {
  same: '말투까지 똑같음',
  alien: '사는 행성이 다름',
  interpreter: '말투 통역 필요',
  speed: '속도가 다름',
  battery: '충전 방식이 다름',
  interest: '관심사가 다름',
};
