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

import { tenGod, GOD_PLAIN } from '../core/saju.js';
import { DAY_STEM_SELF } from './tenGods.js';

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

/* ══════════════════════════════════════════════════════════════════════════
   v18.4.0 — 8글자 명리 해독 시트 (칸 클릭 → 명리 1장 해독) + 4기둥 한눈 요약
   · 8칸(4기둥 × 천간·지지) 모두 탭 가능 → 바텀 시트에서 8칸을 연달아 본다
   · 시트 4단: ① 이 자리의 의미 · ② 글자 원형 · ③ 나(일간)와의 관계 — 십성(十星) · ④ 이 자리에 놓였을 때의 해석
   · 모든 값은 엔진(sd.pillars · sd.stem)과 표준 명리 표(오행·음양·본기·십성)로만 계산한다 (하드코딩 0)
   ══════════════════════════════════════════════════════════════════════════ */

/* ── 글자 원형: 오행 · 음양 · 중심 글자(지지 본기) · 자연 이미지 · 일상 뜻풀이 ── */
export const STEM_META = {
  갑: { el: '목', yy: '양', nature: '하늘로 곧게 뻗는 큰 나무', trait: '앞장서서 새 길을 여는 기운이에요.', desc: '곧게 뻗어 올라가는 큰 나무예요. 구부리기보다 정면으로 밀고 나가는 힘이 있어요.' },
  을: { el: '목', yy: '음', nature: '바람에 휘어도 안 끊기는 덩굴', trait: '부드럽게 휘어 결국 위로 올라가는 기운이에요.', desc: '유연한 덩굴과 풀이에요. 어디에든 붙어 올라가고, 잘 꺾이지 않아요.' },
  병: { el: '화', yy: '양', nature: '하늘 높이 빛나는 태양', trait: '숨김없이 환하게 드러내는 기운이에요.', desc: '한낮의 태양처럼 환하게 비추는 기운이에요. 생각과 감정이 얼굴에 그대로 드러나요.' },
  정: { el: '화', yy: '음', nature: '가까운 곳을 밝히는 촛불', trait: '곁을 조용히 데우는 기운이에요.', desc: '작지만 오래 타는 촛불이에요. 멀리 퍼지기보다 가까운 사람의 마음을 데워요.' },
  무: { el: '토', yy: '양', nature: '자리를 굳게 지키는 큰 산', trait: '흔들리지 않고 중심을 지키는 기운이에요.', desc: '큰 산처럼 묵직하게 자리를 지켜요. 쉽게 움직이지 않고, 사람들이 기대어 쉬는 곳이 돼요.' },
  기: { el: '토', yy: '음', nature: '씨를 품어 싹을 틔우는 텃밭', trait: '품고 가꿔 키워내는 기운이에요.', desc: '기름진 텃밭처럼 내 앞의 사람과 일을 자라게 해요. 조용히 챙기고 뒤에서 받쳐 줘요.' },
  경: { el: '금', yy: '양', nature: '칼을 벼리는 단단한 바위', trait: '한번 정하면 끝까지 밀어붙이는 기운이에요.', desc: '단단한 바위와 쇠예요. 옳고 그름을 가리는 선이 분명하고, 쉽게 물러서지 않아요.' },
  신: { el: '금', yy: '음', nature: '끝을 반듯하게 다듬는 칼', trait: '섬세하게 다듬어 마무리하는 기운이에요.', desc: '날이 반듯하게 선 칼이에요. 정확하고 깔끔해서, 어설픈 것을 못 견뎌요.' },
  임: { el: '수', yy: '양', nature: '넓게 품었다 크게 움직이는 바다', trait: '크게 받아들이고 밀고 나가는 기운이에요.', desc: '큰 바다처럼 폭이 넓어요. 작은 일에 흔들리지 않고 큰 그림을 봐요.' },
  계: { el: '수', yy: '음', nature: '조용히 스며드는 이슬비', trait: '보이지 않게 스며들어 자리를 만드는 기운이에요.', desc: '이슬비처럼 소리 없이 스며들어요. 눈에 덜 띄지만, 시간이 지나면 빠져나가기 아쉬운 사람이 돼요.' },
};

