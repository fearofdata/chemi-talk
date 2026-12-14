/**
 * 화면 렌더 — 풀스크린 피드 (순수 문자열 템플릿). 이벤트는 main.js 위임 처리.
 * 탭 3개: 내 사람들(카탈로그) · 케미 토크(7쪽 피드) · 나(11쪽 피드)
 */
import { talkOf, lensOf, powerDynamic, originOf, todayPairView, remedyOf } from '../core/scoring.js';
import { SITUATIONS } from '../content/archetype.js';
import { SAMPLE_PEOPLE } from '../content/samples.js';
import { ELEMENT_LABEL } from '../core/saju.js';
import { lunarNote } from '../core/lunar.js';
import { STEM_IMAGE, BRANCH_IMAGE, ELEMENT_TRAIT, GOD_GROUP_LABEL } from '../content/sajuReport.js';
import {
  page, vFrame, vHanja, vToday, vNum, vTime, vElements, vQuestion, vPillars, vBand,
  vCalendar, vFlow, vCover, vDay, feedShell, topbar, tabbar, clip, clip2, timeRange,
  EL_HANJA, pad2, colorHex, hjNote,
} from './feed.js';
import { birthText, timeParts } from '../core/parseInput.js';
import * as d from './dom.js';

const RELS = ['친구', '동료'];

const hanjaOfStem = (stem) => (STEM_IMAGE[stem] || {}).hanja || '';
const hanjaOfBranch = (branch) => (BRANCH_IMAGE[branch] || {}).hanja || '';
const elLabel = (e) => ELEMENT_LABEL[e] || e || '';

/** 이름 끝소리 받침에 따라 조사를 고른다 — '김대리가', '종구가', '지은이' */
function josa(name, withJong, withoutJong) {
  const ch = Array.from(String(name || '')).pop() || '';
  const code = ch.charCodeAt(0);
  const has = code >= 0xac00 && code <= 0xd7a3 ? (code - 0xac00) % 28 !== 0 : false;
  return `${name}${has ? withJong : withoutJong}`;
}

function themeMeta(app, meta, opts = {}) {
  return topbar(app, { meta, ...opts });
}

/* ---------------- 메인(랜딩) — 사주케미 표지 ---------------- */
export function renderLanding(app) {
  const hasMe = Boolean(app.state.me?.birth);
  const rows = [
    { no: '01', k: '오늘', v: '오늘 들어온 기운으로 하루 한 줄, 피할 실수, 먹히는 한 수' },
    { no: '02', k: '내 사주', v: '태어난 날의 결부터 지금 지나고 있는 계절까지' },
    { no: '03', k: '케미', v: '생일만 알면 그 사람과 어디서 맞고 어디서 부딪히는지' },
  ].map((r) => `<div class="land-row">
      <span class="land-no">${r.no}</span>
      <div class="land-row-t"><b>${r.k}</b><span>${r.v}</span></div>
    </div>`).join('');
  return `${themeMeta(app, '메인')}
  <main class="docpage landing" data-page="landing">
    <section class="land-hero">
      <div class="kick"><span>VOL.${pad2(app.todayDate.getMonth() + 1)}</span><span class="kick-sep"></span><span>사주 · 케미</span></div>
      <div class="land-mark" aria-hidden="true"></div>
      <h1 class="land-h">사주케미</h1>
      <p class="land-en">SAJU CHEMI</p>
      <p class="land-hanja">四柱</p>
      ${hjNote('四柱', 'left')}
      <p class="land-lead">생일 하나로 오늘의 흐름과 사람 사이를 읽어요. 가입 없이, 이 기기에만 저장돼요.</p>
    </section>
    <div class="land-acts">
      <button class="btn primary" data-act="start">${hasMe ? '오늘 보기' : '생일 넣고 시작하기'}</button>
      <div class="land-two">
        <button class="btn ghost" data-act="go-me">내 사주</button>
        <button class="btn ghost" data-act="go-chemi">사람과의 케미</button>
      </div>
    </div>
    <div class="land-rows">${rows}</div>
    <p class="colophon">재미로 보는 콘텐츠예요. 사람을 단정하지 않아요.</p>
  </main>
  ${tabbar('home')}`;
}

/* ---------------- 온보딩 (무가입 · 생일만 필수) ---------------- */
function genderSeg(prefix, value = 'F') {
  return `<div class="seg" data-seg="${prefix}">
    <button type="button" data-act="gender" data-target="${prefix}" data-value="F" class="${value === 'F' ? 'on' : ''}">여성</button>
    <button type="button" data-act="gender" data-target="${prefix}" data-value="M" class="${value === 'M' ? 'on' : ''}">남성</button>
  </div>
  <input type="hidden" id="${prefix}-gender" value="${value}"/>`;
}

