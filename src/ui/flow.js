/**
 * v11.8 — 그리드 아래로 이어지는 콘텐츠도 '같은 벤토'
 *
 * 첫 화면 그리드(.bn-grid)는 그대로 두고, 스크롤을 내렸을 때 나오는 콘텐츠를
 * 1열 흰 박스 줄글에서 2열 벤토 카드(24px · 10px)로 다시 짠다.
 *
 *  · 섹션마다 얇은 머리글 한 줄(번호 + 이름)만 두고 바로 아래 카드가 이어진다.
 *  · 카드 안은 라벨(작게) → 핵심 한 줄(크게) → 보조 설명(작게) 순서.
 *  · 색은 첫 화면과 같은 토큰을 성격에 맞춰 되풀이한다.
 *      연두 #A3E635 — 점수·긍정 포인트·좋은 날 / 연보라 #C4B5FD — 시간대·대화 팁·조언
 *      블랙 #111827 — 핵심 행동·경고·지뢰 / 오행색·노랑·빨강 — 기운·대비·조심
 *      흰색 — 원국표·복사·상세 버튼
 *  · 콘텐츠는 접지 않는다. 카드를 눌러야 보이는 숨김 없음 — 스크롤로 다 읽힌다.
 *  · 카드 하나가 곧 버튼인 자리(체크리스트)는 카드 전체가 눌린다.
 */
import { ELEMENT_LABEL } from '../core/saju.js';
import { CALM, DAY_CHECK } from '../content/trust.js';
import { DAY_DO, DAY_AVOID } from '../content/calendar.js';
import { SITUATIONS } from '../content/archetype.js';
import { SAMPLE_PEOPLE } from '../content/samples.js';
import { pick, talkOf } from '../core/scoring.js';
import { clip, colorHex, safe, vBars, vPillars } from './feed.js';
import { pairView, RELATIONS } from './views.js';
import { evidenceRows } from './evidence.js';
import * as d from './dom.js';

const es = (t) => d.esc(safe(t));
const elLabel = (e) => ELEMENT_LABEL[e] || e || '';
const decMark = (code) => ({ O: '○', X: '×', '△': '△' }[code] || code || '');
const PILL_ORDER = ['year', 'month', 'day', 'hour'];
const REL_WORD = { in: '받는 날', out: '내보내는 날', same: '같은 날', press: '눌리는 날', push: '미는 날' };

/* 오행 색면 — 두 겹 그라데이션. 흰 글자가 안전하게 읽히는 채도로만 쓴다 */
const EL_FACE = {
  목: ['#4e8f5b', '#2f6040'],
  화: ['#d9482f', '#9e2c1c'],
  토: ['#b8862e', '#87601a'],
  금: ['#8a9099', '#5b626b'],
  수: ['#3a5c86', '#22395a'],
};
const faceVars = (el) => {
  const f = EL_FACE[el] || EL_FACE.수;
  return `--c1:${f[0]};--c2:${f[1]}`;
};

/* ── 카드 안에서 쓰는 조각 ──────────────────────────────── */

const CP = (t) => (t ? `<p class="bn-cp">${es(t)}</p>` : '');
const CNOTE = (t) => (t ? `<p class="bn-cnote">${es(t)}</p>` : '');
const CROWS = (items) => {
  const list = (items || []).filter((x) => x && x.v);
  if (!list.length) return '';
  return `<div class="bn-crows">${list.map((x) => `<div class="bn-crow"><span class="bn-crk">${es(x.k)}</span><span class="bn-crv">${es(x.v)}</span></div>`).join('')}</div>`;
};
const CLIST = (items) => {
  const list = (items || []).filter(Boolean);
  if (!list.length) return '';
  return `<ul class="bn-clist">${list.map((x) => `<li>${es(x)}</li>`).join('')}</ul>`;
};
const CTAGS = (items) => {
  const list = (items || []).filter((x) => x && x.v);
  if (!list.length) return '';
  return `<div class="bn-ctags">${list.map((x) => `<span class="bn-ctag"><i>${es(x.k)}</i>${es(x.v)}</span>`).join('')}</div>`;
};
const FBTN = (label, act, extra = '') => `<button type="button" class="bn-fbtn" data-act="${act}" ${extra}>${es(label)}</button>`;
const CACT = (btns) => {
  const list = (btns || []).filter(Boolean);
  return list.length ? `<div class="bn-cact">${list.join('')}</div>` : '';
};

/** 첫 문장은 크게, 나머지는 아래 설명으로 — 두 줄짜리 글을 카드 위계에 맞춰 나눈다 */
function splitSent(t) {
  const s = String(t || '').trim();
  const m = s.match(/^[^.!?。]*[.!?。]/);
  if (!m) return [s, ''];
  return [m[0].trim(), s.slice(m[0].length).trim()];
}

/**
 * 벤토 카드 한 장.
 *  tone  색 토큰(c-lime·c-lav·c-ink·c-white·c-tint·c-el·c-duo·c-yellow·c-care)
 *  span  '' | 'wide'(2칸) | 'sq'(1:1) | 'tall'(2행)
 *  big   큰 글(이미 escape 한 HTML), body 보조 설명(HTML), foot 맨 아래 작은 글
 */
export function fcard(o = {}) {
  const { tone = 'c-white', span = '', cls = '', style = '', label = '', big = '', bigCls = '', body = '', foot = '', tag = 'div', attrs = '' } = o;
  const klass = ['bn-c', tone, span, cls].filter(Boolean).join(' ');
  return `<${tag} class="${klass}"${style ? ` style="${style}"` : ''}${attrs ? ` ${attrs}` : ''}>`
    + (label ? `<span class="bn-ck">${es(label)}</span>` : '')
    + (big ? `<span class="bn-cv${bigCls ? ` ${bigCls}` : ''}">${big}</span>` : '')
    + (body ? `<div class="bn-cb">${body}</div>` : '')
    + (foot ? `<span class="bn-cf">${es(foot)}</span>` : '')
    + `</${tag}>`;
}

/** 얇은 섹션 머리 + 2열 벤토 카드 무리 */
export function group(key, no, label, cards, aside = '') {
  const html = Array.isArray(cards) ? cards.filter(Boolean).join('') : String(cards || '');
  if (!html) return '';
  return `<section class="bn-fs" id="bn-s-${key}" data-bento-sec="${key}">
    <div class="bn-fh"><i>${es(no)}</i><span>${es(label)}</span>${aside ? `<em data-fh-aside>${es(aside)}</em>` : ''}</div>
    <div class="bn-fg">${html}</div>
  </section>`;
}

/** 사주 근거 — 시트와 같은 값으로 카드 한 장 */
function whyGroup(app, no, key) {
  const { lead, rows, basis } = evidenceRows(app, key);
  return group('why', no, '사주 근거', [
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '왜 이렇게 나왔나요',
      big: `<span class="bn-cv sm">${es(lead)}</span>`,
      body: CROWS(rows) + CNOTE(`계산 기준 — ${basis}. 사건을 예언하지 않고, 오늘 어떻게 쓰면 좋을지만 봅니다.`),
    }),
  ]);
}