/* 지지: 본기(중심 글자)는 표준 명리 표 그대로 — 자계 축기 인갑 묘을 진무 사병 오정 미기 신경 유신 술무 해임 */
export const BRANCH_META = {
  자: { el: '수', yy: '양', main: '계', nature: '한밤중의 찬 물', trait: '조용히 속을 채우며 때를 기다리는 기운이에요.', desc: '하루가 끝나는 한밤의 물이에요. 겉으로 떠들지 않고, 마음속에서 생각을 조용히 키워요.' },
  축: { el: '토', yy: '음', main: '기', nature: '얼어붙은 겨울 흙', trait: '참고 견디다 봄에 힘을 내는 저장고예요.', desc: '겨울의 얼어붙은 흙이에요. 겉은 꽁꽁 굳어 보여도 속에 씨앗을 품고 봄을 기다려요.' },
  인: { el: '목', yy: '양', main: '갑', nature: '새벽에 싹트는 나무', trait: '새 시작을 힘차게 밀고 나가는 기운이에요.', desc: '해 뜨기 직전, 막 싹을 밀어 올리는 나무예요. 앞에 있는 것을 향해 힘차게 뻗어 나가요.' },
  묘: { el: '목', yy: '음', main: '을', nature: '봄볕의 부드러운 풀', trait: '부드럽게 자라며 주변을 편하게 하는 기운이에요.', desc: '봄바람에 흔들리는 풀과 토끼의 기운이에요. 여리고 부드럽지만, 봄처럼 싹을 키우는 힘이 있어요.' },
  진: { el: '토', yy: '양', main: '무', nature: '봄비 머금은 젖은 흙', trait: '변화를 품고 크게 도약하는 기운이에요.', desc: '봄비를 머금은 젖은 흙이에요. 용처럼 구름을 만나 크게 변신하는 힘을 숨기고 있어요.' },
  사: { el: '화', yy: '음', main: '병', nature: '한낮으로 넘어가는 뜨거운 불', trait: '속에 열을 품고 밖으로 뻗는 기운이에요.', desc: '한낮으로 넘어가는 뜨거운 불이에요. 겉은 차분해도 속에 열이 높아, 한번 꽂히면 끝까지 가요.' },
  오: { el: '화', yy: '양', main: '정', nature: '한여름 정오의 볕', trait: '가장 밝게 질주하는 기운이에요.', desc: '해가 가장 높이 뜬 한여름의 볕이에요. 멈추지 않고 달리고, 주변까지 환하게 데워요.' },
  미: { el: '토', yy: '음', main: '기', nature: '여름 끝의 부드러운 흙', trait: '익어 가는 것을 차분히 챙기는 기운이에요.', desc: '여름의 열기를 머금은 부드러운 흙이에요. 익어 가는 것들을 차분하게 살펴 챙겨요.' },
  신: { el: '금', yy: '양', main: '경', nature: '가을 서리의 단단한 쇠', trait: '재빨리 판단하고 거두어들이는 기운이에요.', desc: '가을 서리가 내린 단단한 쇠예요. 눈치가 빠르고, 때가 되면 재빨리 거두어들여요.' },
  유: { el: '금', yy: '음', main: '신', nature: '가을 저녁의 보석과 칼', trait: '반듯하고 예리하게 마무리하는 기운이에요.', desc: '잘 벼린 칼과 보석이에요. 멋을 알고 정확해서, 어설픈 것을 싫어하고 끝을 깔끔하게 맺어요.' },
  술: { el: '토', yy: '양', main: '무', nature: '가을 끝의 마른 흙', trait: '한번 내 편은 끝까지 지키는 기운이에요.', desc: '가을이 끝난 마른 흙이에요. 한번 내 편이라고 하면 끝까지 지키고, 경계도 늦추지 않아요.' },
  해: { el: '수', yy: '음', main: '임', nature: '겨울의 깊은 바다', trait: '넓게 품고 다음 시작을 준비하는 기운이에요.', desc: '겨울의 깊은 바다예요. 다 담아 품으며 다음 해 봄을 준비해요.' },
};

