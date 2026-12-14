/**
 * 화면 렌더 — 풀스크린 피드 (순수 문자열 템플릿). 이벤트는 main.js 위임 처리.
 * 탭 3개: 내 사람들(카탈로그) · 케미 토크(7쪽 피드) · 나(11쪽 피드)
 */
import { talkOf, lensOf } from '../core/scoring.js';
import { SAMPLE_PEOPLE } from '../content/samples.js';
import { ELEMENT_LABEL } from '../core/saju.js';
import { lunarNote } from '../core/lunar.js';
import { STEM_IMAGE, BRANCH_IMAGE } from '../content/sajuReport.js';
import {
  page, vFrame, vHanja, vToday, vNum, vTime, vElements, vQuestion, vPillars,
  vCalendar, vFlow, vCover, feedShell, topbar, tabbar, clip, clip2, timeRange,
  EL_HANJA, pad2,
} from './feed.js';
import * as d from './dom.js';

const RELS = ['친구', '동료'];

const hanjaOfStem = (stem) => (STEM_IMAGE[stem] || {}).hanja || '';
const hanjaOfBranch = (branch) => (BRANCH_IMAGE[branch] || {}).hanja || '';
const elLabel = (e) => ELEMENT_LABEL[e] || e || '';

function themeMeta(app, meta) {
  return topbar(app, { meta });
}

/* ---------------- 온보딩 (무가입 · 생일만 필수) ---------------- */
function genderSeg(prefix, value = 'F') {
  return `<div class="seg" data-seg="${prefix}">
    <button type="button" data-act="gender" data-target="${prefix}" data-value="F" class="${value === 'F' ? 'on' : ''}">여성</button>
    <button type="button" data-act="gender" data-target="${prefix}" data-value="M" class="${value === 'M' ? 'on' : ''}">남성</button>
  </div>
  <input type="hidden" id="${prefix}-gender" value="${value}"/>`;
}

function timeField(prefix, value = '') {
  return `<div class="label">출생시간 <span class="opt">모르면 비워도 됨</span></div>
    <div class="row">
      <input class="input" type="time" id="${prefix}-time" value="${value || ''}"/>
      <button type="button" class="btn ghost sm" data-act="time-none" data-target="${prefix}">시간 모름</button>
    </div>`;
}

/** 양력 · 음력(평달/윤달) 선택 + 생년월일 — 온보딩·내 정보·상대 추가·초대장이 같이 쓴다 */
export function birthField(prefix, p = {}) {
  const cal = p.cal === 'lunar' ? 'lunar' : 'solar';
  const leap = p.leap ? '1' : '0';
  const note = cal === 'lunar' ? lunarNote({ birth: p.birth, cal, leap: Boolean(p.leap) }) : '';
  return `<div class="field" data-birth-field="${prefix}">
      <div class="label"><span data-cal-label>${cal === 'lunar' ? '음력 생년월일' : '생년월일'}</span>
        <span class="opt">이거 하나로 사주가 나옴</span></div>
      <div class="seg seg-sm" data-seg="${prefix}-cal">
        <button type="button" data-act="cal" data-target="${prefix}" data-value="solar" class="${cal === 'solar' ? 'on' : ''}">양력</button>
        <button type="button" data-act="cal" data-target="${prefix}" data-value="lunar" class="${cal === 'lunar' ? 'on' : ''}">음력</button>
      </div>
      <input class="input mt8" type="date" id="${prefix}-birth" value="${p.birth || ''}" min="1900-01-01" max="2099-12-31"/>
      <div class="seg seg-sm mt8" data-leap-seg="${prefix}" ${cal === 'lunar' ? '' : 'hidden'}>
        <button type="button" data-act="leap" data-target="${prefix}" data-value="0" class="${leap === '0' ? 'on' : ''}">평달</button>
        <button type="button" data-act="leap" data-target="${prefix}" data-value="1" class="${leap === '1' ? 'on' : ''}">윤달</button>
      </div>
      <input type="hidden" id="${prefix}-cal" value="${cal}"/>
      <input type="hidden" id="${prefix}-leap" value="${leap}"/>
      <p class="birth-note ${note ? '' : 'hidden'}" id="${prefix}-cal-note" data-cal-note>${d.esc(note)}</p>
    </div>`;
}