/** 체크리스트 카드 — 카드 전체가 눌려서 체크된다(안쪽에 네모 상자 하나) */
function checkCard(app, c, i, total) {
  const on = Boolean(app.checks?.[c.id]);
  const last = i === total - 1;
  const klass = ['bn-c', last ? 'c-lime' : 'c-white', last ? 'wide' : '', 'bn-check', on ? 'on' : ''].filter(Boolean).join(' ');
  return `<button type="button" class="${klass}" data-act="check-item" data-check="${c.id}" aria-pressed="${on ? 'true' : 'false'}">
    <span class="bn-ck">해치울 것 0${i + 1}</span>
    <span class="bn-cv">${es(c.text)}</span>
    <span class="bn-cf"><i class="bn-chkbox" aria-hidden="true"></i>${on ? '해치웠어요' : '누르면 체크돼요'}</span>
  </button>`;
}

/* ══════════════════════════════════════════════════════════
   오늘
   ══════════════════════════════════════════════════════════ */
export function flowToday(app) {
  const h = app.todayHub || {};
  const sd = app.sajuDetail || {};
  const w = app.dailyWellbeing;
  const sum = h.summary || {};
  const dcs = sum.decision || {};
  const item = (c, k) => (h.chapters || []).find((x) => x.key === c)?.items?.find((i) => i.key === k) || {};
  const timeRows = item('day', 'time').rows || [];
  const checks = item('night', 'checks').checks || [];
  const goldenIt = item('day', 'golden');
  const tomorrow = item('day', 'tomorrow');
  const week = item('day', 'week');
  const worktime = item('work', 'worktime');
  const money = item('work', 'money');
  const focus = item('work', 'focus');
  const distract = item('work', 'distract');
  const talk = item('people', 'talk');
  const peopleMatch = item('people', 'people-match');
  const attract = item('people', 'attract').rows || [];
  const handle = item('people', 'handle');
  const words = item('people', 'words');
  const gapIt = item('people', 'gap');
  const bite = item('night', 'bite');
  const emptyIt = item('night', 'empty');
  const chanceIt = item('night', 'chance');
  const nightIt = item('night', 'night');
  const el = app.today?.stemElement || sd.dayElement || '수';

  /* 01 오늘 점수 */
  const g1 = group('score', '01', '오늘 점수', [
    fcard({
      tone: 'c-lime',
      span: 'wide',
      label: `${h.dateLabel || ''} · ${h.tierWord || ''}`,
      big: `<b class="bn-cnum">${h.score}</b><i class="bn-cnum-i">점</i>`,
      body: CP(sum.line),
      foot: `${h.iljinLabel || ''} · ${h.elementLabel || ''} 기운`,
    }),
    fcard({ tone: 'c-white', label: '일진', big: `<span class="bn-cv">${es(h.iljinLabel)}</span>`, body: CP(`${h.elementLabel}이 도는 날이에요`) }),
    fcard({ tone: 'c-white', label: '오늘 결정', big: `<span class="bn-cv">${decMark(dcs.code)} ${es(dcs.label)}</span>`, body: CP(dcs.why) }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '점수 읽는 법',
      big: '오늘 점수는 이렇게 계산했어요',
      body: CP(CALM.score) + CACT([FBTN('사주 근거', 'open-why', 'data-why="today-1"'), FBTN('처방 전체 보기', 'open-prescription')]),
    }),
  ]);

  /* 02 시간대별 운세 */
  const toneOf = (i) => (i === 2 ? 'c-ink' : 'c-white');
  const g2 = group('one', '02', '시간대별 운세', [
    ...timeRows.map((r, i) => fcard({
      tone: toneOf(i),
      span: i === 2 && timeRows.length === 3 ? 'wide' : '',
      label: `시간대 0${i + 1}`,
      big: `<span class="bn-cv lg">${es(r.k)}</span>`,
      body: CP(r.v),
    })),
    fcard({ tone: 'c-lime', span: 'wide', label: '골든타임 · 제일 잘 풀리는 시간', big: `<span class="bn-cv">${es(goldenIt.chip || h.golden)}</span>`, body: CP(goldenIt.body) }),
    fcard({ tone: 'c-tint', span: 'wide', label: '이번 주에서 오늘', big: `<span class="bn-cv sm">${es(splitSent(week.body)[0])}</span>`, body: CP(splitSent(week.body)[1]), foot: '' }),
    fcard({ tone: 'c-lav', span: 'wide', label: '내일은 미리 보면', big: `<span class="bn-cv">${es(tomorrow.chip || '내일')}</span>`, body: CP(tomorrow.body), foot: '' }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '남겨두기',
      big: '오늘을 한 장으로 남기기',
      body: CACT([FBTN('오늘 카드 저장', 'open-today-share'), FBTN('사주 근거', 'open-why', 'data-why="today-3"')]),
    }),
  ]);

  /* 03 행동 · 체크리스트 */
  const minis = [
    { k: worktime.title, t: worktime.body },
    { k: money.title, t: money.body },
    { k: focus.title, t: focus.body },
    { k: distract.title, t: distract.body },
  ].filter((x) => x.t).map((x) => {
    const [head, rest] = splitSent(x.t);
    return fcard({ tone: 'c-white', label: x.k, big: `<span class="bn-cv sm">${es(head)}</span>`, body: CP(rest) });
  });
  const g3 = group('act', '03', '행동 · 체크리스트', [
    fcard({
      tone: 'c-ink',
      span: 'wide',
      label: '바로 할 것',
      big: `<span class="bn-cv lg">${es(sum.move)}</span>`,
      body: CP('오늘은 이 한 가지만 하면 돼요. 나머지는 내일로 넘겨도 돼요.'),
    }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '피할 실수',
      big: `<span class="bn-cv lg">${es(sum.mistake)}</span>`,
      body: CP(`오늘은 '${dcs.label || ''}' 쪽으로 기운 날이라, 이 하나만 피하면 하루가 편해져요.`),
    }),
    ...minis,
    ...checks.map((c, i) => checkCard(app, c, i, checks.length)),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '더 보기',
      big: '처방에서 오늘 쓸 것만 보기',
      body: CACT([FBTN('처방 전체 보기', 'open-prescription'), FBTN('사주 근거', 'open-why', 'data-why="today-3"')]),
    }),
  ]);

  /* 04 사람 만날 때 */
  const peopleLinks = (peopleMatch.links || []).length
    ? `<div class="bn-ppl">${peopleMatch.links.map((l) => `<button type="button" class="bn-ppl-i ${l.role}" data-act="open-person" data-id="${d.esc(l.id)}"><b>${es(l.name)}</b><span>${l.score}점 · ${es(l.line)}</span></button>`).join('')}</div>`
    : (peopleMatch.empty ? CNOTE(peopleMatch.empty) : '');
  const g4 = group('energy', '04', '사람 만날 때', [
    fcard({ tone: 'c-lav', span: 'wide', label: '오늘 잘 먹히는 톡 말투', big: `<span class="bn-cv">${es(splitSent(talk.body)[0])}</span>`, body: CP(splitSent(talk.body)[1]) || (talk.body ? '' : CP('')) }),
    fcard({ tone: 'c-white', span: 'wide', label: '잘 붙는 사람 · 피할 사람', big: `<span class="bn-cv sm">${es(splitSent(peopleMatch.body)[0])}</span>`, body: CP(splitSent(peopleMatch.body)[1]) + peopleLinks }),
    ...attract.map((r, i) => fcard({
      tone: i === 0 ? 'c-lime' : 'c-white',
      label: r.k,
      big: `<span class="bn-cv sm">${es(splitSent(r.v)[0])}</span>`,
      body: CP(splitSent(r.v)[1]),
    })),
    fcard({ tone: 'c-white', label: '누가 건드려도 넘기는 법', big: `<span class="bn-cv sm">${es(splitSent(handle.body)[0])}</span>`, body: CP(splitSent(handle.body)[1]) }),
    fcard({ tone: 'c-ink', label: '입 밖에 내지 말 말', big: `<span class="bn-cv sm">${es(splitSent(words.body)[0])}</span>`, body: CP(splitSent(words.body)[1]) }),
    fcard({ tone: 'c-lav', span: 'wide', label: '겉과 속이 다른 이유', big: `<span class="bn-cv sm">${es(splitSent(gapIt.body)[0])}</span>`, body: CP(splitSent(gapIt.body)[1]), foot: '' }),
    fcard({ tone: 'c-white', span: 'wide', label: '더 보기',
      big: '이 사람과 케미 열어보기', body: CACT([FBTN('케미 보기', 'go-chemi'), FBTN('사주 근거', 'open-why', 'data-why="today-3"')]) }),
  ]);

  /* 05 몸 · 음식 · 색 · 방위 */
  const meals = (w?.meals || []).slice(0, 3);
  const g5 = group('body', '05', '몸 · 음식 · 색 · 방위', w
    ? [
      fcard({
        tone: 'c-white',
        span: 'wide',
        label: `${w.label} 체질 · ${w.today?.condition?.label || '오늘 컨디션'}`,
        big: `<span class="bn-cv">${es(splitSent(w.today?.condition?.line)[0])}</span>`,
        body: CP(splitSent(w.today?.condition?.line)[1]) + CP(w.body),
      }),
      ...meals.map((m, i) => fcard({
        tone: i === 0 ? 'c-white' : 'c-white',
        span: i === meals.length - 1 && meals.length === 3 ? 'wide' : '',
        label: m.when,
        big: `<span class="bn-cv sm">${es(m.base || m.menu)}</span>`,
        body: CP(m.extra || ''),
      })),
      fcard({ tone: 'c-white', label: '잠', big: `<span class="bn-cv sm">${es(splitSent(w.sleep)[0])}</span>`, body: CP(splitSent(w.sleep)[1]) }),
      fcard({ tone: 'c-white', label: '움직임', big: `<span class="bn-cv sm">${es(splitSent(w.workout || (w.activity || [])[0] || '')[0])}</span>`, body: CP(splitSent(w.workout || (w.activity || [])[0] || '')[1]) }),
      fcard({ tone: 'c-care', label: '덜어낼 것', big: `<span class="bn-cv sm">${es((w.avoid || []).join(' · '))}</span>`, body: CP('오늘은 이쪽을 한 번만 참아 보세요.') }),
      fcard({ tone: 'c-white', label: '오늘 입에', big: `<span class="bn-cv sm">${es((w.eat || []).map((e) => e.name || e).slice(0, 2).join(' · '))}</span>`, body: CP((w.eat || [])[0]?.why) }),
      fcard({
        tone: 'c-el',
        span: 'wide',
        style: faceVars(sd.yongsin?.element || w.element),
        label: '오늘 챙길 색 · 방위 · 자리',
        big: `<span class="bn-cv">${es((bite.chips || []).map((c) => c.v).join(' · ') || '색과 방위')}</span>`,
        body: CTAGS(bite.chips),
      }),
      fcard({ tone: 'c-lime', span: 'wide', label: '기분 풀리는 한 입', big: `<span class="bn-cv sm">${es(splitSent(bite.body)[0])}</span>`, body: CP(splitSent(bite.body)[1]) }),
      fcard({ tone: 'c-white', span: 'wide', label: '더 보기',
      big: '오늘 컨디션의 근거 보기', body: CACT([FBTN('사주 근거', 'open-why', 'data-why="today-4"'), FBTN('내 사주 보기', 'go-me')]) }),
    ]
    : [
      fcard({
        tone: 'c-white',
        span: 'wide',
        label: '오늘 컨디션',
        big: '<span class="bn-cv">출생시간을 넣으면 오늘 컨디션 패턴까지 맞춰 드려요</span>',
        body: CP('지금도 오늘 기운으로 충분히 볼 수 있어요. 시간을 넣으면 체질 쪽이 더 정확해져요.')
          + CACT([FBTN('출생시간 넣기', 'edit-me-time'), FBTN('사주 근거', 'open-why', 'data-why="today-4"')]),
      }),
    ]);

  /* 06 한 줄 부적 */
  const g6 = group('amulet', '06', '한 줄 부적', [
    fcard({
      tone: 'c-ink',
      span: 'wide',
      label: '오늘의 한 줄 부적',
      big: `<span class="bn-cv lg">${es(h.amulet)}</span>`,
      body: CP('하루 한 번 떠올려 보세요. 그걸로 충분해요.'),
    }),
    fcard({ tone: 'c-white', label: '비울 것 하나', big: `<span class="bn-cv sm">${es(splitSent(emptyIt.body)[0])}</span>`, body: CP(splitSent(emptyIt.body)[1]) }),
    fcard({ tone: 'c-lime', label: '은근히 들어오는 기회', big: `<span class="bn-cv sm">${es(splitSent(chanceIt.body)[0])}</span>`, body: CP(splitSent(chanceIt.body)[1]) }),
    fcard({ tone: 'c-lav', span: 'wide', label: '잠들기 전에 털고 갈 생각', big: `<span class="bn-cv sm">${es(splitSent(nightIt.body)[0])}</span>`, body: CP(splitSent(nightIt.body)[1]) }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '더 보기',
      big: '오늘을 한 장으로 남기기',
      body: CACT([FBTN('오늘 카드 저장', 'open-today-share'), FBTN('사주 근거', 'open-why', 'data-why="today-5"')]),
    }),
  ]);

  return [g1, g2, g3, g4, g5, g6, whyGroup(app, '07', 'today-1')].join('');
}