export function timeField(prefix, value = '') {
  const t = timeParts(value);
  return `<div class="label">출생시간 <span class="opt">모르면 넘어가도 됨</span></div>
    <div class="time-row">
      <div class="seg seg-sm ampm" data-seg="${prefix}-ampm">
        <button type="button" data-act="ampm" data-target="${prefix}" data-value="AM" class="${t.ampm === 'AM' ? 'on' : ''}">오전</button>
        <button type="button" data-act="ampm" data-target="${prefix}" data-value="PM" class="${t.ampm === 'PM' ? 'on' : ''}">오후</button>
      </div>
      <div class="inputwrap">
        <input class="input typing" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-time" value="${d.esc(t.text)}" placeholder="예: 0930" maxlength="5"/>
        <span class="input-hint">여기에 입력</span>
      </div>
      <button type="button" class="btn ghost sm tgl" data-act="time-none" data-target="${prefix}">시간 모름</button>
    </div>
    <input type="hidden" id="${prefix}-ampm" value="${t.ampm}"/>
    <p class="input-guide">0930이나 9:30처럼 넣으면 돼요. 오전·오후와 맞춰 24시간으로 정리해요.</p>`;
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
      <div class="inputwrap mt8">
        <input class="input typing" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-birth" value="${d.esc(birthText(p.birth))}" placeholder="예: 19920514" maxlength="10"/>
        <span class="input-hint">여기에 입력</span>
      </div>
      <div class="seg seg-sm mt8" data-leap-seg="${prefix}" ${cal === 'lunar' ? '' : 'hidden'}>
        <button type="button" data-act="leap" data-target="${prefix}" data-value="0" class="${leap === '0' ? 'on' : ''}">평달</button>
        <button type="button" data-act="leap" data-target="${prefix}" data-value="1" class="${leap === '1' ? 'on' : ''}">윤달</button>
      </div>
      <input type="hidden" id="${prefix}-cal" value="${cal}"/>
      <input type="hidden" id="${prefix}-leap" value="${leap}"/>
      <p class="input-guide">숫자 8자리로 넣으면 1992.05.14로 정리돼요.</p>
      <p class="birth-note ${note ? '' : 'hidden'}" id="${prefix}-cal-note" data-cal-note>${d.esc(note)}</p>
    </div>`;
}

export function renderOnboarding(app) {
  const me = app.state.me || {};
  return `${themeMeta(app, '창간호', { back: '홈', backAct: 'home' })}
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
          <div class="inputwrap">
            <input class="input" id="me-name" placeholder="나" value="${d.esc(me.name || '나')}" maxlength="12"/>
            <span class="input-hint">여기에 입력</span>
          </div>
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

/* ---------------- 리치 지면 본문 조각 (v8) ---------------- */
const itemOf = (h, chKey, itKey) => h?.chapters?.find((c) => c.key === chKey)?.items?.find((i) => i.key === itKey) || null;

function sec(label, inner) {
  return `<div class="rsec">${label ? `<div class="rlab">${label}</div>` : ''}${inner}</div>`;
}
const rl = (text) => (text ? `<p class="rline">${text}</p>` : '');
const es = d.esc;

/** 오늘 기운이 흔들리는 이유 — 오늘 탭 다섯 갈래(key) 그대로 */
const TODAY_CAUSE = {
  in: '받는 쪽으로 기운이 열린 날이라, 거절을 잘 못 하고 다 받아버려요.',
  out: '내 힘이 밖으로 나가는 날이라, 챙겨주다가 정작 내 몫이 비어요.',
  same: '평소와 같은 기운이 들어와서, 하던 습관이 그대로 나와요.',
  press: '누르는 기운이 들어와서, 예민한 지점이 먼저 튀어나와요.',
  push: '내가 밀어야 하는 날이라, 말이 세게 나가기 쉬워요.',
};

/* ---------------- 탭: 오늘 (6쪽 · 기-승-전-결) ---------------- */
function meTodayPage(app, h) {
  const ij = app.today || {};
  const glyph = `${hanjaOfStem(ij.stem)}${hanjaOfBranch(ij.branch)}`;
  return page({
    no: 1,
    label: '오늘 한 줄',
    visual: vToday({
      num: h.score,
      glyph,
      en: 'PROLOGUE',
      sub: `${h.dateLabel} · ${h.iljinLabel} · ${h.elementLabel}`,
    }),
    head: d.esc(clip2(h.summary.headline || `${h.tierWord} 쪽으로 기운 날이에요.`, 46)),
    desc: d.esc(clip(h.summary.line, 52)),
  });
}

function meMistakePage(app, h) {
  const work = itemOf(h, 'work', 'distract');
  const words = itemOf(h, 'people', 'words');
  const handle = itemOf(h, 'people', 'handle');
  const dcs = h.summary.decision;
  const body = [
    sec('WHY NOW', [
      rl(es(TODAY_CAUSE[h.key] || '')),
      rl(`그래서 오늘은 <strong>${es(h.summary.mistake)}</strong>, 이 한 가지가 먼저 튀어나와요.`),
      rl(`<span class="k">오늘 결정</span>${es(dcs.code)} ${es(dcs.label)} 쪽으로 잡으세요.`),
    ].join('')),
    sec('새는 지점', [
      work ? `<div class="aitem"><p class="aitem-t">${es(work.title)}</p><p class="aitem-b">${es(work.body)}</p></div>` : '',
      words ? `<div class="aitem"><p class="aitem-t">${es(words.title)}</p><p class="aitem-b">${es(words.body)}</p></div>` : '',
    ].join('')),
    handle ? sec('막는 법', `<p class="aitem-t">${es(handle.title)}</p><p class="aitem-b">${es(handle.body)}</p>`) : '',
  ].join('');
  return page({
    no: 2,
    label: '피할 실수',
    visual: vBand({ big: '忌', en: 'CONFLICT · AVOID TODAY', sub: `${dcs.code} ${dcs.label} · ${h.tierWord}` }),
    head: d.esc(clip(h.summary.mistake, 46)),
    desc: d.esc(clip(dcs.why, 52)),
    body,
  });
}

function meMovePage(app, h) {
  const range = timeRange(h.golden) || { start: '20:00', end: '22:00' };
  const golden = itemOf(h, 'day', 'golden');
  const worktime = itemOf(h, 'work', 'worktime');
  const talk = itemOf(h, 'people', 'talk');
  const tomorrow = itemOf(h, 'day', 'tomorrow');
  const body = [
    sec('WHEN · 이때가 제일 잘 풀려요', [
      rl(`<span class="k">${es(h.golden)}</span>${es(golden?.body || '')}`),
    ].join('')),
    worktime ? sec('HOW · 일은 이렇게', rl(es(worktime.body))) : '',
    talk ? sec('SAY IT LIKE THIS', rl(es(talk.body))) : '',
    tomorrow ? sec('TOMORROW', [
      rl(`<span class="k">${es(tomorrow.chip || '내일')}</span>`),
      rl(es(tomorrow.body)),
    ].join('')) : '',
  ].join('');
  return page({
    no: 3,
    label: '먹히는 한 수',
    visual: vBand({ big: range.start, size: 'clock', en: 'TURN · GOLDEN HOURS', sub: h.golden }),
    head: d.esc(clip(h.summary.move, 46)),
    desc: d.esc(clip(`가장 잘 풀리는 때는 ${h.golden}예요.`, 46)),
    body,
  });
}

function meAmuletPage(app, h) {
  return page({
    no: 6,
    label: '한 줄 부적',
    visual: vHanja({ glyph: '符', en: 'CLOSURE · TALISMAN' }),
    head: d.esc(clip(h.amulet, 46)),
    desc: d.esc(clip('하루 한 번, 문득 떠올려 보세요.', 52)),
    foot: '<button class="btn ghost sm" data-act="open-today-share">부적 카드로 저장</button>',
  });
}

/* ---------------- 탭: 내 사주 (4쪽 · 인물 기사) ---------------- */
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
    note: d.esc(sd.panels?.day?.rows?.[0]?.read || ''),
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
  const story = sd.story;
  const order = ['year', 'month', 'day', 'hour'];
  const salOf = (key) => {
    const g = sd.sinsalStory?.groups?.find((x) => x.key === key);
    const list = g ? [...g.core, ...g.secondary].slice(0, 3) : [];
    return list.length
      ? `<span class="pil-sal">${list.map((s) => `<span class="${s.good ? '' : 'hard'}">${es(s.name)}</span>`).join('')}</span>`
      : '';
  };
  const blocks = order.map((key) => {
    const p = story?.pillars?.find((x) => x.key === key);
    if (!p) return '';
    return `<button class="pil" data-act="pillar-sheet" data-key="${key}">
      <span class="pil-top"><span class="pil-key">${es(p.label)}</span><span class="pil-name">${es(p.field)}</span><span class="pil-stage">${es(p.stageLabel || p.stage || '')}</span></span>
      <span class="pil-h">${es(p.headline)}</span>
      <span class="pil-b">${es(p.body)}</span>
      ${salOf(key)}
    </button>`;
  }).join('');
  const rest = (story?.summary?.paragraphs || []).slice(1);
  const body = [
    `<div class="rsec"><div class="rlab">ORIGIN · 원국 네 기둥</div>${vPillars(sd.pillars, sd.hasHour, { bare: true })}</div>`,
    `<div class="rsec"><div class="rlab">LIFE LINE · 초년에서 말년으로</div>${blocks}</div>`,
    rest.length ? sec('ONE PERSON', rest.map((t) => rl(es(t))).join('')) : '',
    `<p class="rfoot">기둥을 누르면 그 자리의 뜻풀이와 신살 해석이 열려요.</p>`,
  ].join('');
  return page({
    no: 2,
    label: '네 기둥 이야기',
    visual: vBand({
      big: '四柱',
      en: 'ORIGIN',
      sub: `연주 → 월주 → 일주${sd.hasHour ? ' → 시주' : ''} · ${sd.hasHour ? '네 자리' : '세 자리'}`,
    }),
    head: d.esc(clip2(`${sd.geukguk.name} · ${sd.strength.plain}`, 34)),
    desc: d.esc(clip(story?.summary?.paragraphs?.[0] || sd.dayPoint, 60)),
    body,
  });
}

