/** 화면 렌더 — 순수 문자열 템플릿. 이벤트는 main.js 위임 처리 */
import { talkOf, lensOf } from '../core/scoring.js';
import { SITUATIONS } from '../content/archetype.js';
import { MOOD_MAKER, MOOD_MAKER_LINE, GROUP_LINE, ELEMENT_HOOK } from '../content/group.js';
import { SAMPLE_PEOPLE } from '../content/samples.js';
import { ELEMENT_LABEL } from '../core/saju.js';
import { ELEMENT_COLOR, ELEMENT_SOFT } from '../content/sajuReport.js';
import { STORY_LABEL } from '../content/pillarStory.js';
import { lunarNote } from '../core/lunar.js';
import * as d from './dom.js';

const STORY_TAG = { stage: STORY_LABEL.stageTag, hidden: STORY_LABEL.hiddenTag };

const TABS = [
  { key: 'today', label: '오늘', icon: 'sun' },
  { key: 'me', label: '내 사주', icon: 'user' },
  { key: 'calendar', label: '달력', icon: 'cal' },
  { key: 'chemi', label: '케미', icon: 'heart' },
];

const ICONS = {
  sun: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.1"/><path d="M12 2.6v2.1M12 19.3v2.1M2.6 12h2.1M19.3 12h2.1M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M18.6 5.4l-1.5 1.5M6.9 17.1l-1.5 1.5"/></svg>',
  user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.9"/><path d="M4.4 21v-1a5.9 5.9 0 0 1 5.9-5.9h3.4a5.9 5.9 0 0 1 5.9 5.9v1"/></svg>',
  leaf: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4C10 4 4 9 4 16c0 2.2.6 4 1.4 5"/><path d="M20 4c0 9-4.6 14-12 15"/><path d="M8 16c2.4-2.2 4.6-3.6 8-4.6"/></svg>',
  cal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.2" y="5" width="17.6" height="16" rx="4"/><path d="M8 3v3.6M16 3v3.6M3.2 10h17.6"/></svg>',
  heart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.4S4 15.6 4 10.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 3.2c0 5.4-8 10.2-8 10.2Z"/></svg>',
  edit: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10-10a2.8 2.8 0 0 0-4-4L4 16v4Z"/><path d="M13.5 6.5 17.5 10.5"/></svg>',
  back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  left: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  right: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  plus: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
  share: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>',
  copy: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
  down: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  warn: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.4l9.3 16.6H2.7L12 3.4Z"/><path d="M12 9.4v4.8M12 17.3v.01"/></svg>',
  key: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="4.3"/><path d="M11.2 11.2 20 20M17 20l2-2M14.5 17.5l2-2"/></svg>',
  clock: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="8.6"/><path d="M12 7.4v4.8l3.2 1.9"/></svg>',
  bolt: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2.4 4.4 14H10l-.9 7.6L18.6 10H13l.9-7.6Z"/></svg>',
  lock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  coin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><path d="M8.8 8.6 12 12.8l3.2-4.2M8.8 13.4h6.4"/></svg>',
  friends: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1"/><circle cx="9" cy="7" r="3.1"/><path d="M22 19v-1a4 4 0 0 0-3-3.86"/></svg>',
  moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.4A8.6 8.6 0 0 1 9.6 3.5a8.9 8.9 0 1 0 10.9 10.9Z"/></svg>',
  sunSm: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg>',
  sp: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.1 5.4 5.4.4-4.1 3.5 1.3 5.3L12 14.5l-4.7 2.6 1.3-5.3L4.5 8.3l5.4-.4L12 2.5Z"/></svg>',
};

function themeBtn(app) {
  const dark = app.ui.theme === 'dark';
  return `<button class="icon-btn theme-btn" data-act="theme" aria-label="${dark ? '라이트 모드로 보기' : '다크 모드로 보기'}" aria-pressed="${dark}">${dark ? ICONS.sunSm : ICONS.moon}</button>`;
}

function header(app, title, sub = '', right = '', opts = {}) {
  return `<div class="top" id="page-top">
    <div class="brand">
      ${opts.back ? `<button class="icon-btn" data-act="back" aria-label="뒤로">${ICONS.back}</button>` : '<span class="brand-mark" aria-hidden="true"></span>'}
      <div><h1>${d.esc(title)}</h1>${sub ? `<div class="sub">${d.esc(sub)}</div>` : ''}</div>
    </div>
    <div class="inline">${right}${themeBtn(app)}</div>
  </div>`;
}

function nav(active) {
  return `<div class="nav">
    ${TABS.map((t) => `<button data-act="tab" data-tab="${t.key}" class="${active === t.key ? 'on' : ''}" aria-current="${active === t.key ? 'page' : 'false'}">
      <span class="ni">${ICONS[t.icon]}</span>${t.label}
    </button>`).join('')}
  </div>`;
}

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
      <button type="button" class="btn ghost" style="flex:0 0 96px;height:46px" data-act="time-none" data-target="${prefix}">
        시간 모름
      </button>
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

function personFormHtml(prefix, p = {}, opts = {}) {
  return `
    <div class="field">
      <div class="label">이름 / 별명</div>
      <input class="input" id="${prefix}-name" placeholder="예: 김대리, 엄마, 민지" value="${d.esc(p.name || '')}" maxlength="16"/>
    </div>
    ${birthField(prefix, p)}
    <div class="field">${timeField(prefix, p.time || '')}</div>
    <div class="field">
      <div class="label">성별</div>
      ${genderSeg(prefix, p.gender || 'F')}
    </div>${opts.extra || ''}`;
}

/* ---------------- 온보딩 (무가입 · 생일만 필수) ---------------- */
export function renderOnboarding(app) {
  const me = app.state.me || {};
  return `${header(app, '오늘의 사주', '생일 하나로 시작')}
  <div class="page" data-page="onboarding">
    <div class="hero">
      <h1>생일만 넣으면<br/><span class="hl">내 사주가 통째로</span> 열려요</h1>
      <p>오늘 운세부터 내 사주 판, 10년 큰 흐름, 사람과의 케미까지. 가입 없이 이 기기에만 저장돼요.</p>
    </div>

    <form id="form-start" autocomplete="off">
      <div class="card mt16">
        <div class="card-title">내 정보 <span class="opt2">생일 외에는 선택</span></div>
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
      <p class="foot-note">생일만 넣으면 오늘 운세와 내 사주, 달력, 케미까지 네 가지가 바로 열려요. 내 정보는 이 기기에만 저장돼요.</p>
    </form>
  </div>`;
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
  return `<div class="pcell" style="background:${ELEMENT_SOFT[element] || 'var(--soft)'}">
    <div class="hj" style="color:${ELEMENT_COLOR[element] || 'var(--ink)'}">${hanja}</div>
    <div class="hg">${hangul}</div>
    <div class="im">${d.esc(image)}</div>
  </div>`;
}