/* ══════════════════════════════════════════════════════════
   내 사주
   ══════════════════════════════════════════════════════════ */
export function flowMe(app) {
  const sd = app.sajuDetail || {};
  const r = app.self || { character: {} };
  const day = (sd.pillars || []).find((p) => p.isDay) || {};
  const byKey = Object.fromEntries((sd.pillars || []).map((p) => [p.key, p]));
  const story = sd.story?.pillars || [];
  const areas = Object.fromEntries((sd.areas || []).map((a) => [a.key, a]));
  const cur = sd.daeun?.current;
  const next = sd.daeun?.next;
  const year = sd.year || {};
  const month = sd.month || {};

  /* 01 네 기둥 풀이 */
  const pillarCards = PILL_ORDER.map((k) => {
    const p = byKey[k];
    const st = story.find((x) => x.key === k);
    if (!p) {
      return fcard({
        tone: 'c-white',
        label: '시주 · 말년',
        big: '<span class="bn-cv sm">시간을 넣으면 채워져요</span>',
        body: CP('출생시간을 넣으면 네 번째 기둥과 말년 이야기가 붙어요.'),
        attrs: 'data-fc="hour"',
      });
    }
    return fcard({
      tone: k === 'day' ? 'c-ink' : 'c-white',
      label: `${p.label} · ${st?.field || ''}`,
      big: `<i class="bn-el" style="background:${colorHex(p.stemElement)}"></i><span class="bn-pil-hj">${es(p.stemHanja)}${es(p.branchHanja)}</span>`,
      body: CP(`${p.stem}${p.branch} · ${elLabel(p.stemElement)} · ${elLabel(p.branchElement)}`) + (st?.stage ? CNOTE(st.stage) : ''),
      attrs: `data-fc="${k}"`,
    });
  });
  const storyCards = PILL_ORDER.map((k) => {
    const p = story.find((x) => x.key === k);
    if (!p) return '';
    return fcard({
      tone: 'c-white',
      span: 'wide',
      label: `${p.label} · ${p.field}`,
      big: `<span class="bn-cv">${es(p.headline)}</span>`,
      body: CP(p.body) + (p.hidden ? CNOTE(p.hidden) : '') + (p.stagePlain ? CNOTE(p.stagePlain) : ''),
    });
  });
  const g1 = group('pillars', '01', '네 기둥 풀이', [
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '원국표',
      big: '<span class="bn-cv sm">네 기둥과 오행을 한눈에</span>',
      body: `<div class="bn-cvisual">${vPillars(sd.pillars || [], sd.hasHour)}</div>`
        + CP('칸을 누르면 그 자리 풀이가 열려요.'),
    }),
    ...pillarCards,
    ...storyCards,
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '더 보기',
      big: '기둥 자세히 보기',
      body: CACT([FBTN('기둥 자세히', 'ilju-detail'), FBTN('사주 근거', 'open-why', 'data-why="me-2"')]),
    }),
  ]);

  /* 02 오행 & 기질 */
  const strongRow = Array.isArray(sd.strong?.life)
    ? sd.strong.life
    : (sd.strong?.life ? [
      { k: '성격', v: sd.strong.life.personality },
      { k: '일할 때', v: sd.strong.life.work },
      { k: '몸', v: sd.strong.life.condition },
      { k: '사람 사이', v: sd.strong.life.relation },
    ] : []);
  const g2 = group('score', '02', '오행 & 기질', [
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: `오행 분포 · ${sd.strength?.plain || ''}`,
      big: `<span class="bn-cv sm">가장 많은 기운은 ${es(sd.strong?.label)}</span>`,
      body: `<div class="bn-cvisual">${vBars({ bars: sd.bars || [] })}</div>` + CP(sd.strength?.desc),
    }),
    fcard({
      tone: 'c-el',
      style: faceVars(sd.strong?.e),
      label: '넘치는 기운',
      big: `<span class="bn-cv">${es(sd.strong?.label)}</span>`,
      body: CP(sd.strong?.text),
    }),
    fcard({
      tone: 'c-el',
      style: faceVars(sd.weak?.e),
      label: '비어 있는 기운',
      big: `<span class="bn-cv">${es(sd.weak?.label)}</span>`,
      body: CP(sd.weak?.text),
    }),
    fcard({
      tone: 'c-lime',
      label: '강약',
      big: `<b class="bn-cnum">${sd.strength?.score ?? 50}</b><i class="bn-cnum-i">점</i>`,
      body: CP(sd.strength?.plain),
    }),
    fcard({
      tone: 'c-white',
      label: '격(국)',
      big: `<span class="bn-cv">${es(sd.geukguk?.name)}</span>`,
      body: CP(sd.geukguk?.plain),
    }),
    fcard({
      tone: 'c-lime',
      span: 'wide',
      label: '살리는 기운',
      big: `<span class="bn-cv">${es(sd.yongsin?.label || '')}</span>`,
      body: CP(sd.yongsin?.why) + CTAGS((sd.yongsin?.how || []).map((h, i) => ({ k: `0${i + 1}`, v: h }))),
    }),
    strongRow.length
      ? fcard({ tone: 'c-white', span: 'wide', label: '넘칠 때 이렇게 나와요', big: `<span class="bn-cv sm">${es(sd.strong?.label)} 기운이 넘치면</span>`, body: CROWS(strongRow) })
      : '',
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '더 보기',
      big: '오행·기질 근거 보기',
      body: CACT([FBTN('사주 근거', 'open-why', 'data-why="me-4"'), FBTN('기둥 자세히', 'ilju-detail')]),
    }),
  ]);

  /* 03 핵심 성향 */
  const dayRead = sd.panels?.day?.rows?.[0]?.read || sd.dayPoint || '';
  const g3 = group('nature', '03', '핵심 성향', [
    fcard({
      tone: 'c-lav',
      span: 'wide',
      label: '한 줄로 보는 나',
      big: `<span class="bn-cv lg">${es(r.character?.nickname)}</span>`,
      body: CP(r.character?.tag) + CP(r.innate),
    }),
    fcard({ tone: 'c-white', span: 'wide', label: '가까운 사람에게 보이는 나', big: `<span class="bn-cv sm">${es(splitSent(r.character?.fact)[0])}</span>`, body: CP(splitSent(r.character?.fact)[1]) }),
    fcard({
      tone: 'c-white',
      label: '일주',
      big: `<span class="bn-cv sm">${es(`${day.stem || ''}${day.branch || ''} — ${sd.dayPoint || ''}`)}</span>`,
      body: CP(clip(dayRead, 90)),
    }),
    fcard({
      tone: 'c-tint',
      label: '겉과 속',
      big: `<span class="bn-cv sm">${es(splitSent((story.find((x) => x.key === 'day') || {}).hidden)[0])}</span>`,
      body: CP(splitSent((story.find((x) => x.key === 'day') || {}).hidden)[1]),
    }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '네 기둥 한 줄',
      big: `<span class="bn-cv">${es(sd.story?.summary?.headline)}</span>`,
      body: CLIST(sd.story?.summary?.paragraphs || []),
    }),
    fcard({ tone: 'c-white', span: 'wide', label: '더 보기',
      big: '성향 근거 보기', body: CACT([FBTN('사주 근거', 'open-why', 'data-why="me-1"')]) }),
  ]);

  /* 04 강점 · 먹히는 일 */
  const areaCards = ['work', 'money', 'love', 'people'].map((k) => {
    const a = areas[k];
    if (!a) return '';
    return fcard({
      tone: k === 'work' || k === 'money' ? 'c-white' : 'c-white',
      span: 'wide',
      label: a.title,
      big: `<span class="bn-cv">${es(a.head)}</span>`,
      body: CP(a.body),
    });
  });
  const g4 = group('strong', '04', '강점 · 먹히는 일', [
    fcard({
      tone: 'c-ink',
      span: 'wide',
      label: `강점 · ${sd.geukguk?.name || ''}`,
      big: `<span class="bn-cv lg">${es(sd.geukguk?.plain)}</span>`,
      body: CP(sd.geukguk?.desc),
    }),
    fcard({
      tone: 'c-lime',
      span: 'wide',
      label: '먹히는 일',
      big: `<span class="bn-cv">${es(sd.geukguk?.fit)}</span>`,
    }),
    fcard({ tone: 'c-white', label: '일할 때', big: `<span class="bn-cv sm">${es(splitSent(areas.work?.tip)[0])}</span>`, body: CP(splitSent(areas.work?.tip)[1]) }),
    fcard({ tone: 'c-white', label: '돈 쓸 때', big: `<span class="bn-cv sm">${es(splitSent(areas.money?.tip)[0])}</span>`, body: CP(splitSent(areas.money?.tip)[1]) }),
    fcard({ tone: 'c-white', label: '사람 사이', big: `<span class="bn-cv sm">${es(splitSent(areas.people?.tip)[0])}</span>`, body: CP(splitSent(areas.people?.tip)[1]) }),
    fcard({ tone: 'c-white', label: '연애에서', big: `<span class="bn-cv sm">${es(splitSent(areas.love?.tip)[0])}</span>`, body: CP(splitSent(areas.love?.tip)[1]) }),
    ...areaCards,
    fcard({ tone: 'c-white', span: 'wide', label: '더 보기',
      big: '강점 근거 보기', body: CACT([FBTN('사주 근거', 'open-why', 'data-why="me-5"'), FBTN('케미 보기', 'go-chemi')]) }),
  ]);

  /* 05 약점 · 조심할 점 */
  const g5 = group('weak', '05', '약점 · 조심할 점', [
    fcard({
      tone: 'c-care',
      span: 'wide',
      label: `비어 있는 ${sd.weak?.label || ''} 기운`,
      big: `<span class="bn-cv">${es(sd.weak?.text)}</span>`,
      body: CTAGS((sd.weak?.fills || []).map((f, i) => ({ k: `0${i + 1}`, v: f }))),
    }),
    fcard({ tone: 'c-white', label: '컨디션', big: `<span class="bn-cv sm">${es(splitSent(sd.weak?.life?.condition)[0])}</span>`, body: CP(splitSent(sd.weak?.life?.condition)[1]) }),
    fcard({ tone: 'c-white', label: '사람 사이', big: `<span class="bn-cv sm">${es(splitSent(sd.weak?.life?.relation)[0])}</span>`, body: CP(splitSent(sd.weak?.life?.relation)[1]) }),
    fcard({ tone: 'c-white', label: '일할 때', big: `<span class="bn-cv sm">${es(splitSent(sd.weak?.life?.work)[0])}</span>`, body: CP(splitSent(sd.weak?.life?.work)[1]) }),
    fcard({ tone: 'c-tint', label: '겹쳐 비는 자리', big: `<span class="bn-cv sm">${es((sd.weak?.also || []).join(' · '))}</span>`, body: CP('이 자리까지 같이 비면 컨디션이 먼저 흔들려요.') }),
    fcard({ tone: 'c-lime', span: 'wide', label: '채우는 법', big: `<span class="bn-cv">${es((sd.weak?.fills || [])[0])}</span>`, body: CLIST((sd.weak?.fills || []).slice(1)) }),
    fcard({ tone: 'c-white', span: 'wide', label: '더 보기',
      big: '약점 근거 보기', body: CACT([FBTN('사주 근거', 'open-why', 'data-why="me-6"'), FBTN('오늘 보기', 'go-today')]) }),
  ]);

  /* 06 올해 운세 · 10년 대운 */
  const daeun = (sd.daeun?.list || []).slice(0, 4);
  const g6 = group('flow', '06', '올해 운세 · 10년 대운', [
    fcard({
      tone: 'c-lime',
      label: '지금 10년',
      big: `<span class="bn-cv">${es(cur ? cur.ganzhi : '지금 대운')}</span>`,
      body: CP(cur ? `${cur.stemGod} · ${cur.startAge}–${cur.endAge}살` : ''),
    }),
    fcard({
      tone: 'c-white',
      label: '올해',
      big: `<span class="bn-cv">${es(year.label || '올해')}</span>`,
      body: CP(`${year.pillar || ''} ${year.stemGod || ''}`.trim()),
    }),
    fcard({
      tone: 'c-white',
      label: '이달',
      big: `<span class="bn-cv">${es(month.label || '이달')}</span>`,
      body: CP(`${month.pillar || ''} ${month.stemGod || ''}`.trim()),
    }),
    fcard({
      tone: 'c-lav',
      label: '다음 10년',
      big: `<span class="bn-cv">${es(next ? next.ganzhi : '다음 대운')}</span>`,
      body: CP(next ? `${next.stemGod} · ${next.startAge}살부터` : ''),
    }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '올해',
      big: `<span class="bn-cv">${es(splitSent(year.head)[0])}</span>`,
      body: CP(splitSent(year.head)[1]) + CP(year.body)
        + (year.chance ? CNOTE(`기회 — ${year.chance}`) : '')
        + (year.caution ? CNOTE(`조심할 것 — ${year.caution}`) : ''),
    }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '이달',
      big: `<span class="bn-cv">${es(splitSent(month.head)[0])}</span>`,
      body: CP(splitSent(month.head)[1]) + CP(month.body) + (month.branchLine ? CNOTE(month.branchLine) : ''),
    }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '10년 대운 타임라인',
      big: '10년마다 자리가 바뀌어요',
      body: CROWS(daeun.map((x) => ({ k: `${x.startAge}–${x.endAge}살`, v: `${x.ganzhi} · ${x.stemGod}${x.tip ? ` — ${x.tip}` : ''}` }))),
    }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '더 보기',
      big: '내 사주 카드로 남기기',
      body: CACT([FBTN('내 사주 카드 저장', 'open-self-share'), FBTN('사주 근거', 'open-why', 'data-why="me-7"')]),
    }),
  ]);

  return [g1, g2, g3, g4, g5, g6, whyGroup(app, '07', 'me-2')].join('');
}