/* ── 기둥 위치: 이름 · 별칭 · 담당 영역 ── */
export const PILLAR_MEANING = {
  year: {
    key: 'year', name: '해·배경', alias: '연주', short: '해', hub: '어릴 때·배경', role: '어릴 때 · 타고난 무대', digest: '어릴 때의 바탕',
    line: '해·배경은 태어나서 사회에 나오기 전까지의 자리예요. 집안 분위기와 어릴 때 자란 환경, 처음 만난 사람에게 비치는 첫인상이 담겨요.',
  },
  month: {
    key: 'month', name: '달·일', alias: '월주', short: '달', hub: '사회·일', role: '사회 · 커리어', digest: '사회에서 쓰는 힘',
    line: '달·일은 사회에 나온 뒤의 자리예요. 어떤 일에서 힘이 나고, 사회에서 내가 맡는 역할이 여기서 보여요.',
  },
  day: {
    key: 'day', name: '날·나', alias: '일주', short: '날', hub: '진짜 나', role: '진짜 나 · 배우자 자리', digest: '진짜 나',
    line: '날·나는 사주의 기준이 되는 자리예요. 천간은 나 자신, 지지는 배우자 자리이자 내 속마음을 말해요.',
  },
  hour: {
    key: 'hour', name: '때·말년', alias: '시주', short: '때', hub: '말년·결실', role: '후반전 무기 · 결실', digest: '말년에 꺼내 쓸 힘',
    line: '때·말년은 혼자 있을 때와 후반전에 드러나는 자리예요. 사람들이 모르는 내 진짜 모습과 결실이 담겨요.',
  },
};
export const PILLAR_ORDER = ['year', 'month', 'day', 'hour'];
/* 8칸(매트릭스·미니 탭) 순서 — 왼쪽부터 때·날·달·해(어릴 때) */
export const CELL_COLS = ['hour', 'day', 'month', 'year'];

export const KIND_MEANING = {
  stem: { name: '천간', pos: '겉모습', line: '천간은 겉으로 드러나는 모습이에요. 말투와 태도, 다른 사람이 나를 처음 봤을 때 느끼는 인상이 여기 묶여요.' },
  branch: { name: '지지', pos: '속마음', line: '지지는 속마음이에요. 겉으로 안 보이는 진짜 마음과, 내가 실제로 부딪히는 현실과 환경이 여기 담겨요.' },
};
const DAY_STEM_KIND_LINE = '날 기둥의 천간은 다른 사람에게 보이는 겉모습이기 전에, 사주 여덟 글자 전체의 기준이 되는 나 자신이에요.';