function wongukHtml(sd, openKey = 'day') {
  const maxN = Math.max(...sd.bars.map((b) => b.n), 1);
  const maxG = Math.max(...sd.godBars.map((b) => b.n), 1);
  const open = sd.panels && sd.panels[openKey] ? openKey : 'day';

  const pillars = sd.pillars.map((p) => `<button type="button" class="pillar ${p.isDay ? 'day' : ''} ${p.key === open ? 'on' : ''}" data-act="pillar" data-key="${p.key}" aria-pressed="${p.key === open}" aria-label="${p.label} 뜻과 자리 풀이 보기">
      <div class="pos">${p.label}</div>
      ${pillarCell(p.stemHanja, p.stem, p.stemImage, p.stemElement)}
      ${pillarCell(p.branchHanja, p.branch, p.branchImage, p.branchElement)}
      <div class="pgod">${[p.stemGod, p.branchGod].filter(Boolean).join(' · ') || '나'}</div>
      ${p.stage ? `<div class="pstage">${d.esc(p.stage)}</div>` : ''}
    </button>`).join('');

  const unknown = sd.hasHour ? '' : `<button type="button" class="pillar unknown ${open === 'hour' ? 'on' : ''}" data-act="pillar" data-key="hour" aria-pressed="${open === 'hour'}" aria-label="시주 뜻과 자리 풀이 보기">
      <div class="pos">시주</div>
      <div class="pcell tall"><div class="hg">?</div><div class="im">시간 모름</div></div>
    </button>`;

  const bars = sd.bars.map((b) => `<div class="ebar" data-element="${b.e}">
      <span class="el" style="color:${b.color}">${b.e}</span>
      <span class="track"><i style="width:${b.n === 0 ? 0 : Math.max(8, Math.round((b.n / maxN) * 100))}%;background:${b.color}"></i></span>
      <span class="n">${b.n}</span>
    </div>`).join('');

  const godBars = sd.godBars.map((b) => `<div class="gbar" data-god="${b.group}">
      <span class="gl">${b.label}<small>${b.short}</small></span>
      <span class="track"><i style="width:${b.n === 0 ? 0 : Math.max(8, Math.round((b.n / maxG) * 100))}%"></i></span>
      <span class="n">${b.n}</span>
    </div>`).join('');

  const rel = sd.relations.length
    ? sd.relations.map((r) => `<div class="bullet"><span class="d"></span><span>${d.esc(r.text)}</span></div>`).join('')
    : '<p class="small muted" style="margin:2px 0 0">크게 부딪히거나 묶이는 자리 없이 담백하게 이어진 원국이에요.</p>';

  return `<div class="section" data-saju-wonguk>
    <div class="section-title"><h2>내 사주 판</h2><span class="hint">태어난 순간의 여덟 글자</span></div>
    <div class="card">
      <div class="day-point">나는 <b style="color:${ELEMENT_COLOR[sd.dayElement]}">${sd.stemHanja} ${d.esc(sd.stem)}</b> · ${d.esc(sd.dayPoint)} · ${d.esc(sd.dayElementLabel)}의 기운</div>
      <div class="pillars">${pillars}${unknown}</div>
      <p class="tg-hint">기둥을 누르면 그 자리의 뜻·에너지 단계·숨은 본심이 열려요</p>
      ${tenGodPanelHtml(sd, open)}
      ${sd.hasHour || open === 'hour' ? '' : '<button class="btn ghost sm mt12" data-act="edit-me-time" data-hour-cta style="width:100%">출생시간을 넣으면 시주까지 채워져요</button>'}
      <div class="divider"></div>
      <div class="card-title">오행 밸런스 <span class="opt2">강한 ${d.esc(sd.strong.label)} · 부족한 ${d.esc(sd.weak.label)}</span></div>
      <div class="ebars">${bars}</div>
      <div class="enote">
        <div class="erow">
          <span class="etag" style="color:${ELEMENT_COLOR[sd.strong.e]};background:${ELEMENT_SOFT[sd.strong.e]}">가장 강한 기운 · ${d.esc(sd.strong.label)}</span>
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
  </div>`;
}