/* ══════════════════════════════════════════════════════════
   케미
   ══════════════════════════════════════════════════════════ */
export function flowChemi(app) {
  const v = pairView(app);
  const {
    pair, a, b, meta, sit, voice, fightPoint, point, bans, cheats, together,
    fightBans, fightCheats, fightAfter, closerPoint, closerCheats, roleLine, origin, meet,
    golden, day, rem, praiseLine, loveLine,
  } = v;
  const situations = meta.situations || SITUATIONS;
  const elA = a.dayElement;
  const elB = b.dayElement;
  const fA = EL_FACE[elA] || EL_FACE.수;
  const fB = EL_FACE[elB] || EL_FACE.수;
  const strip = (t, name) => String(t || '').split(name).join('').replace(/^\s*쪽은\s*/, '').trim();
  const workPlain = strip(origin.work.a, a.name);
  const lifePlain = strip(origin.life.a, a.name);
  const sameWork = Boolean(workPlain) && workPlain === strip(origin.work.b, b.name);
  const sameLife = Boolean(lifePlain) && lifePlain === strip(origin.life.b, b.name);
  const duoVars = `--c1:${fA[0]};--c2:${fB[0]};--d1:${fA[1]};--d2:${fB[1]}`;

  /* 01 두 사람 기운 · 결 */
  const g1 = group('alias', '01', '두 사람 기운 · 결', [
    fcard({
      tone: 'c-yellow',
      label: '나 · ME',
      big: `<span class="bn-cv">${es(a.name)}</span>`,
      body: CP(`${a.dayStem}${a.dayBranch} 일주 · ${elLabel(elA)} 기운`),
      attrs: 'data-fc="me"',
    }),
    fcard({
      tone: 'c-care',
      label: `${b.name} · YOU`,
      big: `<span class="bn-cv">${es(b.name)}</span>`,
      body: CP(`${b.dayStem}${b.dayBranch} 일주 · ${elLabel(elB)} 기운`),
      attrs: 'data-fc="you"',
    }),
    fcard({
      tone: 'c-duo',
      span: 'wide',
      style: duoVars,
      label: meta.kicker,
      big: `<span class="bn-nick-s">${es(voice.nickname)}</span>`,
      body: CP(voice.tag) + CP(meet.line),
    }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '이 사이의 요령',
      big: `<span class="bn-cv">${es(splitSent(meet.tip)[0])}</span>`,
      body: CP(splitSent(meet.tip)[1]),
    }),
    fcard({ tone: 'c-white', span: 'wide', label: '채워주는 자리', big: `<span class="bn-cv sm">${es((origin.fill || [])[0])}</span>`, body: CLIST((origin.fill || []).slice(1, 2)) }),
    (origin.joins || []).length
      ? fcard({ tone: 'c-white', span: 'wide', label: '기둥이 만나는 자리', big: `<span class="bn-cv sm">${es(origin.joins[0])}</span>`, body: CLIST(origin.joins.slice(1)) })
      : '',
    fcard({
      tone: 'c-ink',
      span: 'wide',
      label: '관계 주도권',
      big: `<span class="bn-cv">나 · ${es(roleLine.me)} / ${es(b.name)} · ${es(roleLine.other)}</span>`,
      body: CP(roleLine.line),
    }),
    fcard({ tone: 'c-white', span: 'wide', label: '더 보기',
      big: '이 사이 근거 보기', body: CACT([FBTN('사주 근거', 'open-why', 'data-why="chemi-2"')]) }),
  ]);

  /* 02 일할 때 vs 사석에서 */
  const g2 = group('origin', '02', '일할 때 vs 사석에서', [
    fcard({
      tone: 'c-ink',
      label: '일할 때',
      big: '<span class="bn-cv">일하는 자리에서의 결</span>',
      body: (sameWork ? CP(`둘 다 ${workPlain}`) : CP(origin.work.a) + CP(origin.work.b)) + CNOTE(origin.work.diff),
      attrs: 'data-fc="work"',
    }),
    fcard({
      tone: 'c-care',
      label: '사석에서',
      big: '<span class="bn-cv">편하게 만날 때의 결</span>',
      body: (sameLife ? CP(`둘 다 ${lifePlain}`) : CP(origin.life.a) + CP(origin.life.b)) + CNOTE(origin.life.diff),
      attrs: 'data-fc="life"',
    }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '사석에서 편해지는 법',
      big: `<span class="bn-cv">${es(splitSent(origin.life.comfort)[0])}</span>`,
      body: CP(splitSent(origin.life.comfort)[1]),
    }),
    fcard({ tone: 'c-lav', label: '나의 말투', big: `<span class="bn-cv sm">${es(splitSent(origin.life.talkA)[0])}</span>`, body: CP(splitSent(origin.life.talkA)[1]) }),
    fcard({ tone: 'c-white', label: `${b.name}의 말투`, big: `<span class="bn-cv sm">${es(splitSent(origin.life.talkB)[0])}</span>`, body: CP(splitSent(origin.life.talkB)[1]) }),
  ]);

  /* 03 케미 지수 */
  const g3 = group('index', '03', '케미 지수', [
    fcard({
      tone: 'c-lime',
      span: 'wide',
      label: `${relLabelOf(app, b)} · ${pair.how?.label || ''}`,
      big: `<b class="bn-cnum">${pair.score}</b><i class="bn-cnum-i">점</i>`,
      body: CP(pair.band.line),
      foot: pair.band.label,
    }),
    fcard({
      tone: 'c-white',
      label: '오늘 케미',
      big: `<b class="bn-cnum sm">${pair.todayScore}</b><i class="bn-cnum-i">점</i>`,
      body: CP(pair.todayBand?.label || ''),
    }),
    fcard({ tone: 'c-white', label: '계산 범위', big: `<span class="bn-cv sm">${es(pair.how?.label)}</span>`, body: CP('출생시간까지 넣었는지에 따라 범위가 달라져요.') }),
    fcard({ tone: 'c-white', label: '일간 관계', big: `<span class="bn-cv sm">${es(`${a.dayStem} · ${b.dayStem}`)}</span>`, body: CP(`상대는 내게 ${pair.tenGod}`) }),
    fcard({ tone: 'c-white', label: '일지 관계', big: `<span class="bn-cv sm">${es(`${a.dayBranch} · ${b.dayBranch}`)}</span>`, body: CP(pair.branchRelation) }),
    fcard({
      tone: 'c-white',
      label: '오행 관계',
      big: `<span class="bn-cv sm">${es(`${elLabel(elA)} · ${elLabel(elB)}`)}</span>`,
      body: CP(pair.elementRelation?.type === '생' ? '낳는 사이' : pair.elementRelation?.type === '극' ? '누르는 사이' : '같은 결'),
    }),
    fcard({ tone: 'c-lav', span: 'wide', label: '오늘의 온도', big: `<span class="bn-cv">${es(pair.todayBand?.label)}</span>`, body: CP(pair.todayBand?.line) }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '더 보기',
      big: '한 장으로 저장하기',
      body: CACT([FBTN('포스터 저장', 'open-share'), FBTN('케미 요약 복사', 'copy-chemi'), FBTN('사주 근거', 'open-why', 'data-why="chemi-3"')]),
    }),
  ]);

  /* 04 오늘의 대화 주제 */
  const g4 = group('topic', '04', '오늘의 대화 주제', [
    fcard({
      tone: 'c-lav',
      span: 'wide',
      label: '이 주제로 먼저 말을 걸어 보세요',
      big: `<span class="bn-cv lg">${es(day.talk.topic)}</span>`,
      body: CP(day.state?.tip),
    }),
    fcard({ tone: 'c-white', label: '어울리는 자리', big: `<span class="bn-cv sm">${es(clip(day.talk.place, 44))}</span>`, body: CP('') }),
    golden ? fcard({ tone: 'c-lime', label: '골든타임', big: `<span class="bn-cv sm">${es(golden)}</span>`, body: CP('이 시간에 말을 걸면 잘 붙어요.') }) : '',
    fcard({ tone: 'c-white', span: 'wide', label: '둘 사이', big: `<span class="bn-cv sm">${es(splitSent(day.between.bonds)[0])}</span>`, body: CP(splitSent(day.between.bonds)[1]) }),
    fcard({ tone: 'c-ink', span: 'wide', label: '오늘은 아낄 말', big: `<span class="bn-cv sm">${es(clip(day.between.avoid, 60))}</span>`, body: CP(splitSent(day.between.avoid)[1]) }),
    fcard({ tone: 'c-white', span: 'wide', label: `${b.name} 오늘 상태`, big: `<span class="bn-cv sm">${es(splitSent(day.state?.line)[0])}</span>`, body: CP(splitSent(day.state?.line)[1]) + (day.verdict === 'caution' ? CNOTE(CALM.pair) : '') }),
  ]);

  /* 05 잘 맞는 점 */
  const g5 = group('fit', '05', '잘 맞는 점', [
    fcard({
      tone: 'c-lime',
      span: 'wide',
      label: '잘 맞는 것',
      big: `<span class="bn-cv">${es(point)}</span>`,
      body: CP(closerPoint),
    }),
    fcard({ tone: 'c-white', span: 'wide', label: '같이 하면 좋은 것', big: `<span class="bn-cv sm">${es(splitSent(together)[0])}</span>`, body: CP(splitSent(together)[1]) }),
    fcard({ tone: 'c-white', label: '이렇게 말하면 통해요', big: `<span class="bn-cv sm">${es(splitSent(cheats[0])[0])}</span>`, body: CP([splitSent(cheats[0])[1], cheats[1]].filter(Boolean).join(' ')) }),
    fcard({ tone: 'c-care', label: '오늘은 아껴둘 말', big: `<span class="bn-cv sm">${es(splitSent(bans[0])[0])}</span>`, body: CP(splitSent(bans[0])[1]) }),
    loveLine ? fcard({ tone: 'c-lav', span: 'wide', label: '마음 한 줄', body: CP(loveLine) }) : '',
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '내가 보는 쪽 · 상대 눈에 비친 나',
      big: '같은 장면을 다르게 봐요',
      body: CROWS([
        { k: '내가 보는 쪽', v: clip(voice.lens.myLens, 70) },
        { k: `${b.name} 눈에 비친 나`, v: clip(voice.lens.theirLens, 70) },
        { k: '이 말로 옮기면', v: clip(voice.lens.translated, 60) },
      ]),
    }),
    fcard({ tone: 'c-white', span: 'wide', label: '더 보기',
      big: '잘 맞는 점 근거 보기', body: CACT([FBTN('사주 근거', 'open-why', 'data-why="chemi-4"'), FBTN('케미 요약 복사', 'copy-chemi')]) }),
  ]);

  /* 06 상황별 대화 팁 */
  const talkTone = { usual: 'c-white', fight: 'c-care', closer: 'c-lav' };
  const talkCards = situations.map((s, i) => {
    const t = talkOf(pair, s.key);
    return fcard({
      tone: talkTone[s.key] || 'c-white',
      span: i === situations.length - 1 ? 'wide' : '',
      label: s.label,
      big: `<span class="bn-cv sm">${es(splitSent(t.point)[0])}</span>`,
      body: CP(splitSent(t.point)[1])
        + CROWS([
          { k: '이렇게 말하면 통해요', v: t.cheats[0] },
          { k: '한 번 더', v: t.cheats[1] },
          { k: '오늘은 아껴둘 말', v: t.bans[0] },
          { k: '같이 해볼 것', v: t.doTogether || t.fightTogether },
        ]),
      attrs: `data-fc="${s.key}"`,
    });
  });
  const g6 = group('talk', '06', '상황별 대화 팁', [
    ...talkCards,
    fcard({ tone: 'c-white', span: 'wide', label: '더 보기',
      big: '대화 팁 복사하기', body: CACT([FBTN('케미 요약 복사', 'copy-chemi'), FBTN('첫 마디 복사', 'copy-first', `data-text="${es(rem.opener)}"`)]) }),
  ]);

  /* 07 부딪히는 점과 조율법 */
  const g7 = group('clash', '07', '부딪히는 점과 조율법', [
    fcard({
      tone: 'c-care',
      span: 'wide',
      label: '부딪히는 지점',
      big: `<span class="bn-cv">${es(fightPoint)}</span>`,
      body: CP(day.between.advice),
    }),
    fcard({ tone: 'c-ink', label: '이 말은 금지', big: `<span class="bn-cv sm">${es(fightBans[0])}</span>`, body: CLIST([fightBans[1]].filter(Boolean)) }),
    fcard({ tone: 'c-white', label: '조율법', big: `<span class="bn-cv sm">${es(fightCheats[0])}</span>`, body: CLIST([fightCheats[1]].filter(Boolean)) }),
    fcard({ tone: 'c-white', span: 'wide', label: '정리한 다음', big: `<span class="bn-cv sm">${es(splitSent(fightAfter)[0])}</span>`, body: CP(splitSent(fightAfter)[1]) + CNOTE(CALM.friction) }),
    fcard({ tone: 'c-white', span: 'wide', label: '더 보기',
      big: '부딪히는 근거 보기', body: CACT([FBTN('사주 근거', 'open-why', 'data-why="chemi-5"')]) }),
  ]);

  /* 08 실전 처방 4가지 */
  const rx = [
    { k: '01 지뢰', s: '이 말은 오늘 특히 세게 박혀요', v: (rem.mines || [])[0], tone: 'c-care' },
    { k: '02 첫 마디', s: '이 한 줄로 말을 걸어 보세요', v: rem.opener, tone: 'c-lime', copy: true },
    { k: '03 기분 풀리는 한 방', s: '기분이 상했을 때 쓰는 말', v: praiseLine, tone: 'c-lav' },
    { k: '04 어울리는 자리', s: '이 자리에서 만나면 편해요', v: rem.place, tone: 'c-white' },
  ].filter((x) => x.v);
  const g8 = group('rx', '08', '실전 처방 4가지', [
    ...rx.map((x) => fcard({
      tone: x.tone,
      label: x.k,
      big: `<span class="bn-cv sm">${es(x.v)}</span>`,
      body: CP(x.s) + (x.copy ? CACT([FBTN('복사', 'copy-first', `data-text="${es(x.v)}"`)]) : ''),
    })),
    fcard({ tone: 'c-white', span: 'wide', label: '오늘은 아낄 말', big: `<span class="bn-cv sm">${es(splitSent(rem.avoid)[0])}</span>`, body: CP(splitSent(rem.avoid)[1]) }),
  ]);

  /* 09 저장 · 공유 */
  const g9 = group('closer', '09', '저장 & 공유', [
    fcard({
      tone: 'c-ink',
      span: 'wide',
      label: '오늘 바로 던질 첫 마디',
      big: `<span class="bn-cv">${es(rem.opener)}</span>`,
      body: CACT([FBTN('복사', 'copy-first', `data-text="${es(rem.opener)}"`)]),
    }),
    fcard({ tone: 'c-white', label: '포스터', big: '<span class="bn-cv sm">한 장으로 저장</span>', body: CP('두 사람 결을 카드 한 장으로 남겨요.') + CACT([FBTN('포스터 저장', 'open-share')]) }),
    fcard({ tone: 'c-white', label: '요약', big: '<span class="bn-cv sm">케미 요약 복사</span>', body: CP('점수와 결을 글로 복사해 보내요.') + CACT([FBTN('요약 복사', 'copy-chemi')]) }),
    fcard({ tone: 'c-lav', label: '초대', big: '<span class="bn-cv sm">초대장 보내기</span>', body: CP('상대가 자기 생일만 넣으면 케미가 바로 나와요.') + CACT([FBTN('초대장', 'open-invite')]) }),
    fcard({ tone: 'c-white', label: '다음 사람', big: '<span class="bn-cv sm">다른 사람도 볼까요</span>', body: CP('사람을 바꾸거나 새로 추가할 수 있어요.') + CACT([FBTN('다음 사람', 'next-person'), FBTN('새 사람', 'open-add')]) }),
    fcard({ tone: 'c-white', span: 'wide', label: '초대 링크에 담기는 것', big: '이름·생일·시간·성별만 담겨요', body: CP('계정 정보는 담기지 않아요. 받은 사람은 자기 생일만 넣으면 바로 케미를 봐요.') }),
  ]);

  return [g1, g2, g3, g4, g5, g6, g7, g8, g9, whyGroup(app, '10', 'chemi-2')].join('');
}