export function renderOnboarding(app) {
  const me = app.state.me || {};
  return `${themeMeta(app, '창간호')}
  <main class="docpage onboard" data-page="onboarding">
    <section class="doc-cover">
      <div class="kick"><span>VOL.${pad2(app.todayDate.getMonth() + 1)}</span><span class="kick-sep"></span><span>창간호 · 내 사주</span></div>
      <h1 class="doc-h">생일만 넣으면<br/>내 사주가 통째로 열려요</h1>
      <p class="doc-lead">오늘 운세부터 내 사주 판, 사람과의 케미까지. 가입 없이 이 기기에만 저장돼요.</p>
    </section>

    <form id="form-start" autocomplete="off">
      <div class="form">
        <div class="field">
          <div class="label">내 별명 <span class="opt">결과에 이 이름으로 나옴</span></div>
          <input class="input" id="me-name" placeholder="나" value="${d.esc(me.name || '나')}" maxlength="12"/>
        </div>
        ${birthField('me', me)}
        <div class="field">${timeField('me', me.time || '')}</div>
        <div class="field">
          <div class="label">성별</div>
          ${genderSeg('me', me.gender || 'F')}
        </div>
      </div>
      <div class="mt16"><button type="submit" class="btn primary">내 사주 열기</button></div>
      <p class="colophon">생일만 넣으면 오늘 한 줄부터 내 사주 판, 케미까지 바로 열려요. 내 정보는 이 기기에만 저장돼요.</p>
    </form>
  </main>
  ${tabbar('today')}`;
}

/* ---------------- 공통 조각 ---------------- */
export function tenGodPanelHtml(sd, key) {
  const p = sd && sd.panels ? sd.panels[key] : null;
  if (!p) return '';
  const head = `<div class="tghead"><span class="tgpill">${d.esc(p.label)}</span><span class="tgstage">${d.esc(p.stageText)}</span></div>
    <p class="tglead">${d.esc(p.lead)}</p>`;
  if (p.empty) {
    return `<div class="tengod" data-tengod-panel data-pillar="${p.key}">
      ${head}
      <div class="tgempty">
        <p>출생시간을 넣으면 말년·속마음 자리까지 채워져요.</p>
        <button type="button" class="btn ghost sm" data-act="edit-me-time">출생시간 입력하기</button>
      </div>
    </div>`;
  }
  const rows = p.rows.map((r) => `<div class="tgrow">
      <div class="tgtag">${d.esc(r.tag)}</div>
      <div class="tgtop"><span class="tgname">${d.esc(r.name)}</span><span class="tgplain">${d.esc(r.plain)}</span></div>
      <p class="tgdesc">${d.esc(r.desc)}</p>
      <p class="tgread">${d.esc(r.read)}</p>
    </div>`).join('');

  const stageBox = p.stage ? `<div class="tgbox">
      <div class="tgbox-t">이 자리의 에너지 단계 · ${d.esc(p.stage)}</div>
      <p>${d.esc(p.stagePlain)}</p>
    </div>` : '';

  const hidden = p.hidden && p.hidden.length ? `<div class="tgbox">
      <div class="tgbox-t">숨어 있는 본심 · 지장간</div>
      ${p.hidden.map((h) => `<div class="tgh">
        <div class="tghk">${d.esc(h.tag)}</div>
        <div class="tghm"><b>${d.esc(h.stem)}</b>${h.element ? `<i>${d.esc(h.element)}</i>` : ''}<span>${d.esc(h.god)}${h.group ? ` · ${d.esc(h.group)}` : ''}</span></div>
      </div>`).join('')}
    </div>` : '';

  return `<div class="tengod" data-tengod-panel data-pillar="${p.key}">
    ${head}
    <div class="tgrows">${rows}</div>
    ${stageBox}
    ${hidden}
    <p class="tgfoot">같은 이름이라도 어느 기둥에 앉았느냐에 따라 쓰임이 달라져요. 위 글자는 겉으로 드러나는 쪽, 아래 글자는 생활에서 실제로 쓰이는 쪽으로 읽으면 쉬워요.</p>
  </div>`;
}

/* ---------------- 탭: 오늘 (6쪽 풀스크린 피드) ---------------- */
function meTodayPage(app, h) {
  const ij = app.today || {};
  const glyph = `${hanjaOfStem(ij.stem)}${hanjaOfBranch(ij.branch)}`;
  return page({
    no: 1,
    label: '오늘 한 줄',
    visual: vToday({
      num: h.score,
      glyph,
      en: 'TODAY',
      sub: `${h.iljinLabel} · ${h.elementLabel} · ${h.tierWord}`,
    }),
    head: d.esc(clip2(h.summary.headline, 46)),
    desc: d.esc(clip(h.summary.line, 52)),
  });
}