/* ── 십성(十星): 한자 · 일상 말 · 한 줄 뜻 · 천간/지지에서 읽히는 모습 ── */
export const GOD_SHEET = {
  비견: {
    hanja: '比肩', plain: '나와 같은 기운',
    one: '나와 같은 기운이 옆에 선 관계예요. 내 기준과 내 몫을 스스로 지키는 힘이죠.',
    stemRead: '나와 같은 기운이 겉으로 드러나 내 생각과 고집이 말투에 그대로 묻어나요. 내 방식대로 밀고 나가는 힘이 있어요.',
    branchRead: '속으로는 내 몫과 내 자리를 또렷이 지키고 있어요. 남에게 기대기보다 혼자 해내려는 마음이 커요.',
  },
  겁재: {
    hanja: '劫財', plain: '겨루는 기운',
    one: '나와 같은 기운인데 서로 겨루는 쪽이에요. 크게 쓰고 크게 벌이려는 승부욕이 여기서 나와요.',
    stemRead: '겨루는 기운이 겉으로 드러나 승부욕과 큰 손이 말투에 묻어나요. 사람 앞에서 지기 싫어하는 쪽이에요.',
    branchRead: '속으로는 욕심과 배짱이 숨어 있어요. 크게 벌이려는 마음이 앞서니, 시작 전에 몫을 정해 두면 좋아요.',
  },
  식신: {
    hanja: '食神', plain: '편하게 짓는 재주',
    one: '내가 낳아서 편하게 꺼내 놓는 기운이에요. 억지로 짜내지 않아도 재주가 술술 나와요.',
    stemRead: '편하게 짓는 재주가 겉으로 드러나 말투와 표정이 느긋하고 편안해요. 함께 있으면 사람이 긴장을 풀어요.',
    branchRead: '속으로는 먹고 만들고 즐기는 재주가 자리하고 있어요. 좋아하는 것을 오래 붙잡는 끈기가 여기서 나와요.',
  },
  상관: {
    hanja: '傷官', plain: '톡 쏘는 재주',
    one: '내가 낳았는데 톡 쏘아 밖으로 드러내는 기운이에요. 말과 재치로 틀을 살짝 흔들어요.',
    stemRead: '톡 쏘는 재주가 겉으로 드러나 말솜씨가 빠르고 눈에 띄는 끼가 보여요. 다만 세게 나가면 말로 사람을 상하게 하기 쉬워요.',
    branchRead: '속으로는 틀을 살짝 건드리는 재주와 비판하는 눈이 자리하고 있어요. 남이 못 본 것을 먼저 짚어내는 쪽이에요.',
  },
  편재: {
    hanja: '偏財', plain: '넓게 도는 돈',
    one: '내가 다루는 돈 가운데 한곳에 묶이지 않고 넓게 도는 쪽이에요. 사람과 활동을 따라 움직여요.',
    stemRead: '넓게 도는 돈의 기운이 겉으로 드러나 통이 크고 사람을 잘 사귀어요. 한곳에 묶이기보다 여기저기 다니는 쪽이에요.',
    branchRead: '속으로는 큰돈을 굴리고 싶은 마음과 사람 보는 눈이 자리하고 있어요. 들어오는 만큼 나가는 돈도 커서 관리가 필요해요.',
  },
  정재: {
    hanja: '正財', plain: '꾸준히 모으는 돈',
    one: '내가 다루는 돈 가운데 손에 꼭 쥐는 쪽이에요. 꾸준히 모으고 관리하는 성실함이 여기 있어요.',
    stemRead: '꾸준히 모으는 돈의 기운이 겉으로 드러나 야무지고 성실해 보여요. 사람들이 나를 믿고 일을 맡겨요.',
    branchRead: '속으로는 안전하게 모으려는 마음과 계획성이 자리하고 있어요. 큰 기회 앞에서도 안전한 쪽을 먼저 보게 돼요.',
  },
  편관: {
    hanja: '偏官', plain: '밀어붙이는 기운',
    one: '나를 누르는 강한 기운이에요. 압박을 밀어내며 나를 세우는 힘이죠.',
    stemRead: '밀어붙이는 기운이 겉으로 드러나 강하고 추진력 있게 보여요. 어려운 일 앞에서도 쉽게 물러서지 않아요.',
    branchRead: '속으로는 나를 몰아붙이는 힘과 압박을 견디는 끈기가 자리하고 있어요. 혼자 다 짊어지려다 지치기 쉬워요.',
  },
  정관: {
    hanja: '正官', plain: '반듯한 규칙',
    one: '나를 반듯하게 세우는 규칙이에요. 책임과 예의, 평가받는 자리가 여기 있어요.',
    stemRead: '반듯한 규칙의 기운이 겉으로 드러나 예의가 바르고 믿음직해 보여요. 맡은 일은 끝까지 책임져요.',
    branchRead: '속으로는 스스로에게 선을 긋는 규칙과 책임감이 자리하고 있어요. 남의 기준에 나를 맞추다 지치지 않게 내 기준을 챙겨요.',
  },
  편인: {
    hanja: '偏印', plain: '남다른 눈',
    one: '나를 채워 주는 기운인데 남다른 방식으로 들어와요. 직감과 몰입, 혼자만의 눈이 여기 있어요.',
    stemRead: '남다른 눈이 겉으로 드러나 남들이 안 보는 것을 먼저 짚어요. 말투가 조금은 독특하고 자기만의 방식이 뚜렷해요.',
    branchRead: '속으로는 혼자 파고드는 호기심과 직감이 자리하고 있어요. 생각을 안 꺼내면 아무도 모르니 중간에 한 번은 나눠요.',
  },
  정인: {
    hanja: '正印', plain: '품는 배움',
    one: '나를 채워 주고 품어 주는 기운이에요. 배움과 보호, 뒤에서 받쳐 주는 사람이 여기 있어요.',
    stemRead: '품는 배움의 기운이 겉으로 드러나 차분하고 어른스러워 보여요. 사람을 편하게 품는 태도가 몸에 배어 있어요.',
    branchRead: '속으로는 나를 채워 주는 배움과 보호받는 기분이 자리하고 있어요. 받아들이기만 하면 늦어지니, 배운 것을 바로 써먹어요.',
  },
};

