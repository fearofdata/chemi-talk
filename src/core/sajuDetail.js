/**
 * '내 사주' 탭 조립 — 내 사주 풀이 · 나를 돕는 무기 · 인생 큰 운
 * 계산은 core/saju.js(원국) + core/sajuEngine.js(격국·용신·신강·12운성·지장간·신살·대운·공망),
 * 문구는 content/sajuReport.js · tenGods.js · sajuAdvanced.js.
 */
import { ELEMENTS, ELEMENT_LABEL, GOD_GROUPS, tenGod, godPlain } from './saju.js';
import {
  STEM_IMAGE, BRANCH_IMAGE, ELEMENT_COLOR, ELEMENT_SOFT, ELEMENT_TRAIT,
  GOD_GROUP_LABEL, AREA_WORK, AREA_MONEY, AREA_LOVE, AREA_PEOPLE,
  YEAR_FLOW, MONTH_FLOW, DAY_BRANCH_FLOW, RELATION_PLAIN,
} from '../content/sajuReport.js';
import { TEN_GOD_MEANING, PILLAR_POSITION, TEN_GOD_AT, DAY_STEM_SELF } from '../content/tenGods.js';
import { GEUKGUK, DAY_STRENGTH, STAGES12, SINSAL_INFO, GONGMANG, YONGSIN, DAEUN_TIP } from '../content/sajuAdvanced.js';
import { buildPillarNarrative, buildSinsalNarrative, buildGongmangStory } from './narrative.js';

const WORK_TIP = {
  목: '새로 시작하는 자리에서 먼저 손 드는 쪽이 유리해요. 벌인 일은 하나만 끝내도 값이 남아요.',
  화: '사람 앞에 서는 자리에서 존재감이 커져요. 발표와 영업처럼 드러나는 일이 잘 붙죠.',
  토: '중간에서 정리하는 역할이 붙으면 오래 가요. 대신 내 공을 말로 남겨야 인정받아요.',
  금: '기준을 세워 자르는 일에서 평가가 붙어요. 애매한 걸 정리하는 자리가 맞죠.',
  수: '조용히 오래 보는 자리에서 강해요. 분석과 기획처럼 시간이 필요한 일이 맞아요.',
};

const MONEY_TIP = {
  목: '교육과 성장처럼 키우는 쪽에 돈을 쓰면 다시 돌아와요.',
  화: '사람과 콘텐츠처럼 드러나는 것에 쓴 돈이 제일 잘 돌아와요.',
  토: '부동산과 생활 기반처럼 눈에 보이는 자산이 맞아요.',
  금: '계약과 거래처럼 정리되는 돈이 맞아요. 대신 조건은 꼭 문서로 남기세요.',
  수: '정보를 읽고 때를 보아서 버는 쪽이 맞아요. 대신 새는 지출을 먼저 막으세요.',
};

const PEOPLE_TIP = {
  비겁: '내 몫을 말로 챙겨야 오래 가요. 말 안 하고 양보하면 서운함이 쌓이죠.',
  식상: '말이 앞서면 상대 속도를 놓쳐요. 한 번 물어보고 말하면 훨씬 편해요.',
  인성: '다 받아주다 보면 지쳐요. 안 받는 연습이 필요하죠.',
  관성: '선을 지키는 게 장점인데, 가끔은 먼저 다가가야 정이 붙어요.',
  재성: '쓸모로만 사람을 보면 정이 안 남아요. 아무것도 안 하는 시간도 필요하죠.',
  균형: '먼저 연락하는 쪽이 이겨요. 기다리면 관계가 식어요.',
};

const ratioOf = (n, total) => Math.round((n / (total || 1)) * 100);

function workKey(g) {
  const top = Math.max(...GOD_GROUPS.map((k) => g[k]));
  if (top < 2) return '균형';
  return GOD_GROUPS.find((k) => g[k] === top);
}

function moneyKey(g) {
  if (g.재성 >= 2) return '재성';
  if (g.식상 >= 1 && g.재성 >= 1) return '식상';
  if (g.비겁 >= 3) return '비겁';
  if (g.인성 >= 2) return '인성';
  if (g.관성 >= 2) return '관성';
  return '균형';
}