function relLabelOf(app, b) {
  const r = b?.raw?.relation || b?.relation;
  return RELATIONS.includes(r) ? r : '친구';
}

/* ══════════════════════════════════════════════════════════
   달력
   ══════════════════════════════════════════════════════════ */
export function calDayCards(app, sel) {
  if (!sel) {
    return fcard({
      tone: 'c-white',
      span: 'wide',
      label: '고른 날',
      big: '12달 달력 보기',
      body: CP('그날 하루를 여기서 풀어 드려요.'),
    });
  }
  const red = sel.level === 'bad' || sel.level === 'caution';
  const check = red ? pick(DAY_CHECK[sel.level === 'bad' ? 'bad' : 'caution'], `${sel.date}|check`) : '';
  const doLine = pick(DAY_DO[sel.level] || DAY_DO.normal, `${sel.date}|do`);
  const avoidLine = (DAY_AVOID[sel.level] || DAY_AVOID.normal).join(' · ');
  return [
    fcard({
      tone: red ? 'c-care' : 'c-lime',
      span: 'wide',
      label: `${sel.month}월 ${sel.day}일 · ${sel.levelWord}`,
      big: `<b class="bn-cnum">${sel.score}</b><i class="bn-cnum-i">점</i>`,
      body: CP(sel.line) + CP(sel.relLine),
      foot: `${sel.iljinLabel} · ${sel.elementLabel} 기운`,
    }),
    fcard({
      tone: 'c-white',
      label: '일진',
      big: `<span class="bn-cv sm">${es(sel.iljinLabel)}</span>`,
      body: CP(`${sel.elementLabel} 기운이 들어오는 날`),
    }),
    fcard({
      tone: 'c-ink',
      label: '결정',
      big: `<span class="bn-cv sm">${decMark(sel.decision?.code)} ${es(sel.decision?.label)}</span>`,
      body: CP(sel.decision?.why),
    }),
    fcard({
      tone: 'c-lime',
      label: '해야 할 것',
      big: `<span class="bn-cv sm">${es(splitSent(doLine)[0])}</span>`,
      body: CP(splitSent(doLine)[1]),
      attrs: 'data-fc="do"',
    }),
    fcard({
      tone: 'c-care',
      label: '피할 것',
      big: `<span class="bn-cv sm">${es(avoidLine)}</span>`,
      body: CP('이 하나만 참아도 그날 하루가 편해져요.'),
      attrs: 'data-fc="avoid"',
    }),
    fcard({
      tone: 'c-white',
      label: '챙길 것',
      big: `<span class="bn-cv sm">${es(check || '답장은 한 박자 늦게 보내기')}</span>`,
      body: CP(check ? '이날 실제로 챙길 행동 하나예요.' : '조심할 날은 이 하나만 챙기면 돼요.'),
      attrs: 'data-fc="check"',
    }),
    fcard({
      tone: 'c-lav',
      label: '그날의 결',
      big: `<span class="bn-cv sm">${es(REL_WORD[sel.relKey] || '그날')} · ${es(sel.branchRel)}</span>`,
      body: CP(sel.relLine),
      attrs: 'data-fc="rel"',
    }),
    red ? fcard({ tone: 'c-white', span: 'wide', label: '한 가지만', big: '컨디션과 말실수만 챙기면 돼요', body: CP(CALM.calendar) }) : '',
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '더 보기',
      big: '올해 열두 달을 한 번에',
      body: CACT([FBTN('12달 보기', 'year-sheet'), FBTN('사주 근거', 'open-why', 'data-why="today-1"')]),
    }),
  ].join('');
}