/* ── ④ 이 자리에 놓였을 때의 해석 — 자리×글자 첫 문장 + 자리×천간/지지 맺음 문장 ── */
const SEC4_OPEN = {
  'year-stem': (g, h) => `${g}(${h})${josaOf(g).topic} 어릴 때부터 남에게 비치는 첫인상이에요.`,
  'year-branch': (g, h) => `${g}(${h})${josaOf(g).topic} 어릴 때 몸으로 익힌 환경과 집안 분위기예요.`,
  'month-stem': (g, h) => `${g}(${h})${josaOf(g).topic} 사회에서 남에게 보이는 일하는 태도와 말투예요.`,
  'month-branch': (g, h) => `${g}(${h})${josaOf(g).topic} 사회에서 실제로 부딪히는 일의 현실이에요.`,
  'day-stem': (g, h) => `${g}(${h})${josaOf(g).topic} 사주의 기준점이자 진짜 나 자신이에요.`,
  'day-branch': (g, h) => `${g}(${h})${josaOf(g).topic} 나와 가장 가까이 붙는 사람, 곧 배우자 자리이자 내 속마음이에요.`,
  'hour-stem': (g, h) => `${g}(${h})${josaOf(g).topic} 아무도 안 볼 때 드러나는 말년의 태도예요.`,
  'hour-branch': (g, h) => `${g}(${h})${josaOf(g).topic} 후반전에 꺼내 쓰는 무기와 결실이 놓이는 자리예요.`,
};
const SEC4_CLOSE = {
  'year-stem': '이 첫인상이 평생의 기본 말투가 되니, 어릴 때의 버릇을 한 번 들여다보면 좋아요.',
  'year-branch': '어릴 때의 환경은 바꿀 수 없지만, 그 안에서 익힌 힘은 어른이 돼서도 내 편이 돼요.',
  'month-stem': '사회에서 보이는 내 태도가 일의 기회를 만드니, 말투만 다듬어도 인상이 달라져요.',
  'month-branch': '일의 현실이 여기 걸려 있으니, 이 글자의 성향에 맞는 일의 모양을 찾아보세요.',
  'day-stem': '겉모습이 아니라 나 자신을 말하는 글자라, 다른 글자들도 모두 이 글자의 눈으로 읽어야 해요.',
  'day-branch': '곁에 두는 사람에게 이 속마음이 그대로 나오니, 마음을 말로 한 번 꺼내 주면 좋아요.',
  'hour-stem': '아무도 안 볼 때의 태도가 말년의 결을 만드니, 혼자 있는 시간을 잘 챙겨요.',
  'hour-branch': '후반전에 꺼내 쓰는 무기가 여기 숨어 있으니, 지금부터 조금씩 갈고닦으면 좋아요.',
};

/* 시 미상(빈 칸) 안내 — 빈 칸은 때 기둥(태어난 시를 모를 때)뿐이다 */
const EMPTY_KIND_LINE = {
  stem: '때·말년의 천간은 아무도 안 볼 때 드러나는 말년의 태도가 놓이는 자리예요.',
  branch: '때·말년의 지지는 후반전에 꺼내 쓰는 무기와 결실이 놓이는 자리예요.',
};
const EMPTY_SEC2 = '아직 글자가 없어요. 때 기둥은 태어난 시를 알아야 세울 수 있어요.';
const EMPTY_SEC2_SUB = '시간이 적힌 사람은 이 자리에 자연 이미지와 한자 두 글자가 들어와요.';
const EMPTY_SEC3 = '시간을 알면 이 자리에 천간과 지지가 하나씩 놓여, 나와 어떤 십성(十星)으로 이어지는지 여기서 보여요.';
const EMPTY_SEC4 = '태어난 시를 몰라도 괜찮아요. 나머지 세 기둥만으로도 충분히 읽을 수 있어요.';
const EMPTY_TIP = '내 정보에서 태어난 시를 넣으면 때 기둥 두 글자가 채워지고, 이 자리의 해석도 열려요.';

/** 빈 칸(시 미상) 해독 모델 — 왜 비었는지 가볍게 설명한다 */
export function emptyCellDecode(key, kind) {
  const k = kind === 'branch' ? 'branch' : 'stem';
  const pos = PILLAR_MEANING[key] || PILLAR_MEANING.hour;
  const km = KIND_MEANING[k];
  return {
    empty: true, key: pos.key, kind: k,
    title: `${pos.name} · 시간 모름`,
    sub: `${pos.name}(${pos.alias}) · ${km.name}(${km.pos}) · 아직 비어 있어요`,
    pos,
    sec1: { pill: `${pos.name} · ${pos.alias}`, role: pos.role, lines: [pos.line, EMPTY_KIND_LINE[k]] },
    sec2: { lines: [EMPTY_SEC2, EMPTY_SEC2_SUB] },
    sec3: { head: '아직 관계를 볼 글자가 없어요', body: EMPTY_SEC3 },
    sec4: { lines: [EMPTY_SEC4, EMPTY_TIP] },
  };
}

/**
 * 한 칸(기둥 × 천간/지지) 명리 해독 모델
 * @param {object} sd  sajuDetail (sd.stem = 일간, sd.pillars = 기둥 목록)
 * @param {'year'|'month'|'day'|'hour'} key
 * @param {'stem'|'branch'} kind
 */