function meMistakePage(app, h) {
  return page({
    no: 2,
    label: '피할 실수',
    visual: vHanja({ glyph: '忌', en: 'AVOID TODAY', sub: `${h.summary.decision.code} · ${h.summary.decision.label}` }),
    head: d.esc(clip(h.summary.mistake, 46)),
    desc: d.esc(clip(h.summary.decision.why, 52)),
  });
}

function meMovePage(app, h) {
  const worktime = h.chapters?.[1]?.items?.find((i) => i.key === 'worktime');
  return page({
    no: 3,
    label: '먹히는 한 수',
    visual: vHanja({ glyph: '得', en: 'ONE MOVE', sub: `결정 ${h.summary.decision.code} · ${h.summary.decision.label}` }),
    head: d.esc(clip(h.summary.move, 46)),
    desc: d.esc(clip(worktime?.body || `오늘은 ${h.summary.decision.label} 쪽이에요.`, 52)),
  });
}

function meGoldenPage(app, h) {
  const range = timeRange(h.golden) || { start: '20:00', end: '22:00' };
  const item = h.chapters?.[0]?.items?.find((i) => i.key === 'golden');
  return page({
    no: 4,
    label: '골든타임',
    visual: vTime({ start: range.start, en: 'GOLDEN HOURS', range: h.golden }),
    head: d.esc(clip(item?.body || '오늘 제일 잘 풀리는 시간이에요.', 46)),
    desc: d.esc(clip(`중요한 것 하나는 이 시간에 밀어붙여 보세요.`, 52)),
  });
}

function meAmuletPage(app, h) {
  return page({
    no: 5,
    label: '한 줄 부적',
    visual: vHanja({ glyph: '符', en: 'TALISMAN' }),
    head: d.esc(clip(h.amulet, 46)),
    desc: d.esc(clip('하루 한 번, 문득 떠올려 보세요.', 52)),
    foot: '<button class="btn ghost sm" data-act="open-today-share">부적 카드로 저장</button>',
  });
}

/* ---------------- 탭: 내 사주 (4쪽 풀스크린 피드) ---------------- */
function meIljuPage(app, sd, r) {
  const day = sd.pillars.find((p) => p.isDay);
  const glyph = day ? `${day.stemHanja}${day.branchHanja}` : '';
  const actions = `<button class="mini" data-act="open-edit-me">수정</button><button class="mini" data-act="ilju-detail">자세히</button>`;
  return page({
    no: 1,
    label: '일주 커버',
    action: actions,
    visual: iljuVisual(glyph, day, sd),
    head: d.esc(clip2(r.character.nickname, 30)),
    desc: d.esc(clip(r.character.fact, 52)),
  });
}

function iljuVisual(glyph, day, sd) {
  return vHanja({
    glyph,
    en: 'DAY PILLAR',
    sub: day ? `${day.stem}${day.branch} · ${sd.dayPoint} · ${elLabel(sd.dayElement)} 기운` : '',
    cls: 'glyph',
  });
}

function mePillarsPage(app, sd) {
  return page({
    no: 2,
    label: '네 기둥',
    visual: vPillars(sd.pillars, sd.hasHour),
    head: d.esc(clip2(`${sd.geukguk.name} · ${sd.strength.plain}`, 34)),
    desc: d.esc(clip(sd.story?.summary?.paragraphs?.[0] || sd.dayPoint, 52)),
    foot: `<button class="mini" data-act="ilju-detail">기둥 풀이</button>`,
  });
}

function meElementsPage(app, sd) {
  return page({
    no: 3,
    label: '오행과 기운',
    visual: vElements(sd.bars),
    head: d.esc(clip2(`강한 쪽은 ${sd.strong.label}, 비어 있는 쪽은 ${sd.weak.label}`, 34)),
    desc: d.esc(clip(sd.weak.text, 52)),
  });
}

