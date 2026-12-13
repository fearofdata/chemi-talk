/** 화면 렌더 — 순수 문자열 템플릿. 이벤트는 main.js 위임 처리 */
import { talkOf, lensOf } from '../core/scoring.js';
import { LOCK_TEASERS } from '../core/selfReport.js';
import { SITUATIONS } from '../content/archetype.js';
import { DAILY_MATCH } from '../content/self.js';
import { MOOD_MAKER, MOOD_MAKER_LINE, GROUP_LINE, ELEMENT_HOOK, MBTI_HOOK } from '../content/group.js';
import { ELEMENT_LABEL } from '../core/saju.js';
import { ELEMENT_COLOR, ELEMENT_SOFT } from '../content/sajuReport.js';
import { mbtiLabel } from '../core/mbti.js';
import * as d from './dom.js';

const MBTI_LIST = ['ISTJ', 'ISFJ', 'INFJ', 'INTJ', 'ISTP', 'ISFP', 'INFP', 'INTP', 'ESTP', 'ESFP', 'ENFP', 'ENTP', 'ESTJ', 'ESFJ', 'ENFJ', 'ENTJ'];

const TABS = [
  { key: 'today', label: '오늘', icon: 'sun' },
  { key: 'me', label: '내 사주', icon: 'user' },
  { key: 'chemi', label: '케미 토크', icon: 'chat' },
  { key: 'people', label: '내 사람들', icon: 'people' },
];

const ICONS = {
  sun: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg>',
  edit: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4l10-10a2.8 2.8 0 0 0-4-4L4 16v4Z"/><path d="M13.5 6.5 17.5 10.5"/></svg>',
  people: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1"/><circle cx="9" cy="7" r="3.2"/><path d="M22 19v-1a4 4 0 0 0-3-3.87"/><path d="M16 4.13A4 4 0 0 1 16 11.6"/></svg>',
  chat: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.6 9.6 0 0 1-3.3-.6L3 21l1.7-4.4A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5Z"/></svg>',
  user: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>',
  back: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  plus: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
  share: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>',
  copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
  down: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  warn: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9.5 17H2.5L12 3Z"/><path d="M12 9v5M12 17.5v.01"/></svg>',
  heart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.7-9.3-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.3 12c-1.8 4.3-9.3 9-9.3 9Z"/></svg>',
  key: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="4.5"/><path d="M11.2 11.2 20 20M17 20l2-2M14.5 17.5l2-2"/></svg>',
  clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',
  bolt: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
  lock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  coin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 8.5 12 13l3.5-4.5M8.5 13.5h7"/></svg>',
  friends: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1"/><circle cx="9" cy="7" r="3.2"/><path d="M22 19v-1a4 4 0 0 0-3-3.87"/></svg>',
};

function ring(score, size = 92) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  const off = c * (1 - Math.max(0, Math.min(100, score)) / 100);
  const gid = `rg${Math.round(score)}${size}`;
  return `<div class="score-ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FF8A8D"/><stop offset="100%" stop-color="#7C5CFF"/>
      </linearGradient></defs>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#F0F2F5" stroke-width="8"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="url(#${gid})" stroke-width="8"
        stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}"
        style="transition:stroke-dashoffset .5s ease"/>
    </svg>
    <div class="val" style="font-size:${size * 0.27}px">${score}<small>/100</small></div>
  </div>`;
}

function header(title, sub, right = '', opts = {}) {
  return `<div class="top" id="page-top">
    <div class="brand">
      ${opts.back ? `<button class="icon-btn" data-act="back" aria-label="뒤로">${ICONS.back}</button>` : '<div class="brand-mark">♥</div>'}
      <div><h1>${d.esc(title)}</h1>${sub ? `<div class="sub">${d.esc(sub)}</div>` : ''}</div>
    </div>
    ${right ? `<div class="inline">${right}</div>` : ''}
  </div>`;
}

function nav(active) {
  return `<div class="nav">
    ${TABS.map((t) => `<button data-act="tab" data-tab="${t.key}" class="${active === t.key ? 'on' : ''}">
      <span class="ni">${ICONS[t.icon]}</span>${t.label}
    </button>`).join('')}
  </div>`;
}