export function decodeCell(sd, key, kind) {
  const k = kind === 'branch' ? 'branch' : 'stem';
  const pos = PILLAR_MEANING[key];
  if (!pos) return null;
  const byKey = Object.fromEntries(((sd && sd.pillars) || []).map((p) => [p.key, p]));
  const p = byKey[key];
  const glyph = p ? (k === 'stem' ? p.stem : p.branch) : '';
  if (!glyph) return emptyCellDecode(key, k);
  const meta = k === 'stem' ? STEM_META[glyph] : BRANCH_META[glyph];
  if (!meta) return emptyCellDecode(key, k);

  const dayStem = (sd && sd.stem) || '';
  const isDayStem = key === 'day' && k === 'stem';
  const km = KIND_MEANING[k];
  const dec = k === 'stem' ? stemDecode(glyph, isDayStem) : branchDecode(glyph);
  const hanja = (k === 'stem' ? p.stemHanja : p.branchHanja) || dec.hanja || '';
  const dayHanja = (STEM_DECODE[dayStem] || {}).hanja || '';

  /* 십성 — 천간은 그 글자, 지지는 중심 글자(본기)로 본다 (엔진 tenGod 그대로) */
  let god = null;
  let main = '';
  if (!isDayStem) {
    main = k === 'stem' ? glyph : meta.main;
    god = tenGod(dayStem, main) || null;
  }
  const gs = god ? GOD_SHEET[god] : null;
  const mainHanja = main ? ((STEM_DECODE[main] || {}).hanja || '') : '';
  const dayTag = dayStem ? `${dayStem}(${dayHanja})` : '일간';

  /* ① 이 자리의 의미 */
  const kindLine = isDayStem ? DAY_STEM_KIND_LINE : km.line;
  const kindPos = isDayStem ? '나 자신' : km.pos;

  /* ② 글자 원형 */
  const sec2 = {
    icon: dec.icon, glyph, hanja,
    name: k === 'stem' ? dec.core : dec.mean,
    mean: dec.mean,
    el: meta.el, elName: EL_NAME[meta.el] || meta.el, yy: meta.yy,
    nature: meta.nature, trait: meta.trait, desc: meta.desc,
  };

  /* ③ 나(일간)와의 관계 — 십성 쉽게 풀기 */
  let sec3;
  if (isDayStem) {
    const self = DAY_STEM_SELF[glyph] || { plain: '', read: '' };
    sec3 = {
      kind: 'self',
      head: '나 자신(일간) · 사주의 기준점',
      body: `${self.plain}이에요. 사주에서 나를 가리키는 기준점이라, 다른 글자의 십성(十星)도 모두 이 글자를 기준으로 정해져요.`,
      note: '날 기둥의 천간은 언제나 나 자신(일간)이에요.',
    };
  } else {
    const note = k === 'stem'
      ? `날·천간인 나 자신(일간) ${dayTag}${josaOf(dayStem).and}의 관계를 십성(十星)으로 본 거예요.`
      : `지지의 십성은 속에 가장 센 글자인 본기 ${main}(${mainHanja})${josaOf(main).obj} 기준으로 봐요.`;
    sec3 = {
      kind: k === 'stem' ? 'stem-god' : 'branch-god',
      god, godHanja: gs ? gs.hanja : '', plain: gs ? gs.plain : '',
      head: gs ? `${gs.plain} · ${god}(${gs.hanja})` : '',
      body: gs ? gs.one : '',
      note,
      main, mainHanja,
    };
  }

  /* ④ 이 자리에 놓였을 때의 해석 */
  const keyKind = `${key}-${k}`;
  const openFn = SEC4_OPEN[keyKind];
  const openLine = openFn ? openFn(glyph, hanja) : '';
  const self = isDayStem ? (DAY_STEM_SELF[glyph] || null) : null;
  const midLine = isDayStem ? (self ? self.read : '') : (gs ? (k === 'stem' ? gs.stemRead : gs.branchRead) : '');
  const sec4 = { lines: [openLine, midLine, SEC4_CLOSE[keyKind] || ''].filter(Boolean) };

  return {
    empty: false, key, kind: k, isDayStem,
    title: `${dec.icon} ${glyph}(${hanja}) · ${dec.mean}`,
    sub: `${pos.name}(${pos.alias}) · ${km.name}(${kindPos}) · 명리 해독 1장`,
    pos, kindName: km.name, kindPos, label: `${pos.name}(${pos.alias})`,
    glyph, hanja, icon: dec.icon,
    god, godPlain: gs ? gs.plain : '', godHanja: gs ? gs.hanja : '',
    sec1: {
      pill: `${pos.name} · ${pos.alias}`, role: pos.role,
      lines: [pos.line, kindLine],
    },
    sec2,
    sec3,
    sec4,
  };
}