/* ---------------- 탭: 달력 (1쪽 풀스크린 뷰) ---------------- */
function calendarPage(app) {
  const cal = app.calendar;
  const sel = app.calendarDay;
  const actions = `<button class="mini" data-act="month-prev" aria-label="이전 달">‹</button><button class="mini" data-act="month-next" aria-label="다음 달">›</button><button class="mini" data-act="year-sheet">12달</button>`;
  if (!cal || !sel) {
    return page({
      no: 1,
      label: '달력',
      action: actions,
      visual: vFrame('<div class="vsub">이번 달 달력을 준비하고 있어요</div>'),
      head: '달력',
      desc: '생일을 넣으면 하루하루 흐름이 열려요.',
    });
  }
  const sign = `<span class="chip gold" data-cal-score>지수 ${sel.score}</span><span class="chip" data-cal-decision>${d.esc(sel.decision.code)} ${d.esc(sel.decision.label)}</span><span class="chip" data-cal-level>${d.esc(sel.levelWord)}</span>`;
  return page({
    no: 1,
    label: '달력',
    cls: 'cal',
    action: actions,
    visual: vCalendar(cal, sel),
    head: d.esc(`${sel.month}월 ${sel.day}일 · ${sel.iljinLabel}`),
    desc: d.esc(clip(`${sel.levelWord} · ${sel.line}`, 52)),
    foot: sign,
  });
}

/** 이번 해 12달 요약 — 달력 지면의 '12달' 버튼에서 연다 */
export function yearSheetHtml(app) {
  const chips = app.yearChips || [];
  const y = app.ui.month?.y ?? app.todayDate.getFullYear();
  if (!chips.length) return '<p class="sub">아직 달력을 준비하고 있어요.</p>';
  return `<h2>${y}년 12달</h2>
    <p class="sub">달마다 흐름만 짚었어요. 달을 누르면 그 달 달력으로 가요.</p>
    <div class="ychips">
      ${chips.map((c) => `<button class="ychip ${c.level}" data-act="jump-month" data-month="${c.month}"><b>${c.month}월</b><span>${d.esc(c.word)}</span><span>${d.esc(c.pillar)} · ${d.esc(c.stemGod)}</span></button>`).join('')}
    </div>
    <button class="btn ghost mt16" data-act="close-sheet">닫기</button>`;
}

function meDaeunPage(app, sd) {
  const cur = sd.daeun?.current;
  const year = sd.year || {};
  if (!cur) {
    return page({
      no: 4,
      label: '대운·올해',
      visual: vFlow({ year: String(app.todayDate.getFullYear()), en: 'THIS YEAR', sub: `${year.label || ''} · ${year.stemGod || ''}` }),
      head: d.esc(clip(`${year.label || '올해'}의 결`, 30)),
      desc: d.esc(clip(year.body || year.head, 52)),
    });
  }
  const glyph = `${hanjaOfStem(cur.stem)}${hanjaOfBranch(cur.branch)}`;
  return page({
    no: 4,
    label: '대운·올해',
    visual: vFlow({
      glyph,
      year: String(cur.startYear),
      en: 'DAEUN · 10 YEARS',
      sub: `${cur.startAge}–${cur.endAge}살 · ${year.label || ''} ${year.stemGod || ''} 기운`,
    }),
    head: d.esc(clip2(`지금은 ${cur.ganzhi} · ${cur.stemGod} 흐름`, 34)),
    desc: d.esc(clip(cur.tip || year.head, 52)),
  });
}

function meBodyPage(app, w) {
  if (!w) {
    return page({ no: 6, label: '오늘 몸 챙기기', visual: vHanja({ glyph: '身', en: 'BODY' }), head: '오늘 몸을 먼저 챙겨요', desc: '생일을 넣으면 체질에 맞춰 하루를 짚어줘요.' });
  }
  const avoid = (w.avoid || []).slice(0, 2).join(' · ');
  return page({
    no: 6,
    label: '오늘 몸 챙기기',
    visual: vHanja({ glyph: EL_HANJA[w.element] || '身', en: 'BODY', sub: `${w.label} 체질` }),
    head: d.esc(clip(w.today?.line || w.today?.condition?.line, 46)),
    desc: d.esc(clip(avoid ? `덜어낼 것 · ${avoid}` : w.today?.condition?.line, 52)),
  });
}

export function renderToday(app) {
  const h = app.todayHub;
  if (!app.me || !h) return renderOnboarding(app);
  const pages = [
    meTodayPage(app, h),
    meMistakePage(app, h),
    meMovePage(app, h),
    meGoldenPage(app, h),
    meAmuletPage(app, h),
    meBodyPage(app, app.dailyWellbeing),
  ];
  return feedShell(app, 'today', pages);
}

