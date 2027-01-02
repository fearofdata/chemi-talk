/**
 * 사주 해독기 — 한자 8글자를 자연 이미지와 일상 말로 풀어 주는 해독표 (v18.3.0)
 * 1안 · 밝은 벤토 해독기 (reports/chemi-talk-myeongri-decoder-mockups/1_decoder_light.png)
 *
 *  · 천간 10 · 지지 12 해독표: 자연 이미지(아이콘) · 한자 · 한 글자 뜻(core) · 일상 말(mean)
 *  · 오행 순환 해독: 엔진이 센 다섯 기운 개수 → 가장 많은 기운 · 0인 기운 · 가장 강한 생(키움) 연결
 *  · 핵심 관계 해독: 합(合)·충(沖)·형(刑)·해(害)·파(破) 한자 번역 · 색 · 한 줄 뜻
 *  · 내 배터리 잔량: 신강(身强) / 신약(身弱) / 중화(中和) · 내 편(나를 돕는 기운) 글자 수
 * 모든 숫자·글자·관계는 사주 엔진 계산값만 받아 만든다 (고정 더미 0).
 */

/* ── ① 내 8글자 해독표 ─────────────────────────────────────
   core = 날(나) 자리에 왔을 때의 한 글자 이름, mean = 다른 자리에서 읽는 일상 말 */
export const STEM_DECODE = {
  갑: { icon: '🌳', hanja: '甲', core: '큰나무', mean: '큰 나무' },
  을: { icon: '🌿', hanja: '乙', core: '덩굴', mean: '유연한 풀' },
  병: { icon: '☀️', hanja: '丙', core: '태양', mean: '태양·열정' },
  정: { icon: '🕯️', hanja: '丁', core: '촛불', mean: '작은 불' },
  무: { icon: '⛰️', hanja: '戊', core: '큰산', mean: '우뚝한 산' },
  기: { icon: '🌾', hanja: '己', core: '텃밭', mean: '기름진 밭' },
  경: { icon: '🪨', hanja: '庚', core: '바위', mean: '단단한 바위' },
  신: { icon: '🗡️', hanja: '辛', core: '칼', mean: '벼린 칼' },
  임: { icon: '🌊', hanja: '壬', core: '바다', mean: '큰 바다' },
  계: { icon: '🌧️', hanja: '癸', core: '이슬비', mean: '조용한 비' },
};

export const BRANCH_DECODE = {
  자: { icon: '🐭', hanja: '子', mean: '한밤·물' },
  축: { icon: '🐮', hanja: '丑', mean: '겨울 흙' },
  인: { icon: '🐯', hanja: '寅', mean: '새벽·나무' },
  묘: { icon: '🐇', hanja: '卯', mean: '봄·토끼' },
  진: { icon: '🐉', hanja: '辰', mean: '봄비·용' },
  사: { icon: '🐍', hanja: '巳', mean: '불의 뱀' },
  오: { icon: '🐎', hanja: '午', mean: '한낮·질주' },
  미: { icon: '🐑', hanja: '未', mean: '여름·양' },
  신: { icon: '🐵', hanja: '申', mean: '가을 쇠' },
  유: { icon: '💎', hanja: '酉', mean: '보석·칼' },
  술: { icon: '🐕', hanja: '戌', mean: '가을 흙' },
  해: { icon: '🐗', hanja: '亥', mean: '겨울 바다' },
};

const NO_DECODE = { icon: '✨', hanja: '', core: '', mean: '' };

/** 천간 한 글자 → { icon, hanja, core, mean } · isDay면 내 중심 글자라 `나·촛불` 처럼 읽는다 */
export function stemDecode(stem, isDay = false) {
  const d = STEM_DECODE[stem] || NO_DECODE;
  return { icon: d.icon, hanja: d.hanja, core: d.core, mean: isDay && d.core ? `나·${d.core}` : d.mean };
}
/** 지지 한 글자 → { icon, hanja, mean } */
export function branchDecode(branch) {
  const d = BRANCH_DECODE[branch] || NO_DECODE;
  return { icon: d.icon, hanja: d.hanja, mean: d.mean };
}

