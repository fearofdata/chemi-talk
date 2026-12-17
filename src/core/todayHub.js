/**
 * 오늘 탭 조립 — 오늘 일진 × 내 사주(× 내 사람들) → 20개 카드 값
 * 계산은 core/saju.js(일진·관계)와 core/todayFortune.js(오늘 지수)를 쓰고,
 * 문구는 content/todayHub.js 풀에서 날짜·원국을 씨앗으로 골라 쓴다.
 */
import { computeTodayIljin, GENERATES, CONTROLS, ELEMENT_LABEL } from './saju.js';
import { todayScore, decisionOf } from './todayFortune.js';
import { pick } from './scoring.js';
import { DECISION_WHY } from '../content/calendar.js';
import {
  HUB_LINE, HUB_DECISION, HUB_MISTAKE, HUB_MOVE,
  WEEK_POS, WEEK_TAIL, HUB_TIME, GOLDEN_HOURS, GOLDEN_NOTE, TOMORROW,
  WORK_TAIL, WALLET, FOCUS_METHOD, DISTRACT, DISTRACT_GOD,
  GAP_INNER, GOD_MASK, GOD_HIDDEN, GAP_REL, TALK_TONE, TALK_GOD,
  ELEMENT_WORD, PERSON_LINE, ATTRACT, HELPFUL, HANDLE, WORDS,
  CHANCE, ACTIONS, EMPTY_TIPS, FOOD, BITE_TAIL, AMULET, NIGHT,
} from '../content/todayHub.js';

const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];
const TIER_WORD = { good: '좋음', flat: '무난함', low: '낮음' };

function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) % 1000003;
  return h;
}