export function renderMe(app) {
  const sd = app.sajuDetail;
  const r = app.self;
  if (!app.me || !sd || !r) return renderOnboarding(app);
  const pages = [
    meIljuPage(app, sd, r),
    mePillarsPage(app, sd),
    meElementsPage(app, sd),
    meDaeunPage(app, sd),
  ];
  return feedShell(app, 'me', pages);
}

export function renderCalendar(app) {
  if (!app.me) return renderOnboarding(app);
  return feedShell(app, 'calendar', [calendarPage(app)]);
}

/* ---------------- 탭: 케미 토크 (7쪽 풀스크린 피드) ---------------- */
const FIT_GLYPH = {
  bond: { g: '結', en: 'TIED CLOSE' },
  spark: { g: '火', en: 'SPARK' },
  magnet: { g: '引', en: 'PULL' },
  mirror: { g: '鏡', en: 'MIRROR' },
  rival: { g: '競', en: 'RIVALS' },
  comfy: { g: '安', en: 'EASY' },
  pushpull: { g: '推', en: 'PUSH & PULL' },
  clash: { g: '衝', en: 'CLASH' },
  tension: { g: '張', en: 'TENSION' },
};

const CLASH_GLYPH = {
  bond: { g: '緩', en: 'TOO CLOSE' },
  spark: { g: '燥', en: 'BURNS FAST' },
  magnet: { g: '偏', en: 'ONE SIDED' },
  mirror: { g: '同', en: 'TOO SAME' },
  rival: { g: '較', en: 'COMPARE' },
  comfy: { g: '鈍', en: 'GETS DULL' },
  pushpull: { g: '累', en: 'TIRING' },
  clash: { g: '異', en: 'DIFFERENT' },
  tension: { g: '緊', en: 'TIGHT' },
};

export function renderPairFeed(app) {
  const pair = app.pair;
  const { a, b } = pair;
  const talk = talkOf(pair, 'usual');
  const lens = lensOf(pair);
  const fit = FIT_GLYPH[pair.archKey] || { g: '速', en: 'SAME SPEED' };
  const clash = CLASH_GLYPH[pair.archKey] || { g: '異', en: 'DIFFERENT' };

  const pages = [
    page({
      no: 1,
      label: '케미 커버',
      action: '<button class="mini" data-act="open-share">표지로 저장</button>',
      visual: vCover({
        score: pair.score,
        band: pair.band.label,
        a: a.name,
        b: b.name,
        sub: `${d.birthLabel(b.raw)} · 오늘 케미 ${pair.todayScore}`,
      }),
      head: d.esc(clip2(pair.nickname, 28)),
      desc: d.esc(clip(pair.band.line, 52)),
    }),
    page({
      no: 2,
      label: '잘 맞는 것',
      visual: vHanja({ glyph: fit.g, en: fit.en }),
      head: d.esc(clip(talk.doTogether, 46)),
      desc: d.esc(clip(pair.factBomb, 52)),
    }),
    page({
      no: 3,
      label: '부딪히는 것',
      visual: vHanja({ glyph: clash.g, en: clash.en }),
      head: d.esc(clip(talk.fightTogether, 46)),
      desc: d.esc(clip(talk.bans[0] || pair.tag, 52)),
    }),
    page({
      no: 4,
      label: '오늘의 대화 주제',
      cls: 'invert',
      visual: vQuestion(pair.today?.topic || '오늘 이 사람과 뭘 이야기하면 좋을까요'),
      desc: d.esc(clip('이 질문 하나로 오늘 대화를 시작해 보세요.', 52)),
    }),
    page({
      no: 5,
      label: '친해지는 법',
      visual: vHanja({ glyph: '問', en: 'ASK FIRST', sub: 'GOLDEN MOVE' }),
      head: d.esc(clip(talk.cheats[0] || lens.translated, 46)),
      desc: d.esc(clip(lens.experiment, 52)),
    }),
    page({
      no: 6,
      label: '내 렌즈',
      visual: vHanja({ glyph: '眼', en: 'MY LENS' }),
      head: d.esc(clip(lens.myLens, 46)),
      desc: d.esc(clip(lens.translated, 52)),
    }),
    page({
      no: 7,
      label: '상대 렌즈',
      visual: vHanja({ glyph: '彼', en: 'THEIR LENS' }),
      head: d.esc(clip(lens.theirLens, 46)),
      desc: d.esc(clip(`${b.name} 쪽에서 보면 같은 장면이 이렇게 보여요.`, 52)),
    }),
  ];
  return feedShell(app, 'chemi', pages, { back: '목록' });
}