function strengthGeukgukHtml(sd) {
  return `<div class="bento" data-saju-core>
    <div class="bento-card" data-saju-strength>
      <div class="bk">${ICONS.bolt} 기운의 세기</div>
      <div class="bv-big">${d.esc(sd.strength.plain)}</div>
      <div class="btag">${d.esc(sd.strength.label)}</div>
      <p class="bp">${d.esc(sd.strength.desc)}</p>
    </div>
    <div class="bento-card gold" data-saju-geukguk>
      <div class="bk">${ICONS.sp} 내 격</div>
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
  const cards = st.pillars.map((p) => `<div class="story-card ${p.empty ? 'empty' : ''}" data-pillar-story="${p.key}">
      <div class="sc-head"><span class="sc-pos">${d.esc(p.label)}</span><span class="sc-field">${d.esc(p.field)}</span></div>
      <div class="sc-title">${d.esc(p.headline)}</div>
      <p class="sc-body">${d.esc(p.body)}</p>
      ${p.stagePlain ? `<p class="sc-flow"><b>${d.esc(STORY_TAG.stage)}</b> ${d.esc(p.stagePlain)}</p>` : ''}
      ${p.hidden ? `<div class="sc-note"><b>${d.esc(STORY_TAG.hidden)}</b><span>${d.esc(p.hidden)}</span></div>` : ''}
      ${p.empty ? `<button class="btn ghost sm mt8" data-act="edit-me-time">출생시간 넣고 열기</button>` : ''}
    </div>`).join('');
  return `<div class="section" data-saju-story>
    <div class="section-title"><h2>네 기둥 이야기</h2><span class="hint">년 · 월 · 일 · 시, 네 개의 축</span></div>
    <div class="story-grid">${cards}</div>
    <div class="card gold mt12" data-saju-story-summary>
      <div class="card-title">${d.esc(st.summary.title)} <span class="opt2">${d.esc(st.summary.hint)}</span></div>
      <div class="story-lead">${d.esc(st.summary.headline)}</div>
      ${st.summary.paragraphs.map((t) => `<p class="story-p">${d.esc(t)}</p>`).join('')}
    </div>
  </div>`;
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
    <div class="card">
      <div class="elife-head"><span class="chip" style="color:${ELEMENT_COLOR[sd.strong.e]};background:${ELEMENT_SOFT[sd.strong.e]}">가장 강한 기운 · ${d.esc(sd.strong.label)}</span></div>
      <p class="elife-lead">${d.esc(sd.strong.label)}이 넘칠 때 하루가 이렇게 흘러가요.</p>
      <div class="elife-rows">${lifeRows(sd.strong.life)}</div>
      <div class="divider"></div>
      <div class="elife-head"><span class="chip weak">부족한 기운 · ${d.esc(sd.weak.label)}</span></div>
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

  return `<div class="section" data-saju-sinsal>
    <div class="section-title"><h2>타고난 재주</h2><span class="hint">자리마다 쓰임이 달라요</span></div>
    <div class="card">
      <p class="card-body">같은 이름이라도 어느 기둥에 앉았는지에 따라 쓰이는 곳이 달라져요. 이름을 누르면 그 자리에서의 뜻이 열려요.</p>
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
    <p class="card-body">${d.esc(g.desc)}</p>
    ${g.areas.map((a) => `<div class="gm-area" data-gm-area="${a.key}">
      <div class="gm-t"><b>${d.esc(a.label)}</b>${a.branch ? `<span>${d.esc(a.branch)} 자리</span>` : ''}</div>
      <p>${d.esc(a.what)}</p>
      <div class="bullet"><span class="d"></span><span>${d.esc(a.how)}</span></div>
    </div>`).join('')}
    <div class="fills" style="margin-top:10px"><b>이렇게 쓰면 편해요</b>${g.how.map((h) => `<span>${d.esc(h)}</span>`).join('')}</div>
  </div>`;
}

function weaponHtml(sd) {
  const y = sd.yongsin;

  return `<div class="section" data-saju-weapon>
    <div class="section-title"><h2>나를 돕는 것들</h2><span class="hint">용신 · 신살 · 비어 있는 자리</span></div>

    <div class="card gold" data-saju-yongsin>
      <div class="wrap">
        <span class="chip gold">용신</span>
        <span class="chip line">${d.esc(y.label)}</span>
        ${y.stems.length ? `<span class="chip line">${y.stems.map((s) => d.esc(s)).join(' · ')}</span>` : ''}
      </div>
      <div class="flow-head">나를 살리는 기운은 <b style="color:var(--gold-ink)"> ${d.esc(y.label)}</b></div>
      <p class="card-body" style="margin:4px 0 0">${d.esc(y.why)}</p>
      <div class="fills"><b>이 기운을 채우는 법</b>${y.how.map((f) => `<span>${d.esc(f)}</span>`).join('')}</div>
    </div>
  </div>
  ${sinsalHtml(sd)}
  ${gongmangHtml(sd)}`;
}

function daeunHtml(sd) {
  const list = sd.daeun.list;
  if (!list.length) return '';
  const cur = sd.daeun.current;
  const next = sd.daeun.next;
  return `<div class="card" data-saju-daeun>
    <div class="card-title">10년 대운 <span class="opt2">${sd.daeun.startAge ? `${sd.daeun.startAge}살부터 시작` : ''}</span></div>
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
    ${next ? `<div class="float-note">${ICONS.clock}<span>다음 10년은 ${next.startAge}살(${next.startYear}년)에 ${d.esc(next.ganzhi)} · ${d.esc(next.stemGod)}로 바뀌어요.</span></div>` : ''}
    <p class="tgfoot">10년마다 큰 판이 바뀌어요. 지금 구간에서 잘되는 방식이 다음 구간에서는 안 통할 수 있으니, 바뀌는 해에는 크게 벌이기보다 자리를 정리하는 게 좋아요.</p>
  </div>`;
}

function areasHtml(sd) {
  return `<div class="area-grid" data-saju-areas>
    ${sd.areas.map((a) => `<div class="area-card" data-saju-area="${a.key}">
      <div class="bk">${ICONS[a.icon] || ICONS.heart} ${d.esc(a.title)}</div>
      <div class="area-head">${d.esc(a.head)}</div>
      <p class="bp">${d.esc(a.body)}</p>
      <div class="bullet"><span class="d"></span><span>${d.esc(a.tip)}</span></div>
    </div>`).join('')}
  </div>`;
}

/** 내 사주 심화 — 접었다 펴는 섹션 (첫 화면 스크롤을 줄인다) */
function deepHtml(key, title, hint, teaser, inner) {
  return `<details class="deep" data-deep="${key}">
    <summary class="deep-head">
      <span class="deep-t">
        <b>${d.esc(title)}</b>
        ${teaser ? `<span class="deep-s">${d.esc(teaser)}</span>` : ''}
      </span>
      <span class="deep-side"><span class="deep-hint">${d.esc(hint)}</span><span class="deep-ar">${ICONS.down}</span></span>
    </summary>
    <div class="deep-body">${inner}</div>
  </details>`;
}

function flowHtml(sd) {
  const y = sd.year;
  const m = sd.month;
  return `<div class="section" data-saju-flow>
    <div class="section-title"><h2>올해 · 이번 달 흐름</h2><span class="hint">내 사주와 겹쳐서</span></div>
    <div class="card" data-saju-year>
      <div class="wrap"><span class="chip gold">${d.esc(y.label)}</span><span class="chip line">${d.esc(y.stemGod)}</span><span class="chip line">${d.esc(y.element)} 기운</span></div>
      <div class="flow-head">${d.esc(y.head)}</div>
      <p class="card-body" style="margin:4px 0 0">${d.esc(y.body)}</p>
      <div class="kv2"><span class="k">잡을 기회</span><span class="v">${d.esc(y.chance)}</span></div>
      <div class="kv2"><span class="k">조심할 점</span><span class="v">${d.esc(y.caution)}</span></div>
      <div class="float-note">${ICONS.clock}<span>${d.esc(y.branchLine)}</span></div>
    </div>
    <div class="card mt12" data-saju-month>
      <div class="wrap"><span class="chip line">${d.esc(m.label)}</span><span class="chip line">${d.esc(m.stemGod)}</span></div>
      <div class="flow-head" style="font-size:17px">${d.esc(m.head)}</div>
      <p class="card-body" style="margin:4px 0 0">${d.esc(m.body)}</p>
      <div class="kv2"><span class="k">잡을 기회</span><span class="v">${d.esc(m.chance)}</span></div>
      <div class="kv2"><span class="k">조심할 점</span><span class="v">${d.esc(m.caution)}</span></div>
      <div class="float-note">${ICONS.clock}<span>${d.esc(m.branchLine)}</span></div>
    </div>
  </div>`;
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

  return `${header(app, '내 사주', '내 판 · 네 기둥 · 큰 흐름')}
  <div class="page" data-page="self">
    <div class="card hero-card" data-self-ilju>
      <div class="inline" style="gap:12px">
        ${d.avatar(st.name || '나', 'lg')}
        <div style="flex:1;min-width:0">
          <div class="hname">${d.esc(r.name)}</div>
          <div class="wrap" style="margin-top:6px">
            <span class="chip line">${d.birthLabel(st)}</span>
            ${st.time ? '' : '<button class="chip chip-btn" data-act="edit-me-time">시간 모름 · 넣기</button>'}
          </div>
        </div>
        <button class="icon-btn" data-act="open-edit-me" aria-label="내 정보 수정">${ICONS.edit}</button>
      </div>
      ${dayPillar ? `<div class="wrap mt12" data-self-ilju-label>
        <span class="chip gold">일주 · ${dayPillar.stemHanja}${dayPillar.branchHanja} ${d.esc(dayPillar.stem)}${d.esc(dayPillar.branch)}</span>
        <span class="chip line">${d.esc(sd.dayPoint)}</span>
        <span class="chip line">${d.esc(sd.dayElementLabel)} 기운</span>
      </div>` : ''}
      <div class="nick" data-self-nick>${d.esc(r.character.nickname)}</div>
      <div class="tag">${d.esc(r.character.tag)}</div>
      <div class="fact mt12" data-self-fact>${d.esc(r.character.fact)}</div>
      <div class="innate">${d.esc(r.innate)}</div>
    </div>

    ${sd ? storyHtml(sd) : ''}
    ${sd ? wongukHtml(sd, app.ui?.pillar || 'day') : ''}
    ${sd ? `<p class="deep-guide">여기서부터는 펼쳐 보는 심화예요 · 궁금한 것만 열면 돼요</p>` : ''}
    ${sd ? deepHtml('element-life', '기운이 넘칠 때 · 비었을 때', '내 생활에 어떻게 나타나는지', `강한 ${sd.strong.label} · 부족한 ${sd.weak.label}`, elementLifeHtml(sd)) : ''}
    ${sd ? deepHtml('core', '내 힘과 판', '세기 · 격', `${sd.strength.plain} · ${sd.geukguk.name}`, strengthGeukgukHtml(sd)) : ''}
    ${sd ? deepHtml('weapon', '나를 돕는 것들', '용신 · 신살 · 비어 있는 자리', `용신 ${sd.yongsin.label}`, weaponHtml(sd)) : ''}
    ${sd ? deepHtml('flow', '인생 큰 흐름', '10년 · 올해 · 이달', sd.daeun?.current ? `지금 ${sd.daeun.current.ganzhi} 흐름` : `${sd.year.label} 흐름`, `${daeunHtml(sd)}${flowHtml(sd)}`) : ''}
    ${sd ? deepHtml('areas', '사주가 보는 네 가지', '영역별 풀이', '일 · 돈 · 연애 · 사람', areasHtml(sd)) : ''}

    <div class="card mt16">
      <div class="row">
        <button class="btn primary" data-act="open-self-share">${ICONS.share} 내 사주 카드 저장</button>
        <button class="btn ghost" data-act="open-invite" style="flex:0 0 112px">초대 링크</button>
      </div>
      <p class="foot-note" style="margin:10px 0 0">카톡 프로필·스토리에 그대로 올리는 4:5 카드예요. 지금 리포트가 한 장에 담겨요.</p>
    </div>

    <div class="section">
      <div class="talk good" data-self-cta>
        <h3>${ICONS.plus} 이제 누구랑 케미 볼까요?</h3>
        <p>상대 생일만 알면 케미가 바로 나와요. 모르면 내 초대 링크를 보내서 받아내면 돼요.</p>
        <button class="btn primary mt12" data-act="open-add">상대 추가하기</button>
        <button class="btn ghost mt8" data-act="copy-invite" data-url="${d.esc(invite)}">${ICONS.copy} 초대 링크 복사</button>
      </div>
    </div>

    <div class="evidence" data-self-evidence>
      ${r.chips.map((c) => `<span class="chip">${d.esc(c)}</span>`).join('')}
    </div>
    <p class="foot-note">재미로 보는 콘텐츠이고 사람을 단정하지 않아요. 내 정보는 이 기기에만 저장돼요.</p>

    <div class="stack mt16">
      <button class="btn ghost" data-act="reset">처음부터 다시 시작하기</button>
    </div>
  </div>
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

  return `${header(app, '달력', `${cal.label} · 좋은 날과 조심할 날`)}
  <div class="page" data-page="calendar">
    <div class="card">
      <div class="cal-head">
        <button class="icon-btn" data-act="month-prev" aria-label="이전 달">${ICONS.left}</button>
        <div class="cal-title">${d.esc(cal.label)}</div>
        <button class="icon-btn" data-act="month-next" aria-label="다음 달">${ICONS.right}</button>
      </div>
      <div class="dhead">${cal.head.map((h, i) => `<span class="${i === 0 ? 'sun' : i === 6 ? 'sat' : ''}">${h}</span>`).join('')}</div>
      <div class="dgrid">${cells}</div>
      <div class="legend">
        <span class="cal-lg good"><i></i>좋은 날</span>
        <span class="cal-lg care"><i></i>조심할 날</span>
        <span class="cal-lg normal"><i></i>무난한 날</span>
      </div>
    </div>

    <div class="section" data-cal-detail>
      <div class="section-title"><h2>${sel ? `${sel.month}월 ${sel.day}일` : '날짜를 눌러보기'}</h2><span class="hint">${sel ? d.esc(sel.levelWord) : '일진과 신호'}</span></div>
      ${sel ? `<div class="card ${sel.level === 'good' ? 'gold' : sel.level === 'normal' ? '' : 'rose'}">
        <div class="wrap">
          <span class="chip ${sel.level === 'good' ? 'gold' : 'line'}">${d.esc(sel.iljinLabel)}</span>
          <span class="chip line">${d.esc(sel.levelWord)}</span>
          <span class="chip line">지수 ${sel.score}</span>
        </div>
        <div class="flow-head" style="font-size:17px">${d.esc(sel.line)}</div>
        <div class="hub-signal ${sel.decision.code === 'O' ? 'go' : sel.decision.code === 'X' ? 'stop' : 'half'}" data-cal-decision data-code="${sel.decision.code}">
          <span class="sig">${sel.decision.code}</span>
          <div><b>오늘 결정 · ${d.esc(sel.decision.label)}</b><span>${d.esc(sel.relLine)}</span></div>
        </div>
      </div>` : `<div class="card"><p class="card-body" style="margin:0">달력에서 날짜를 누르면 그날의 일진·지수·결정 신호가 바로 열려요.</p></div>`}
    </div>

    <div class="section" data-year-chips>
      <div class="section-title"><h2>올해 12개월</h2><span class="hint">좋은 달 · 주의할 달</span></div>
      <div class="ychips">
        ${chips.map((c) => `<button class="ychip ${c.level}" data-act="jump-month" data-month="${c.month}" aria-label="${c.label} ${d.esc(c.word)}">
          <b>${c.label}</b><span>${d.esc(c.word)}</span>
        </button>`).join('')}
      </div>
      <p class="foot-note">달을 누르면 그 달로 이동해요. 월별 흐름은 그 달의 기운이 내 사주와 만나는 방식으로 봐요.</p>
    </div>
  </div>
  ${nav('calendar')}`;
}