/** 8칸 미니 탭 — 왼쪽부터 때·날·달·해 × 천간·지지(위) / 지지(아래) */
export function cellTabs(sd) {
  const byKey = Object.fromEntries(((sd && sd.pillars) || []).map((p) => [p.key, p]));
  const out = [];
  ['stem', 'branch'].forEach((kind) => {
    CELL_COLS.forEach((key) => {
      const p = byKey[key];
      const glyph = p ? (kind === 'stem' ? p.stem : p.branch) : '';
      const meta = glyph ? (kind === 'stem' ? STEM_META[glyph] : BRANCH_META[glyph]) : null;
      out.push({
        key, kind, id: `${key}-${kind}`,
        pos: PILLAR_MEANING[key],
        kindName: kind === 'stem' ? '천간' : '지지',
        glyph: glyph || '?', empty: !glyph,
        icon: glyph ? (kind === 'stem' ? stemDecode(glyph).icon : branchDecode(glyph).icon) : '❔',
        el: meta ? meta.el : '',
      });
    });
  });
  return out;
}

/**
 * 4기둥 한눈 요약 — 해 → 달 → 날 → 때 순서(시간 순) 4줄
 * 각 줄: 기둥명 · 기운 이름 · 자연 이미지+십성 일상어 한 줄 요약
 */
export function pillarDigest(sd) {
  const byKey = Object.fromEntries(((sd && sd.pillars) || []).map((p) => [p.key, p]));
  const dayStem = (sd && sd.stem) || '';
  return PILLAR_ORDER.map((key) => {
    const pos = PILLAR_MEANING[key];
    const p = byKey[key];
    if (!p) {
      return {
        key, name: pos.name, hub: pos.hub, short: pos.short, role: pos.role, digest: pos.digest, empty: true, isDay: key === 'day',
        summary: `${pos.digest} · 태어난 시를 넣으면 이 자리가 열려요`, stem: '?', branch: '?', stemIcon: '❔', branchIcon: '❔',
      };
    }
    const isDay = key === 'day';
    const sDec = stemDecode(p.stem, isDay);
    const bDec = branchDecode(p.branch);
    const stemGod = isDay ? '일간' : (p.stemGod || (dayStem && p.stem ? tenGod(dayStem, p.stem) : ''));
    const main = (BRANCH_META[p.branch] || {}).main || '';
    const branchGod = p.branchGod || (dayStem && main ? tenGod(dayStem, main) : '');
    const stemPlain = isDay ? '나 자신' : (GOD_PLAIN[stemGod] || '');
    const branchPlain = GOD_PLAIN[branchGod] || '';
    const summary = isDay
      ? `${pos.digest} · 겉은 ${sDec.core}(나 자신) · 속은 ${bDec.mean}처럼 ${branchPlain}`
      : `${pos.digest} · 겉은 ${sDec.mean}처럼 ${stemPlain} · 속은 ${bDec.mean}처럼 ${branchPlain}`;
    return {
      key, name: pos.name, hub: pos.hub, short: pos.short, role: pos.role, digest: pos.digest, empty: false, isDay,
      stem: p.stem, branch: p.branch, stemIcon: sDec.icon, branchIcon: bDec.icon,
      stemGod, branchGod, summary,
    };
  });
}

/* ══════════════════════════════════════════════════════════════════════════
   v18.5.0 — 상대 기둥 해독 (케미 화면에서 상대 글자 탭 → 명리 1장 해독 시트)
   · v18.4.0 decodeCell과 같은 4단 구성을 쓰되, ③ 관계의 기준을 '나(내 일간)'로 둔다 —
     상대의 글자(일간 포함)를 내 일간 기준 십성(十星)으로 읽는다.
   ══════════════════════════════════════════════════════════════════════════ */