export function flowCalendar(app) {
  const cal = app.calendar;
  const sel = app.calendarDay;
  const chips12 = (app.yearChips || []).map((m) => `${m.label} ${m.word} · ${m.pillar} ${m.stemGod} · ${m.score}점`);

  const g1 = group('day', '01', '고른 날 하루', calDayCards(app, sel),
    sel ? `${sel.month}월 ${sel.day}일 · ${sel.levelWord}` : '');

  const g2 = group('month', '02', '이달 운세 요약', [
    fcard({
      tone: 'c-lime',
      span: 'wide',
      label: cal ? cal.label : '이달',
      big: `<span class="bn-cv">${es(cal ? `${cal.label} · 좋은 날 ${cal.good}일` : '좋은 날 · 조심할 날')}</span>`,
      body: CP(cal?.monthLine),
    }),
    fcard({ tone: 'c-white', label: '좋은 날', big: `<b class="bn-cnum sm">${cal?.good || 0}</b><i class="bn-cnum-i">일</i>`, body: CP('중요한 약속·발표를 잡기 좋아요.') }),
    fcard({ tone: 'c-care', label: '조심할 날', big: `<b class="bn-cnum sm">${cal?.caution || 0}</b><i class="bn-cnum-i">일</i>`, body: CP('큰 결정과 지출은 하루 미뤄 보세요.') }),
    fcard({ tone: 'c-white', label: '날짜 읽는 법', big: '<span class="bn-cv sm">금색은 좋은 날, 빨강은 조심할 날</span>', body: CP('칸을 누르면 그날 하루가 열려요.') }),
    fcard({
      tone: 'c-white',
      span: 'wide',
      label: '12달 운세',
      big: '달마다 결이 달라요',
      body: CROWS((app.yearChips || []).map((m) => ({ k: m.label, v: `${m.word} · ${m.pillar} ${m.stemGod} · ${m.score}점` })))
        + CACT([FBTN('12달 보기', 'year-sheet')]),
    }),
  ]);

  return [g1, g2].join('');
}