/* ---------------- 탭 5: 케미 ---------------- */
function partnerHtml(app) {
  const bp = app.bestPartner;
  if (!bp) return '';
  const { person, pair, fits } = bp;
  return `<div class="section" data-best-partner>
    <div class="section-title"><h2>나를 살리는 최적 파트너</h2><span class="hint">내 용신을 채워주는 사람</span></div>
    <button class="partner-card" data-act="open-person" data-id="${person.id}">
      <div class="inline" style="gap:10px">
        ${d.avatar(person.name, 'lg')}
        <div style="flex:1;min-width:0;text-align:left">
          <div class="pname">${d.esc(person.name)}</div>
          <div class="small muted">${fits.length ? `${fits.map((f) => ELEMENT_LABEL[f] || f).join('·')} 기운을 채워주는 쪽` : '내 사주와 결이 잘 맞는 쪽'}</div>
        </div>
        <div class="pseal"><b>${pair.score}</b><span>케미</span></div>
      </div>
      <p class="partner-line">${d.esc(pair.nickname)} · ${d.esc(pair.tag)}</p>
      <p class="bp">${d.esc(pair.factBomb)}</p>
    </button>
    ${bp.rest.length ? `<div class="next-list">
      ${bp.rest.slice(0, 3).map((x) => `<button class="next-row" data-act="open-person" data-id="${x.person.id}">
        <span class="nr-n">${d.esc(x.person.name)}</span>
        <span class="nr-b"><i style="width:${Math.max(6, x.pair.score)}%"></i></span>
        <span class="nr-s">${x.pair.score}</span>
      </button>`).join('')}
    </div>` : ''}
  </div>`;
}