export function decodePartnerCell(sd, baseStem, key, kind) {
  const k = kind === 'branch' ? 'branch' : 'stem';
  const pos = PILLAR_MEANING[key];
  if (!pos) return null;
  const byKey = Object.fromEntries(((sd && sd.pillars) || []).map((p) => [p.key, p]));
  const p = byKey[key];
  const glyph = p ? (k === 'stem' ? p.stem : p.branch) : '';
  if (!glyph) return emptyCellDecode(key, k);
  const meta = k === 'stem' ? STEM_META[glyph] : BRANCH_META[glyph];
  if (!meta) return emptyCellDecode(key, k);

  const base = baseStem || '';
  const km = KIND_MEANING[k];
  const dec = k === 'stem' ? stemDecode(glyph, false) : branchDecode(glyph);
  const hanja = (k === 'stem' ? p.stemHanja : p.branchHanja) || dec.hanja || '';
  const baseHanja = (STEM_DECODE[base] || {}).hanja || '';
  const isDayStem = key === 'day' && k === 'stem';
  const main = k === 'stem' ? glyph : meta.main;
  const god = base ? (tenGod(base, main) || null) : null;
  const gs = god ? GOD_SHEET[god] : null;
  const mainHanja = main ? ((STEM_DECODE[main] || {}).hanja || '') : '';

  const sec2 = {
    icon: dec.icon, glyph, hanja,
    name: k === 'stem' ? dec.core : dec.mean,
    mean: dec.mean,
    el: meta.el, elName: EL_NAME[meta.el] || meta.el, yy: meta.yy,
    nature: meta.nature, trait: meta.trait, desc: meta.desc,
  };
  const baseTag = base ? `${base}(${baseHanja})` : '일간';
  const kindPos = isDayStem ? '일간' : km.pos;
  const dayLine = '상대의 날 기둥 천간은 그 사람의 기준이 되는 일간이에요. 지금은 내 일간 기준으로 이 글자의 십성(十星)을 읽어요.';
  const PARTNER_DAY_ROLE = '그 사람 자신 · 배우자 자리';
  const PARTNER_DAY_LINE = '날·나는 그 사람 사주의 기준이 되는 자리예요. 천간은 그 사람 자신, 지지는 배우자 자리이자 그 사람의 속마음이 담겨요.';
  const sec1 = {
    pill: `${pos.name} · ${pos.alias}`, role: key === 'day' ? PARTNER_DAY_ROLE : pos.role,
    lines: [key === 'day' ? PARTNER_DAY_LINE : pos.line, isDayStem ? dayLine : km.line],
  };
  const note = k === 'stem'
    ? `내 일간 ${baseTag} 기준으로 상대의 ${glyph}(${hanja})${josaOf(glyph).obj} 십성(十星)으로 본 거예요.`
    : `지지의 십성은 속에 가장 센 글자인 본기 ${main}(${mainHanja})${josaOf(main).obj} 내 일간 ${baseTag} 기준으로 본 거예요.`;
  const sec3 = gs ? {
    kind: k === 'stem' ? 'stem-god' : 'branch-god',
    god, godHanja: gs.hanja, plain: gs.plain,
    head: `${gs.plain} · ${god}(${gs.hanja})`,
    body: gs.one, note, main, mainHanja,
  } : {
    kind: k === 'stem' ? 'stem-god' : 'branch-god', god: '', godHanja: '', plain: '', head: '', body: '', note, main, mainHanja,
  };
  const keyKind = `${key}-${k}`;
  const openFn = SEC4_OPEN[keyKind];
  let openLine = openFn ? openFn(glyph, hanja) : '';
  let closeLine = SEC4_CLOSE[keyKind] || '';
  if (isDayStem) {
    openLine = `${glyph}(${hanja})${josaOf(glyph).topic} 그 사람의 기준점이자 진짜 자기 자신이에요.`;
    closeLine = '겉모습이 아니라 그 사람 자신을 말하는 글자라, 다른 글자들도 이 글자의 눈으로 읽어요.';
  } else if (key === 'day' && k === 'branch') {
    openLine = `${glyph}(${hanja})${josaOf(glyph).topic} 곁에 가장 가까이 붙는 사람, 곧 배우자 자리이자 속마음이에요.`;
  }
  const midLine = gs ? (k === 'stem' ? gs.stemRead : gs.branchRead) : '';
  const sec4 = { lines: [openLine, midLine, closeLine].filter(Boolean) };

  return {
    empty: false, key, kind: k, isDayStem,
    title: `${dec.icon} ${glyph}(${hanja}) · ${dec.mean}`,
    sub: `${pos.name}(${pos.alias}) · ${km.name}(${kindPos}) · 명리 해독 1장`,
    pos, kindName: km.name, kindPos, label: `${pos.name}(${pos.alias})`,
    glyph, hanja, icon: dec.icon,
    god, godPlain: gs ? gs.plain : '', godHanja: gs ? gs.hanja : '',
    sec1, sec2, sec3, sec4,
  };
}
