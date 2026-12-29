/**
 * 이야기 조립 — 네 기둥 스토리 · 종합 판단 · 신살 자리별 해석 · 비어 있는 자리(공망)
 * 계산 값은 core/saju.js + core/sajuEngine.js 결과를 쓰고, 여기서는 문장을 엮기만 한다.
 * 문구는 content/pillarStory.js · tenGods.js · sajuAdvanced.js · sajuReport.js.
 */
import { TEN_GOD_GROUP, ELEMENT_LABEL } from './saju.js';
import { PILLAR_POSITION, DAY_STEM_SELF, TEN_GOD_MEANING } from '../content/tenGods.js';
import { GEUKGUK, DAY_STRENGTH, STAGES12, SINSAL_INFO, GONGMANG, salPlain } from '../content/sajuAdvanced.js';
import { ELEMENT_TRAIT, GOD_GROUP_LABEL } from '../content/sajuReport.js';
import { PILLAR_STORY, HIDDEN_LAYER, SUMMARY, SINSAL_STORY, STORY_LABEL } from '../content/pillarStory.js';

const KEYS = ['year', 'month', 'day', 'hour'];
const HARD_SALS = ['양인살', '현침살', '백호', '괴강'];

const groupOf = (god) => TEN_GOD_GROUP[god] || '';

/** 받침 여부로 '이/가' */
function iGa(word = '') {
  const last = word.charCodeAt(word.length - 1) - 0xac00;
  const hasJong = last >= 0 && last <= 11171 && last % 28 !== 0;
  return hasJong ? '이' : '가';
}

/** 받침 여부로 '을/를' */
function eulReul(word = '') {
  const last = word.charCodeAt(word.length - 1) - 0xac00;
  const hasJong = last >= 0 && last <= 11171 && last % 28 !== 0;
  return hasJong ? '을' : '를';
}

function pillarByKey(me) {
  return Object.fromEntries((me.pillarsDetail || []).map((p) => [p.key, p]));
}

function firstHiddenGroup(adv, key) {
  const list = adv && adv.hidden ? adv.hidden[key] : null;
  const g = list && list[0] ? list[0].group : '';
  return g && HIDDEN_LAYER[g] ? g : '';
}

/* ── ① 네 기둥 이야기 ─────────────────────────────────────────── */
export function buildPillarNarrative(me, adv) {
  const byKey = pillarByKey(me);
  const stem = me.dayStem || '갑';
  const self = DAY_STEM_SELF[stem] || DAY_STEM_SELF.갑;

  const pillars = KEYS.map((key) => {
    const pos = PILLAR_POSITION[key];
    const p = byKey[key];
    if (!p) {
      return {
        key,
        label: pos.label,
        field: pos.field,
        stage: pos.stage,
        headline: '아직 비어 있는 자리',
        body: STORY_LABEL.emptyHour,
        clause: SUMMARY.hourEmpty,
        hidden: '',
        stagePlain: '',
        empty: true,
      };
    }
    const primaryGod = key === 'day' ? (p.branchGod || '') : (p.stemGod || p.branchGod || '');
    const book = PILLAR_STORY[key] || {};
    const block = book[primaryGod] || book[groupOf(primaryGod)] || null;
    const stage = adv && adv.stages ? adv.stages[key] : '';
    const stagePlain = STAGES12[stage] || '';
    const hGroup = firstHiddenGroup(adv, key);
    const hidden = hGroup ? HIDDEN_LAYER[hGroup] : '';
    return {
      key,
      label: pos.label,
      field: pos.field,
      stage: pos.stage,
      headline: block ? block.title : '담백하게 이어지는 결',
      body: block ? block.body : '',
      clause: block ? block.clause : '담백하게 이어지는 자리',
      hidden,
      stageLabel: stage,
      stagePlain,
      empty: false,
    };
  });

  /* ── 종합: 네 기둥을 겹쳐 한 사람으로 ── */
  const lacking = me.lacking || '수';
  const dominant = me.dominant || '목';
  const strengthKey = adv && adv.ok ? adv.strength : 'neutral';
  const strength = DAY_STRENGTH[strengthKey] || DAY_STRENGTH.neutral;
  const geukKey = adv && adv.ok ? adv.geukgukKey : '기타';
  const geuk = GEUKGUK[geukKey] || GEUKGUK.기타;
  const trait = ELEMENT_TRAIT[lacking] || ELEMENT_TRAIT.수;
  const fill = (tpl, map) => Object.entries(map).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, v), tpl);

  const p1 = fill(SUMMARY.lead, {
    image: self.plain || '',
    strengthLine: SUMMARY.strengthLine[strengthKey] || SUMMARY.strengthLine.neutral,
    geukgukLine: SUMMARY.geukgukLine[geukKey] || SUMMARY.geukgukLine.기타,
  });

  const p2 = fill(SUMMARY.pillars, {
    year: pillars[0].clause,
    month: pillars[1].clause,
    day: pillars[2].clause,
    hour: pillars[3].clause,
    dominant: ELEMENT_LABEL[dominant] || dominant,
    dominantLine: SUMMARY.dominantLine[dominant] || SUMMARY.dominantLine.목,
  });

  const p3 = fill(SUMMARY.fill, {
    lacking: ELEMENT_LABEL[lacking] || lacking,
    firstFill: (trait.fills && trait.fills[0]) || '산책 한 번',
  });

  const p4 = fill(SUMMARY.closing, {
    name: me.name || '나',
    nickname: self.plain,
    strengthPlain: strength.plain,
    pace: SUMMARY.pace[strengthKey] || SUMMARY.pace.neutral,
    lackShort: SUMMARY.lackShort[lacking] || '',
  });

  return {
    pillars,
    summary: {
      title: STORY_LABEL.summaryTitle,
      hint: STORY_LABEL.summaryHint,
      headline: `${self.plain} · ${strength.plain}`,
      paragraphs: [p1, p2, p3, p4],
    },
  };
}