/* 등록한 사람이 없을 때 — 바로 눌러서 케미를 체감하는 예시 사람 */
function sampleHtml() {
  return `<div class="sample-box" data-sample-box>
    <div class="sample-head">
      <b>예시 케미 먼저 둘러보기</b>
      <span>누르면 예시 사람이 내 목록에 추가되고 케미가 바로 열려요</span>
    </div>
    <div class="sample-grid">
      ${SAMPLE_PEOPLE.map((s) => `<button class="sample-card" data-act="add-sample" data-key="${s.key}">
        <span class="sc-top">${d.avatar(s.name, 'sm')}<span class="sc-name">${d.esc(s.name)}</span><span class="sc-role">${d.esc(s.role)}</span></span>
        <span class="sc-line">${d.esc(s.line)}</span>
        <span class="sc-cta">이 사람과 케미 보기 ${ICONS.right}</span>
      </button>`).join('')}
    </div>
    <p class="foot-note" style="margin-top:10px">이름과 생일만 있는 가상의 사람이에요. 정보 수정에서 언제든 지울 수 있어요.</p>
  </div>`;
}

function peopleStripHtml(app) {
  const people = app.people;
  const sm = app.ui.selectMode;
  const sel = app.ui.selected || [];
  const invite = meInviteUrl(app);
  return `<div class="section" data-people>
    <div class="section-title"><h2>내 사람들</h2><span class="hint">${sm ? `두 명이면 둘 사이, 세 명 이상이면 모임 · ${sel.length}명 선택` : `${people.length}명`}</span></div>
    ${people.length ? (sm ? `<div class="plist">
      ${people.map((p) => {
        const on = sel.includes(p.id);
        return `<button class="person ${on ? 'sel' : ''}" data-act="select" data-id="${p.id}" data-name="${d.esc(p.name)}">
          ${d.avatar(p.name)}
          <div class="meta"><div class="name">${d.esc(p.name)}${p.preset ? ' <span class="pc-tag">예시</span>' : ''}</div><div class="desc">${d.birthLabel(p)}</div></div>
          <span class="check ${on ? 'on' : ''}">${on ? ICONS.check : ''}</span>
        </button>`;
      }).join('')}
    </div>` : `<div class="pstrip">
      ${people.map((p) => `<button class="pchip ${app.state.lastPair?.bId === p.id ? 'on' : ''}" data-act="open-person" data-id="${p.id}">
        ${d.avatar(p.name, 'sm')}<span>${d.esc(p.name)}</span>${p.preset ? '<span class="pc-tag">예시</span>' : ''}
      </button>`).join('')}
    </div>`) : `<div class="empty">
      <div class="ic">✦</div>
      <b>아직 등록한 사람이 없어요</b>
      <p>상대 생일만 알면 바로 케미가 나와요.<br/>모르면 초대 링크를 보내서 받아내면 돼요.</p>
    </div>
    ${sampleHtml()}`}
    <div class="row mt12">
      <button class="btn primary" data-act="open-add">${ICONS.plus} 상대 추가</button>
      <button class="btn ghost" data-act="copy-invite" data-url="${d.esc(invite)}" style="flex:0 0 128px">${ICONS.copy} 초대 링크</button>
    </div>
  </div>`;
}

function pairManualHtml(pair) {
  const { b } = pair;
  return `<div class="talk" data-pair-manual="partner">
    <h3>${ICONS.bolt} ${d.esc(b.name)} 쪽은 이렇게 움직여요</h3>
    <div class="kv"><span class="k">일간</span><span class="v">${d.esc(b.dayStem)} · ${d.esc(ELEMENT_LABEL[b.dayElement] || b.dayElement)} 기운</span></div>
    <div class="kv"><span class="k">관계</span><span class="v">${d.esc(pair.elementRelation.type === '생' ? '내 기운과 서로 살리는 사이' : pair.elementRelation.type === '비' ? '같은 결끼리 붙는 사이' : '서로 자극하는 사이')}</span></div>
    <div class="kv"><span class="k">일지</span><span class="v">${d.esc(pair.branchRelation)}</span></div>
  </div>`;
}