function loveKey(g, gender) {
  const spouse = gender === 'M' ? '재성' : '관성';
  if (g[spouse] >= 2) return spouse;
  if (g.식상 >= 2) return '식상';
  if (g.인성 >= 2) return '인성';
  if (g.비겁 >= 2) return '비겁';
  return '균형';
}

function peopleKey(g) {
  if (g.비겁 >= 3) return '비겁';
  if (g.식상 >= 2) return '식상';
  if (g.인성 >= 2) return '인성';
  if (g.관성 >= 2) return '관성';
  if (g.재성 >= 2) return '재성';
  return '균형';
}

export function buildSajuDetail(me, flow, adv) {
  const el = me.dayElement || '목';
  const stem = me.dayStem || '갑';
  const stemImg = STEM_IMAGE[stem] || STEM_IMAGE.갑;
  const total = me.godTotal || 7;
  const g = me.godCount || { 비겁: 0, 식상: 0, 재성: 0, 관성: 0, 인성: 0 };
  const advanced = adv && adv.ok ? adv : null;

  /* ── 원국표 (+ 12운성 · 지장간) ── */
  const pillars = (me.pillarsDetail || []).map((p) => {
    const s = STEM_IMAGE[p.stem] || {};
    const b = BRANCH_IMAGE[p.branch] || {};
    return {
      key: p.key,
      label: p.label,
      stem: p.stem,
      branch: p.branch,
      stemHanja: s.hanja || '',
      branchHanja: b.hanja || '',
      stemImage: s.image || '',
      branchImage: b.image || '',
      stemElement: p.stemElement,
      branchElement: p.branchElement,
      stemGod: p.stemGod,
      branchGod: p.branchGod,
      isDay: p.key === 'day',
      stage: advanced?.stages?.[p.key] || '',
    };
  });

  /* ── 기둥별 풀이: 십성 뜻 · 자리별 해석 + 지장간 + 12운성 ── */
  const PILLAR_KEYS = ['year', 'month', 'day', 'hour'];
  const byKey = Object.fromEntries(pillars.map((p) => [p.key, p]));
  const panels = {};
  PILLAR_KEYS.forEach((key) => {
    const pos = PILLAR_POSITION[key];
    const p = byKey[key];
    if (!pos) return;
    if (!p) {
      panels[key] = {
        key,
        label: pos.label,
        stageText: pos.stage,
        lead: pos.lead,
        empty: true,
        rows: [],
        hidden: [],
        stage: '',
        stagePlain: '',
      };
      return;
    }
    const rows = [];
    if (key === 'day') {
      const self = DAY_STEM_SELF[p.stem] || DAY_STEM_SELF.갑;
      rows.push({
        tag: '천간 (위 글자·겉기운)',
        name: '나를 뜻하는 글자 · 나 본인',
        plain: self.plain,
        desc: `${p.stem} · ${(STEM_IMAGE[p.stem] || {}).image || ''}`,
        read: self.read,
      });
    } else {
      const god = p.stemGod || tenGod(stem, p.stem);
      const m = TEN_GOD_MEANING[god];
      if (m) {
        rows.push({
          tag: '천간 (위 글자·겉기운)',
          name: godPlain(god),
          plain: m.plain,
          desc: m.desc,
          read: (TEN_GOD_AT[key] || {})[god] || '',
        });
      }
    }
    const branchGod = p.branchGod;
    const bm = TEN_GOD_MEANING[branchGod];
    if (bm) {
      rows.push({
        tag: key === 'day' ? '지지 (아래 글자·속기운) · 배우자 자리' : '지지 (아래 글자·속기운)',
        name: godPlain(branchGod),
        plain: bm.plain,
        desc: bm.desc,
        read: (TEN_GOD_AT[key] || {})[branchGod] || '',
      });
    }
    const stage = advanced?.stages?.[key] || '';
    panels[key] = {
      key,
      label: pos.label,
      stageText: pos.stage,
      lead: pos.lead,
      empty: false,
      rows,
      hidden: advanced?.hidden?.[key] || [],
      stage,
      stagePlain: STAGES12[stage] || '',
    };
  });

  /* ── 오행 밸런스 ── */
  const elementTotal = ELEMENTS.reduce((acc, e) => acc + (me.elementCount[e] || 0), 0) || 1;
  const bars = ELEMENTS.map((e) => ({
    e,
    label: ELEMENT_LABEL[e],
    n: me.elementCount[e] || 0,
    pct: ratioOf(me.elementCount[e] || 0, elementTotal),
    color: ELEMENT_COLOR[e],
    soft: ELEMENT_SOFT[e],
    status: me.elementCount[e] === 0 ? 'none' : me.elementCount[e] === 1 ? 'thin' : 'ok',
  }));
  const strongEl = me.dominant || '목';
  const weakEl = me.lacking || '수';
  const maxCount = Math.max(...ELEMENTS.map((e) => me.elementCount[e] || 0));
  const minCount = Math.min(...ELEMENTS.map((e) => me.elementCount[e] || 0));
  /* 같은 개수면 같은 말을 붙인다 — 목 2에만 '넘첨'이 불는 일이 없게 */
  const overflowing = maxCount > 0 && maxCount >= 2 ? ELEMENTS.filter((e) => (me.elementCount[e] || 0) === maxCount) : [];
  const emptyEls = ELEMENTS.filter((e) => (me.elementCount[e] || 0) === minCount);
  const zeroEls = ELEMENTS.filter((e) => (me.elementCount[e] || 0) === 0);
  const weakAlso = zeroEls.filter((e) => e !== weakEl).map((e) => ELEMENT_LABEL[e]);

  /* ── 십성 분포 ── */
  const godBars = GOD_GROUPS.map((k) => ({
    group: k,
    label: GOD_GROUP_LABEL[k].label,
    short: GOD_GROUP_LABEL[k].short,
    n: g[k],
    pct: ratioOf(g[k], total),
  }));
  const godTop = workKey(g);

  /* ── 합·충 ──
     v17.4.0 — 나 탭 사주 풀이의 관계 아크·칩이 기둥 위치를 정확히 이어 그릴 수 있게
     kind(지지/천간) · a · b(기둥 이름) · type 을 함께 내려준다 */
  const relationLines = (me.relations || []).map((r) => ({
    kind: r.kind,
    a: r.a,
    b: r.b,
    type: r.type,
    text: `${r.a}·${r.b} ${RELATION_PLAIN[r.type] || ''}`,
  }));
  const hasClash = (me.relations || []).some((r) => ['충', '형', '파', '해'].includes(r.type));
  const hasTie = (me.relations || []).some((r) => ['육합', '삼합', '반합', '합'].includes(r.type));

  /* ── 4대 영역 ── */
  const wKey = workKey(g);
  const mKey = moneyKey(g);
  const lKey = loveKey(g, me.gender);
  const pKey = peopleKey(g);

  const workTip = hasClash
    ? '일하는 자리가 자주 바뀌는 편이에요. 옮길 때마다 배운 걸 적어두면 다음 자리에서 값이 올라가요.'
    : hasTie
      ? '사람을 통해 일이 들어오는 편이에요. 혼자 준비하기보다 먼저 말 꺼내는 게 빨라요.'
      : WORK_TIP[el];

  const loveTip = (me.gender === 'M' && g.재성 === 0)
    ? '표현은 서툴러도 행동으로 챙기는 쪽이에요. 말보다 오래 곁에 있는 게 나의 애정이죠. 상대가 그걸 알아보게 평소에 한 번씩 말로 해주세요.'
    : (me.gender !== 'M' && g.관성 === 0)
      ? '간섭 없이 내 자리를 존중해주는 사람이 맞아요. 구속하는 순간 마음이 닫혀요.'
      : hasTie
        ? '곁에 있는 사람과 자연스럽게 이어지는 편이에요. 처음 보는 사람보다 두세 번 만난 사람이 답이죠.'
        : hasClash
          ? '가까워질수록 부딪히기 쉬워요. 거리를 조금 두는 게 오히려 오래 가요.'
          : '좋아하는 마음은 말로 해야 전해져요. 눈치로 알아주길 기다리면 놓치죠.';

  const areas = [
    { key: 'work', title: '일 · 커리어', icon: 'bolt', head: AREA_WORK[wKey].head, body: AREA_WORK[wKey].body, tip: workTip },
    { key: 'money', title: '재물 · 돈', icon: 'won', head: AREA_MONEY[mKey].head, body: AREA_MONEY[mKey].body, tip: MONEY_TIP[el] },
    { key: 'love', title: '연애 · 인연', icon: 'heart', head: AREA_LOVE[lKey].head, body: AREA_LOVE[lKey].body, tip: loveTip },
    { key: 'people', title: '대인 · 관계', icon: 'friends', head: AREA_PEOPLE[pKey].head, body: AREA_PEOPLE[pKey].body, tip: PEOPLE_TIP[pKey] },
  ];

  /* ── 올해 · 이번 달 ── */
  const packFlow = (piece, pool) => {
    const c = pool[piece.stemGod] || pool.정인;
    const brLine = DAY_BRANCH_FLOW[piece.branchRelation] || DAY_BRANCH_FLOW.무관;
    return {
      label: piece.label,
      pillar: piece.pillar,
      stemGod: piece.stemGod,
      element: piece.stemElement,
      head: c.head,
      body: c.body,
      chance: c.chance,
      caution: c.caution,
      branchLine: brLine.line,
      branchGood: brLine.good,
      branchRelation: piece.branchRelation,
    };
  };

  /* ── 신강/신약 · 격국 · 용신 ── */
  /* 내 편(비겁+인성)과 바깥(식상·재성·관성) 비율 — 십성 분포와 같은 값으로 강약·격을 판정한다.
     엔진 값이 이 분포와 어긋나면 화면이 스스로 모순된 말을 하게 되므로, 한 자리에서 맞춘다. */
  const innerN = g.비겁 + g.인성;
  const outerN = g.식상 + g.재성 + g.관성;
  const innerPct = ratioOf(innerN, total);
  const outerPct = ratioOf(outerN, total);
  const engineStrength = ['strong', 'weak', 'neutral'].includes(advanced?.strength) ? advanced.strength : 'neutral';
  /* 비율로 본 강약 — 내 편이 62%를 넘으면 센 편, 38% 아래면 주변을 타는 편 */
  const byRatio = innerPct >= 62 ? 'strong' : innerPct <= 38 ? 'weak' : 'neutral';
  const strengthKey = engineStrength === byRatio ? engineStrength : (Math.abs(innerPct - 50) >= 12 ? byRatio : 'neutral');
  const strengthInfo = DAY_STRENGTH[strengthKey] || DAY_STRENGTH.neutral;
  /* 강약 점수 — 엔진 값을 그대로 쓰면 '한쪽으로 안 치우친 편'에 96점이 붙는다.
     강약을 바꿔 잡았을 때는 같은 십성 분포의 내 편 비율을 그대로 쓴다. */
  const strengthScore = strengthKey === engineStrength
    ? (advanced?.strengthScore ?? null)
    : innerPct;

  /* 격국 — 화면에 보이는 월지 십성과 격 이름이 서로 다른 기준을 쓰지 않게 한 자리에서 정한다.
     특수격(종왕·종약)만 엔진 값을 그대로 쓰고, 나머지는 월지 본기 십성으로 잡는다. */
  const GEUK_BY_GOD = {
    비견: '비겁격', 겁재: '비겁격', 식신: '식상격', 상관: '식상격',
    편재: '재격', 정재: '재격', 편관: '관격', 정관: '관격', 편인: '인수격', 정인: '인수격',
  };
  const monthPillar = (me.pillarsDetail || []).find((p) => p.key === 'month') || {};
  const monthGod = monthPillar.branchGod || '';
  const engineGeuk = String(advanced?.geukguk || '');
  /* 특수격(종왕·종약)은 기운이 한쪽으로 거의 다 쏠렸을 때만 쓴다.
     엔진은 재성·관성이 하나도 없으면 종왕격으로 보내는 경우가 있어서, 십성 분포와
     20%p 넘게 어긋나면 버리고 월지 본기 기준 정격으로 바로잡는다. */
  const specialOk = engineGeuk === '종왕격'
    ? (innerPct >= 70 && g.비겁 >= Math.max(1, g.인성))
    : engineGeuk === '종약격'
      ? (outerPct >= 80 && innerPct <= 20)
      : false;
  const specialGeuk = specialOk && ['종왕격', '종약격'].includes(engineGeuk) ? engineGeuk : '';
  const geukKey = specialGeuk || GEUK_BY_GOD[monthGod] || (GEUKGUK[engineGeuk] ? engineGeuk : '기타');
  const geukInfo = GEUKGUK[geukKey] || GEUKGUK.기타;

  const yongEl = advanced?.yongsin?.element || '';
  const yongInfo = YONGSIN[yongEl] || null;

  /* ── 신살 ── */
  const salRows = (list, tier) => list.map((name) => {
    const info = SINSAL_INFO[name] || { good: tier === 'core', plain: name.replace(/살$/, ''), desc: '이 사주에서 눈에 띄는 자리예요.' };
    return { name, tier, good: info.good, plain: info.plain, desc: info.desc };
  });
  const sinsalCore = salRows(advanced?.sinsal?.core || [], 'core');
  const sinsalSecond = salRows(advanced?.sinsal?.secondary || [], 'second');

  /* ── 대운 ── */
  const daeunList = (advanced?.daeun?.list || []).map((d) => ({
    ...d,
    tip: DAEUN_TIP[d.stemGod] || '',
  }));
  const daeunCurrent = advanced?.daeun?.current
    ? daeunList.find((d) => d.startAge === advanced.daeun.current.startAge) || null
    : null;
  const daeunNext = daeunCurrent
    ? daeunList.find((d) => d.startAge === (advanced.daeun.current.endAge + 1)) || null
    : null;

  return {
    stem,
    stemImage: stemImg.image || '',
    stemVerb: stemImg.verb || '',
    stemHanja: stemImg.hanja || '',
    dayPoint: `${stemImg.verb || ''} ${stemImg.image || ''}`.trim(),
    dayElement: el,
    dayElementLabel: ELEMENT_LABEL[el] || el,
    pillars,
    panels,
    hasHour: Boolean(me.time),
    hasEngine: Boolean(advanced),
    bars,
    overflowing,
    emptyEls,
    strong: {
      e: strongEl,
      label: ELEMENT_LABEL[strongEl],
      text: ELEMENT_TRAIT[strongEl].strong,
      life: ELEMENT_TRAIT[strongEl].overLife,
    },
    weak: {
      e: weakEl,
      label: ELEMENT_LABEL[weakEl],
      text: ELEMENT_TRAIT[weakEl].lack,
      fills: ELEMENT_TRAIT[weakEl].fills,
      life: ELEMENT_TRAIT[weakEl].lackLife,
      also: weakAlso,
    },
    godBars,
    godTop,
    godTopLabel: GOD_GROUP_LABEL[godTop]?.label || '균형',
    relations: relationLines,
    areas,
    year: packFlow(flow.year, YEAR_FLOW),
    month: packFlow(flow.month, MONTH_FLOW),
    strength: {
      key: strengthKey,
      label: strengthInfo.label,
      plain: strengthInfo.plain,
      desc: strengthInfo.desc,
      score: strengthScore,
      inner: innerN,
      outer: outerN,
      innerPct,
      outerPct,
      adjusted: strengthKey !== engineStrength,
    },
    geukguk: {
      key: geukKey,
      name: engineGeuk && specialGeuk ? engineGeuk : geukKey,
      plain: geukInfo.plain,
      desc: geukInfo.desc,
      fit: geukInfo.fit,
      basis: monthGod ? `달 기둥 지지 (아래 글자·속기운) ${monthPillar.branch}의 '${godPlain(monthGod)}' 기준으로 봤어요` : '',
      engine: engineGeuk,
      adjusted: Boolean(engineGeuk && !specialGeuk && ['종왕격', '종약격'].includes(engineGeuk)),
    },
    yongsin: yongInfo
      ? { element: yongEl, label: yongInfo.plain, why: yongInfo.why, how: yongInfo.how, stems: advanced?.yongsin?.stems || [] }
      : {
        element: '',
        label: ELEMENT_LABEL[weakEl],
        why: `지금 네 사주에서 제일 비어 있는 쪽이 ${ELEMENT_LABEL[weakEl]} 기운이에요. 그쪽을 채우는 게 균형에 맞아요.`,
        how: ELEMENT_TRAIT[weakEl].fills,
        stems: [],
      },
    sinsal: { core: sinsalCore, second: sinsalSecond },
    sinsalStory: buildSinsalNarrative(me, advanced),
    gongmang: {
      branches: advanced?.gongmang || [],
      desc: GONGMANG.desc,
      how: GONGMANG.how,
    },
    gongmangStory: buildGongmangStory(me, advanced),
    story: buildPillarNarrative(me, advanced),
    daeun: {
      startAge: advanced?.daeun?.startAge ?? null,
      list: daeunList,
      current: daeunCurrent,
      next: daeunNext,
    },
  };
}
