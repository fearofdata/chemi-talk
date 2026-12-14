/** 화면 렌더 — 매거진 지면 (순수 문자열 템플릿). 이벤트는 main.js 위임 처리 */
import { talkOf, lensOf } from '../core/scoring.js';
import { SITUATIONS } from '../content/archetype.js';
import { MOOD_MAKER, MOOD_MAKER_LINE, GROUP_LINE, ELEMENT_HOOK } from '../content/group.js';
import { SAMPLE_PEOPLE } from '../content/samples.js';
import { ELEMENT_LABEL } from '../core/saju.js';
import { ELEMENT_COLOR } from '../content/sajuReport.js';
import { STORY_LABEL } from '../content/pillarStory.js';
import { lunarNote } from '../core/lunar.js';
import * as d from './dom.js';

const STORY_TAG = { stage: STORY_LABEL.stageTag, hidden: STORY_LABEL.hiddenTag };

const TABS = [
  { key: 'today', label: '오늘' },
  { key: 'me', label: '내 사주' },
  { key: 'calendar', label: '달력' },
  { key: 'chemi', label: '케미' },
];

const CHAPTER_HINT = {
  day: '기분 · 시간 · 내일',
  work: '일 · 돈 · 집중',
  people: '톡 · 사람 · 말',
  night: '기회 · 체크 · 부적',
};

const RELS = ['친구', '동료'];

const pad2 = (n) => String(n).padStart(2, '0');
const elLabel = (e) => ELEMENT_LABEL[e] || e || '';
function elChip(e) {
  if (!e) return '';
  return `<span class="el"><i style="background:${ELEMENT_COLOR[e] || 'var(--ink-3)'}"></i>${d.esc(e)}</span>`;
}

function themeBtn(app) {
  const dark = app.ui.theme === 'dark';
  return `<button class="mast-tog" data-act="theme" aria-label="${dark ? '주간 지면으로 보기' : '야간 지면으로 보기'}" aria-pressed="${dark}">${dark ? 'DAY' : 'NIGHT'}</button>`;
}

/** 제호 헤더 — 왼쪽 CHEMI, 오른쪽 날짜·페이지 */
function mast(app, no, opts = {}) {
  return `<header class="mast" id="page-top">
    <div class="mast-row">
      <div class="mast-brand">
        ${opts.back ? '<button class="mast-back" data-act="back" aria-label="목록으로">목록</button>' : '<span class="mast-mark" aria-hidden="true"></span>'}
        <span class="mast-name">CHEMI</span>
      </div>
      <div class="mast-meta">
        <span class="mast-issue">${d.dateStamp(app.todayDate)} · ${d.pageNo(no)}</span>
        ${themeBtn(app)}
      </div>
    </div>
    <div class="mast-rule"></div>
  </header>`;
}

function nav(active) {
  return `<nav class="tabs">
    ${TABS.map((t) => `<button data-act="tab" data-tab="${t.key}" class="${active === t.key ? 'on' : ''}" aria-current="${active === t.key ? 'page' : 'false'}"><span class="tl">${t.label}</span></button>`).join('')}
  </nav>`;
}

function kick(app, label, extra = '') {
  return `<div class="kick">
    <span>${d.volume(app.todayDate)}</span>
    <span class="kick-sep"></span>
    <span>${d.esc(label)}</span>
    ${extra ? `<span class="kick-ac">${d.esc(extra)}</span>` : ''}
  </div>`;
}

function secHead(no, title, hint = '') {
  return `<div class="sec-head"><span class="sec-no">${pad2(no)}</span><h2 class="sec-t">${d.esc(title)}</h2>${hint ? `<span class="sec-hint">${d.esc(hint)}</span>` : '<span></span>'}</div>`;
}

function genderSeg(prefix, value = 'F') {
  return `<div class="seg" data-seg="${prefix}">
    <button type="button" data-act="gender" data-target="${prefix}" data-value="F" class="${value === 'F' ? 'on' : ''}">여성</button>
    <button type="button" data-act="gender" data-target="${prefix}" data-value="M" class="${value === 'M' ? 'on' : ''}">남성</button>
  </div>
  <input type="hidden" id="${prefix}-gender" value="${value}"/>`;
}

function relSeg(prefix, value = '친구') {
  return `<div class="seg" data-rel-seg="${prefix}">
    ${RELS.map((r) => `<button type="button" data-act="relation" data-target="${prefix}" data-value="${r}" class="${value === r ? 'on' : ''}">${r}</button>`).join('')}
  </div>
  <input type="hidden" id="${prefix}-relation" value="${value}"/>`;
}

function timeField(prefix, value = '') {
  return `<div class="label">출생시간 <span class="opt">모르면 비워도 됨</span></div>
    <div class="row">
      <input class="input" type="time" id="${prefix}-time" value="${value || ''}"/>
      <button type="button" class="btn ghost sm" data-act="time-none" data-target="${prefix}">시간 모름</button>
    </div>`;
}