export function renderChemi(app) {
  const pair = app.pair;
  const sm = app.ui.selectMode;
  const sel = app.ui.selected || [];
  const right = `<button class="icon-btn" data-act="toggle-select" aria-label="여러 명 비교" style="${sm ? 'border-color:var(--gold-line);color:var(--gold-ink)' : ''}">
      ${sm ? ICONS.check : ICONS.friends}
    </button>
    <button class="icon-btn" data-act="open-add" aria-label="상대 추가">${ICONS.plus}</button>`;

  if (!pair) {
    return `${header(app, '케미', '사주로 보는 사이', right)}
    <div class="page" data-page="chemi-empty">
      ${partnerHtml(app)}
      ${peopleStripHtml(app)}
    </div>
    ${sm ? actionBar(sel) : ''}
    ${nav('chemi')}`;
  }

  const { a, b } = pair;
  const sit = app.ui.situation;
  const talk = talkOf(pair, sit);
  const lens = lensOf(pair);

  return `${header(app, '케미', d.todayLabel(app.todayDate), right)}
  <div class="page" data-page="chemi">
    <div class="pair-head">
      <div class="pair-person">${d.avatar(a.name, 'lg')}<span class="n">${d.esc(a.name)}</span><span class="t">${d.esc(a.dayStem)} · ${d.esc(ELEMENT_LABEL[a.dayElement] || '')}</span></div>
      <div class="vs">×</div>
      <div class="pair-person">${d.avatar(b.name, 'lg')}<span class="n">${d.esc(b.name)}</span><span class="t">${d.esc(b.dayStem)} · ${d.esc(ELEMENT_LABEL[b.dayElement] || '')}</span></div>
    </div>

    <div class="card summary mt12">
      <div class="wrap">
        <span class="chip gold">${pair.how.badge}</span>
        <button class="chip chip-btn" data-act="open-edit-person" data-id="${b.id}">${d.esc(b.name)} 정보 수정</button>
        <span class="chip line">${d.esc(d.birthLabel(b.raw))}</span>
      </div>
      <div class="nick">${d.esc(pair.nickname)}</div>
      <div class="tag">${d.esc(pair.tag)}</div>
      <div class="score-row">
        <div class="seal"><b>${pair.score}</b><span>케미</span></div>
        <div style="flex:1"><div class="fact">${d.esc(pair.factBomb)}</div></div>
      </div>
      <div class="float-note">${ICONS.heart}<span>${pair.band.label} · ${pair.band.line}</span></div>
      <div class="float-note">${ICONS.clock}<span>오늘 케미 <b style="color:var(--ink)">${pair.todayScore}</b> · ${pair.todayBand.label} — ${d.esc(pair.today?.mood || '')}</span></div>
      <div class="row mt16">
        <button class="btn primary" data-act="open-share">${ICONS.share} 케미 카드 저장</button>
      </div>
    </div>

    <div class="seg mt16" style="margin-bottom:12px">
      ${SITUATIONS.map((s) => `<button data-act="situation" data-key="${s.key}" class="${sit === s.key ? 'on' : ''}">${s.label}</button>`).join('')}
    </div>

    <div class="talk">
      <h3>${ICONS.heart} 둘이 만나면 시간이 금방 가요</h3>
      <p>${d.esc(talk.point)}</p>
    </div>
    <div class="talk warn">
      <h3>${ICONS.warn} 이 말은 특히 조심하면 좋아요</h3>
      ${talk.bans.map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
    </div>
    <div class="talk good">
      <h3>${ICONS.key} 마음을 여는 가장 빠른 열쇠</h3>
      ${talk.cheats.map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
    </div>

    <div class="talk">
      <h3>같이 하면 재밌는 것 · 부딪히는 것</h3>
      <div class="kv"><span class="k">잘 맞는 것</span><span class="v">${d.esc(talk.doTogether)}</span></div>
      <div class="kv"><span class="k">부딪히는 것</span><span class="v">${d.esc(talk.fightTogether)}</span></div>
    </div>

    <div class="talk">
      <h3>오늘의 대화 주제 · 갈 곳</h3>
      <div class="kv"><span class="k">주제</span><span class="v">${d.esc(pair.today?.topic || '')}</span></div>
      <div class="kv"><span class="k">갈 곳</span><span class="v">${d.esc(pair.today?.place || '')}</span></div>
      <div class="kv"><span class="k">오늘 톤</span><span class="v">${d.esc(pair.today?.relationLine || '')}</span></div>
    </div>

    <div class="section" data-manual-section>
      <div class="section-title"><h2>어떻게 맞물리는 사이인지</h2><span class="hint">사주로 본 결</span></div>
      ${pairManualHtml(pair)}
    </div>

    <div class="acc mt12 ${app.ui.accOpen ? 'open' : ''}">
      <button class="acc-head" data-act="toggle-acc">
        <span class="l"><b>속마음 번역기</b><span>근데 왜 저렇게 말했을까요?</span></span>
        <span class="ar">${ICONS.down}</span>
      </button>
      <div class="acc-body">
        <div class="lens"><div class="who">내 렌즈</div><p>${d.esc(lens.myLens)}</p></div>
        <div class="lens"><div class="who">${d.esc(b.name)} 렌즈</div><p>${d.esc(lens.theirLens)}</p></div>
        <div class="lens hl"><div class="who">번역된 말하기</div><p>${d.esc(lens.translated)}</p></div>
        <div class="exp"><div class="who">행동 실험</div><p>${d.esc(lens.experiment)}</p></div>
      </div>
    </div>

    ${partnerHtml(app)}
    ${peopleStripHtml(app)}

    <div class="evidence">${pair.chips.map((c) => `<span class="chip">${d.esc(c)}</span>`).join('')}</div>
    <p class="foot-note">생일로 원국을 세우고, 두 사람의 기운이 만나는 방식으로 봤어요. 재미로 보는 콘텐츠이고 사람을 단정하지 않아요.</p>
  </div>
  ${sm ? actionBar(sel) : ''}
  ${nav('chemi')}`;
}

function actionBar(sel) {
  return `<div class="action-bar">
    <button class="btn ghost" data-act="open-pair" ${sel.length === 2 ? '' : 'disabled'} style="flex:1">둘 사이 케미</button>
    <button class="btn primary" data-act="open-group" ${sel.length >= 3 ? '' : 'disabled'} style="flex:1">모임 케미 ${sel.length >= 3 ? `(${sel.length + 1}명)` : ''}</button>
  </div>`;
}