function mbtiOptions(selected) {
  return `<option value="">잘 모름</option>` + MBTI_LIST.map((m) => `<option value="${m}" ${selected === m ? 'selected' : ''}>${m}</option>`).join('');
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
      <button type="button" class="btn line" style="flex:0 0 96px;height:48px;font-size:13px;border-radius:14px" data-act="time-none" data-target="${prefix}">
        시간 모름
      </button>
    </div>`;
}

/** 16유형 1클릭 선택 그리드 (해금 시트) */
export function mbtiChoiceGrid(target = 'me', selected = '') {
  return `<div class="mbti-grid" data-mbti-grid="${target}">
    ${MBTI_LIST.map((m) => `<button type="button" class="mbti-cell ${m === selected ? 'on' : ''}" data-act="pick-mbti" data-target="${target}" data-mbti="${m}">${m}</button>`).join('')}
  </div>`;
}

function lockCard({ attr, title, teasers, line, act, target, id, cta }) {
  return `<div class="lock" data-locked="${attr}">
    <div class="lock-top"><span class="lock-ic">${ICONS.lock}</span><span class="lock-title">${d.esc(title)}</span><span class="lock-badge">잠금</span></div>
    ${teasers.map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
    <p class="lock-line">${d.esc(line)}</p>
    <button class="btn rose sm" data-act="${act}"${target ? ` data-target="${target}"` : ''}${id ? ` data-id="${id}"` : ''}>${d.esc(cta)}</button>
  </div>`;
}

/* ---------------- 온보딩 (무가입 · 생일만 필수) ---------------- */
export function renderOnboarding(app) {
  const me = app.state.me || {};
  return `${header('케미톡', '가입 없이 바로')}
  <div class="page" data-page="onboarding">
    <div class="hero">
      <h1>생일만 넣으면,<br/><span class="grad">내 사주 기본 결과</span>가 먼저</h1>
      <p>MBTI는 몰라도 돼요. 나중에 넣으면 겉과 속·실전 관계 매뉴얼까지 열려요.</p>
    </div>

    <form id="form-start" autocomplete="off">
      <div class="card mt16">
        <div class="card-title">내 정보 <span class="opt" style="font-size:11px;color:var(--ink-4);font-weight:600">생일 외에는 선택</span></div>
        <div class="field">
          <div class="label">내 별명 <span class="opt">결과에 이 이름으로 나옴</span></div>
          <input class="input" id="me-name" placeholder="나" value="${d.esc(me.name || '나')}" maxlength="12"/>
        </div>
        <div class="field">
          <div class="label">생년월일 <span class="opt">이거 하나로 사주 기본 결과가 나옴</span></div>
          <input class="input" type="date" id="me-birth" value="${me.birth || ''}" min="1900-01-01" max="2026-12-31"/>
        </div>
        <div class="field">${timeField('me', me.time || '')}</div>
        <div class="field">
          <div class="label">성별</div>
          ${genderSeg('me', me.gender || 'F')}
        </div>
        <div class="field">
          <div class="label">내 MBTI <span class="opt">선택 · 몰라도 지금 결과 나옴</span></div>
          <select class="select" id="me-mbti">${mbtiOptions(me.mbti || '')}</select>
        </div>
      </div>

      <div class="mt16">
        <button type="submit" class="btn rose">내 사주 결과 보기</button>
      </div>
      <p class="foot-note">생일만 넣으면 사주 기본 리포트가 바로 열리고, MBTI를 추가하면 겉과 속 교차 분석·실전 관계 매뉴얼까지 열려요. 내 정보는 이 기기에만 안전하게 저장돼요.</p>
    </form>
  </div>`;
}

/* ---------------- 탭 1: 내 사람들 ---------------- */
export function renderPeople(app) {
  const people = app.people;
  const sel = app.ui.selected || [];
  const sm = app.ui.selectMode;
  const invite = d.inviteUrl({ n: app.state.me?.name || '나', b: app.state.me?.birth, t: app.state.me?.time || '', g: app.state.me?.gender || 'F', m: app.state.me?.mbti || '' });
  const daily = app.daily;
  const right = `<button class="icon-btn" data-act="toggle-select" aria-label="비교" style="${sm ? 'border-color:#FF5A5E;color:#FF5A5E' : ''}">
      ${sm ? ICONS.check : '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h10M4 12h16M4 17h7"/><circle cx="18" cy="7" r="1.6" fill="currentColor" stroke="none"/></svg>'}
    </button>
    <button class="icon-btn" data-act="open-add" aria-label="추가">${ICONS.plus}</button>`;

  return `${header('내 사람들', `저장된 사람 ${people.length}명`, right)}
  <div class="page" data-page="people">
    <div class="field" style="margin:0 0 4px">
      <input class="input" id="people-search" placeholder="이름으로 찾기" style="height:46px"/>
    </div>

    ${daily?.nice ? `<div class="card card-flat" style="margin-top:12px" data-daily-match>
      <div class="card-title">오늘의 매치 <span class="hint" style="font-weight:600;color:var(--ink-3);font-size:12px">${d.todayLabel(app.todayDate)}</span></div>
      <div class="inline" style="gap:10px">
        ${d.avatar(daily.nice.person.name, 'sm')}
        <div style="flex:1"><b style="font-size:14px">${d.esc(daily.nice.person.name)}</b>
          <div class="small muted">${DAILY_MATCH.nice.line(d.esc(daily.nice.person.name))}</div></div>
        <span class="chip rose">${daily.nice.score}</span>
      </div>
      ${daily.worst && daily.worst.person.id !== daily.nice.person.id ? `<div class="inline mt12" style="gap:10px">
        ${d.avatar(daily.worst.person.name, 'sm')}
        <div style="flex:1"><b style="font-size:14px">${d.esc(daily.worst.person.name)}</b>
          <div class="small muted">${DAILY_MATCH.worst.line(d.esc(daily.worst.person.name))}</div></div>
        <span class="chip">${daily.worst.score}</span>
      </div>` : ''}
    </div>` : ''}

    <div class="section">
      <div class="section-title">
        <h2>${sm ? '두 명 고르면 1:1, 세 명 이상이면 그룹' : '내 사람'}</h2>
        ${sm ? `<span class="hint">${sel.length}명 선택</span>` : ''}
      </div>
      ${people.length ? `<div class="list">
        ${people.map((p) => {
    const on = sel.includes(p.id);
    const score = app.scores?.[p.id];
    return `<button class="person ${on ? 'sel' : ''}" data-act="${sm ? 'select' : 'open-person'}" data-id="${p.id}" data-name="${d.esc(p.name)}">
          ${d.avatar(p.name)}
          <div class="meta">
            <div class="name">${d.esc(p.name)}</div>
            <div class="desc">${p.mbti ? `<span class="chip violet" style="height:21px;font-size:10.5px;padding:0 7px">${p.mbti}</span>` : '<span class="chip" style="height:21px;font-size:10.5px;padding:0 7px">MBTI 모름</span>'}
              <span>${d.birthLabel(p)}</span>${p.time ? '' : ' <span>· 시간 모름</span>'}</div>
          </div>
          ${sm ? `<span class="check ${on ? 'on' : ''}">${on ? ICONS.check : ''}</span>`
    : (score ? `<div class="score"><b>${score.score}</b><span>오늘 케미</span></div>` : '')}
        </button>`;
  }).join('')}
      </div>` : `<div class="empty" style="background:#fff;border-radius:20px;box-shadow:var(--shadow-soft)">
        <div class="ic">💌</div>
        <b>아직 저장된 사람이 없어요</b>
        <p>상대 생일만 알면 1분이면 돼요.<br/>모르면 초대 링크를 보내서 받아내면 됨.</p>
        <button class="btn soft sm" data-act="open-add" style="margin:0 auto">사람 추가하기</button>
        <button class="btn-ghost" data-act="copy-invite" data-url="${d.esc(invite)}" style="margin-top:10px">초대 링크 복사</button>
      </div>`}
    </div>
  </div>
  ${sm ? `<div class="action-bar">
    <button class="btn line" data-act="open-pair" ${sel.length === 2 ? '' : 'disabled'} style="flex:1">1:1 케미 보기</button>
    <button class="btn rose" data-act="open-group" ${sel.length >= 3 ? '' : 'disabled'} style="flex:1">그룹 토크 ${sel.length >= 3 ? `(${sel.length + 1}명)` : ''}</button>
  </div>` : ''}
  ${nav('people')}`;
}

/* ---------------- 실전 관계 매뉴얼 (케미) ---------------- */
function pairManualHtml(pair) {
  const { a, b } = pair;
  const full = pair.mbtiStage === 'full';
  const bKnown = Boolean(pair.mbB);

  if (full) {
    return `<div class="card" data-pair-manual="full">
      <div class="wrap" style="margin-bottom:10px">
        <span class="chip violet">${pair.mbB} × ${pair.mbA}</span>
        <span class="chip line" data-fn-headline>${d.esc(pair.fn.headline)}</span>
      </div>
      <div class="lens" data-fn-synergy>
        <div class="who">서로 받쳐주는 지점</div>
        ${pair.fn.synergy.map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
      </div>
      ${pair.fn.friction.length ? `<div class="lens" data-fn-friction style="margin-top:8px;background:#FFF7F7">
        <div class="who" style="color:#D93B40">부딪히는 지점</div>
        ${pair.fn.friction.map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
      </div>` : ''}
    </div>
    <div class="talk" data-pair-manual="partner">
      <h3>${ICONS.bolt} ${d.esc(b.name)}는 이렇게 움직임</h3>
      <div class="small muted" style="margin-bottom:8px">${d.esc(pair.manual.headline)}</div>
      ${pair.manual.rows.map((r) => `<div class="kv"><span class="k">${r.k}</span><span class="v">${d.esc(r.v)}</span></div>`).join('')}
    </div>
    <div class="talk warn" data-pair-manual="avoid">
      <h3>${ICONS.warn} 이렇게 하면 바로 닫힘</h3>
      <p>${d.esc(pair.manual.avoid)}</p>
    </div>
    <div class="talk good" data-pair-manual="approach">
      <h3>${ICONS.key} 이렇게 하면 열림</h3>
      <p>${d.esc(pair.manual.approach)}</p>
      ${talkOf(pair, 'usual').cheats.slice(1, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
    </div>`;
  }

  if (bKnown) {
    return `<div class="talk" data-pair-manual="partner">
      <h3>${ICONS.bolt} ${d.esc(b.name)}는 이렇게 움직임</h3>
      <div class="small muted" style="margin-bottom:8px">${d.esc(pair.manual.headline)}</div>
      ${pair.manual.rows.map((r) => `<div class="kv"><span class="k">${r.k}</span><span class="v">${d.esc(r.v)}</span></div>`).join('')}
    </div>
    <div class="talk good" data-pair-manual="approach">
      <h3>${ICONS.key} ${d.esc(b.name)}를 여는 말</h3>
      <p>${d.esc(pair.manual.approach)}</p>
      <p class="small muted" style="margin-top:8px">${d.esc(pair.manual.avoid)}</p>
    </div>
    ${a.id === 'me' ? lockCard({
    attr: 'pair-match',
    title: '둘의 작동 방식 맞물림',
    teasers: ['내가 겉으로 굴러가는 방식과 상대 방식이 어디서 맞물리는지', '어디서 부딪히고, 누가 어떤 역할을 맡으면 편한지'],
    line: '내 MBTI까지 넣으면 둘의 8기능 맞물림까지 전부 열려요.',
    act: 'open-mbti-unlock',
    target: 'me',
    cta: '내 MBTI 넣고 맞물림 보기',
  }) : lockCard({
    attr: 'pair-match',
    title: '둘의 작동 방식 맞물림',
    teasers: ['두 사람이 겉으로 굴러가는 방식이 어디서 맞물리는지', '어디서 부딪히고, 누가 어떤 역할을 맡으면 편한지'],
    line: `${a.name} MBTI까지 넣으면 둘의 8기능 맞물림까지 전부 열려요.`,
    act: 'open-person-mbti',
    id: a.id,
    cta: `${a.name} MBTI 넣고 맞물림 보기`,
  })}`;
  }

  return lockCard({
    attr: 'pair-manual',
    title: '실전 관계 매뉴얼',
    teasers: LOCK_TEASERS.pair,
    line: `${b.name} MBTI를 추가하면 현실 갈등·소통·공략 매뉴얼까지 전부 열려요.`,
    act: 'open-person-mbti',
    id: b.id,
    cta: `${b.name} MBTI 넣고 열기`,
  });
}

/* ---------------- 탭 2: 케미 토크 ---------------- */
export function renderChemi(app) {
  const pair = app.pair;
  if (!pair) {
    return `${header('케미 토크', '오늘 기준')}
    <div class="page" data-page="chemi-empty">
      <div class="empty" style="background:#fff;border-radius:20px;box-shadow:var(--shadow-soft);margin-top:20px">
        <div class="ic">🫧</div>
        <b>아직 볼 케미가 없어요</b>
        <p>상대를 한 명 추가하면<br/>바로 수다가 시작돼요.</p>
        <button class="btn rose sm" data-act="open-add" style="margin:0 auto">상대 추가하기</button>
      </div>
    </div>${nav('chemi')}`;
  }
  const { a, b, weights } = pair;
  const sit = app.ui.situation;
  const talk = talkOf(pair, sit);
  const lens = lensOf(pair);

  return `${header('케미 토크', d.todayLabel(app.todayDate))}
  <div class="page" data-page="chemi">
    <div class="pair-head" style="margin-top:2px">
      <div class="pair-person">${d.avatar(a.name, 'lg')}<span class="n">${d.esc(a.name)}</span><span class="t">${mbtiLabel(a.mbti)}</span></div>
      <div class="vs">×</div>
      <div class="pair-person">${d.avatar(b.name, 'lg')}<span class="n">${d.esc(b.name)}</span><span class="t">${mbtiLabel(b.mbti)}</span></div>
    </div>

    <div class="card summary mt16">
      <div class="badges">
        <span class="chip rose" data-pair-weights>${d.esc(weights.badge)}</span>
        <span class="chip ${weights.mbti ? (weights.mode === '4ju' ? 'mint' : 'amber') : 'line'}">${d.esc(weights.label)}</span>
        <span class="chip line" data-pair-tone>${pair.tone.label}</span>
        <button class="chip chip-btn" data-act="open-edit-person" data-id="${b.id}">${d.esc(b.name)} 정보 수정</button>
      </div>
      <div class="nick">${d.esc(pair.nickname)}</div>
      <div class="tag">${d.esc(pair.tag)}</div>
      <div class="score-row">
        ${ring(pair.score)}
        <div style="flex:1">
          <div class="fact">${d.esc(pair.factBomb)}</div>
        </div>
      </div>
      <div class="float-note">${ICONS.heart}<span>${pair.band.label} · ${pair.band.line}</span></div>
      <div class="float-note" style="margin-top:6px">${ICONS.clock}<span>오늘 케미 <b style="color:#191F28">${pair.todayScore}</b> · ${pair.todayBand.label} — ${pair.today?.mood || ''}</span></div>
      ${!pair.mbtiKnown ? `<div class="notice mt12" data-pair-hint>지금은 사주만으로 본 케미예요. ${d.esc(b.name)} MBTI를 넣으면 아래 실전 매뉴얼까지 열려요.</div>` : ''}
      <div class="row mt16">
        <button class="btn rose" data-act="open-share">${ICONS.share} 공유 카드 저장</button>
        <button class="btn line" data-act="open-invite" style="flex:0 0 116px">초대 링크</button>
      </div>
    </div>

    <div class="seg mt16" style="margin-bottom:12px">
      ${SITUATIONS.map((s) => `<button data-act="situation" data-key="${s.key}" class="${sit === s.key ? 'on' : ''}">${s.label}</button>`).join('')}
    </div>

    <div class="talk">
      <h3>${ICONS.heart} 둘이 만나면 시간 순삭</h3>
      <p>${d.esc(talk.point)}</p>
    </div>

    <div class="talk warn">
      <h3>${ICONS.warn} 이 말 꺼내면 분위기 싸해짐</h3>
      ${talk.bans.map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
    </div>

    <div class="talk good">
      <h3>${ICONS.key} 얘 마음 여는 치트키</h3>
      ${talk.cheats.map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
      ${talk.toneLine ? `<div class="kv" style="margin-top:10px"><span class="k">번역</span><span class="v">"${d.esc(talk.toneLine)}"</span></div>` : ''}
    </div>

    <div class="talk">
      <h3>같이 하면 재밌는 것 / 싸우는 것</h3>
      <div class="kv"><span class="k">재밌음</span><span class="v">${d.esc(talk.doTogether)}</span></div>
      <div class="kv"><span class="k">싸움</span><span class="v">${d.esc(talk.fightTogether)}</span></div>
    </div>

    <div class="talk">
      <h3>오늘의 대화 주제 · 갈 곳</h3>
      <div class="kv"><span class="k">주제</span><span class="v">${d.esc(pair.today?.topic || '')}</span></div>
      <div class="kv"><span class="k">갈 곳</span><span class="v">${d.esc(pair.today?.place || '')}</span></div>
      <div class="kv"><span class="k">오늘 톤</span><span class="v">${d.esc(pair.today?.relationLine || '')}</span></div>
    </div>

    <div class="section" data-manual-section>
      <div class="section-title">
        <h2>실전 관계 매뉴얼</h2>
        <span class="hint">${pair.mbtiStage === 'full' ? '작동 방식 맞물림' : 'MBTI 해금'}</span>
      </div>
      ${pairManualHtml(pair)}
    </div>

    <div class="acc mt12 ${app.ui.accOpen ? 'open' : ''}">
      <button class="acc-head" data-act="toggle-acc">
        <span class="l"><b>속마음 번역기</b><span>근데 얘 왜 저렇게 말할까?</span></span>
        <span class="ar">${ICONS.down}</span>
      </button>
      <div class="acc-body">
        <div class="lens">
          <div class="who">내 렌즈</div>
          <p>${d.esc(lens.myLens)}</p>
        </div>
        <div class="lens">
          <div class="who">${d.esc(b.name)} 렌즈</div>
          <p>${d.esc(lens.theirLens)}</p>
        </div>
        <div class="lens hl">
          <div class="who">번역된 말하기</div>
          <p>"${d.esc(lens.translated)}"</p>
        </div>
        <div class="exp">
          <div class="who">행동 실험</div>
          <p>${d.esc(lens.experiment)}</p>
        </div>
      </div>
    </div>

    <div class="evidence">
      ${pair.chips.map((c) => `<span class="chip">${d.esc(c)}</span>`).join('')}
    </div>
    <p class="foot-note">사주로 뼈대와 결을 보고, MBTI로 실제 말투와 방식을 얹었어요. 재미로 보는 콘텐츠이고 사람을 단정하지 않아요.</p>
  </div>
  ${nav('chemi')}`;
}

/* ---------------- 사주 기본 리포트 블록 ---------------- */
export function tenGodPanelHtml(sd, key) {
  const p = sd && sd.panels ? sd.panels[key] : null;
  if (!p) return '';
  const head = `<div class="tghead"><span class="tgpill">${d.esc(p.label)}</span><span class="tgstage">${d.esc(p.stage)}</span></div>
    <p class="tglead">${d.esc(p.lead)}</p>`;
  if (p.empty) {
    return `<div class="tengod tg-empty" data-tengod-panel data-pillar="${p.key}">
      ${head}
      <div class="tgempty">
        <p>출생시간을 입력하면 말년 · 속마음 자리 풀이까지 열려요.</p>
        <button type="button" class="btn line sm" data-act="open-edit-me">출생시간 입력하기</button>
      </div>
    </div>`;
  }
  const rows = p.rows.map((r) => `<div class="tgrow">
      <div class="tgtag">${d.esc(r.tag)}</div>
      <div class="tgtop"><span class="tgname">${d.esc(r.name)}</span><span class="tgplain">${d.esc(r.plain)}</span></div>
      <p class="tgdesc">${d.esc(r.desc)}</p>
      <p class="tgread">${d.esc(r.read)}</p>
    </div>`).join('');
  return `<div class="tengod" data-tengod-panel data-pillar="${p.key}">
    ${head}
    <div class="tgrows">${rows}</div>
    <p class="tgfoot">같은 이름이라도 어느 기둥에 앉았느냐에 따라 쓰임이 달라져요. 위 글자는 겉으로 드러나는 쪽, 아래 글자는 생활에서 실제로 쓰이는 쪽으로 읽으면 쉬워요.</p>
  </div>`;
}

function pillarCell(label, hanja, hangul, image, element, extra = '') {
  return `<div class="pcell" style="background:${ELEMENT_SOFT[element] || '#F7F8FA'};${extra}">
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
      ${pillarCell('', p.stemHanja, p.stem, p.stemImage, p.stemElement)}
      ${pillarCell('', p.branchHanja, p.branch, p.branchImage, p.branchElement)}
      <div class="pgod">${[p.stemGod, p.branchGod].filter(Boolean).join(' · ') || '나'}</div>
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
    <div class="section-title"><h2>내 사주 원국</h2><span class="hint">태어난 순간의 글자</span></div>
    <div class="card">
      <div class="day-point">나는 <b style="color:${ELEMENT_COLOR[sd.dayElement]}">${sd.stemHanja} ${d.esc(sd.stem)}</b> · ${d.esc(sd.dayPoint)} · ${d.esc(sd.dayElementLabel)}의 기운</div>
      <div class="pillars">${pillars}${unknown}</div>
      <p class="tg-hint">기둥을 누르면 그 자리의 글자 뜻과 풀이가 열려요</p>
      ${tenGodPanelHtml(sd, open)}
      ${sd.hasHour || open === 'hour' ? '' : '<button class="btn line sm mt12" data-act="open-edit-me" data-hour-cta style="width:100%">출생시간을 넣으면 시주까지 채워져요</button>'}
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
        <div class="rel-t">원국 안에서 서로 얽힌 자리</div>
        ${rel}
      </div>
    </div>
  </div>`;
}

function areasHtml(sd) {
  return `<div class="section" data-saju-areas>
    <div class="section-title"><h2>사주가 보는 네 가지</h2><span class="hint">일 · 돈 · 연애 · 사람</span></div>
    ${sd.areas.map((a) => `<div class="talk" data-saju-area="${a.key}" style="margin-top:10px">
      <h3>${ICONS[a.icon] || ICONS.heart} ${d.esc(a.title)}</h3>
      <div class="area-head">${d.esc(a.head)}</div>
      <p>${d.esc(a.body)}</p>
      <div class="bullet"><span class="d"></span><span>${d.esc(a.tip)}</span></div>
    </div>`).join('')}
  </div>`;
}

function flowHtml(sd) {
  const y = sd.year;
  const m = sd.month;
  return `<div class="section" data-saju-flow>
    <div class="section-title"><h2>올해 · 이번 달 흐름</h2><span class="hint">내 원국과 겹쳐서</span></div>
    <div class="card" data-saju-year>
      <div class="wrap"><span class="chip rose">${d.esc(y.label)}</span><span class="chip line">${d.esc(y.stemGod)}</span><span class="chip line">${d.esc(y.element)} 기운</span></div>
      <div class="flow-head">${d.esc(y.head)}</div>
      <p class="card-body" style="margin:4px 0 0">${d.esc(y.body)}</p>
      <div class="kv2"><span class="k">잡을 기회</span><span class="v">${d.esc(y.chance)}</span></div>
      <div class="kv2"><span class="k">조심할 점</span><span class="v">${d.esc(y.caution)}</span></div>
      <div class="float-note">${ICONS.clock}<span>${d.esc(y.branchLine)}</span></div>
    </div>
    <div class="card mt12" data-saju-month style="margin-top:10px">
      <div class="wrap"><span class="chip violet">${d.esc(m.label)}</span><span class="chip line">${d.esc(m.stemGod)}</span></div>
      <div class="flow-head" style="font-size:16px">${d.esc(m.head)}</div>
      <p class="card-body" style="margin:4px 0 0">${d.esc(m.body)}</p>
      <div class="kv2"><span class="k">잡을 기회</span><span class="v">${d.esc(m.chance)}</span></div>
      <div class="kv2"><span class="k">조심할 점</span><span class="v">${d.esc(m.caution)}</span></div>
      <div class="float-note">${ICONS.clock}<span>${d.esc(m.branchLine)}</span></div>
    </div>
  </div>`;
}

/* ---------------- 탭 1: 오늘 — 매일 바뀌는 20개 카드 ---------------- */
function hubItemHtml(item, app) {
  const done = item.checks ? item.checks.filter((c) => app.checks?.[c.id]).length : 0;
  const title = `<div class="hub-k"><span>${d.esc(item.title)}</span>${item.checks ? `<span class="hub-count" data-check-count>${done}/${item.checks.length}</span>` : ''}</div>`;
  const chip = item.chip ? `<div class="hub-chip-line"><span class="chip rose">${d.esc(item.chip)}</span></div>` : '';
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
  const share = item.share ? `<button class="btn line sm hub-share" data-act="open-today-share">${ICONS.share} 부적 카드로 저장</button>` : '';
  return `<div class="hub-item" data-hub-item="${item.key}">
    ${title}${chip}${body}${rows}${chips}${links}${empty}${checks}${share}
  </div>`;
}

function hubChapterHtml(ch, app) {
  return `<div class="section" data-hub-chapter="${ch.key}">
    <div class="section-title"><h2>${d.esc(ch.title)}</h2></div>
    <div class="card hub-card">${ch.items.map((item) => hubItemHtml(item, app)).join('')}</div>
  </div>`;
}

function hubSummaryHtml(h) {
  const dec = h.summary.decision;
  const cls = dec.code === 'O' ? 'go' : dec.code === 'X' ? 'stop' : 'half';
  return `<div class="card today-card hub-summary" data-hub-summary>
    <div class="today-top">
      <div style="flex:1;min-width:0">
        <div class="today-day">${d.esc(h.dateLabel)}</div>
        <div class="today-element">${d.esc(h.iljinLabel)} <span class="sep">·</span> ${d.esc(h.elementLabel)}</div>
        <span class="today-tier ${h.tier}" data-hub-tier>오늘 지수 · ${d.esc(h.tierWord)}</span>
      </div>
      <div class="today-score">
        ${ring(h.score, 88)}
        <div class="today-score-cap">오늘의 지수</div>
      </div>
    </div>
    <div class="today-head" data-hub-headline>${d.esc(h.summary.headline)}</div>
    <p class="hub-line" data-hub-line>${d.esc(h.summary.line)}</p>
    <div class="hub-signal ${cls}" data-hub-decision data-code="${dec.code}">
      <span class="sig">${dec.code}</span>
      <div><b>오늘 결정, 밀까 말까 · ${d.esc(dec.label)}</b><span>${d.esc(dec.why)}</span></div>
    </div>
    <div class="hub-two">
      <div class="ht"><span>피할 실수</span><b data-hub-mistake>${d.esc(h.summary.mistake)}</b></div>
      <div class="ht"><span>먹히는 한 수</span><b data-hub-move>${d.esc(h.summary.move)}</b></div>
    </div>
  </div>`;
}

export function renderToday(app) {
  const h = app.todayHub;
  const me = app.me;
  if (!me || !h) return renderOnboarding(app);
  const st = app.state.me || {};
  return `${header('오늘', `${h.dateLabel} · ${h.iljinLabel}`)}
  <div class="page" data-page="today" data-today-hub>
    <div class="hub-mini" data-hub-mini>
      ${d.avatar(st.name || '나', 'sm')}
      <div class="hm-t"><b>${d.esc(st.name || '나')}</b><span>${d.esc(d.birthLabel(st))}${st.mbti ? ` · ${d.esc(st.mbti)}` : ''}</span></div>
      <button class="icon-btn" data-act="open-edit-me" aria-label="내 정보 수정">${ICONS.edit}</button>
    </div>
    ${hubSummaryHtml(h)}
    ${h.chapters.map((ch) => hubChapterHtml(ch, app)).join('')}
    <p class="foot-note">오늘 운세는 내 사주와 오늘 날짜로 매일 새로 계산돼요. 재미로 보는 콘텐츠이고, 사람을 단정하지 않아요.</p>
  </div>
  ${nav('today')}`;
}

/* ---------------- 탭 3: 내 사주 — 사주 기본 → MBTI 해금 ---------------- */

export function renderMe(app) {
  const me = app.me;
  const r = app.self;
  if (!me || !r) return renderOnboarding(app);
  const has = r.core.hasMbti;
  const sd = app.sajuDetail;
  const invite = d.inviteUrl({ n: app.state.me.name || '나', b: app.state.me.birth, t: app.state.me.time || '', g: app.state.me.gender || 'F', m: app.state.me.mbti || '' });
  const cardIcon = { easy: ICONS.heart, tiring: ICONS.warn, fight: ICONS.bolt, cheat: ICONS.key };

  return `${header('내 사주', has ? '내 사주 × MBTI 리포트' : '내 사주 기본 리포트')}
  <div class="page" data-page="self" data-self-stage="${r.stage}">
    <div class="card summary">
      <div class="inline" style="gap:14px">
        ${d.avatar(app.state.me.name || '나', 'lg')}
        <div style="flex:1">
          <div style="font-size:20px;font-weight:800;letter-spacing:-.03em">${d.esc(r.name)}</div>
          <div class="wrap" style="margin-top:6px">
            ${r.mbti ? `<span class="chip violet">${r.mbti}</span>` : '<span class="chip">MBTI 모름</span>'}
            <span class="chip ${r.weights.mbti ? (r.weights.mode === '4ju' ? 'mint' : 'amber') : 'line'}">${d.esc(r.weights.label)}</span>
            <span class="chip line">${d.birthLabel(app.state.me)}</span>
          </div>
        </div>
      </div>
      <div class="badges" style="margin-top:14px">
        <span class="chip rose" data-self-weights>${d.esc(r.weights.badge)}</span>
        ${has ? '<span class="chip line">사주가 속 · MBTI가 겉</span><button class="chip chip-btn" data-act="open-mbti-unlock" data-target="me">MBTI 바꾸기</button>' : '<span class="chip line">MBTI 넣으면 겉과 속까지</span>'}
      </div>
      <div class="nick" data-self-nick>${d.esc(r.character.nickname)}</div>
      <div class="tag">${d.esc(r.character.tag)}</div>
      <div class="fact mt12" data-self-fact>${d.esc(r.character.fact)}</div>
    </div>

    ${sd ? wongukHtml(sd, app.ui?.pillar || 'day') : ''}
    ${sd ? areasHtml(sd) : ''}
    ${sd ? flowHtml(sd) : ''}

    <div class="section">
      <div class="section-title"><h2>나의 핵심 결</h2><span class="hint">${has ? '타고난 기질 × MBTI' : '타고난 기질'}</span></div>
      <div class="card">
        <div class="wrap" style="margin-bottom:10px">
          <span class="chip rose" data-self-core-label>${d.esc(r.core.label)}</span>
          ${has ? '<span class="chip line">사주가 속 · MBTI가 겉</span>' : ''}
        </div>
        <div class="lens" data-self-core="innate">
          <div class="who">타고난 기질</div>
          <p>${d.esc(r.core.innate)}</p>
        </div>
        ${has ? `<div class="lens" data-self-core="visible">
          <div class="who">겉으로 보이는 나 vs 속 ${r.core.headline ? `· ${d.esc(r.core.headline)}` : ''}</div>
          ${r.core.axes.map((l) => `<div class="bullet" data-core-line="${l.kind}"><span class="d"></span><span>${d.esc(l.text)}</span></div>`).join('')}
        </div>` : ''}
      </div>
      ${!has ? lockCard({
        attr: 'core',
        title: '겉과 속 교차 분석',
        teasers: r.core.locked.core,
        line: 'MBTI를 추가하면 내 겉과 속 입체 분석 · 실전 관계 매뉴얼까지 전부 열려요.',
        act: 'open-mbti-unlock',
        target: 'me',
        cta: 'MBTI 넣고 열기',
      }) : ''}
    </div>

    <div class="section">
      <div class="section-title"><h2>사주가 말하는 내 관계 결</h2><span class="hint">4가지</span></div>
      ${r.cards.map((c) => (c.locked
    ? `<div class="lock" data-locked="cheat" style="margin-top:10px">
        <div class="lock-top"><span class="lock-ic">${ICONS.lock}</span><span class="lock-title">${d.esc(c.title)}</span><span class="lock-badge">잠금</span></div>
        <p class="lock-line">MBTI를 넣으면 나를 여는 말투와 닫히는 말이 같이 나옴.</p>
        <button class="btn rose sm" data-act="open-mbti-unlock" data-target="me">MBTI 넣고 열기</button>
      </div>`
    : `<div class="talk" data-self-card="${c.key}">
        <h3>${cardIcon[c.key] || ICONS.heart} ${d.esc(c.title)}</h3>
        ${c.body ? `<p>${d.esc(c.body)}</p>` : ''}
        ${(c.bullets || []).map((b) => `<div class="bullet"><span class="d"></span><span>${d.esc(b)}</span></div>`).join('')}
        ${c.note ? `<p class="small muted" style="margin:8px 0 0">${d.esc(c.note)}</p>` : ''}
      </div>`)).join('')}
    </div>

    <div class="section" data-manual-section>
      <div class="section-title"><h2>실전 관계 매뉴얼</h2><span class="hint">${has ? '겉 × 속' : 'MBTI 해금'}</span></div>
      ${has && r.manual ? `
        <div class="card" data-manual-head>
          <div class="wrap">
            <span class="chip violet">${r.mbti}</span>
            <span class="chip line">${d.esc(r.manual.badge)}</span>
          </div>
          <div class="nick" style="font-size:19px;margin-top:10px">${d.esc(r.manual.headline)}</div>
          <p class="small muted" style="margin:6px 0 0">겉 = MBTI로 실제 움직이는 방식 · 속 = 사주로 타고난 결</p>
        </div>
        ${r.manual.cards.map((c) => `<div class="talk" data-manual-card="${c.key}" style="margin-top:10px">
          <h3>${ICONS.bolt} ${d.esc(c.title)}</h3>
          <div class="kv"><span class="k">겉</span><span class="v">${d.esc(c.outer)}</span></div>
          <div class="kv"><span class="k">속</span><span class="v">${d.esc(c.inner)}</span></div>
        </div>`).join('')}
        <div class="talk good" data-manual-attack style="margin-top:10px">
          <h3>${ICONS.key} 상대가 나를 여는 법</h3>
          <div class="kv"><span class="k">열림</span><span class="v">${d.esc(r.manual.attack.approach)}</span></div>
          <div class="kv"><span class="k">닫힘</span><span class="v">${d.esc(r.manual.attack.avoid)}</span></div>
          ${r.manual.attack.letters.map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
        </div>`
    : lockCard({
      attr: 'manual',
      title: '실전 행동·갈등·관계 매뉴얼',
      teasers: r.core.locked.manual,
      line: 'MBTI를 추가하면 내 겉과 속 입체 분석 · 실전 관계 매뉴얼까지 전부 열려요.',
      act: 'open-mbti-unlock',
      target: 'me',
      cta: 'MBTI 넣고 열기',
    })}
    </div>

    <div class="card mt16">
      <div class="row">
        <button class="btn rose" data-act="open-self-share">${ICONS.share} 내 카드 저장</button>
        <button class="btn line" data-act="open-invite" style="flex:0 0 124px">초대 링크</button>
      </div>
      <p class="foot-note" style="margin:10px 0 0">카톡 프로필·스토리에 그대로 올리는 4:5 카드. ${has ? '지금 리포트 그대로 한 장에 담김.' : '지금은 사주 기본 카드로 저장되고, MBTI를 넣으면 더 채워져요.'}</p>
    </div>

    <div class="section">
      <div class="talk good" data-self-cta>
        <h3>${ICONS.plus} 이제 누구랑 케미 볼래?</h3>
        <p>상대 생일만 알면 사주 기본 케미가 바로 나옴. 모르면 내 초대 링크를 보내서 받아내면 됨.</p>
        <button class="btn rose mt12" data-act="open-add">상대 추가하기</button>
        <button class="btn line mt8" data-act="copy-invite" data-url="${d.esc(invite)}">${ICONS.copy} 초대 링크 복사</button>
      </div>
    </div>

    <div class="evidence" data-self-evidence>
      ${r.chips.map((c) => `<span class="chip">${d.esc(c)}</span>`).join('')}
    </div>
    <p class="foot-note">사주가 뼈대를, MBTI가 실제 작동 방식을 맡았어요. 재미로 보는 콘텐츠이고 사람을 단정하지 않아요. 내 정보는 이 기기에만 안전하게 저장돼요.</p>

    <div class="stack mt16">
      <button class="btn line" data-act="open-edit-me">내 정보 수정</button>
      <button class="btn-ghost" data-act="reset" style="margin:4px auto 0">처음부터 다시 시작하기</button>
    </div>
  </div>
  ${nav('me')}`;
}

/* ---------------- 그룹 토크 ---------------- */
export function renderGroup(app) {
  const g = app.group;
  if (!g) return renderMe(app);
  const invite = d.inviteUrl({ n: app.state.me.name || '나', b: app.state.me.birth, t: app.state.me.time || '', g: app.state.me.gender || 'F', m: app.state.me.mbti || '' });
  const hookPerson = g.elementGap ? `${ELEMENT_HOOK[g.elementGap]} (${ELEMENT_LABEL[g.elementGap]} 기운)` : (g.mbtiGap ? `${MBTI_HOOK[g.mbtiGap]} (${g.mbtiGap})` : '');
  return `${header('그룹 토크', `${g.members.length}명 · ${g.pairs.length}쌍`, `<button class="btn xs line" data-act="tab" data-tab="people">목록</button>`, { back: true })}
  <div class="page" data-page="group">
    <div class="card">
      <div class="inline" style="gap:-4px;flex-wrap:wrap;gap:8px">
        ${g.members.map((m) => `<div class="inline" style="gap:6px">${d.avatar(m.name, 'sm')}<span class="small" style="font-weight:700">${d.esc(m.name)}</span></div>`).join('')}
      </div>
      <div class="divider"></div>
      <div class="inline" style="gap:16px">
        ${ring(g.avg, 84)}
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
          ${g.pairs.map((p, i) => `<div class="rank-row ${i === 0 ? 'top' : ''} ${i === g.pairs.length - 1 ? 'bad' : ''}">
            <span class="nm">${d.esc(p.a.name)} × ${d.esc(p.b.name)}</span>
            <span class="bar"><i style="width:${p.score}%"></i></span>
            <span class="sc">${p.score}</span>
          </div>`).join('')}
        </div>
        <div class="divider"></div>
        <div class="kv" style="display:flex;gap:8px;font-size:13.5px;color:#4E5968;font-weight:600">
          <span style="color:#8B95A1;font-weight:700;flex:0 0 46px">충돌</span>
          <span>${d.esc(g.conflict.a.name)} × ${d.esc(g.conflict.b.name)} — ${d.esc(g.conflict.nickname)} (${g.conflict.score})</span>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title"><h2>빈자리 초대</h2></div>
      <div class="talk">
        <h3>${ICONS.plus} 여기에 한 명 더 부르면 판이 완성됨</h3>
        <p><b style="color:#191F28">${d.esc(hookPerson)}</b> 한 명이면 이 조합의 빈자리가 채워져요.</p>
        <div class="link-box mt12"><span>${d.esc(invite)}</span></div>
        <button class="btn rose sm mt12" data-act="copy-invite" data-url="${d.esc(invite)}">${ICONS.copy} 초대 링크 복사</button>
      </div>
    </div>
  </div>
  ${nav('people')}`;
}

/* ---------------- 초대장 (상대가 열었을 때) ---------------- */
export function renderInvite(app) {
  const inv = app.invite;
  if (!inv) return renderOnboarding(app);
  const done = app.invitePair;
  if (done) {
    const { pair } = done;
    const full = pair.mbtiStage === 'full';
    return `${header('케미 초대장', `${inv.n}님의 초대`, '', { back: false })}
    <div class="page" data-page="invite-result">
      <div class="card summary mt8">
        <div class="badges">
          <span class="chip rose" data-invite-weights>${d.esc(pair.weights.badge)}</span>
          <span class="chip line">${pair.tone.label}</span>
        </div>
        <div class="nick">${d.esc(pair.nickname)}</div>
        <div class="tag">${d.esc(pair.a.name)} × ${d.esc(pair.b.name)}</div>
        <div class="score-row">${ring(pair.score)}<div class="fact">${d.esc(pair.factBomb)}</div></div>
        <div class="float-note">${ICONS.heart}<span>${pair.band.label} · ${pair.band.line}</span></div>
      </div>
      <div class="talk mt12">
        <h3>${ICONS.heart} 둘이 만나면 시간 순삭</h3>
        <p>${d.esc(talkOf(pair, 'usual').point)}</p>
      </div>
      <div class="talk warn">
        <h3>${ICONS.warn} 이 말 꺼내면 분위기 싸해짐</h3>
        ${talkOf(pair, 'usual').bans.slice(0, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
      </div>
      ${full ? `<div class="talk good">
        <h3>${ICONS.bolt} 실전 매뉴얼 · ${d.esc(pair.fn.headline)}</h3>
        ${pair.fn.synergy.slice(0, 2).map((t) => `<div class="bullet"><span class="d"></span><span>${d.esc(t)}</span></div>`).join('')}
        <div class="kv" style="margin-top:10px"><span class="k">${d.esc(pair.manual.name)} 열림</span><span class="v">${d.esc(pair.manual.approach)}</span></div>
      </div>` : lockCard({
        attr: 'pair-manual',
        title: '실전 관계 매뉴얼',
        teasers: LOCK_TEASERS.pair,
        line: '내 MBTI를 넣으면 현실 갈등·소통·공략 매뉴얼까지 전부 열려요.',
        act: 'invite-restart',
        cta: 'MBTI 넣고 다시 보기',
      })}
      <div class="stack mt16">
        <button class="btn rose" data-act="invite-save">내 사람들에 저장하고 전체 보기</button>
        <button class="btn line" data-act="invite-restart">다른 사람으로 다시 보기</button>
      </div>
      <p class="foot-note">초대장으로 만든 케미예요. 저장하면 이 기기 목록에 남아요.</p>
    </div>`;
  }
  return `${header('케미 초대장', '가입 없이 바로')}
  <div class="page" data-page="invite">
    <div class="hero">
      <h1>${d.esc(inv.n)}님이<br/><span class="grad">케미 초대장</span>을 보냈어요</h1>
      <p>내 생일만 넣어도 사주 기본 케미가 바로 나와요. MBTI는 나중에.</p>
    </div>
    <div class="card mt16">
      <div class="inline" style="gap:12px">
        ${d.avatar(inv.n, 'lg')}
        <div><div style="font-size:16px;font-weight:800">${d.esc(inv.n)}</div>
          <div class="small muted">${d.birthLabel(inv)} ${inv.m ? `· ${inv.m}` : ''}</div></div>
      </div>
    </div>
    <form id="form-invite" autocomplete="off" class="card mt12">
      <div class="card-title">내 정보</div>
      <div class="field"><div class="label">내 별명</div>
        <input class="input" id="iv-name" placeholder="나" value="나" maxlength="12"/></div>
      <div class="field"><div class="label">생년월일</div>
        <input class="input" type="date" id="iv-birth" min="1900-01-01" max="2026-12-31"/></div>
      <div class="field">${timeField('iv', '')}</div>
      <div class="field"><div class="label">성별</div>${genderSeg('iv', 'F')}</div>
      <div class="field"><div class="label">MBTI <span class="opt">선택 · 몰라도 지금 결과 나옴</span></div>
        <select class="select" id="iv-mbti">${mbtiOptions('')}</select></div>
      <button type="submit" class="btn rose mt16">케미 열기</button>
    </form>
    <p class="foot-note">재미로 보는 콘텐츠예요. 내 정보는 이 기기에만 안전하게 저장돼요.</p>
  </div>`;
}

export { ICONS, ring };