export function renderChemi(app) {
  if (app.pair && app.ui.pairOpen) return renderPairFeed(app);
  return renderPeople(app);
}

/* ---------------- 탭: 내 사람들 (잡화책 카탈로그) ---------------- */
function relOf(p) {
  const r = p?.raw?.relation || p?.relation;
  return RELS.includes(r) ? r : '친구';
}

function catCard(app, p, i) {
  const score = app.scores?.[p.id]?.score;
  const selecting = Boolean(app.ui.selectMode);
  const on = selecting && (app.ui.selected || []).includes(p.id);
  return `<button class="citem ${on ? 'on' : ''}" data-act="${selecting ? 'select' : 'open-person'}" data-id="${p.id}" aria-pressed="${on}">
    <span class="citem-no">No.${pad2(i + 1)}</span>
    <span class="citem-ini" aria-hidden="true">${d.esc(d.initials(p.name))}</span>
    <span class="citem-name">${d.esc(p.name)}${p.preset ? '<i class="pc-tag">예시</i>' : ''}</span>
    <span class="citem-meta">${relOf(p)} · ${d.esc(d.birthLabel(p.raw))}</span>
    <span class="citem-foot">
      <span class="citem-el"><i style="background:${elColor(p.dayElement)}"></i>${d.esc(elLabel(p.dayElement))}</span>
      ${selecting ? `<span class="hbox ${on ? 'on' : ''}" aria-hidden="true"></span>` : (score != null ? `<span class="citem-score">${score}<i>점</i></span>` : '<span></span>')}
    </span>
  </button>`;
}

function elColor(e) {
  return { 목: 'var(--el-mok)', 화: 'var(--el-hwa)', 토: 'var(--el-to)', 금: 'var(--el-geum)', 수: 'var(--el-su)' }[e] || 'var(--ink-3)';
}

export function renderPeople(app) {
  const all = app.people;
  const rel = app.ui.rel || 'all';
  const list = all.filter((p) => rel === 'all' || relOf(p) === rel);
  const invite = d.inviteUrl({ n: app.state.me?.name || '나', b: app.state.me?.birth, t: app.state.me?.time || '', g: app.state.me?.gender || 'F', c: app.state.me?.cal || 'solar', l: app.state.me?.leap ? 1 : 0 });

  const filter = `<div class="filters">
    <button class="fl ${rel === 'all' ? 'on' : ''}" data-act="rel" data-rel="all">전체</button>
    ${RELS.map((r) => `<button class="fl ${rel === r ? 'on' : ''}" data-act="rel" data-rel="${r}">${r}</button>`).join('')}
    <span class="fl-count">${list.length} / ${all.length}</span>
  </div>`;

  const grid = all.length ? `<div class="cgrid">
    ${list.map((p) => catCard(app, p, all.indexOf(p))).join('')}
    <button class="citem add" data-act="open-add">
      <span class="citem-no">No.+</span>
      <span class="citem-plus" aria-hidden="true">+</span>
      <span class="citem-name">새 사람</span>
      <span class="citem-meta">생일만 알면 돼요</span>
    </button>
  </div>` : `<div class="empty-box">
    <b>아직 등록된 사람이 없어요</b>
    <p>첫 사람을 올려보세요. 상대 생일만 알면 바로 케미가 나와요.</p>
    <div class="cta-row">
      <button class="btn primary" data-act="open-add">상대 추가</button>
      <button class="btn ghost" data-act="open-invite">초대 링크</button>
    </div>
  </div>
  <div class="sample-box">
    <div class="sample-head"><b>예시로 먼저 볼까요</b><span>누르면 예시 사람이 올라가고 케미가 바로 열려요</span></div>
    <div class="cta-row">
      ${SAMPLE_PEOPLE.map((s) => `<button class="mini" data-act="add-sample" data-key="${s.key}">${d.esc(s.name)} · ${d.esc(s.role)}</button>`).join('')}
    </div>
  </div>`;

  return `${themeMeta(app, all.length ? `${all.length}명` : '케미 목록')}
  <main class="docpage people" data-page="people">
    <section class="doc-cover">
      <div class="kick"><span>${d.volume(app.todayDate)}</span><span class="kick-sep"></span><span>케미 목록 · ${all.length}명</span></div>
      <h1 class="doc-h">사람마다,<br/>케미는 다르니까</h1>
      <p class="doc-lead">생일만 알면 그 사람과 내 사주가 어디서 맞고 어디서 부딪히는지 일곱 장으로 펼쳐 볼 수 있어요.</p>
    </section>
    ${filter}
    ${grid}
    <div class="ppl-tools">
      ${app.ui.selectMode ? '<button class="btn ghost sm" data-act="toggle-select">선택 그만두기</button>' : '<button class="btn ghost sm" data-act="toggle-select">여러 명 비교하기</button>'}
      <button class="btn ghost sm" data-act="open-invite">초대 링크</button>
    </div>
    ${app.ui.selectMode ? `<div class="compare-bar">
      <span>${app.ui.selected.length}명 선택</span>
      <button class="btn primary sm" data-act="open-group" ${app.ui.selected.length >= 2 ? '' : 'disabled'}>${app.ui.selected.length >= 3 ? `모임 케미 (${app.ui.selected.length + 1}명)` : '둘 사이 케미'}</button>
    </div>` : ''}
    <p class="colophon">생일로 원국을 세우고, 두 사람의 기운이 만나는 방식으로 봤어요. 재미로 보는 콘텐츠이고 사람을 단정하지 않아요.</p>
  </main>
  ${tabbar('chemi')}`;
}

