/**
 * 사주 심화 엔진 어댑터 — @magiof/saju-calendar (MIT, 의존성 0, gzip ~16KB)
 * 격국 · 용신 · 신강/신약 · 12운성 · 지장간 · 신살(중요도) · 대운 · 공망을 계산해
 * 화면에서 그대로 쓸 수 있는 모양으로 바꾼다.
 *
 * 원국(사주 8글자) 자체는 core/saju.js의 manseryeok 계산을 그대로 쓰고,
 * 여기서는 그 위에 얹히는 해석용 값만 만든다. 두 엔진이 같은 원국을 내는지는
 * scripts/validate-saju-engine.mjs 에서 교차 검증한다.
 */
import { calculateSaju } from '@magiof/saju-calendar';
import { STEM_ELEMENT, STEMS, BRANCHES, BRANCH_ELEMENT, tenGod, TEN_GOD_GROUP } from './saju.js';

const HANJA = '甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥';
const HANGUL = '갑을병정무기경신임계자축인묘진사오미신유술해';

/** 한자 간지 → 한글 (예: '丁卯' → '정묘') */
export function toKo(hanja = '') {
  return Array.from(String(hanja)).map((c) => {
    const i = HANJA.indexOf(c);
    return i >= 0 ? HANGUL[i] : c;
  }).join('');
}

const PILLAR_KEYS = ['year', 'month', 'day', 'hour'];
const GEUKGUK_KEYS = ['종왕격', '종약격', '관격', '재격', '인수격', '식상격', '비겁격'];

/** 숨은 글자(지장간)를 '중기·정기' 순서로 읽기 좋게 */
function hiddenOf(detail) {
  const ko = detail?.hiddenStemsKo || {};
  const order = [['정기', '가장 깊은 본심'], ['중기', '중간에 섞인 결'], ['여기', '맨 위에 스치는 결']];
  return order
    .filter(([k]) => ko[k])
    .map(([k, tag]) => ({ key: k, tag, stem: ko[k], element: STEM_ELEMENT[STEMS.indexOf(ko[k])] || '' }));
}

/**
 * @param {{birth:string, time?:string|null, gender?:'F'|'M'}} person
 * @returns {{ok:boolean, ...}}
 */
export function computeAdvanced({ birth, time, gender = 'F' }) {
  const [y, m, d] = String(birth).split('-').map(Number);
  const hasTime = Boolean(time);
  const [hh, mm] = hasTime ? time.split(':').map(Number) : [12, 0];
  const empty = { ok: false };
  if (!(y >= 1900 && y <= 2099) || !m || !d) return empty;

  let res;
  try {
    res = calculateSaju({
      year: y,
      month: m,
      day: d,
      hour: hh,
      minute: mm,
      gender: gender === 'M' ? '남' : '여',
      calendar: 'solar',
      applyLocalMeanTime: false,
      // 생일·시간을 아는 그대로 계산한다. 진태양시 보정은 쓰지 않는다.
    });
  } catch (e) {
    return empty;
  }
  if (!res || !res.pillars) return empty;

  const dayStem = toKo(res.dayStem || res.pillars.day[0]);
  const adv = res.advanced || {};

  /* ── 신강 · 신약 ── */
  const rawStrength = adv.dayStrength?.strength || 'neutral';
  const strength = ['strong', 'weak', 'neutral'].includes(rawStrength) ? rawStrength : 'neutral';
  const strengthScore = Math.max(0, Math.min(100, Math.round(adv.dayStrength?.score ?? 50)));

  /* ── 격국 ── */
  const geukgukRaw = String(adv.geukguk || '').trim();
  const geukgukKey = GEUKGUK_KEYS.find((k) => geukgukRaw === k) || '기타';
  const geukguk = geukgukRaw || '기타';

  /* ── 용신 ── */
  const yongsinStems = (adv.yongsin || []).map(toKo).filter(Boolean);
  const primaryStem = yongsinStems[0] || '';
  const primaryElement = primaryStem ? (STEM_ELEMENT[STEMS.indexOf(primaryStem)] || '') : '';
  const johuEl = adv.yongsinDetail?.johu?.element || '';
  const eokbuEl = adv.yongsinDetail?.eokbu?.element || '';
  const yongsinElement = primaryElement || johuEl || eokbuEl || '';

  /* ── 12운성 ── */
  const stages = {};
  PILLAR_KEYS.forEach((k) => {
    const v = res.stages12?.bong?.[k];
    if (v) stages[k] = v;
  });

  /* ── 지장간 ── */
  const hidden = {};
  PILLAR_KEYS.forEach((k) => {
    const list = hiddenOf(res.pillarDetails?.[k]);
    if (list.length) {
      hidden[k] = list.map((h) => ({
        ...h,
        god: dayStem && h.stem ? tenGod(dayStem, h.stem) : '',
        group: dayStem && h.stem ? TEN_GOD_GROUP[tenGod(dayStem, h.stem)] || '' : '',
      }));
    }
  });

  /* ── 신살 (중요도 core / secondary) ── */
  const coreSals = [...new Set(adv.sinsalDetail?.core || [])];
  const secondSals = [...new Set(adv.sinsalDetail?.secondary || [])].filter((s) => !coreSals.includes(s));
  const salByPillar = {};
  PILLAR_KEYS.forEach((k) => {
    const tiers = res.sals?.[k]?.sinsalTiers;
    if (tiers) salByPillar[k] = { core: tiers.core || [], secondary: tiers.secondary || [] };
  });

  /* ── 대운 ── */
  const daeunList = (res.daeun?.list || []).map((item) => {
    const gz = toKo(item.ganzhi || '');
    return {
      ageRange: item.age_range,
      startAge: item.startAge,
      endAge: item.endAge,
      startYear: item.startYear,
      ganzhi: gz,
      stem: gz[0] || '',
      branch: gz[1] || '',
      stemGod: item.stemTenGod || '',
      branchGod: item.branchTenGod || '',
      stage: item.stage12 || item['12unsung'] || '',
      sal: item.sal || [],
    };
  });
  const currentDaeun = res.daeun?.current
    ? daeunList.find((x) => x.startAge === res.daeun.current.startAge) || null
    : null;

  /* ── 공망 ── */
  const gongmang = (res.gongmang?.branchesKo || []).map((b) => ({
    branch: b,
    element: BRANCH_ELEMENT[BRANCHES.indexOf(b)] || '',
  }));

  /* ── 오행 분포(엔진 값) — 교차 확인용 ── */
  const five = res.fiveElements || null;

  return {
    ok: true,
    enginePillars: {
      year: toKo(res.pillars.year),
      month: toKo(res.pillars.month),
      day: toKo(res.pillars.day),
      hour: toKo(res.pillars.hour),
    },
    hasTime,
    dayStem,
    strength,
    strengthScore,
    strengthDetail: adv.dayStrengthDetail || null,
    geukguk,
    geukgukKey,
    yongsin: {
      stems: yongsinStems,
      primary: primaryStem,
      element: yongsinElement,
      johuElement: johuEl,
      eokbuElement: eokbuEl,
    },
    stages,
    hidden,
    sinsal: { core: coreSals, secondary: secondSals },
    salByPillar,
    daeun: {
      startAge: res.daeun?.startAge ?? null,
      list: daeunList,
      current: currentDaeun,
    },
    gongmang,
    fiveElements: five,
  };
}