/* ── ② 오행 순환 ─────────────────────────────────────────── */
export const EL_ORDER = ['목', '화', '토', '금', '수'];
export const EL_NAME = { 목: '나무', 화: '불', 토: '흙', 금: '쇠', 수: '물' };
/** 충 설명에 쓰는 계절 자연 이미지 (예: 가을 쇠와 봄 나무) */
export const EL_NATURE = { 목: '봄 나무', 화: '한낮의 불', 토: '마른 흙', 금: '가을 쇠', 수: '겨울 물' };
/** 생(키움) 순환: 나무 → 불 → 흙 → 쇠 → 물 → 나무 */
export const EL_MAKES = { 목: '화', 화: '토', 토: '금', 금: '수', 수: '목' };
/** 나를 낳아 주는 기운(나를 돕는 쪽): 불 ← 나무 */
export const EL_MAKES_ME = { 목: '수', 화: '목', 토: '화', 금: '토', 수: '금' };

/** 0으로 비어 있을 때의 한 줄 — 무엇을 맡은 기운이 비었고 그래서 어떻게 되는지 */
const MISSING_LINE = {
  목: '새로 시작하는 기둥인 나무(0)가 비어 있어, 이미 있는 것에 머물기 쉬워요.',
  화: '기운을 밖으로 드러내는 불(0)이 비어 있어, 속마음을 말로 꺼내기 어려워요.',
  토: '중간에서 중심을 잡는 흙(0)이 비어 있어, 마음이 한쪽으로 쏠리기 쉬워요.',
  금: '끝을 정리하는 쇠(0)가 비어 있어, 마무리가 느슨해지기 쉬워요.',
  수: '브레이크 역할인 물(0)이 비어 있어 가속 페달만 밟기 쉬워요.',
};

/** 받침 유무로 조사 고르기 (예: 사 → 와/가, 유 → 와/가, 쇠 → 와/가, 불 → 과/이) */
function batchimOf(word) {
  const s = String(word || '').trim();
  if (!s) return false;
  const c = s.charCodeAt(s.length - 1);
  if (c < 0xac00 || c > 0xd7a3) return false;
  return (c - 0xac00) % 28 !== 0;
}
function josaOf(word) {
  const b = batchimOf(word);
  return { subj: b ? '이' : '가', obj: b ? '을' : '를', and: b ? '과' : '와', topic: b ? '은' : '는' };
}

/**
 * 다섯 기운 개수 → 오행 순환 해독 (값은 전부 엔진의 elementCount)
 * @param {Record<string, number>} elementCount { 목, 화, 토, 금, 수 }
 * @param {{ preferEl?: string }} opts preferEl = 엔진이 고른 가장 부족한 기운(weak.e)
 */