/* ══════════════════════════════════════════════════════════
   내 사람들 (케미 목록 아래 콘텐츠)
   ══════════════════════════════════════════════════════════ */
export function flowPeople(app) {
  const all = app.people || [];
  const sampleChips = `<div class="bn-ctags">${SAMPLE_PEOPLE.map((s) => `<button type="button" class="bn-chip" data-act="add-sample" data-key="${s.key}">${d.esc(s.name)} · ${d.esc(s.role)}</button>`).join('')}</div>`;
  return [
    group('sample', '01', '예시로 먼저 볼까요', [
      fcard({
        tone: 'c-white',
        span: 'wide',
        label: '누르면 예시 사람이 올라가요',
        body: sampleChips + CP('예시 사람은 가상의 인물이에요. 정보 수정에서 언제든 지울 수 있어요.'),
      }),
    ]),
    group('guide', '02', '이렇게 읽으면 돼요', [
      fcard({ tone: 'c-lime', span: 'wide', label: '오늘 케미', big: '<span class="bn-cv sm">매일 새로 계산해요</span>', body: CP('두 사람 기운이 오늘 날짜와 만나는 방식으로 봐요.') }),
      fcard({ tone: 'c-white', label: '잘 맞는 것 · 부딪히는 것', big: '<span class="bn-cv sm">안 맞는다는 뜻은 아니에요</span>', body: CP('일주와 오행이 만나는 자리에서 갈려요.') }),
      fcard({ tone: 'c-lav', label: '실전 처방', big: '<span class="bn-cv sm">바로 쓸 네 가지</span>', body: CP('첫 마디와 아낄 말을 네 갈래로 정리해 드려요.') }),
    ]),
    group('invite', '03', '초대 링크 보내기', [
      fcard({
        tone: 'c-white',
        span: 'wide',
        label: '상대가 자기 생일만 넣으면 바로 케미가 나와요',
        body: CP('링크에는 내가 넣은 이름·생일·출생시간·성별만 담겨요. 계정 정보는 없어요.')
          + CACT([FBTN('초대 링크', 'open-invite'), FBTN('상대 추가', 'open-add')]),
        foot: all.length ? `${all.length}명과 케미를 봤어요` : '아직 등록된 사람이 없어요',
      }),
    ]),
  ].filter(Boolean).join('');
}