export function renderPeopleSelectable(app) {
  return renderPeople(app);
}

/* ---------------- 초대장 ---------------- */
export function renderInvite(app) {
  const inv = app.invite;
  if (!inv) return renderOnboarding(app);
  const done = app.invitePair;
  if (done) {
    const { pair } = done;
    const talk = talkOf(pair, 'usual');
    return `${themeMeta(app, '초대장')}
    <main class="docpage" data-page="invite-result">
      <section class="doc-cover">
        <div class="kick"><span>CHEMI</span><span class="kick-sep"></span><span>케미 초대장 · ${d.esc(pair.how.badge)}</span></div>
        <h1 class="doc-h">${d.esc(pair.nickname)}</h1>
        <p class="doc-lead">${d.esc(pair.a.name)} × ${d.esc(pair.b.name)} · ${pair.score}점 · ${d.esc(pair.band.label)}</p>
      </section>
      <div class="talk">
        <h3>둘이 만나면</h3>
        <p>${d.esc(talk.point)}</p>
      </div>
      <div class="talk">
        <h3>이 말은 조심하면 좋아요</h3>
        ${talk.bans.slice(0, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
      </div>
      <div class="talk">
        <h3>마음을 여는 열쇠</h3>
        ${talk.cheats.slice(0, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
      </div>
      <div class="stack mt16">
        <button class="btn primary" data-act="invite-save">케미 목록에 저장하고 전체 보기</button>
        <button class="btn ghost" data-act="invite-restart">다른 사람으로 다시 보기</button>
      </div>
      <p class="colophon">초대장으로 만든 케미예요. 저장하면 이 기기 목록에 남아요.</p>
    </main>`;
  }
  return `${themeMeta(app, '초대장')}
  <main class="docpage" data-page="invite">
    <section class="doc-cover">
      <div class="kick"><span>CHEMI</span><span class="kick-sep"></span><span>케미 초대장 · 가입 없이 바로</span></div>
      <h1 class="doc-h">${d.esc(inv.n)}님이<br/>케미 초대장을 보냈어요</h1>
      <p class="doc-lead">내 생일만 넣으면 케미가 바로 나와요. 시간은 몰라도 돼요.</p>
    </section>
    <form id="form-invite" autocomplete="off" class="mt24">
      <div class="form">
        <div class="field"><div class="label">내 별명</div>
          <input class="input" id="iv-name" placeholder="나" value="나" maxlength="12"/></div>
        ${birthField('iv', {})}
        <div class="field">${timeField('iv', '')}</div>
        <div class="field"><div class="label">성별</div>${genderSeg('iv', 'F')}</div>
      </div>
      <button type="submit" class="btn primary mt16">케미 열기</button>
    </form>
    <p class="colophon">재미로 보는 콘텐츠예요. 내 정보는 이 기기에만 저장돼요.</p>
  </main>`;
}

export { TABS } from './feed.js';