export function elementCycleDecode(elementCount = {}, opts = {}) {
  const counts = {};
  EL_ORDER.forEach((e) => { counts[e] = Number(elementCount?.[e]) || 0; });
  const total = EL_ORDER.reduce((acc, e) => acc + counts[e], 0);
  const max = Math.max(...EL_ORDER.map((e) => counts[e]));
  const min = Math.min(...EL_ORDER.map((e) => counts[e]));
  const dominant = max > 0 ? EL_ORDER.filter((e) => counts[e] === max) : [];
  const zero = EL_ORDER.filter((e) => counts[e] === 0);
  const minEls = EL_ORDER.filter((e) => counts[e] === min);

  /* 가장 강한 활성 생(키움) 연결 — 준 쪽·받는 쪽 모두 1개 이상일 때만 */
  let link = null;
  EL_ORDER.forEach((from, idx) => {
    const to = EL_MAKES[from];
    if (counts[from] > 0 && counts[to] > 0) {
      const cand = { from, to, n1: counts[from], n2: counts[to], score: counts[from] + counts[to], idx };
      if (!link || cand.score > link.score
        || (cand.score === link.score && (cand.n2 > link.n2 || (cand.n2 === link.n2 && cand.n1 > link.n1)))) {
        link = cand;
      }
    }
  });

  /* 제목 한 줄 — 가장 강한 키움 연결 또는 가장 많은 기운을 앞세운다 */
  let headline = '';
  if (link) {
    const A = `${EL_NAME[link.from]}(${link.n1})`;
    const B = `${EL_NAME[link.to]}(${link.n2})`;
    if (dominant.includes(link.to) || dominant.includes(link.from)) {
      headline = `${A}${josaOf(EL_NAME[link.from]).subj} ${B}${josaOf(EL_NAME[link.to]).obj} 계속 키우는 구조`;
    } else {
      const d0 = dominant[0];
      headline = `${A}${josaOf(EL_NAME[link.from]).subj} ${B}${josaOf(EL_NAME[link.to]).obj} 키우고, ${EL_NAME[d0]}(${max})${josaOf(EL_NAME[d0]).subj} 가장 많아요`;
    }
  } else if (dominant.length > 1) {
    headline = `${dominant.map((e) => `${EL_NAME[e]}(${max})`).join(' · ')}로 갈라진 구조`;
  } else {
    const d0 = dominant[0] || EL_ORDER[0];
    headline = `${EL_NAME[d0]}(${counts[d0]})${josaOf(EL_NAME[d0]).topic} 홀로 모여 있는 구조`;
  }

  /* 한 줄 풀이 — 비어 있는 기운(없으면 가장 적은 기운)이 무엇을 맡았고 그래서 어떻게 되는지 */
  const prefer = EL_ORDER.includes(opts.preferEl) ? opts.preferEl : '';
  let takeaway = '';
  if (zero.length) {
    const pick = zero.includes(prefer) ? prefer : zero[0];
    takeaway = MISSING_LINE[pick];
  } else {
    const pick = minEls.includes(prefer) ? prefer : minEls[0];
    takeaway = `다섯 기운이 모두 있어요. 제일 적은 ${EL_NAME[pick]}(${counts[pick]})만 조금 채우면 균형이 맞아요.`;
  }

  return {
    counts,
    total,
    max,
    min,
    dominant,
    zero,
    minEls,
    link,
    headline,
    takeaway,
    list: EL_ORDER.map((e) => ({ e, name: EL_NAME[e], n: counts[e], dominant: dominant.includes(e), zero: counts[e] === 0 })),
  };
}

/* ── ③ 핵심 관계 (한자 번역) ─────────────────────────────── */
/** 관계 종류 → 한자·한글·색(톤)·기호·한 줄 제목. 합 계열은 모두 合 합, 충은 沖 충, 형·해·파는 刑·害·破 */
export const REL_STYLE = {
  육합: { hanja: '合', ko: '합', tone: 'ok', join: '+', title: '자석처럼 붙음' },
  반합: { hanja: '合', ko: '합', tone: 'ok', join: '+', title: '자석처럼 붙음' },
  합: { hanja: '合', ko: '합', tone: 'ok', join: '+', title: '자석처럼 붙음' },
  삼합: { hanja: '合', ko: '합', tone: 'ok', join: '+', title: '자석처럼 붙음' },
  충: { hanja: '沖', ko: '충', tone: 'warn', join: '×', title: '정면 충돌' },
  형: { hanja: '刑', ko: '형', tone: 'mid', join: '×', title: '서로 예민해짐' },
  해: { hanja: '害', ko: '해', tone: 'mid', join: '/', title: '타이밍 어긋남' },
  파: { hanja: '破', ko: '파', tone: 'mid', join: '/', title: '은근히 걸림' },
};

/**
 * 관계 한 건 해독 — a/b = { glyph(한글 글자), icon(자연 이미지), el(오행) }
 * 예: 반합 사(🐍)+유(💎) → 合 합 · `사(🐍) + 유(💎) = 자석처럼 붙음`
 * 풀이는 카드마다 한 문장으로 쓴다 — 같은 관계가 두 번 나와도 문장이 겹치지 않고, 기둥 태그까지 한 문장에 붙는다.
 */