/* ---------------- 그룹 토크 ---------------- */
export function renderGroup(app) {
  const g = app.group;
  if (!g) return renderChemi(app);
  const invite = meInviteUrl(app);
  const hookPerson = `${ELEMENT_HOOK[g.elementGap]} (${ELEMENT_LABEL[g.elementGap]} 기운)`;
  return `${header(app, '모임 케미', `${g.members.length}명 · ${g.pairs.length}쌍`, `<button class="btn xs ghost" data-act="tab" data-tab="chemi">목록</button>`, { back: true })}
  <div class="page" data-page="group">
    <div class="card">
      <div class="inline" style="flex-wrap:wrap;gap:8px">
        ${g.members.map((m) => `<div class="inline" style="gap:6px">${d.avatar(m.name, 'sm')}<span class="small" style="font-weight:700">${d.esc(m.name)}</span></div>`).join('')}
      </div>
      <div class="divider"></div>
      <div class="inline" style="gap:14px">
        <div class="seal big"><b>${g.avg}</b><span>평균</span></div>
        <div style="flex:1">
          <div class="fact">${g.avg >= 75 ? '이 조합은 그냥 모여도 잘 놀아요.' : g.avg >= 62 ? '모이면 재밌는데, 한 명이 중간에서 정리해줘야 해요.' : '모이면 각자 다른 데로 흩어지는 조합이에요. 그래도 그게 매력이에요.'}</div>
          <div class="small muted mt8">${GROUP_LINE[g.members.length % GROUP_LINE.length]}</div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title"><h2>분위기 담당</h2></div>
      <div class="talk good">
        <h3>${ICONS.heart} ${d.esc(MOOD_MAKER[g.moodPerson.dayElement] || '분위기 담당')}</h3>
        <div class="inline" style="gap:10px">
          ${d.avatar(g.moodPerson.name, 'sm')}
          <div style="flex:1"><b style="font-size:15px">${d.esc(g.moodPerson.name)}</b>
            <div class="small muted">${MOOD_MAKER_LINE[g.moodPerson.dayElement]?.(d.esc(g.moodPerson.name)) || ''}</div></div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title"><h2>쌍별 케미 랭킹</h2><span class="hint">${g.pairs.length}쌍</span></div>
      <div class="card">
        <div class="rank">
          ${g.pairs.map((p, i) => `<div class="rank-row ${i === 0 ? 'first' : ''} ${i === g.pairs.length - 1 ? 'bad' : ''}">
            <span class="nm">${d.esc(p.a.name)} × ${d.esc(p.b.name)}</span>
            <span class="bar"><i style="width:${p.score}%"></i></span>
            <span class="sc">${p.score}</span>
          </div>`).join('')}
        </div>
        <div class="divider"></div>
        <div class="kv"><span class="k">부딪힘</span><span class="v">${d.esc(g.conflict.a.name)} × ${d.esc(g.conflict.b.name)} — ${d.esc(g.conflict.nickname)} (${g.conflict.score})</span></div>
      </div>
    </div>

    <div class="section">
      <div class="section-title"><h2>빈자리 채우기</h2></div>
      <div class="talk">
        <h3>${ICONS.plus} 한 명만 더 오면 판이 완성돼요</h3>
        <p><b style="color:var(--ink)">${d.esc(hookPerson)}</b> 한 명이면 이 조합의 빈자리가 채워져요.</p>
        <div class="link-box mt12"><span>${d.esc(invite)}</span></div>
        <button class="btn primary sm mt12" data-act="copy-invite" data-url="${d.esc(invite)}">${ICONS.copy} 초대 링크 복사</button>
      </div>
    </div>
  </div>
  ${nav('chemi')}`;
}

/* ---------------- 초대장 ---------------- */
export function renderInvite(app) {
  const inv = app.invite;
  if (!inv) return renderOnboarding(app);
  const done = app.invitePair;
  if (done) {
    const { pair } = done;
    return `${header(app, '케미 초대장', `${inv.n}님의 초대`)}
    <div class="page" data-page="invite-result">
      <div class="card summary mt8">
        <div class="wrap"><span class="chip gold">${pair.how.badge}</span></div>
        <div class="nick">${d.esc(pair.nickname)}</div>
        <div class="tag">${d.esc(pair.a.name)} × ${d.esc(pair.b.name)}</div>
        <div class="score-row"><div class="seal"><b>${pair.score}</b><span>케미</span></div><div class="fact">${d.esc(pair.factBomb)}</div></div>
        <div class="float-note">${ICONS.heart}<span>${pair.band.label} · ${pair.band.line}</span></div>
      </div>
      <div class="talk mt12">
        <h3>${ICONS.heart} 둘이 만나면 시간이 금방 가요</h3>
        <p>${d.esc(talkOf(pair, 'usual').point)}</p>
      </div>
      <div class="talk warn">
        <h3>${ICONS.warn} 이 말은 특히 조심하면 좋아요</h3>
        ${talkOf(pair, 'usual').bans.slice(0, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
      </div>
      <div class="talk good">
        <h3>${ICONS.key} 마음을 여는 가장 빠른 열쇠</h3>
        ${talkOf(pair, 'usual').cheats.slice(0, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
      </div>
      <div class="stack mt16">
        <button class="btn primary" data-act="invite-save">내 사람들에 저장하고 전체 보기</button>
        <button class="btn ghost" data-act="invite-restart">다른 사람으로 다시 보기</button>
      </div>
      <p class="foot-note">초대장으로 만든 케미예요. 저장하면 이 기기 목록에 남아요.</p>
    </div>`;
  }
  return `${header(app, '케미 초대장', '가입 없이 바로')}
  <div class="page" data-page="invite">
    <div class="hero">
      <h1>${d.esc(inv.n)}님이<br/><span class="hl">케미 초대장</span>을 보냈어요</h1>
      <p>내 생일만 넣으면 케미가 바로 나와요. 시간은 몰라도 돼요.</p>
    </div>
    <div class="card mt16">
      <div class="inline" style="gap:12px">
        ${d.avatar(inv.n, 'lg')}
        <div><div style="font-size:16px;font-weight:800">${d.esc(inv.n)}</div>
          <div class="small muted">${d.birthLabel({ birth: inv.b, time: inv.t, cal: inv.c, leap: inv.l })}</div></div>
      </div>
    </div>
    <form id="form-invite" autocomplete="off" class="card mt12">
      <div class="card-title">내 정보</div>
      <div class="field"><div class="label">내 별명</div>
        <input class="input" id="iv-name" placeholder="나" value="나" maxlength="12"/></div>
      ${birthField('iv', {})}
      <div class="field">${timeField('iv', '')}</div>
      <div class="field"><div class="label">성별</div>${genderSeg('iv', 'F')}</div>
      <button type="submit" class="btn primary mt16">케미 열기</button>
    </form>
    <p class="foot-note">재미로 보는 콘텐츠예요. 내 정보는 이 기기에만 저장돼요.</p>
  </div>`;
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
        <span class="hbox">${on ? ICONS.check : ''}</span><span class="htxt">${d.esc(c.text)}</span></button>`;
  }).join('')}</div>` : '';
  const share = item.share ? `<button class="btn ghost sm hub-share" data-act="open-today-share">${ICONS.share} 부적 카드로 저장</button>` : '';
  return `<div class="hub-item" data-hub-item="${item.key}">
    ${title}${chip}${body}${rows}${chips}${links}${empty}${checks}${share}
  </div>`;
}