/* ── ② 신살을 기둥별로 ────────────────────────────────────────── */
export function buildSinsalNarrative(me, adv) {
  const byKey = pillarByKey(me);
  const hasHour = Boolean(me.time);
  const emptyInfo = (name, tier) => ({
    name,
    tier,
    good: true,
    plain: name.replace(/살$/, ''),
    desc: '이 사주에서 눈에 띄는 자리예요.',
    at: '이 자리에서는 내 생활 방식에 맞춰 쓰면 편해요.',
  });

  const groups = KEYS.map((key) => {
    const pos = PILLAR_POSITION[key];
    const p = byKey[key];
    if (!p) {
      return {
        key, label: pos.label, field: pos.field, core: [], secondary: [], empty: true, missing: true,
      };
    }
    const tiers = adv && adv.salByPillar ? adv.salByPillar[key] : null;
    const coreNames = tiers && tiers.core ? tiers.core : [];
    const secondNames = tiers && tiers.secondary ? (tiers.secondary || []).filter((s) => !coreNames.includes(s)) : [];
    const mapSal = (tier) => (name) => {
      const info = SINSAL_INFO[name] || emptyInfo(name, tier);
      return { name, tier, good: info.good !== false, plain: info.plain, at: (info.at && info.at[key]) || info.desc || '' };
    };
    return {
      key,
      label: pos.label,
      field: pos.field,
      core: coreNames.map(mapSal('core')),
      secondary: secondNames.map(mapSal('second')),
      empty: false,
      missing: false,
    };
  });

  const all = groups.flatMap((g) => [...g.core, ...g.secondary]);
  const dayGroup = groups.find((g) => g.key === 'day');
  const dayNames = dayGroup ? dayGroup.core.map((s) => s.name) : [];
  const coreAll = groups.flatMap((g) => g.core);
  const goodCore = coreAll.filter((s) => s.good);
  const hardCore = coreAll.filter((s) => !s.good);
  const hardInDay = dayGroup ? dayGroup.core.find((s) => !s.good) : null;
  const firstHard = hardInDay || hardCore[0] || null;

  const dayPlain = dayNames.map(salPlain);
  let open;
  if (dayNames.length === 0) open = SINSAL_STORY.openDayNone;
  else if (dayNames.length === 1) {
    open = SINSAL_STORY.openDayOne.replaceAll('{names}', dayPlain[0]).replaceAll('{josa}', iGa(dayPlain[0]));
  } else {
    open = SINSAL_STORY.openDayMany.replaceAll('{names}', dayPlain.join(' · ')).replaceAll('{josa}', iGa(dayPlain[dayPlain.length - 1]));
  }

  let close;
  if (!all.length) close = SINSAL_STORY.closeEmpty;
  else if (hardCore.length && goodCore.length) {
    const hardName = firstHard ? salPlain(firstHard.name) : '결단이 센 기운';
    close = SINSAL_STORY.closeMixed
      .replaceAll('{dayName}', dayPlain[0] || (all[0] && salPlain(all[0].name)) || '이 자리')
      .replaceAll('{hardName}', hardName)
      .replaceAll('{josa2}', eulReul(hardName));
  } else if (hardCore.length && !goodCore.length) {
    close = SINSAL_STORY.closeHard.replaceAll('{dayName}', dayPlain[0] || (all[0] && salPlain(all[0].name)) || '이 자리');
  } else {
    close = SINSAL_STORY.closeGood.replaceAll('{dayName}', dayPlain[0] || (all[0] && salPlain(all[0].name)) || '이 자리');
  }

  const bullets = [];
  groups.forEach((g) => {
    [...g.core, ...g.secondary].forEach((s) => {
      bullets.push({ pillar: g.label, field: g.field, ...s });
    });
  });

  return {
    groups,
    bullets,
    story: {
      open,
      walkLead: SINSAL_STORY.walkLead,
      close,
    },
    counts: {
      core: coreAll.length,
      second: all.length - coreAll.length,
    },
    missingHour: !hasHour,
  };
}

/* ── ③ 비어 있는 자리(공망)를 영역으로 ────────────────────────── */
export function buildGongmangStory(me, adv) {
  const byKey = pillarByKey(me);
  const branches = (adv && adv.gongmang) || [];
  const areas = [];
  branches.forEach((b) => {
    const hit = KEYS.map((k) => byKey[k]).find((p) => p && p.branch === b.branch);
    const key = hit ? hit.key : null;
    if (!key) return;
    if (areas.some((a) => a.key === key)) return;
    const info = GONGMANG.areas[key];
    areas.push({ key, branch: b.branch, element: b.element, ...info });
  });
  if (!areas.length) {
    areas.push({ key: 'none', branch: branches.map((b) => b.branch).join(' · '), element: '', ...GONGMANG.areas.none });
  }
  return {
    branches,
    metaphor: GONGMANG.metaphor,
    desc: GONGMANG.desc,
    how: GONGMANG.how,
    areas,
  };
}

export { GOD_GROUP_LABEL };