export function relationDecode(type, a = {}, b = {}) {
  const st = REL_STYLE[type];
  if (!st) return null;
  const gA = a.glyph || '';
  const gB = b.glyph || '';
  const symA = `${gA}(${a.icon || ''})`;
  const symB = `${gB}(${b.icon || ''})`;
  const jA = josaOf(gA);
  const jB = josaOf(gB);
  let desc = '';
  if (st.tone === 'ok') {
    desc = `${symA}${jA.and} ${symB}${jB.subj} 만나 같은 방향으로 뭉쳐요 — 목표를 정하면 실행력이 확 커지는 힘.`;
  } else if (type === '충') {
    const nA = EL_NATURE[a.el] || gA;
    const nB = EL_NATURE[b.el] || gB;
    desc = `${nA}(${gA})${josaOf(nA).and} ${nB}(${gB})${josaOf(nB).subj} 부딪히는 사이 — 이동·이직·환경 변화가 잦고 에너지가 크게 움직여요.`;
  } else if (type === '형') {
    desc = `${symA}${jA.and} ${symB}${jB.subj} 가까워질수록 서로 예민해지기 쉬워요 — 기대가 어긋나면 그 자리에서 말로 풀어 주세요.`;
  } else if (type === '해') {
    desc = `${symA}${jA.and} ${symB}${jB.topic} 대놓고 싸우진 않지만 기대가 빗나가기 쉬운 조합 — 가까운 사일수록 말을 한 번 더 가다듬으면 좋아요.`;
  } else {
    desc = `${symA}${jA.and} ${symB}${jB.subj} 은근히 걸려 작은 오해가 쌓이기 쉬워요 — 큰일보다 사소한 약속을 챙기면 오래 가요.`;
  }
  return { ...st, desc, headline: `${symA} ${st.join} ${symB} = ${st.title}` };
}

/* ── ④ 신강·신약 = 내 배터리 잔량 ────────────────────────── */
const STRENGTH_HEAD = { strong: '신강(身强)', weak: '신약(身弱)', neutral: '중화(中和)' };
const STRENGTH_TYPE = { strong: '주도형', weak: '유연형', neutral: '균형형' };

/**
 * 강약 → 내 배터리 잔량 막대
 *  · 내 편 = 날 기운을 낳아 주는 기운 + 같은 기운 글자 수 (예: 불이면 나무+불)
 *  · 힘 쓰는 편 = 나머지 세 기운 글자 수
 */
export function strengthMeterDecode(strength = {}, elementCount = {}, dayElement = '목') {
  const key = ['strong', 'weak', 'neutral'].includes(strength.key) ? strength.key : 'neutral';
  const raw = strength.score != null && Number.isFinite(Number(strength.score)) ? Number(strength.score) : Number(strength.innerPct);
  const score = Math.max(0, Math.min(100, Math.round(Number.isFinite(raw) ? raw : 50)));
  const el = EL_ORDER.includes(dayElement) ? dayElement : '목';
  const helpEls = [EL_MAKES_ME[el], el];
  const drainEls = EL_ORDER.filter((e) => !helpEls.includes(e));
  const c = (e) => Number(elementCount?.[e]) || 0;
  const helpN = helpEls.reduce((acc, e) => acc + c(e), 0);
  const drainN = drainEls.reduce((acc, e) => acc + c(e), 0);
  const total = helpN + drainN || 1;
  const helpPct = Math.round((helpN / total) * 1000) / 10;
  const drainPct = Math.round((drainN / total) * 1000) / 10;
  const drainNamed = drainEls.filter((e) => c(e) > 0);
  return {
    key,
    head: STRENGTH_HEAD[key],
    type: STRENGTH_TYPE[key],
    score,
    helpEls,
    drainEls,
    helpN,
    drainN,
    helpPct,
    drainPct,
    heading: `④ ${STRENGTH_HEAD[key]} = 내 배터리 잔량`,
    badge: `${STRENGTH_TYPE[key]} ${score}`,
    helpLabel: `내 편(${helpEls.map((e) => EL_NAME[e]).join('+')}) ${helpN}글자 · 충전`,
    drainLabel: drainNamed.length
      ? `힘 쓰는 편(${drainNamed.map((e) => EL_NAME[e]).join('+')}) ${drainN}`
      : `힘 쓰는 편 ${drainN}`,
  };
}