const CHAPTER_HINT = {
  day: '기분 · 시간 · 내일',
  work: '일 · 돈 · 집중',
  people: '톡 · 사람 · 말',
  night: '기회 · 체크 · 부적',
};

function hubChapterHtml(ch, app) {
  const hint = CHAPTER_HINT[ch.key] || `${ch.items.length}개`;
  const checkItem = ch.items.find((i) => i.checks);
  const doneN = checkItem ? checkItem.checks.filter((c) => app.checks?.[c.id]).length : 0;
  const checkTag = checkItem ? `<span data-chap-check> · 체크 ${doneN}/${checkItem.checks.length}</span>` : '';
  return `<details class="chap" data-hub-chapter="${ch.key}">
    <summary class="chap-head">
      <span class="chap-t"><b>${d.esc(ch.title)}</b><span class="chap-s">${d.esc(hint)}${checkTag}</span></span>
      <span class="chap-ar">${ICONS.down}</span>
    </summary>
    <div class="card hub-card">${ch.items.map((item) => hubItemHtml(item, app)).join('')}</div>
  </details>`;
}

function hubSummaryHtml(h) {
  const dec = h.summary.decision;
  const cls = dec.code === 'O' ? 'go' : dec.code === 'X' ? 'stop' : 'half';
  return `<div class="card today-card hub-summary" data-hub-summary>
    <div class="today-top">
      <div style="flex:1;min-width:0">
        <span class="today-tier ${h.tier}" data-hub-tier><span class="dot"></span>${d.esc(h.iljinLabel)} · ${d.esc(h.tierWord)}</span>
        <div class="today-head" data-hub-headline>${d.esc(h.summary.headline)}</div>
      </div>
      <div class="score-box">
        <b>${h.score}</b>
        <span>오늘 지수</span>
      </div>
    </div>
    <p class="hub-line" data-hub-line>${d.esc(h.summary.line)}</p>
    <div class="hub-two">
      <div class="ht care"><span>피할 실수</span><b data-hub-mistake>${d.esc(h.summary.mistake)}</b></div>
      <div class="ht gold"><span>먹히는 한 수</span><b data-hub-move>${d.esc(h.summary.move)}</b></div>
    </div>
    <div class="hub-signal ${cls}" data-hub-decision data-code="${dec.code}">
      <span class="sig">${dec.code}</span>
      <div><b>오늘 결정 · ${d.esc(dec.label)}</b><span>${d.esc(dec.why)}</span></div>
    </div>
  </div>`;
}

function todayWellbeingHtml(w) {
  if (!w) return '';
  const t = w.today;
  return `<div class="section" data-today-wellbeing>
    <div class="section-title"><h2>오늘 몸 챙기기</h2><span class="hint">${d.esc(w.label)} 체질 + 오늘 ${d.esc(t.element ? t.label : '기운')}</span></div>
    <div class="card warm">
      <div class="wrap">
        <span class="chip gold" data-well-today data-element="${d.esc(t.element)}">오늘 들어온 기운 · ${d.esc(t.label)}</span>
        ${t.branchLabel ? `<span class="chip line" data-well-branch>받쳐주는 기운 · ${d.esc(t.branchLabel)}</span>` : ''}
        <span class="chip line" data-well-relation>${d.esc(t.relation.label)}</span>
        <span class="chip line">${d.esc(t.dateLabel)}</span>
      </div>
      <p class="card-body well-line" data-well-line>${d.esc(t.line)}</p>
      <div class="meal-list" data-well-meals>
        ${w.meals.map((m) => `<div class="meal-row">
          <span class="mr-k">${d.esc(m.when)}</span>
          <span class="mr-v">${d.esc(m.menu)}</span>
        </div>`).join('')}
      </div>
      <div class="kv2"><span class="k">덜어낼 것</span><span class="v" data-well-avoid>${w.avoid.map((a) => d.esc(a)).join(' · ')}</span></div>
      <div class="kv2"><span class="k">움직임</span><span class="v" data-well-activity>${w.activity.map((a) => d.esc(a)).join(' · ')}</span></div>
      <div class="kv2"><span class="k">수면</span><span class="v" data-well-sleep>${d.esc(w.sleep)}</span></div>
      <div class="float-note">${ICONS.clock}<span data-well-condition>${d.esc(t.condition.label)} — ${d.esc(t.condition.line)}</span></div>
    </div>
  </div>`;
}

export function renderToday(app) {
  const h = app.todayHub;
  const me = app.me;
  if (!me || !h) return renderOnboarding(app);
  const st = app.state.me || {};
  const f = app.todayFortune;
  return `${header(app, '오늘의 사주', `${h.dateLabel} · ${h.iljinLabel}`)}
  <div class="page" data-page="today" data-today-hub>
    <div class="hub-mini" data-hub-mini>
      ${d.avatar(st.name || '나', 'sm')}
      <div class="hm-t"><b>${d.esc(st.name || '나')}</b><span>${d.esc(d.birthLabel(st))} · ${d.esc(h.elementLabel)}</span></div>
      <button class="icon-btn" data-act="open-edit-me" aria-label="내 정보 수정">${ICONS.edit}</button>
    </div>
    ${hubSummaryHtml(h)}
    <div class="bento mt12">
      <div class="bento-card">
        <div class="bk">제일 잘 풀리는 때</div>
        <div class="bv">${d.esc(h.golden || '오후')}</div>
      </div>
      <div class="bento-card gold">
        <div class="bk">한 줄 부적</div>
        <div class="bv">${d.esc(h.amulet || '')}</div>
      </div>
    </div>
    ${todayWellbeingHtml(app.dailyWellbeing)}
    <div class="chap-group" data-chap-group>
      <div class="chap-group-head"><b>오늘 더 보기</b><span>궁금한 것만 펼쳐보세요 · ${h.chapters.reduce((n, ch) => n + ch.items.length, 0)}가지</span></div>
      ${h.chapters.map((ch) => hubChapterHtml(ch, app)).join('')}
    </div>
    <p class="foot-note">오늘 운세는 내 사주와 오늘 날짜로 매일 새로 계산돼요. 재미로 보는 콘텐츠이고, 사람을 단정하지 않아요.</p>
  </div>
  ${nav('today')}`;
}

export { ICONS, TABS };