/** 내 초대 링크 — 양력/음력 표기도 함께 담는다 */
function meInviteUrl(app) {
  const m = app.state.me || {};
  return d.inviteUrl({ n: m.name || '나', b: m.birth, t: m.time || '', g: m.gender || 'F', c: m.cal || 'solar', l: m.leap ? 1 : 0 });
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

/* ---------------- 온보딩 (무가입 · 생일만 필수) ---------------- */
export function renderOnboarding(app) {
  const me = app.state.me || {};
  return `${mast(app, 1)}
  <main class="page" data-page="onboarding">
    <section class="cover">
      ${kick(app, '창간호', '내 사주')}
      <h1 class="cover-h">생일만 넣으면<br/>내 사주가 통째로 열려요</h1>
      <p class="lead">오늘 운세부터 내 사주 판, 10년 큰 흐름, 사람과의 케미까지. 가입 없이 이 기기에만 저장돼요.</p>
    </section>

    <form id="form-start" autocomplete="off">
      <div class="form mt24">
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
      <p class="colophon">생일만 넣으면 오늘 운세와 내 사주, 달력, 케미까지 네 가지가 바로 열려요. 내 정보는 이 기기에만 저장돼요.</p>
    </form>
  </main>`;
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

function pillarCell(hanja, hangul, image, element) {
  return `<span class="pcell">
    <i class="hj" style="color:${ELEMENT_COLOR[element] || 'var(--ink)'}">${hanja}</i>
    <i class="hg">${hangul}</i>
    <i class="im">${d.esc(image)}</i>
  </span>`;
}

function wongukHtml(sd, openKey = 'day') {
  const open = sd.panels && sd.panels[openKey] ? openKey : 'day';

  const pillars = sd.pillars.map((p) => `<button type="button" class="pillar ${p.isDay ? 'day' : ''} ${p.key === open ? 'on' : ''}" data-act="pillar" data-key="${p.key}" aria-pressed="${p.key === open}" aria-label="${p.label} 뜻과 자리 풀이 보기">
      <span class="pos">${p.label}</span>
      ${pillarCell(p.stemHanja, p.stem, p.stemImage, p.stemElement)}
      ${pillarCell(p.branchHanja, p.branch, p.branchImage, p.branchElement)}
      <span class="pgod">${[p.stemGod, p.branchGod].filter(Boolean).join(' · ') || '나'}</span>
      ${p.stage ? `<span class="pstage">${d.esc(p.stage)}</span>` : ''}
    </button>`).join('');

  const unknown = sd.hasHour ? '' : `<button type="button" class="pillar unknown ${open === 'hour' ? 'on' : ''}" data-act="pillar" data-key="hour" aria-pressed="${open === 'hour'}" aria-label="시주 뜻과 자리 풀이 보기">
      <span class="pos">시주</span>
      <span class="pcell tall"><i class="hg">?</i><i class="im">시간 모름</i></span>
    </button>`;

  const bars = sd.bars.map((b) => `<div class="ebar" data-element="${b.e}">
      <span class="el"><i style="background:${b.color}"></i>${d.esc(b.e)}</span>
      <span class="sq">${Array.from({ length: b.n }, () => `<i style="background:${b.color}"></i>`).join('')}</span>
      <span class="n">${b.n}</span>
    </div>`).join('');

  const godBars = sd.godBars.map((b) => `<div class="gbar" data-god="${b.group}">
      <span class="gl">${b.label}<small>${b.short}</small></span>
      <span class="sq">${Array.from({ length: b.n }, () => '<i></i>').join('')}</span>
      <span class="n">${b.n}</span>
    </div>`).join('');

  const rel = sd.relations.length
    ? sd.relations.map((r) => `<div class="bullet"><span class="d"></span><span>${d.esc(r.text)}</span></div>`).join('')
    : '<p class="small muted" style="margin-top:4px">크게 부딪히거나 묶이는 자리 없이 담백하게 이어진 원국이에요.</p>';

  return `<section class="sect" data-saju-wonguk>
    ${secHead(2, '원국표', '여덟 글자')}
    <div class="sec-body">
      <div class="day-point">나는 <b style="color:${ELEMENT_COLOR[sd.dayElement] || 'var(--ink)'}">${sd.stemHanja} ${d.esc(sd.stem)}</b> · ${d.esc(sd.dayPoint)} · ${d.esc(sd.dayElementLabel)}의 기운</div>
      <div class="pillars">${pillars}${unknown}</div>
      <p class="tg-hint">기둥을 누르면 그 자리의 뜻·에너지 단계·숨은 본심이 열려요</p>
      ${tenGodPanelHtml(sd, open)}
      ${sd.hasHour || open === 'hour' ? '' : '<button class="btn ghost sm mt12" data-act="edit-me-time" data-hour-cta style="width:100%">출생시간을 넣으면 시주까지 채워져요</button>'}
      <div class="divider"></div>
      <div class="card-title">오행 분포 <span class="opt2">강한 ${d.esc(sd.strong.label)} · 부족한 ${d.esc(sd.weak.label)}</span></div>
      <div class="ebars">${bars}</div>
      <div class="enote">
        <div class="erow">
          <span class="etag">가장 강한 기운 · ${d.esc(sd.strong.label)}</span>
          <p>${d.esc(sd.strong.text)}</p>
        </div>
        <div class="erow">
          <span class="etag weak">부족한 기운 · ${d.esc(sd.weak.label)}</span>
          <p>${d.esc(sd.weak.text)}${sd.weak.also && sd.weak.also.length ? ` ${sd.weak.also.join('·')} 기운도 함께 비어 있어요.` : ''}</p>
          <div class="fills"><b>일상에서 채우는 법</b>${sd.weak.fills.map((f) => `<span>${d.esc(f)}</span>`).join('')}</div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="card-title">기운의 구성 <span class="opt2">나 · 표현 · 돈 · 일 · 배움</span></div>
      <div class="gbars">${godBars}</div>
      <div class="rel">
        <div class="rel-t">서로 부딪히거나 묶이는 자리</div>
        ${rel}
      </div>
    </div>
  </section>`;
}

function strengthGeukgukHtml(sd) {
  return `<div class="bento" data-saju-core>
    <div class="bento-card" data-saju-strength>
      <div class="bk">기운의 세기</div>
      <div class="bv-big">${d.esc(sd.strength.plain)}</div>
      <div class="btag">${d.esc(sd.strength.label)}</div>
      <p class="bp">${d.esc(sd.strength.desc)}</p>
    </div>
    <div class="bento-card" data-saju-geukguk>
      <div class="bk">내 격</div>
      <div class="bv-big">${d.esc(sd.geukguk.name)}</div>
      <div class="btag">${d.esc(sd.geukguk.plain)}</div>
      <p class="bp">${d.esc(sd.geukguk.desc)}</p>
      <div class="bfit">${d.esc(sd.geukguk.fit)}</div>
    </div>
  </div>`;
}

function storyHtml(sd) {
  const st = sd.story;
  if (!st) return '';
  const cards = st.pillars.map((p, i) => `<article class="story-card ${p.empty ? 'empty' : ''}" data-pillar-story="${p.key}">
      <div class="sc-head"><span class="sc-pos">${pad2(i + 1)} ${d.esc(p.label)}</span><span class="sc-field">${d.esc(p.field)}</span></div>
      <div class="sc-title">${d.esc(p.headline)}</div>
      <p class="sc-body">${d.esc(p.body)}</p>
      ${p.stagePlain ? `<p class="sc-flow"><b>${d.esc(STORY_TAG.stage)}</b> ${d.esc(p.stagePlain)}</p>` : ''}
      ${p.hidden ? `<div class="sc-note"><b>${d.esc(STORY_TAG.hidden)}</b><span>${d.esc(p.hidden)}</span></div>` : ''}
      ${p.empty ? `<button class="btn ghost sm mt8" data-act="edit-me-time">출생시간 넣고 열기</button>` : ''}
    </article>`).join('');
  return `<section class="sect" data-saju-story>
    ${secHead(1, '네 기둥 이야기', '년 · 월 · 일 · 시')}
    <div class="story-grid">${cards}</div>
    <div class="card mt12" data-saju-story-summary>
      <div class="card-title">${d.esc(st.summary.title)} <span class="opt2">${d.esc(st.summary.hint)}</span></div>
      <div class="story-lead">${d.esc(st.summary.headline)}</div>
      ${st.summary.paragraphs.map((t) => `<p class="story-p">${d.esc(t)}</p>`).join('')}
    </div>
  </section>`;
}

const LIFE_LABEL = [
  ['personality', '성격'],
  ['work', '일하는 습관'],
  ['condition', '컨디션'],
  ['relation', '인간관계'],
];

function lifeRows(life) {
  if (!life) return '';
  return LIFE_LABEL.map(([key, label]) => `<div class="kv2 elife-row">
      <span class="k">${label}</span><span class="v">${d.esc(life[key] || '')}</span>
    </div>`).join('');
}

function elementLifeHtml(sd) {
  return `<div data-saju-element-life>
    <div class="erow">
      <span class="chip gold">가장 강한 기운 · ${d.esc(sd.strong.label)}</span>
      <p class="elife-lead">${d.esc(sd.strong.label)}이 넘칠 때 하루가 이렇게 흘러가요.</p>
      <div class="elife-rows">${lifeRows(sd.strong.life)}</div>
    </div>
    <div class="erow">
      <span class="chip">부족한 기운 · ${d.esc(sd.weak.label)}</span>
      <p class="elife-lead">${d.esc(sd.weak.label)}이 비었을 때 나타나는 모양이에요.</p>
      <div class="elife-rows" data-elife-weak>${lifeRows(sd.weak.life)}</div>
      <div class="fills"><b>비어 있는 쪽을 채우는 법</b>${sd.weak.fills.map((f) => `<span>${d.esc(f)}</span>`).join('')}</div>
    </div>
  </div>`;
}

function sinsalHtml(sd) {
  const s = sd.sinsalStory;
  if (!s) return '';
  const detailKey = (pillar, name) => `${pillar}:${name}`;
  const groups = s.groups.map((g) => {
    const list = [...g.core, ...g.secondary];
    const chips = list.map((x) => `<button class="sal ${x.good ? 'good' : ''} ${x.tier === 'core' ? 'core' : ''}" data-act="toggle-sal"
        data-sal="${d.esc(detailKey(g.key, x.name))}" aria-expanded="false">
        <b>${d.esc(x.name)}</b><span>${d.esc(x.plain)}</span>
      </button>`).join('');
    const details = list.map((x) => `<div class="sd" data-sal-detail-item="${d.esc(detailKey(g.key, x.name))}" hidden>
        <div class="sd-t"><b>${d.esc(g.label)} · ${d.esc(x.name)}</b><span>${d.esc(x.plain)}</span></div>
        <p>${d.esc(x.at)}</p>
      </div>`).join('');
    return `<div class="sal-pos" data-sal-pillar="${g.key}">
      <div class="sal-pos-head"><b>${d.esc(g.label)}</b><span>${d.esc(g.field)}</span></div>
      ${g.missing
        ? '<p class="small muted">출생시간을 넣으면 이 자리까지 열려요.</p>'
        : (list.length ? `<div class="sals">${chips}</div><div class="sal-detail">${details}</div>` : '<p class="small muted">이 자리에는 눈에 띄는 재주가 없어요. 담백하게 이어지는 쪽이에요.</p>')}
    </div>`;
  }).join('');

  const bullets = s.bullets.map((b) => `<div class="bullet"><span class="d"></span><span><b>${d.esc(b.pillar)} · ${d.esc(b.name)}</b> — ${d.esc(b.at)}</span></div>`).join('');

  return `<div class="sect" data-saju-sinsal>
    <div class="card-title" style="margin:14px 0 8px;padding-top:12px;border-top:1px solid var(--hair)">타고난 재주 <span class="opt2">자리마다 쓰임이 달라요</span></div>
    <div class="sec-body">
      <p class="card-body mt8">같은 이름이라도 어느 기둥에 앉았는지에 따라 쓰이는 곳이 달라져요. 이름을 누르면 그 자리에서의 뜻이 열려요.</p>
      <div class="sal-pos-list">${groups}</div>
      <p class="tgfoot">핵심은 그 자리에서 자주 꺼내 쓰는 재주, 보조는 가끔 튀어나오는 결이에요.</p>
    </div>

    <div class="card mt12" data-sinsal-story>
      <div class="card-title">이 재주들을 겹쳐 보면 <span class="opt2">자리별 종합</span></div>
      <p class="story-p">${d.esc(s.story.open)}</p>
      <p class="small muted">${d.esc(s.story.walkLead)}</p>
      <div class="bullets">${bullets}</div>
      <p class="story-p last">${d.esc(s.story.close)}</p>
    </div>
  </div>`;
}

function gongmangHtml(sd) {
  const g = sd.gongmangStory;
  if (!g) return '';
  return `<div class="card mt12" data-saju-gongmang>
    <div class="card-title">비어 있는 자리 <span class="opt2">${g.branches.map((b) => d.esc(b.branch)).join(' · ') || '없음'}</span></div>
    <p class="card-body gm-first">${d.esc(g.metaphor)}</p>
    <p class="card-body mt8">${d.esc(g.desc)}</p>
    ${g.areas.map((a) => `<div class="gm-area" data-gm-area="${a.key}">
      <div class="gm-t"><b>${d.esc(a.label)}</b>${a.branch ? `<span>${d.esc(a.branch)} 자리</span>` : ''}</div>
      <p>${d.esc(a.what)}</p>
      <div class="bullet"><span class="d"></span><span>${d.esc(a.how)}</span></div>
    </div>`).join('')}
    <div class="fills"><b>이렇게 쓰면 편해요</b>${g.how.map((h) => `<span>${d.esc(h)}</span>`).join('')}</div>
  </div>`;
}

function weaponHtml(sd) {
  const y = sd.yongsin;
  return `<div data-saju-weapon>
    <div class="erow" data-saju-yongsin>
      <span class="cap ac">용신</span>
      <div class="flow-head" style="margin-top:8px">나를 살리는 기운은 ${d.esc(y.label)}</div>
      <p class="card-body">${d.esc(y.why)}</p>
      <div class="fills"><b>이 기운을 채우는 법</b>${y.how.map((f) => `<span>${d.esc(f)}</span>`).join('')}</div>
    </div>
    <div class="sect" style="margin-top:0">${sinsalHtml(sd)}</div>
    ${gongmangHtml(sd)}
  </div>`;
}

function daeunHtml(sd) {
  const list = sd.daeun.list;
  if (!list.length) return '';
  const cur = sd.daeun.current;
  const next = sd.daeun.next;
  return `<div data-saju-daeun>
    <div class="card-title" style="margin-top:8px">10년 대운 <span class="opt2">${sd.daeun.startAge ? `${sd.daeun.startAge}살부터 시작` : ''}</span></div>
    ${cur ? `<div class="daeun-now">
      <div class="dn-k">지금 지나는 10년</div>
      <div class="dn-v">${d.esc(cur.ganzhi)} · ${d.esc(cur.stemGod)} / ${d.esc(cur.branchGod)}</div>
      <div class="dn-s">${cur.startAge}~${cur.endAge}살 (${cur.startYear}년 시작)</div>
      <p class="dn-p">${d.esc(cur.tip || '지금 구간의 결을 그대로 쓰면 돼요.')}</p>
    </div>` : ''}
    <div class="daeun-track">
      ${list.map((t) => `<div class="dn ${cur && t.startAge === cur.startAge ? 'on' : ''} ${t.startAge < (cur?.startAge ?? 0) ? 'past' : ''}">
        <div class="dna">${t.startAge}</div>
        <div class="dng">${d.esc(t.ganzhi)}</div>
        <div class="dnt">${d.esc(t.stemGod)}</div>
      </div>`).join('')}
    </div>
    ${next ? `<div class="float-note"><span>다음 10년은 ${next.startAge}살(${next.startYear}년)에 ${d.esc(next.ganzhi)} · ${d.esc(next.stemGod)}로 바뀌어요.</span></div>` : ''}
    <p class="tgfoot">10년마다 큰 판이 바뀌어요. 지금 구간에서 잘되는 방식이 다음 구간에서는 안 통할 수 있으니, 바뀌는 해에는 크게 벌이기보다 자리를 정리하는 게 좋아요.</p>
  </div>`;
}

function areasHtml(sd) {
  return `<div class="area-grid" data-saju-areas>
    ${sd.areas.map((a) => `<div class="area-card" data-saju-area="${a.key}">
      <div class="bk">${d.esc(a.title)}</div>
      <div class="area-head">${d.esc(a.head)}</div>
      <p class="bp">${d.esc(a.body)}</p>
      <div class="bullet"><span class="d"></span><span>${d.esc(a.tip)}</span></div>
    </div>`).join('')}
  </div>`;
}

function flowHtml(sd) {
  const y = sd.year;
  const m = sd.month;
  return `<div data-saju-flow>
    <div class="card-title" style="margin-top:10px">${d.esc(y.label)} <span class="opt2">${d.esc(y.stemGod)} · ${d.esc(y.element)} 기운</span></div>
    <div data-saju-year>
      <div class="flow-head">${d.esc(y.head)}</div>
      <p class="card-body">${d.esc(y.body)}</p>
      <div class="kv2"><span class="k">잡을 기회</span><span class="v">${d.esc(y.chance)}</span></div>
      <div class="kv2"><span class="k">조심할 점</span><span class="v">${d.esc(y.caution)}</span></div>
      <div class="float-note"><span>${d.esc(y.branchLine)}</span></div>
    </div>
    <div class="divider"></div>
    <div data-saju-month>
      <div class="card-title">${d.esc(m.label)} <span class="opt2">${d.esc(m.stemGod)}</span></div>
      <div class="flow-head" style="font-size:18px">${d.esc(m.head)}</div>
      <p class="card-body">${d.esc(m.body)}</p>
      <div class="kv2"><span class="k">잡을 기회</span><span class="v">${d.esc(m.chance)}</span></div>
      <div class="kv2"><span class="k">조심할 점</span><span class="v">${d.esc(m.caution)}</span></div>
      <div class="float-note"><span>${d.esc(m.branchLine)}</span></div>
    </div>
  </div>`;
}

/** 내 사주 심화 — 목차형 접기 (첫 화면 스크롤을 줄인다) */
function deepHtml(key, no, title, teaser, inner) {
  return `<details class="idx deep" data-deep="${key}">
    <summary class="idx-row">
      <span class="idx-no">${pad2(no)}</span>
      <span class="idx-t">
        <b>${d.esc(title)}</b>
        ${teaser ? `<span class="idx-s deep-s">${d.esc(teaser)}</span>` : ''}
      </span>
      <span class="idx-ar" aria-hidden="true"></span>
    </summary>
    <div class="idx-body deep-body">${inner}</div>
  </details>`;
}

/* ---------------- 탭 2: 내 사주 ---------------- */
export function renderMe(app) {
  const me = app.me;
  const r = app.self;
  const sd = app.sajuDetail;
  if (!me || !r) return renderOnboarding(app);
  const st = app.state.me || {};
  const invite = meInviteUrl(app);
  const dayPillar = sd && sd.pillars ? sd.pillars.find((p) => p.isDay) : null;

  return `${mast(app, 2)}
  <main class="page" data-page="self">
    <section class="profile" data-self-ilju>
      ${kick(app, '내 사주', sd ? sd.geukguk.name : '')}
      <div class="prof-top">
        <div class="prof-t">
          <h1 class="prof-name">${d.esc(r.name)}</h1>
          <div class="prof-sub">${d.esc(d.birthLabel(st))} · ${st.gender === 'M' ? '남성' : '여성'}</div>
        </div>
        <button class="txt-btn" data-act="open-edit-me">수정</button>
      </div>

      ${dayPillar ? `<div class="ilju" data-self-ilju-label>
        <span class="cap">일주 · DAY PILLAR</span>
        <div class="ilju-h">${dayPillar.stemHanja}${dayPillar.branchHanja}</div>
        <div class="ilju-k">${d.esc(dayPillar.stem)}${d.esc(dayPillar.branch)} · ${d.esc(sd.dayPoint)} · ${d.esc(sd.dayElementLabel)} 기운</div>
      </div>` : ''}

      <div class="mt16">
        <h2 class="nick" data-self-nick>${d.esc(r.character.nickname)}</h2>
        <p class="tag">${d.esc(r.character.tag)}</p>
        <p class="fact" data-self-fact>${d.esc(r.character.fact)}</p>
        <p class="innate">${d.esc(r.innate)}</p>
      </div>

      <dl class="meta meta-block">
        <div class="mrow"><dt>생일</dt><dd>${d.esc(d.birthLabel(st))}</dd></div>
        <div class="mrow"><dt>일주</dt><dd>${dayPillar ? `${dayPillar.stemHanja}${dayPillar.branchHanja} ${d.esc(dayPillar.stem)}${d.esc(dayPillar.branch)}` : '—'}</dd></div>
        <div class="mrow"><dt>기운</dt><dd>${d.esc(sd ? sd.dayElementLabel : '')} 기운</dd></div>
        <div class="mrow"><dt>출생시간</dt><dd>${st.time ? d.esc(st.time) : '<button class="txt-btn" data-act="edit-me-time">시간 모름 · 넣기</button>'}</dd></div>
      </dl>
    </section>

    ${sd ? storyHtml(sd) : ''}
    ${sd ? wongukHtml(sd, app.ui?.pillar || 'day') : ''}
    ${sd ? `<p class="deep-guide">여기서부터는 펼쳐 보는 심화예요 · 궁금한 것만 열면 돼요</p>` : ''}
    ${sd ? deepHtml('element-life', 3, '기운이 넘칠 때 · 비었을 때', `강한 ${sd.strong.label} · 부족한 ${sd.weak.label}`, elementLifeHtml(sd)) : ''}
    ${sd ? deepHtml('core', 4, '내 힘과 판', `${sd.strength.plain} · ${sd.geukguk.name}`, strengthGeukgukHtml(sd)) : ''}
    ${sd ? deepHtml('weapon', 5, '나를 돕는 것들', `용신 ${sd.yongsin.label}`, weaponHtml(sd)) : ''}
    ${sd ? deepHtml('flow', 6, '인생 큰 흐름', sd.daeun?.current ? `지금 ${sd.daeun.current.ganzhi} 흐름` : `${sd.year.label} 흐름`, `${daeunHtml(sd)}${flowHtml(sd)}`) : ''}
    ${sd ? deepHtml('areas', 7, '사주가 보는 네 가지', '일 · 돈 · 연애 · 사람', areasHtml(sd)) : ''}

    <div class="sect">
      <div class="row">
        <button class="btn primary" data-act="open-self-share">내 사주 카드 저장</button>
        <button class="btn ghost" data-act="open-invite" style="flex:0 0 104px">초대 링크</button>
      </div>
      <p class="foot-note">카톡 프로필·스토리에 그대로 올리는 4:5 카드예요. 지금 리포트가 한 장에 담겨요.</p>
    </div>

    <section class="sect">
      ${secHead(8, '이제 누구랑 볼까요', '상대 생일만')}
      <div class="sec-body">
        <p class="lead mt8">상대 생일만 알면 케미가 바로 나와요. 모르면 내 초대 링크를 보내서 받아내면 돼요.</p>
        <button class="btn primary mt12" data-act="open-add">상대 추가하기</button>
        <button class="btn ghost mt8" data-act="copy-invite" data-url="${d.esc(invite)}">초대 링크 복사</button>
      </div>
    </section>

    <div class="evidence" data-self-evidence>
      ${r.chips.map((c) => `<span class="chip">${d.esc(c)}</span>`).join('')}
    </div>
    <p class="colophon">재미로 보는 콘텐츠이고 사람을 단정하지 않아요. 내 정보는 이 기기에만 저장돼요.</p>

    <div class="stack mt16">
      <button class="btn ghost" data-act="reset">처음부터 다시 시작하기</button>
    </div>
  </main>
  ${nav('me')}`;
}

/* ---------------- 탭 3: 달력 ---------------- */
export function renderCalendar(app) {
  const me = app.me;
  const cal = app.calendar;
  const sel = app.calendarDay;
  if (!me || !cal) return renderOnboarding(app);
  const chips = app.yearChips || [];

  const cells = cal.rows.map((row) => row.map((c) => {
    if (c.blank) return '<div class="dcell blank"></div>';
    const cls = [
      'dcell',
      c.level === 'good' ? 'good' : '',
      c.level === 'caution' || c.level === 'bad' ? 'care' : '',
      c.isToday ? 'today' : '',
      sel && sel.date === c.date ? 'sel' : '',
    ].filter(Boolean).join(' ');
    return `<button class="${cls}" data-act="day" data-date="${c.date}" aria-label="${c.day}일 ${d.esc(c.iljin || '')}">
      <span class="dn">${c.day}</span>
      <span class="dg"></span>
    </button>`;
  }).join('')).map((r) => `<div class="drow">${r}</div>`).join('');

  return `${mast(app, 3)}
  <main class="page" data-page="calendar">
    <section class="cover" style="padding-bottom:0">
      ${kick(app, '달력', `좋은 날 ${cal.good}일 · 주의 ${cal.caution}일`)}
      <div class="cal-head">
        <button class="txt-btn" data-act="month-prev" aria-label="이전 달">← 이전</button>
        <h1 class="cal-title">${d.esc(cal.label)}</h1>
        <button class="txt-btn" data-act="month-next" aria-label="다음 달">다음 →</button>
      </div>
      <div class="dhead">${cal.head.map((h, i) => `<span class="${i === 0 ? 'sun' : i === 6 ? 'sat' : ''}">${h}</span>`).join('')}</div>
      <div class="dgrid">${cells}</div>
      <div class="legend">
        <span class="cal-lg good"><i></i>좋은 날</span>
        <span class="cal-lg care"><i></i>주의할 날</span>
        <span class="cal-lg normal"><i></i>무난한 날</span>
      </div>
    </section>

    <section class="sect" data-cal-detail>
      ${secHead(1, sel ? `${sel.month}월 ${sel.day}일` : '날짜를 눌러보기', sel ? sel.levelWord : '일진과 신호')}
      <div class="sec-body">
        ${sel ? `<div class="mt12">
          <div class="pills">
            <span class="pill">${d.esc(sel.iljinLabel)}</span>
            <span class="pill">${d.esc(sel.levelWord)}</span>
            <span class="pill ac">지수 ${sel.score}</span>
          </div>
          <div class="flow-head" style="font-size:19px">${d.esc(sel.line)}</div>
          <div class="hub-signal ${sel.decision.code === 'O' ? 'go' : sel.decision.code === 'X' ? 'stop' : 'half'}" data-cal-decision data-code="${sel.decision.code}">
            <span class="sig">${sel.decision.code}</span>
            <div><b>오늘 결정 · ${d.esc(sel.decision.label)}</b><span>${d.esc(sel.relLine)}</span></div>
          </div>
        </div>` : `<p class="lead mt12">달력에서 날짜를 누르면 그날의 일진·지수·결정 신호가 바로 열려요.</p>`}
      </div>
    </section>

    <section class="sect" data-year-chips>
      ${secHead(2, '올해 12개월', '좋은 달 · 주의할 달')}
      <div class="ychips">
        ${chips.map((c) => `<button class="ychip ${c.level}" data-act="jump-month" data-month="${c.month}" aria-label="${c.label} ${d.esc(c.word)}">
          <b>${c.label}</b><span>${d.esc(c.word)}</span>
        </button>`).join('')}
      </div>
      <p class="foot-note">달을 누르면 그 달로 이동해요. 월별 흐름은 그 달의 기운이 내 사주와 만나는 방식으로 봐요.</p>
    </section>
  </main>
  ${nav('calendar')}`;
}

/* ---------------- 탭 4: 케미 ----------------
   목록 = 잡화책 카탈로그 / 상세 = 풀스크린 스냅 피드(01~07)
----------------------------------------------- */
function relOf(p) {
  const r = p?.raw?.relation || p?.relation;
  return RELS.includes(r) ? r : '친구';
}

function partnerHtml(app) {
  const bp = app.bestPartner;
  if (!bp) return '';
  const { person, pair, fits } = bp;
  return `<section class="partner-feature" data-best-partner>
    <div class="sec-head"><span class="sec-no">PICK</span><h2 class="sec-t">나를 살리는 최적 파트너</h2><span class="sec-hint">내 용신을 채워주는 사람</span></div>
    <button class="partner-card" data-act="open-person" data-id="${person.id}">
      <span class="partner-top">
        ${d.initial(person.name, 'lg')}
        <span>
          <span class="pname">${d.esc(person.name)}</span>
          <span class="cat-meta">${fits.length ? `${fits.map((f) => elLabel(f)).join(' · ')} 기운을 채워주는 쪽` : '내 사주와 결이 잘 맞는 쪽'}</span>
        </span>
        <span class="pseal"><b>${pair.score}</b><span>케미</span></span>
      </span>
      <p class="partner-line">${d.esc(pair.nickname)} · ${d.esc(pair.tag)}</p>
      <p class="bp">${d.esc(pair.factBomb)}</p>
    </button>
    ${bp.rest.length ? `<div class="next-list">
      ${bp.rest.slice(0, 3).map((x) => `<button class="next-row" data-act="open-person" data-id="${x.person.id}">
        <span class="nr-n">${d.esc(x.person.name)}</span>
        <span class="nr-s">${x.pair.score}</span>
      </button>`).join('')}
    </div>` : ''}
  </section>`;
}

function sampleHtml() {
  return `<div class="sample-box" data-sample-box>
    <div class="sample-head">
      <b>예시 케미 먼저 둘러보기</b>
      <span>누르면 예시 사람이 카탈로그에 올라가고 케미가 바로 열려요</span>
    </div>
    <div class="sample-grid">
      ${SAMPLE_PEOPLE.map((s) => `<button class="sample-card" data-act="add-sample" data-key="${s.key}">
        <span class="sc-top"><span class="sc-name">${d.esc(s.name)}</span><span class="sc-role">${d.esc(s.role)}</span></span>
        <span class="sc-line">${d.esc(s.line)}</span>
        <span class="sc-cta">케미 보기 →</span>
      </button>`).join('')}
    </div>
    <p class="foot-note">이름과 생일만 있는 가상의 사람이에요. 정보 수정에서 언제든 지울 수 있어요.</p>
  </div>`;
}

function catItem(app, p, i) {
  const score = app.scores?.[p.id]?.score;
  return `<button class="cat" data-act="open-person" data-id="${p.id}" data-rel="${relOf(p)}">
    <span class="cat-no">No.${pad2(i + 1)}</span>
    <span class="cat-ini" aria-hidden="true">${d.esc(d.initials(p.name))}</span>
    <span class="cat-name">${d.esc(p.name)}${p.preset ? '<span class="pc-tag">예시</span>' : ''}</span>
    <span class="cat-meta">${relOf(p)} · ${d.esc(d.birthLabel(p.raw))}</span>
    <span class="cat-el">${elChip(p.dayElement)}<span class="cap">일간 ${d.esc(p.dayStem)}</span></span>
    <span class="cat-foot">
      ${score != null ? `<span class="cat-score">${score}<i>점</i></span>` : '<span></span>'}
      <span class="cat-go">보기 →</span>
    </span>
  </button>`;
}

function catalogHtml(app) {
  const all = app.people;
  const rel = app.ui.rel || 'all';
  const list = all.filter((p) => rel === 'all' || relOf(p) === rel);
  const invite = meInviteUrl(app);
  const sm = app.ui.selectMode;
  const sel = app.ui.selected || [];
  const toolsRow = all.length ? `<div class="row mt16">
      <button class="btn ghost" data-act="toggle-select">${sm ? '선택 그만두기' : '여러 명 비교하기'}</button>
      <button class="btn ghost" data-act="open-invite" style="flex:0 0 104px">초대 링크</button>
    </div>` : '';

  return `${mast(app, 4)}
  <main class="page" data-page="${all.length ? (sm ? 'chemi-list select' : 'chemi-list') : 'chemi-empty'}">
    <section class="cover">
      ${kick(app, '내 사람들', `${all.length}명`)}
      <h1 class="cover-h">사람마다,<br/>케미는 다르니까</h1>
      <p class="lead">생일만 알면 그 사람과 내 사주가 어디서 맞고 어디서 부딪히는지 한 권처럼 펼쳐 볼 수 있어요.</p>
    </section>

    ${all.length ? partnerHtml(app) : ''}

    ${sm ? '' : `<div class="filters">
      <button class="fl ${rel === 'all' ? 'on' : ''}" data-act="rel" data-rel="all">전체</button>
      ${RELS.map((r) => `<button class="fl ${rel === r ? 'on' : ''}" data-act="rel" data-rel="${r}">${r}</button>`).join('')}
      <span class="fl-count">${list.length} / ${all.length}</span>
    </div>`}

    ${all.length ? (sm ? `<div class="pills" style="margin-top:14px"><span class="pill">${sel.length}명 선택</span><span class="pill" data-select-hint>두 명이면 둘 사이, 세 명 이상이면 모임</span></div>
      <div class="catalog" style="margin-top:10px">
        ${list.map((p) => {
          const on = sel.includes(p.id);
          return `<button class="cat ${on ? 'on' : ''}" data-act="select" data-id="${p.id}" data-name="${d.esc(p.name)}" style="${on ? 'background:var(--surface)' : ''}">
            <span class="cat-no">No.${pad2(all.indexOf(p) + 1)}</span>
            <span class="cat-top">
              ${d.initial(p.name)}
              <span class="cat-t"><span class="cat-name">${d.esc(p.name)}</span><span class="cat-meta">${relOf(p)} · ${d.esc(p.dayStem)}</span></span>
              <span class="hbox ${on ? 'on' : ''}" style="${on ? 'background:var(--accent);border-color:var(--accent)' : ''}"></span>
            </span>
          </button>`;
        }).join('')}
      </div>` : `<div class="catalog" style="margin-top:0">
        ${list.map((p) => catItem(app, p, all.indexOf(p))).join('')}
        <button class="cat add" data-act="open-add">
          <span class="cat-no">No.+</span>
          <span class="cat-plus">+</span>
          <span class="cat-name">새 사람</span>
          <span class="cat-meta">생일만 알면 돼요</span>
        </button>
      </div>`) : ''}

    ${all.length ? '' : `<div class="empty">
      <b>아직 등록된 사람이 없어요</b>
      <p>첫 사람을 카탈로그에 올려보세요. 상대 생일만 알면 바로 케미가 나와요.<br/>모르면 초대 링크를 보내서 받아내면 돼요.</p>
      <div class="row mt16">
        <button class="btn primary" data-act="open-add">상대 추가</button>
        <button class="btn ghost" data-act="copy-invite" data-url="${d.esc(invite)}" style="flex:0 0 128px">초대 링크</button>
      </div>
    </div>
    ${sampleHtml()}`}

    ${toolsRow}

    <p class="colophon">생일로 원국을 세우고, 두 사람의 기운이 만나는 방식으로 봤어요. 재미로 보는 콘텐츠이고 사람을 단정하지 않아요.</p>
  </main>
  ${sm ? actionBar(sel) : ''}
  ${nav('chemi')}`;
}

function actionBar(sel) {
  return `<div class="action-bar">
    <button class="btn ghost" data-act="open-pair" ${sel.length === 2 ? '' : 'disabled'}>둘 사이 케미</button>
    <button class="btn primary" data-act="open-group" ${sel.length >= 3 ? '' : 'disabled'}>모임 케미 ${sel.length >= 3 ? `(${sel.length + 1}명)` : ''}</button>
  </div>`;
}

/* ---- 케미 상세: 풀스크린 스냅 피드 ---- */
function feedPage(no, total, label, inner, opts = {}) {
  return `<section class="fp ${opts.cls || ''}" data-fp="${pad2(no)}">
    <div class="fp-top"><span>${opts.series || d.pageNo(no)}</span><span class="ac">${d.esc(label)}</span></div>
    <div class="fp-body">${inner}</div>
    <div class="fp-foot"><span>${pad2(no)} / ${pad2(total)}</span><span>CHEMI TALK</span></div>
  </section>`;
}

function renderPairFeed(app) {
  const pair = app.pair;
  const { a, b } = pair;
  const sit = app.ui.situation;
  const talk = talkOf(pair, sit);
  const lens = lensOf(pair);
  const invite = meInviteUrl(app);
  const total = 7;

  const cover = feedPage(1, total, '케미 커버', `
    <p class="cap">${d.esc(d.dateStamp(app.todayDate))} · ${d.esc(pair.how.badge)}</p>
    <h1 class="nick">${d.esc(pair.nickname)}</h1>
    <p class="tag">${d.esc(pair.tag)}</p>
    <div class="fp-score-row">
      <b class="cover-score">${pair.score}</b>
      <span class="band">${d.esc(pair.band.label)}<br/>${d.esc(pair.band.line)}</span>
    </div>
    <div class="duo">
      <div><span class="duo-n">${d.esc(a.name)}</span><span class="duo-m">${d.esc(a.dayStem)} · ${elLabel(a.dayElement)}</span></div>
      <span class="duo-x">×</span>
      <div><span class="duo-n">${d.esc(b.name)}</span><span class="duo-m">${d.esc(b.dayStem)} · ${elLabel(b.dayElement)}</span></div>
    </div>
    <div class="pills"><span class="pill">${d.esc(b.name)} · ${d.esc(d.birthLabel(b.raw))}</span><span class="pill">오늘 케미 ${pair.todayScore}</span></div>
    <button class="btn primary" data-act="open-share">표지로 저장</button>
    <nav class="fp-index">
      <span class="cap">이번 호 목차</span>
      <button data-act="feed-jump" data-fp="02"><b>02</b> 잘 맞는 것</button>
      <button data-act="feed-jump" data-fp="03"><b>03</b> 부딪히는 것</button>
      <button data-act="feed-jump" data-fp="04"><b>04</b> 오늘의 대화 주제</button>
      <button data-act="feed-jump" data-fp="05"><b>05</b> 친해지는 법</button>
    </nav>
  `, { cls: 'fp-cover' });

  const fit = feedPage(2, total, '잘 맞는 것', `
    <div class="fp-num">02</div>
    <p class="cap ac">잘 맞는 것</p>
    <h2 class="fp-h">${d.esc(talk.doTogether)}</h2>
    <p class="fp-txt">${d.esc(pair.factBomb)}</p>
    <div class="filters" data-sit>
      ${SITUATIONS.map((s) => `<button class="fl ${sit === s.key ? 'on' : ''}" data-act="situation" data-key="${s.key}">${s.label}</button>`).join('')}
    </div>
    <div class="talk" data-pair-manual="partner">
      <h3>${d.esc(b.name)} 쪽은 이렇게 움직여요</h3>
      <div class="kv"><span class="k">일간</span><span class="v">${d.esc(b.dayStem)} · ${d.esc(elLabel(b.dayElement))} 기운</span></div>
      <div class="kv"><span class="k">관계</span><span class="v">${d.esc(pair.elementRelation.type === '생' ? '내 기운과 서로 살리는 사이' : pair.elementRelation.type === '비' ? '같은 결끼리 붙는 사이' : '서로 자극하는 사이')}</span></div>
      <div class="kv"><span class="k">일지</span><span class="v">${d.esc(pair.branchRelation)}</span></div>
    </div>
  `);

  const clash = feedPage(3, total, '부딪히는 것', `
    <div class="fp-num">03</div>
    <p class="cap ac">부딪히는 것</p>
    <h2 class="fp-h">${d.esc(talk.fightTogether)}</h2>
    <div class="talk warn">
      <h3>이 말은 특히 조심하면 좋아요</h3>
      ${talk.bans.map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
    </div>
  `);

  const today = feedPage(4, total, '오늘의 대화 주제', `
    <div class="fp-num">04</div>
    <p class="cap ac">오늘의 대화 주제</p>
    <h2 class="fp-h">${d.esc(pair.today?.topic || '')}</h2>
    <p class="fp-txt">${d.esc(pair.today?.relationLine || '')}</p>
    <div class="fp-score-row">
      <b class="cover-score">${pair.todayScore}</b>
      <span class="band">오늘 케미 · ${d.esc(pair.todayBand.label)}<br/>${d.esc(pair.today?.mood || '')}</span>
    </div>
    <div>
      <div class="kv"><span class="k">갈 곳</span><span class="v">${d.esc(pair.today?.place || '')}</span></div>
      <div class="kv"><span class="k">오늘 톤</span><span class="v">${d.esc(pair.today?.relationLine || '')}</span></div>
    </div>
  `);

  const closer = feedPage(5, total, '친해지는 법', `
    <div class="fp-num">05</div>
    <p class="cap ac">친해지는 법</p>
    <h2 class="fp-h">${d.esc(lens.translated)}</h2>
    <div class="talk good">
      <h3>마음을 여는 가장 빠른 열쇠</h3>
      ${talk.cheats.map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
    </div>
    <div class="talk">
      <h3>행동 실험</h3>
      <p>${d.esc(lens.experiment)}</p>
    </div>
  `);

  const myLens = feedPage(6, total, '내 렌즈', `
    <div class="fp-num">06</div>
    <p class="cap ac">내 렌즈 · 더 깊이 보기</p>
    <h2 class="fp-h">${d.esc(lens.myLens)}</h2>
    <p class="fp-txt">같은 말도 나는 이렇게 읽고, ${d.esc(b.name)} 쪽은 다음 장에서 봐요.</p>
  `);

  const theirLens = feedPage(7, total, '상대 렌즈', `
    <div class="fp-num">07</div>
    <p class="cap ac">${d.esc(b.name)} 렌즈</p>
    <h2 class="fp-h">${d.esc(lens.theirLens)}</h2>
    <div class="row">
      <button class="btn primary" data-act="open-share">표지로 저장</button>
      <button class="btn ghost" data-act="back" style="flex:0 0 96px">목록</button>
    </div>
    <div class="evidence">${pair.chips.map((c) => `<span class="chip">${d.esc(c)}</span>`).join('')}</div>
    <p class="foot-note">생일로 원국을 세우고, 두 사람의 기운이 만나는 방식으로 봤어요. 재미로 보는 콘텐츠이고 사람을 단정하지 않아요.</p>
  `);

  return `${mast(app, 4, { back: true })}
  <main class="page feedpage" data-page="chemi" style="padding:0">
    <div class="feed" id="chemi-feed">
      ${cover}${fit}${clash}${today}${closer}${myLens}${theirLens}
    </div>
  </main>
  ${nav('chemi')}`;
}

export function renderChemi(app) {
  if (app.ui.pairOpen && app.pair) return renderPairFeed(app);
  return catalogHtml(app);
}

/* ---------------- 그룹 토크 ---------------- */
export function renderGroup(app) {
  const g = app.group;
  if (!g) return renderChemi(app);
  const invite = meInviteUrl(app);
  const hookPerson = `${ELEMENT_HOOK[g.elementGap]} (${ELEMENT_LABEL[g.elementGap]} 기운)`;
  return `${mast(app, 4, { back: true })}
  <main class="page" data-page="group">
    <section class="cover">
      ${kick(app, '모임 케미', `${g.members.length}명 · ${g.pairs.length}쌍`)}
      <h1 class="cover-h">${g.members.length}명이 모이면<br/>이런 판이에요</h1>
      <div class="pills">${g.members.map((m) => elChip(m.dayElement)).join('')}</div>
      <div class="cover-stat">
        <div class="cstat"><b class="cover-score">${g.avg}</b><span class="cap">평균 케미</span></div>
        <div>
          <p class="lead">${g.avg >= 75 ? '이 조합은 그냥 모여도 잘 놀아요.' : g.avg >= 62 ? '모이면 재밌는데, 한 명이 중간에서 정리해줘야 해요.' : '모이면 각자 다른 데로 흩어지는 조합이에요. 그래도 그게 매력이에요.'}</p>
          <p class="small muted mt8">${GROUP_LINE[g.members.length % GROUP_LINE.length]}</p>
        </div>
      </div>
    </section>

    <section class="sect">
      ${secHead(1, '분위기 담당', MOOD_MAKER[g.moodPerson.dayElement] || '')}
      <div class="sec-body">
        <div class="inline mt12">${d.initial(g.moodPerson.name, 'lg')}
          <div style="flex:1"><b style="font-size:15px">${d.esc(g.moodPerson.name)}</b>
            <div class="small muted">${MOOD_MAKER_LINE[g.moodPerson.dayElement]?.(g.moodPerson.name) || ''}</div></div>
        </div>
      </div>
    </section>

    <section class="sect">
      ${secHead(2, '쌍별 케미 랭킹', `${g.pairs.length}쌍`)}
      <div class="rank">
        ${g.pairs.map((p, i) => `<div class="rank-row ${i === 0 ? 'first' : ''}">
          <span class="nm">${d.esc(p.a.name)} × ${d.esc(p.b.name)}</span>
          <span class="sc">${p.score}</span>
        </div>`).join('')}
      </div>
      <div class="kv mt12"><span class="k">부딪힘</span><span class="v">${d.esc(g.conflict.a.name)} × ${d.esc(g.conflict.b.name)} — ${d.esc(g.conflict.nickname)} (${g.conflict.score})</span></div>
    </section>

    <section class="sect">
      ${secHead(3, '빈자리 채우기', '한 명만 더')}
      <div class="sec-body">
        <p class="lead mt8"><b>${d.esc(hookPerson)}</b> 한 명이면 이 조합의 빈자리가 채워져요.</p>
        <div class="link-box mt12"><span>${d.esc(invite)}</span></div>
        <button class="btn primary sm mt12" data-act="copy-invite" data-url="${d.esc(invite)}">초대 링크 복사</button>
      </div>
    </section>
  </main>
  ${nav('chemi')}`;
}

/* ---------------- 초대장 ---------------- */
export function renderInvite(app) {
  const inv = app.invite;
  if (!inv) return renderOnboarding(app);
  const done = app.invitePair;
  if (done) {
    const { pair } = done;
    return `${mast(app, 4)}
    <main class="page" data-page="invite-result">
      <section class="cover">
        ${kick(app, '케미 초대장', pair.how.badge)}
        <h1 class="nick">${d.esc(pair.nickname)}</h1>
        <p class="tag">${d.esc(pair.a.name)} × ${d.esc(pair.b.name)}</p>
        <div class="fp-score-row mt12"><b class="cover-score">${pair.score}</b>
          <span class="band">${d.esc(pair.band.label)}<br/>${d.esc(pair.band.line)}</span></div>
        <p class="fact">${d.esc(pair.factBomb)}</p>
      </section>
      <div class="talk">
        <h3>둘이 만나면 시간이 금방 가요</h3>
        <p>${d.esc(talkOf(pair, 'usual').point)}</p>
      </div>
      <div class="talk warn">
        <h3>이 말은 특히 조심하면 좋아요</h3>
        ${talkOf(pair, 'usual').bans.slice(0, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
      </div>
      <div class="talk good">
        <h3>마음을 여는 가장 빠른 열쇠</h3>
        ${talkOf(pair, 'usual').cheats.slice(0, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
      </div>
      <div class="stack mt16">
        <button class="btn primary" data-act="invite-save">내 사람들에 저장하고 전체 보기</button>
        <button class="btn ghost" data-act="invite-restart">다른 사람으로 다시 보기</button>
      </div>
      <p class="colophon">초대장으로 만든 케미예요. 저장하면 이 기기 목록에 남아요.</p>
    </main>`;
  }
  return `${mast(app, 4)}
  <main class="page" data-page="invite">
    <section class="cover">
      ${kick(app, '케미 초대장', '가입 없이 바로')}
      <h1 class="cover-h">${d.esc(inv.n)}님이<br/>케미 초대장을 보냈어요</h1>
      <p class="lead">내 생일만 넣으면 케미가 바로 나와요. 시간은 몰라도 돼요.</p>
      <div class="inline mt16">${d.initial(inv.n, 'lg')}
        <div><div style="font-size:16px;font-weight:700">${d.esc(inv.n)}</div>
          <div class="small muted">${d.birthLabel({ birth: inv.b, time: inv.t, cal: inv.c, leap: inv.l })}</div></div>
      </div>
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

/* ---------------- 탭 1: 오늘 ---------------- */
function hubItemHtml(item, app) {
  const done = item.checks ? item.checks.filter((c) => app.checks?.[c.id]).length : 0;
  const title = `<div class="hub-k"><span>${d.esc(item.title)}</span>${item.checks ? `<span class="hub-count" data-check-count>${done}/${item.checks.length}</span>` : ''}</div>`;
  const chip = item.chip ? `<div class="hub-chip-line"><span class="chip gold">${d.esc(item.chip)}</span></div>` : '';
  const body = item.body ? `<div class="hub-v">${d.esc(item.body)}</div>` : '';
  const rows = item.rows ? `<div class="hub-rows">${item.rows.map((r) => `<div class="hub-row"><span class="hr-k">${d.esc(r.k)}</span><span class="hr-v">${d.esc(r.v)}</span></div>`).join('')}</div>` : '';
  const chips = item.chips ? `<div class="hub-chips">${item.chips.map((c) => `<span class="hub-chip"><b>${d.esc(c.k)}</b>${d.esc(c.v)}</span>`).join('')}</div>` : '';
  const links = item.links?.length ? `<div class="hub-links">${item.links.map((l) => `<button class="hub-person ${l.role}" data-act="open-person" data-id="${l.id}" data-hub-person="${l.role}">
      <span class="hp-top"><b>${d.esc(l.name)}</b><span class="hp-score">${l.score}</span></span>
      <span class="hp-line">${d.esc(l.line)}</span>
    </button>`).join('')}</div>` : '';
  const empty = item.empty ? `<p class="hub-note">${d.esc(item.empty)}</p>` : '';
  const checks = item.checks ? `<div class="hub-checks">${item.checks.map((c) => {
    const on = Boolean(app.checks?.[c.id]);
    return `<button class="hub-check ${on ? 'on' : ''}" data-act="check-item" data-check="${c.id}" aria-pressed="${on}">
        <span class="hbox"></span><span class="htxt">${d.esc(c.text)}</span></button>`;
  }).join('')}</div>` : '';
  const share = item.share ? `<button class="btn ghost sm hub-share" data-act="open-today-share">부적 카드로 저장</button>` : '';
  return `<div class="hub-item" data-hub-item="${item.key}">
    ${title}${chip}${body}${rows}${chips}${links}${empty}${checks}${share}
  </div>`;
}

function hubChapterHtml(ch, app, i) {
  const hint = CHAPTER_HINT[ch.key] || `${ch.items.length}개`;
  const checkItem = ch.items.find((i2) => i2.checks);
  const doneN = checkItem ? checkItem.checks.filter((c) => app.checks?.[c.id]).length : 0;
  const checkTag = checkItem ? `<span data-chap-check> · 체크 ${doneN}/${checkItem.checks.length}</span>` : '';
  return `<details class="idx chap" data-hub-chapter="${ch.key}">
    <summary class="idx-row">
      <span class="idx-no">${pad2(i + 1)}</span>
      <span class="idx-t"><b>${d.esc(ch.title)}</b><span class="idx-s">${d.esc(hint)}${checkTag}</span></span>
      <span class="idx-ar" aria-hidden="true"></span>
    </summary>
    <div class="idx-body hub-card">${ch.items.map((item) => hubItemHtml(item, app)).join('')}</div>
  </details>`;
}

function hubSummaryHtml(h, app) {
  const dec = h.summary.decision;
  /* 표지 헤드라인은 첫 문장만 — 나머지는 아래 지면이 이미 풀어 준다 */
  const full = String(h.summary.headline || '').trim();
  const cut = full.match(/^[^.!?]{6,70}[.!?]/);
  const head = (cut ? cut[0] : full).trim();
  return `<section class="cover" data-hub-summary>
    ${kick(app, '오늘', h.iljinLabel)}
    <h1 class="cover-h" data-hub-headline>${d.esc(head)}</h1>
    <p class="lead" data-hub-line>${d.esc(h.summary.line)}</p>
    <div class="cover-stat">
      <div class="cstat">
        <b class="cover-score">${h.score}</b>
        <span class="cap">오늘 지수</span>
        <span class="tier ${h.tier}" data-hub-tier>${d.esc(h.tierWord)}</span>
      </div>
      <dl class="meta">
        <div class="mrow"><dt>일진</dt><dd>${d.esc(h.iljinLabel)} · ${d.esc(h.elementLabel)}</dd></div>
        <div class="mrow"><dt>오늘 결정</dt><dd class="ac" data-hub-decision data-code="${dec.code}">${dec.code} · ${d.esc(dec.label)}</dd></div>
      </dl>
    </div>
    <p class="dec-why">${d.esc(dec.why)}</p>

    <div class="two">
      <div class="two-a"><span class="cap">피할 실수</span><p data-hub-mistake>${d.esc(h.summary.mistake)}</p></div>
      <div class="two-b"><span class="cap ac">먹히는 한 수</span><p data-hub-move>${d.esc(h.summary.move)}</p></div>
    </div>

    <div class="briefs">
      <div class="brief"><span class="cap">제일 잘 풀리는 때</span><b>${d.esc(h.golden || '오후')}</b></div>
      <div class="brief"><span class="cap">한 줄 부적</span><b>${d.esc(h.amulet || '')}</b></div>
    </div>
  </section>`;
}

function todayWellbeingHtml(w) {
  if (!w) return '';
  const t = w.today;
  return `<section class="sect" data-today-wellbeing>
    ${secHead(1, '오늘 몸 챙기기', `${w.label} 체질 · ${t.element ? t.label : '기운'}`)}
    <div class="sec-body">
      <div class="pills">
        <span class="pill" data-well-today data-element="${d.esc(t.element)}">오늘 들어온 기운 · ${d.esc(t.label)}</span>
        ${t.branchLabel ? `<span class="pill" data-well-branch>받쳐주는 기운 · ${d.esc(t.branchLabel)}</span>` : ''}
        <span class="pill" data-well-relation>${d.esc(t.relation.label)}</span>
        <span class="pill">${d.esc(t.dateLabel)}</span>
      </div>
      <p class="lead well-line mt12" data-well-line>${d.esc(t.line)}</p>
      <div class="meal-list" data-well-meals>
        ${w.meals.map((m) => `<div class="meal-row">
          <span class="mr-k">${d.esc(m.when)}</span>
          <span class="mr-v">${d.esc(m.menu)}</span>
        </div>`).join('')}
      </div>
      <div class="kv2"><span class="k">덜어낼 것</span><span class="v" data-well-avoid>${w.avoid.map((a) => d.esc(a)).join(' · ')}</span></div>
      <div class="kv2"><span class="k">움직임</span><span class="v" data-well-activity>${w.activity.map((a) => d.esc(a)).join(' · ')}</span></div>
      <div class="kv2"><span class="k">수면</span><span class="v" data-well-sleep>${d.esc(w.sleep)}</span></div>
      <div class="kv2"><span class="k">컨디션</span><span class="v" data-well-condition>${d.esc(t.condition.label)} — ${d.esc(t.condition.line)}</span></div>
    </div>
  </section>`;
}

export function renderToday(app) {
  const h = app.todayHub;
  const me = app.me;
  if (!me || !h) return renderOnboarding(app);
  return `${mast(app, 1)}
  <main class="page" data-page="today" data-today-hub>
    ${hubSummaryHtml(h, app)}

    ${todayWellbeingHtml(app.dailyWellbeing)}

    <section class="sect" data-chap-group>
      ${secHead(2, '오늘 더 보기', `${h.chapters.reduce((n, ch) => n + ch.items.length, 0)}가지`)}
      ${h.chapters.map((ch, i) => hubChapterHtml(ch, app, i)).join('')}
    </section>

    <p class="colophon">오늘 운세는 내 사주와 오늘 날짜로 매일 새로 계산돼요. 재미로 보는 콘텐츠이고, 사람을 단정하지 않아요.</p>
  </main>
  ${nav('today')}`;
}

export { TABS };