function dateLabelOf(date) {
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${DAY_NAMES[date.getDay()]}요일`;
}

/** 앞 문장과 같은 말이 뒤에 또 나오면 겹치는 문장을 덜어낸다 */
function bigrams(s = '') {
  const t = s.replace(/[\s.,!?~·]/g, '');
  const out = new Set();
  for (let i = 0; i < t.length - 1; i += 1) out.add(t.slice(i, i + 2));
  return out;
}

function tooSimilar(a = '', b = '') {
  if (b.length < 8) return false;
  const A = bigrams(a);
  const B = bigrams(b);
  if (!A.size || !B.size) return false;
  let hit = 0;
  B.forEach((g) => { if (A.has(g)) hit += 1; });
  return hit / B.size >= 0.5;
}

function avoidRepeat(first = '', second = '') {
  if (!first) return second;
  const sentences = String(second).split('.').map((s) => s.trim()).filter(Boolean);
  const keep = sentences.filter((sentence) => !tooSimilar(first, sentence));
  if (!keep.length) return first;
  return `${first} ${keep.join('. ')}.`;
}

function addDays(date, n) {
  const d = new Date(date.getTime());
  d.setDate(d.getDate() + n);
  return d;
}

/** 7 → '오전 7시~9시', 13 → '오후 1시~3시', 20 → '밤 8시~10시' */
function timeRangeLabel(start, end) {
  const prefix = start < 12 ? '오전' : start < 18 ? '오후' : '밤';
  const to12 = (h) => (h > 12 ? h - 12 : h);
  return `${prefix} ${to12(start)}시~${to12(end)}시`;
}

/** 나를 채워주는 기운(나를 낳는 오행) / 나를 누르는 기운 */
function supporterOf(el) {
  return Object.keys(GENERATES).find((k) => GENERATES[k] === el) || '수';
}
function presserOf(el) {
  return Object.keys(CONTROLS).find((k) => CONTROLS[k] === el) || '화';
}

/**
 * @param {object} me      내 원국(computeSaju + name)
 * @param {object} iljin   오늘 일진
 * @param {object} self    내 리포트(balance·core)
 * @param {object} daily   오늘의 매치 { nice, worst } | null
 * @param {object} fortune 오늘의 운세 카드 값(buildToday 결과)
 * @param {Date}   date    오늘 날짜
 */
export function buildTodayHub(me, iljin, self, daily, fortune, date = new Date()) {  const t = todayScore(me, iljin);
  const key = t.key;
  const seed = `${me.key}|${iljin.date}`;
  const pickFor = (pool, tag) => pick(pool, `${seed}|${tag}`);
  const dom = me.godDominant || '비겁';
  const hiddenGod = me.advanced?.ok ? (me.advanced.hidden?.day?.[0]?.group || '') : '';

  const stemEl = iljin.stemElement;
  const branchEl = iljin.branchElement;
  const elementLabel = stemEl === branchEl
    ? `${ELEMENT_LABEL[stemEl]} 기운`
    : `${ELEMENT_LABEL[stemEl]} · ${ELEMENT_LABEL[branchEl]}`;

  /* ── 내일 ── */
  const tomorrowIljin = computeTodayIljin(addDays(date, 1));
  const tm = todayScore(me, tomorrowIljin);
  const tomorrowLabel = `${tomorrowIljin.stem}${tomorrowIljin.branch}일`;

  /* ── 사람 ── */
  const goodEl = supporterOf(me.dayElement);
  const badEl = presserOf(me.dayElement);
  const peopleBody = `오늘은 ${ELEMENT_WORD[goodEl]} 사람이 잘 붙고, ${ELEMENT_WORD[badEl]} 사람과는 말이 엇갈리기 쉬워요.`;
  const links = [];
  if (daily?.nice) {
    links.push({
      role: 'good',
      id: daily.nice.person.id,
      name: daily.nice.person.name,
      score: daily.nice.score,
      line: pickFor(PERSON_LINE.good, `person-good-${daily.nice.person.id}`),
    });
  }
  if (daily?.worst && daily.worst.person.id !== daily.nice?.person.id) {
    links.push({
      role: 'caution',
      id: daily.worst.person.id,
      name: daily.worst.person.name,
      score: daily.worst.score,
      line: pickFor(PERSON_LINE.caution, `person-bad-${daily.worst.person.id}`),
    });
  }

  /* ── 오늘 해치울 작은 것 3개 ── */
  const pool = ACTIONS[key];
  const start = hashStr(`${seed}|acts`) % pool.length;
  const checks = [0, 1, 2].map((i) => ({ id: `c${i + 1}`, text: pool[(start + i) % pool.length] }));

  /* ── 한 입·소품 ── */
  const lacking = me.lacking || '수';
  const food = FOOD[lacking];
  const decision = HUB_DECISION[key];
  /* 신호등은 점수 등급 하나로만 정한다 — 같은 날 오늘 탭과 달력이 다른 신호를 내지 않게 */
  const decCode = decisionOf(t.score);
  const decWhy = decision.code === decCode ? decision.lines : (DECISION_WHY[decCode] || decision.lines);
  const decLabel = decCode === 'O' ? '밀어도 됨' : decCode === '△' ? '확인하고 결정' : '오늘은 미루기';
  const golden = GOLDEN_HOURS[stemEl] || GOLDEN_HOURS.수;

  const chapters = [
    {
      key: 'day',
      title: '오늘 하루, 대충 이런 날',
      items: [
        {
          key: 'week',
          title: '이번 주에서 오늘',
          body: `${WEEK_POS[date.getDay()]} ${pickFor(WEEK_TAIL[key], 'week')}`,
        },
        {
          key: 'time',
          title: '오전 · 오후 · 밤 기분',
          rows: [
            { k: '오전', v: pickFor(HUB_TIME[key].morning, 'am') },
            { k: '오후', v: pickFor(HUB_TIME[key].afternoon, 'pm') },
            { k: '밤', v: pickFor(HUB_TIME[key].night, 'night') },
          ],
        },
        {
          key: 'golden',
          title: '제일 잘 풀리는 시간',
          chip: timeRangeLabel(golden[0], golden[1]),
          body: pickFor(GOLDEN_NOTE[key], 'golden'),
        },
        {
          key: 'tomorrow',
          title: '내일은 미리 보면',
          chip: tomorrowLabel,
          body: pickFor(TOMORROW[tm.key], 'tomorrow'),
        },
      ],
    },
    {
      key: 'work',
      title: '일하고 돈 쓸 때 걸리는 것들',
      items: [
        {
          key: 'worktime',
          title: '오늘 일 · 결정 타이밍',
          body: avoidRepeat(fortune?.points?.[0]?.v || '', pickFor(WORK_TAIL[key], 'work')),
        },
        {
          key: 'money',
          title: '지갑 조심할 순간',
          body: avoidRepeat(fortune?.points?.[1]?.v || '', pickFor(WALLET[key], 'money')),
        },
        {
          key: 'focus',
          title: '오늘 집중 잘 되는 자리',
          body: `자리는 ${fortune?.lucky?.place || '조용한 자리'}. ${pickFor(FOCUS_METHOD[key], 'focus')}`,
        },
        {
          key: 'distract',
          title: '일하다 딴길 새는 포인트',
          body: `${pickFor(DISTRACT[key], 'distract')} ${DISTRACT_GOD[dom] || ''}`.trim(),
        },
      ],
    },
    {
      key: 'people',
      title: '사람 만나고 톡할 때',
      items: [
        {
          key: 'gap',
          title: '겉이랑 속이 다른 이유',
          body: `속은 ${GAP_INNER[me.dayElement]}인데 밖에서는 ${GOD_MASK[dom] || '괜찮은 척 넘기는 얼굴'}. ${hiddenGod ? `그 밑에는 ${GOD_HIDDEN[hiddenGod]}이 깔려 있어요. ` : ''}${pickFor(GAP_REL[key], 'gap')}`,
        },
        {
          key: 'talk',
          title: '오늘 잘 먹히는 톡 말투',
          body: `${pickFor(TALK_TONE[key], 'talk')} ${TALK_GOD[dom] || ''}`.trim(),
        },
        {
          key: 'people-match',
          title: '오늘 잘 붙는 사람 · 피할 사람',
          body: peopleBody,
          links,
          empty: links.length ? '' : '내 사람들을 등록하면 오늘 누구랑 잘 붙는지 이름으로 짚어줘요.',
        },
        {
          key: 'attract',
          title: '오늘 끌리는 사람 vs 도움 되는 사람',
          rows: [
            { k: '끌리는 쪽', v: pickFor(ATTRACT[key], 'attract') },
            { k: '도움 되는 쪽', v: pickFor(HELPFUL[key], 'helpful') },
          ],
        },
        {
          key: 'handle',
          title: '누가 건드려도 넘기는 법',
          body: pickFor(HANDLE[key], 'handle'),
        },
        {
          key: 'words',
          title: '오늘 입 밖에 내지 말 말',
          body: pickFor(WORDS[key], 'words'),
        },
      ],
    },
    {
      key: 'night',
      title: '오늘 하나만 챙기고 자려면',
      items: [
        {
          key: 'chance',
          title: '은근히 들어오는 기회',
          body: pickFor(CHANCE[key], 'chance'),
        },
        {
          key: 'checks',
          title: '오늘 해치울 작은 것 3개',
          checks,
        },
        {
          key: 'empty',
          title: '오늘 비울 것 하나',
          body: pickFor(EMPTY_TIPS, 'empty'),
        },
        {
          key: 'bite',
          title: '기분 풀리는 한 입 · 손에 쥘 소품',
          body: `입에는 ${food}. ${BITE_TAIL[key]}`,
          chips: [
            { k: '색', v: fortune?.lucky?.color || '파랑' },
            { k: '방향', v: fortune?.lucky?.direction || '북쪽' },
            { k: '자리', v: fortune?.lucky?.place || '조용한 자리' },
          ],
        },
        {
          key: 'amulet',
          title: '오늘의 한 줄 부적',
          body: pickFor(AMULET[key], 'amulet'),
          share: true,
        },
        {
          key: 'night',
          title: '잠들기 전에 털고 갈 생각',
          body: pickFor(NIGHT[key], 'reflection'),
        },
      ],
    },
  ];

  return {
    date: iljin.date,
    dateLabel: dateLabelOf(date),
    iljinLabel: `${iljin.stem}${iljin.branch}일`,
    elementLabel,
    key,
    score: t.score,
    tier: t.tier,
    tierWord: TIER_WORD[t.tier],
    summary: {
      headline: fortune?.headline || '',
      line: pickFor(HUB_LINE[key], 'line'),
      decision: {
        code: decCode,
        label: decLabel,
        why: pickFor(decWhy, 'decision'),
      },
      mistake: pickFor(HUB_MISTAKE[key], 'mistake'),
      move: pickFor(HUB_MOVE[key], 'move'),
    },
    chapters,
    /* 2장 '내일은 미리 보면' 카드 — 점수·등급·한 줄을 카드 안에 바로 채운다 */
    tomorrow: {
      label: tomorrowLabel,
      score: tm.score,
      tier: tm.tier,
      tierWord: TIER_WORD[tm.tier],
      line: pickFor(TOMORROW[tm.key], 'tomorrow'),
    },
    golden: timeRangeLabel(golden[0], golden[1]),
    amulet: pickFor(AMULET[key], 'amulet'),
    share: {
      name: me.name || '나',
      headline: fortune?.headline || '',
      amulet: pickFor(AMULET[key], 'amulet'),
      score: t.score,
      tierWord: TIER_WORD[t.tier],
    },
  };
}