function meElementsPage(app, sd) {
  const over = ELEMENT_TRAIT[sd.strong.e]?.overLife || {};
  const lack = ELEMENT_TRAIT[sd.weak.e]?.lackLife || {};
  const rows = sd.bars.map((b) => `<div class="eline ${b.n === 0 ? 'none' : ''}">
      <span class="h">${es(EL_HANJA[b.e] || '')}</span><span class="nm">${es(b.label)}</span>
      <span class="track"><i style="width:${Math.max(0, Math.min(100, b.pct))}%;background:${b.color}"></i></span>
      <span class="n">${b.n} · ${b.pct}%</span>
    </div>`).join('');
  const body = [
    sec('FIVE ELEMENTS', rows),
    sec('OVER', [
      rl(`<strong>${es(sd.strong.label)}</strong>이 넘쳐요. ${es(sd.strong.text)}`),
      rl(es(over.personality || '')),
      rl(es(over.work || '')),
    ].join('')),
    sec('UNDER', [
      rl(`<strong>${es(sd.weak.label)}</strong>이 비어 있어요. ${es(sd.weak.text)}`),
      rl(es(lack.personality || '')),
      rl(es(lack.work || '')),
    ].join('')),
    sec('YONGSIN · 나를 살리는 기운', [
      rl(`<strong>${es(sd.yongsin.label)}</strong>`),
      rl(es(sd.yongsin.why)),
      `<div class="rtags">${(sd.yongsin.how || []).map((t) => `<span class="rtag">${es(t)}</span>`).join('')}</div>`,
    ].join('')),
  ].join('');
  return page({
    no: 3,
    label: '오행과 기운',
    visual: vBand({ big: EL_HANJA[sd.strong.e] || '五', en: 'ANATOMY', sub: `강한 ${sd.strong.label} · 빈 ${sd.weak.label}` }),
    head: d.esc(clip2(`강한 쪽은 ${sd.strong.label}, 비어 있는 쪽은 ${sd.weak.label}`, 34)),
    desc: d.esc(clip(sd.weak.text, 60)),
    body,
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
  const next = sd.daeun?.next;
  const year = sd.year || {};
  const month = sd.month || {};
  const w = app.wellbeing;
  const areaBlocks = (sd.areas || []).slice(0, 3).map((a) => sec(`AREA · ${a.title}`, [
    `<p class="aitem-t">${es(a.head)}</p>`,
    rl(es(a.body)),
    rl(es(a.tip)),
  ].join(''))).join('');
  const health = w ? sec('AREA · 건강', [
    `<p class="aitem-t">${es(w.label)} 체질 · ${es(w.strength.label)}</p>`,
    rl(es(w.strength.line)),
    rl(es(w.today.condition.line)),
    rl(es(w.body)),
  ].join('')) : '';
  const body = [
    sec('SEASON · 지금 지나고 있는 계절', [
      cur ? `<p class="aitem-t">${es(cur.ganzhi)} · ${es(cur.stemGod)} · ${cur.startAge}–${cur.endAge}살</p>${rl(es(cur.tip))}` : '',
      `<p class="aitem-t">${es(year.label || '올해')} · ${es(year.stemGod || '')}</p>${rl(es(year.body || year.head || ''))}`,
      `<p class="aitem-t">${es(month.label || '이번 달')} · ${es(month.stemGod || '')}</p>${rl(es(month.body || month.head || ''))}`,
      next ? rl(`<span class="k">다음 계절</span>${es(next.ganzhi)} · ${es(next.stemGod)} · ${next.startAge}살부터`) : '',
    ].join('')),
    areaBlocks,
    health,
  ].join('');
  const glyph = cur ? `${hanjaOfStem(cur.stem)}${hanjaOfBranch(cur.branch)}` : `${hanjaOfStem(app.today?.stem || '')}${hanjaOfBranch(app.today?.branch || '')}`;
  return page({
    no: 4,
    label: '지금과 앞으로',
    visual: vBand({
      big: glyph || '運',
      en: 'CHAPTER · DAEUN',
      sub: cur ? `${cur.startAge}–${cur.endAge}살 · ${year.label || ''} ${year.stemGod || ''} 기운`.trim() : `${year.label || '올해'} 흐름`,
    }),
    head: d.esc(clip2(cur ? `지금은 ${cur.ganzhi} · ${cur.stemGod} 흐름` : `${year.label || '올해'}의 결`, 34)),
    desc: d.esc(clip((cur && cur.tip) || year.head || '', 60)),
    body,
  });
}

function meBodyPage(app, w, sd) {
  if (!w) {
    return page({ no: 4, label: '오늘 몸 챙기기', visual: vHanja({ glyph: '身', en: 'BODY' }), head: '오늘 몸을 먼저 챙겨요', desc: '생일을 넣으면 체질에 맞춰 하루를 짚어줘요.' });
  }
  const avoid = (w.avoid || []).slice(0, 3).join(' · ');
  const tags = [
    { k: '체질', v: w.label },
    { k: '오늘 들어온 기운', v: w.today.label || '' },
    { k: '받쳐주는 기운', v: elLabel(sd?.yongsin?.element || w.element) },
  ].filter((t, i, arr) => t.v && arr.findIndex((x) => x.v === t.v) === i);
  const meals = (w.meals || []).map((m) => `<div class="aitem"><span class="aitem-k">${es(m.when)}</span><p class="aitem-b">${es(m.menu)}</p></div>`).join('');
  const body = [
    sec('TODAY · 몸의 컨디션', [
      rl(`<strong>${es(w.today.condition.label)}</strong> — ${es(w.today.condition.line)}`),
      rl(es(w.strength.line)),
      `<div class="rtags">${tags.map((t) => `<span class="rtag">${es(t.k)} · ${es(t.v)}</span>`).join('')}</div>`,
    ].join('')),
    meals ? sec('EAT · 오늘 한 접시', meals) : '',
    sec('MOVE · 움직임', [
      rl(es((w.activity || []).join(' · '))),
      rl(es(w.workout || '')),
      rl(es(w.rhythm || '')),
    ].join('')),
    sec('LEAVE · 오늘 덜어낼 것', rl(es(avoid || w.eat || ''))),
    sec('SLEEP · 잠', rl(es(w.sleep || ''))),
  ].join('');
  return page({
    no: 4,
    label: '오늘 몸 챙기기',
    visual: vBand({ big: EL_HANJA[w.element] || '身', en: 'BODY', sub: `${w.label} 체질 · ${w.today.label}` }),
    head: d.esc(clip(w.today?.line || w.today?.condition?.line, 46)),
    desc: d.esc(clip(w.today?.relation?.line || w.today?.condition?.line, 52)),
    body,
  });
}

/** 05 오늘의 처방 — v5의 4챕터 20항목을 매거진 목차형 아코디언으로 */
function prescriptionItemHtml(app, it) {
  if (it.checks) {
    const rows = it.checks.map((c) => {
      const on = Boolean(app.checks?.[c.id]);
      return `<button class="chk ${on ? 'on' : ''}" data-act="check-item" data-check="${c.id}" aria-pressed="${on ? 'true' : 'false'}">
        <span class="box" aria-hidden="true"></span><span class="tx">${es(c.text)}</span></button>`;
    }).join('');
    return `<div class="aitem"><p class="aitem-t">${es(it.title)}</p>${rows}</div>`;
  }
  const rows = (it.rows || []).map((r) => `<p class="aitem-b"><span class="k">${es(r.k)}</span>${es(r.v)}</p>`).join('');
  const links = (it.links || []).map((l) => `<p class="aitem-b"><span class="k">${es(l.name)} ${l.score}점</span>${es(l.line)}</p>`).join('');
  const chips = (it.chips || []).map((c) => `<span class="achip">${es(c.k)} ${es(c.v)}</span>`).join('');
  return `<div class="aitem">
    <p class="aitem-t">${es(it.title)}</p>
    ${it.body ? `<p class="aitem-b">${es(it.body)}</p>` : ''}
    ${rows}${links}
    ${chips ? `<div>${chips}</div>` : ''}
    ${it.chip ? `<div><span class="achip">${es(it.chip)}</span></div>` : ''}
  </div>`;
}

function mePrescriptionPage(app, h) {
  const chapters = h.chapters || [];
  const total = chapters.reduce((n, c) => n + c.items.length, 0);
  const open = app.ui.chapOpen ?? null;
  const acc = chapters.map((c, i) => {
    const on = open === c.key;
    return `<div class="acc-item ${on ? 'open' : ''}" data-chap="${c.key}">
      <button class="acc-head" data-act="chapter" data-key="${c.key}" aria-expanded="${on ? 'true' : 'false'}">
        <span class="no">CAP ${pad2(i + 1)}</span>
        <span class="t">${es(c.title)}</span>
        <span class="n">${c.items.length}항목</span>
        <span class="pm">${on ? '–' : '+'}</span>
      </button>
      <div class="acc-body" ${on ? '' : 'hidden'}>${c.items.map((it) => prescriptionItemHtml(app, it)).join('')}</div>
    </div>`;
  }).join('');
  return page({
    no: 5,
    label: '오늘의 처방',
    visual: vBand({ big: String(total), size: 'num', en: 'PRESCRIPTION', sub: '일 · 재물 · 관계 · 마음' }),
    head: d.esc(clip2('스무 개 중에 하나만 골라도 오늘은 충분해요', 34)),
    desc: d.esc(clip('필요한 챕터만 펼쳐 읽고, 해치운 건 눌러서 체크해 두세요.', 52)),
    body: `<div class="acc">${acc}</div><p class="rfoot">체크한 건 오늘 하루만 남아요. 내일이면 새로 시작해요.</p>`,
  });
}

export function renderToday(app) {
  const h = app.todayHub;
  if (!app.me || !h) return renderOnboarding(app);
  const pages = [
    meTodayPage(app, h),
    meMistakePage(app, h),
    meMovePage(app, h),
    meBodyPage(app, app.dailyWellbeing, app.sajuDetail),
    mePrescriptionPage(app, h),
    meAmuletPage(app, h),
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
  const sit = app.ui.situation || 'usual';
  const talk = talkOf(pair, sit);
  const fight = talkOf(pair, 'fight');
  const closer = talkOf(pair, 'closer');
  const lens = lensOf(pair);
  const fit = FIT_GLYPH[pair.archKey] || { g: '速', en: 'SAME SPEED' };
  const clash = CLASH_GLYPH[pair.archKey] || { g: '異', en: 'DIFFERENT' };
  const golden = app.todayHub?.golden || '';
  const mode = app.ui.pairMode === 'life' ? 'life' : 'work';
  const role = powerDynamic(a, b);
  const origin = originOf(a, b);
  const day = todayPairView(pair, app.today, golden);
  const rem = remedyOf(pair, day.verdict);
  const bTrait = ELEMENT_TRAIT[b.dominant || b.dayElement] || ELEMENT_TRAIT.목;
  const bGod = GOD_GROUP_LABEL[b.godDominant] || GOD_GROUP_LABEL.비겁;

  const sitTabs = `<div class="sit" role="tablist" aria-label="상황 고르기">
    ${SITUATIONS.map((s) => `<button data-act="situation" data-key="${s.key}" class="${sit === s.key ? 'on' : ''}" role="tab" aria-selected="${sit === s.key}">${es(s.label)}</button>`).join('')}
  </div>`;

  const syncBody = [
    `<div class="rsec" style="padding-top:8px">${sitTabs}</div>`,
    sec('TOGETHER · 같이 하면 좋은 것', rl(es(talk.doTogether))),
    sec('SAY IT LIKE THIS · 이렇게 말하면 통해요', (talk.cheats || []).map((t) => rl(es(t))).join('')),
    sec('HOLD · 오늘은 아껴둘 말', (talk.bans || []).slice(0, 1).map((t) => rl(es(t))).join('')),
    sec('FACT · 이 사이 한 가지', rl(es(pair.factBomb))),
  ].join('');

  const frictionBody = [
    sec('BAN · 이 말은 금지', (fight.bans || []).map((t) => rl(es(t))).join('')),
    sec('TUNE · 조율법', (fight.cheats || []).map((t) => rl(es(t))).join('')),
    sec('AFTER · 싸운 다음 날', rl(es(fight.doTogether))),
  ].join('');

  /* 02 — 사주로 본 두 사람 */
  const modeTabs = `<div class="mtabs" role="tablist" aria-label="보는 방식">
    ${[['work', '일할 때'], ['life', '사석에서']].map(([k, l]) => `<button data-act="pair-mode" data-key="${k}" class="${mode === k ? 'on' : ''}" role="tab" aria-selected="${mode === k}">${l}</button>`).join('')}
  </div>`;
  const modeBody = mode === 'work'
    ? [
      rl(es(origin.work.a)),
      rl(es(origin.work.b)),
      rl(`<span class="k">부딪히는 지점</span>${es(origin.work.diff)}`),
    ].join('')
    : [
      rl(es(origin.life.a)),
      rl(es(origin.life.b)),
      rl(es(origin.life.talkA)),
      rl(es(origin.life.talkB)),
      rl(`<span class="k">서운한 날</span>${es(origin.life.diff)}`),
      rl(`<span class="k">편해지는 법</span>${es(origin.life.comfort)}`),
    ].join('');

  const originBody = [
    sec('HOW WE MEET · 기운 관계', [
      rl(es(origin.meet.line)),
      rl(`<span class="k">이 사이의 요령</span>${es(origin.meet.tip)}`),
    ].join('')),
    sec('FIT · 어떻게 맞는가', [
      ...origin.fill.map((t) => rl(es(t))),
      ...origin.joins.map((t) => rl(es(t))),
    ].join('')),
    sec('MODE · 어떻게 다른가', `${modeTabs}${modeBody}`),
  ].join('');

  /* 03 — 오늘 둘의 케미 (매일 갱신) */
  const todayBody = [
    sec('THEIR DAY · 상대의 오늘', [
      rl(es(day.state.line)),
      rl(`<span class="k">먼저 할 것</span>${es(day.state.tip)}`),
    ].join('')),
    sec('BETWEEN · 오늘 둘 사이', [
      rl(es(day.between.bonds)),
      rl(es(day.between.advice)),
    ].join('')),
    sec('TALK · 오늘의 대화 주제', [
      rl(`<strong>${es(day.talk.topic)}</strong>`),
      rl(es(day.talk.mood)),
    ].join('')),
    sec('HOURS · 골든타임과 자리', [
      golden ? rl(`<span class="k">${es(golden)}</span>${es(b.name)}에게 말 거는 건 이때가 제일 편해요.`) : '',
      rl(`<span class="k">어디서</span>${es(day.talk.place)}`),
    ].join('')),
  ].join('');

  /* 06 — 서로를 보는 시선 */
  const lensBody = [
    sec('MY LENS · 내가 보는 상대', [
      rl(es(lens.myLens)),
      rl(`<span class="k">이 말로 옮기면</span>${es(lens.translated)}`),
    ].join('')),
    sec(`THEIR LENS · ${josa(b.name, '이', '가')} 보는 나`, [
      rl(es(lens.theirLens)),
      rl(`<strong>${es(elLabel(b.dayElement))} 기운 · ${es(bGod.label)} 쪽</strong>이 강한 사람이에요. ${es(bTrait.overLife.personality)}`),
      rl(`<span class="k">다가가는 방식</span>${es((closer.cheats || [])[1] || (closer.cheats || [])[0] || '')}`),
    ].join('')),
    sec('TRY · 이번 주에 해볼 것', rl(es(lens.experiment))),
  ].join('');

  /* 07 — 실전 처방 4종 */
  const remedyBody = [
    `<div class="aitem">
      <p class="aitem-k">처방 01 · 지뢰</p>
      <p class="aitem-t">이 사람 앞에서 꺼내면 안 되는 말</p>
      ${rem.mines.map((t) => `<p class="aitem-b">${es(t)}</p>`).join('')}
    </div>`,
    `<div class="aitem">
      <p class="aitem-k">처방 02 · 첫 마디</p>
      <p class="aitem-t">오늘 바로 던질 한마디</p>
      <div class="say"><p>${es(rem.opener)}</p><button class="mini" data-act="copy-first" data-text="${es(rem.opener)}">복사</button></div>
      <p class="aitem-b">그대로 보내도 되고, 끝에 한마디만 붙여도 좋아요.</p>
    </div>`,
    `<div class="aitem">
      <p class="aitem-k">처방 03 · 한 방</p>
      <p class="aitem-t">기분 풀리는 한 방</p>
      <p class="aitem-b">${es(rem.praise.point)}</p>
      <div class="say"><p>${es(rem.praise.say)}</p></div>
    </div>`,
    `<div class="aitem">
      <p class="aitem-k">처방 04 · 자리</p>
      <p class="aitem-t">오늘 어울리는 자리와 피할 약속</p>
      <p class="aitem-b"><span class="k">자리</span>${es(rem.place)}</p>
      <p class="aitem-b"><span class="k">피할 것</span>${es(rem.avoid)}</p>
    </div>`,
  ].join('');

  const pages = [
    page({
      no: 1,
      label: '케미 커버',
      action: '<button class="mini" data-act="copy-chemi">복사</button><button class="mini" data-act="open-share">표지로 저장</button>',
      visual: vCover({
        score: pair.score,
        band: pair.band.label,
        a: a.name,
        b: b.name,
        sub: `오늘 케미 ${pair.todayScore}점 · ${d.birthLabel(b.raw)}`,
      }),
      head: d.esc(clip2(pair.nickname, 28)),
      desc: d.esc(clip(pair.band.line, 52)),
      foot: `<div class="pol">
        <span class="pol-k">관계 주도권</span>
        <div class="pol-row">
          <span class="pol-chip">나 · ${es(role.me)}</span>
          <span class="pol-x" aria-hidden="true">×</span>
          <span class="pol-chip alt">${es(b.name)} · ${es(role.other)}</span>
        </div>
        <p class="pol-line">${es(role.line)}</p>
      </div>`,
    }),
    page({
      no: 2,
      label: '사주로 본 두 사람',
      visual: vBand({
        big: `${EL_HANJA[a.dayElement] || ''}${EL_HANJA[b.dayElement] || ''}`,
        en: 'ORIGIN · TWO CHARTS',
        sub: `${elLabel(a.dayElement)} × ${elLabel(b.dayElement)} · ${origin.meet.title}`,
      }),
      head: d.esc(clip2(origin.meet.title, 30)),
      desc: d.esc(clip('기운이 만나는 방식부터, 일할 때와 사석에서의 차이까지 짚었어요.', 52)),
      body: originBody,
    }),
    page({
      no: 3,
      label: '오늘 둘의 케미',
      cls: 'invert',
      visual: vDay({
        num: pair.todayScore,
        glyph: `${hanjaOfStem(app.today?.stem || '')}${hanjaOfBranch(app.today?.branch || '')}`,
        en: 'TODAY · PAIR',
        sub: `${app.todayHub?.dateLabel || d.todayLabel(app.todayDate)} · ${pair.todayBand.label}`,
      }),
      head: d.esc(clip2(day.between.head, 30)),
      desc: d.esc(clip('상대 컨디션과 오늘 둘 사이, 대화 주제까지 매일 새로 나와요.', 52)),
      body: todayBody,
    }),
    page({
      no: 4,
      label: '잘 맞는 것',
      visual: vBand({ big: fit.g, en: `SYNC · ${fit.en}`, sub: `${pair.nickname} · ${talk.situation.label}` }),
      head: d.esc(clip(talk.point, 46)),
      desc: d.esc(clip('상황을 바꾸면 같은 사이도 다르게 읽혀요.', 52)),
      body: syncBody,
    }),
    page({
      no: 5,
      label: '부딪히는 것',
      visual: vBand({ big: clash.g, en: `FRICTION · ${clash.en}`, sub: '부딪히는 지점과 조율법' }),
      head: d.esc(clip(fight.fightTogether, 46)),
      desc: d.esc(clip(fight.point, 52)),
      body: frictionBody,
    }),
    page({
      no: 6,
      label: '서로를 보는 시선',
      visual: vBand({ big: '眼', en: 'BOTH LENSES', sub: `내가 보는 ${b.name} · ${josa(b.name, '이', '가')} 보는 나` }),
      head: d.esc(clip(lens.myLens, 46)),
      desc: d.esc(clip(`${b.name} 쪽에서 보면 같은 장면이 이렇게 보여요.`, 52)),
      body: lensBody,
    }),
    page({
      no: 7,
      label: '실전 처방',
      visual: vBand({ big: '處', en: 'ACTION · FOUR MOVES', sub: '지뢰 · 첫 마디 · 한 방 · 자리' }),
      head: d.esc(clip(closer.point, 46)),
      desc: d.esc(clip('오늘 쓸 네 가지만 한 장에 모았어요.', 52)),
      body: remedyBody,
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
        <div class="kick"><span>SAJU-CHEMI</span><span class="kick-sep"></span><span>케미 초대장 · ${d.esc(pair.how.badge)}</span></div>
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
      <div class="kick"><span>SAJU-CHEMI</span><span class="kick-sep"></span><span>케미 초대장 · 가입 없이 바로</span></div>
      <h1 class="doc-h">${d.esc(inv.n)}님이<br/>케미 초대장을 보냈어요</h1>
      <p class="doc-lead">내 생일만 넣으면 케미가 바로 나와요. 시간은 몰라도 돼요.</p>
    </section>
    <form id="form-invite" autocomplete="off" class="mt24">
      <div class="form">
        <div class="field"><div class="label">내 별명</div>
          <div class="inputwrap">
            <input class="input" id="iv-name" placeholder="나" value="나" maxlength="12"/>
            <span class="input-hint">여기에 입력</span>
          </div></div>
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
