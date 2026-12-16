/**
 * 종이 지면 (v12.0) — 뮤즈 레퍼런스(chemi-talk-reference)의 톤을 그대로 옮긴 화면
 *
 *  · 디자인 토큰: 연한 초록 배경 · 흰 종이 카드 · 잉크 테두리 1.5px · 3px 4px 그림자
 *  · 질감: SVG feTurbulence 종이 노이즈(.pt-grain) · 기울어진 카드 · 테이프 · 빨간 도장 · 스티커
 *  · 하단 탭은 홈 / 내 사주 / 케미 3개뿐 — 오늘·달력은 내 사주 5장 안에 들어간다
 *  · 내 사주 5장 · 케미 5장을 100dvh scroll-snap으로 넘기고, 하단 아치 타일이 따라 움직인다
 *
 * 원칙: 여기서는 껍데기만 만든다. 계산·데이터는 core/ 와 main.js가 넘겨준 실제 값만 쓴다.
 *       레퍼런스의 예시 숫자(82점·김대리 같은 값)는 하나도 남기지 않는다.
 */
import { ELEMENT_LABEL } from '../core/saju.js';
import { STEM_IMAGE } from '../content/sajuReport.js';
import { RELATIONS, relationOf, voiceLabelFor } from '../content/relation.js';
import { talkOf } from '../core/scoring.js';
import { SAMPLE_PEOPLE } from '../content/samples.js';
import { pairView } from './views.js';
import { safe, clip } from './feed.js';
import * as d from './dom.js';

const es = (t) => d.esc(safe(t));
const elLab = (e) => ELEMENT_LABEL[e] || e || '';
const ELS = ['목', '화', '토', '금', '수'];

/* 오행 5색 — 레퍼런스 토큰 값 그대로 */
const EL_LINE = { 목: 'var(--pt-wood)', 화: 'var(--pt-fire)', 토: 'var(--pt-earth)', 금: 'var(--pt-metal)', 수: 'var(--pt-water)' };
const EL_BG = { 목: 'var(--pt-wood-bg)', 화: 'var(--pt-fire-bg)', 토: 'var(--pt-earth-bg)', 금: 'var(--pt-metal-bg)', 수: 'var(--pt-water-bg)' };
const EL_INK = { 목: 'var(--pt-wood)', 화: '#b91c1c', 토: 'var(--pt-earth)', 금: '#78716c', 수: '#1d4ed8' };
const EL_SOFT = { 목: '#a3e635', 화: '#fca5a5', 토: '#fbbf24', 금: '#78716c', 수: '#7dd3fc' };

const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

/* 달력 화살표 — '‹' '›'는 손글씨 폰트(Gaegu·Nanum Pen Script)에 글리프가 없어
   iOS 사파리에서 빈 동그라미로 보였다. 글자 대신 선으로 그린다. */
const arrowSvg = (dir) => `<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" style="display:block;margin:0 auto"><path d="M${dir === 'l' ? 7.5 : 4.5} 2 L${dir === 'l' ? 3.5 : 8.5} 6 L${dir === 'l' ? 7.5 : 4.5} 10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const pad2 = (n) => String(n).padStart(2, '0');
const decMark = (code) => ({ O: '○', X: '×', '△': '△' }[code] || code || '');

/* ── 조각 ─────────────────────────────────────────────── */

/** 카드 한 장 — 종이 · 잉크 테두리 · 살짝 기울임
 *  tap: 누르면 열리는 종이 상세 시트 키(v12.1) — 카드 아래에 손글씨 힌트를 남긴다
 */
function card(inner, opt = {}) {
  const { cls = '', style = '', tilt = '', id = '', attrs = '', tap = '', tapLabel = '자세히 보기', tapAt = 'r' } = opt;
  const tapAttr = tap ? ` data-act="detail" data-key="${tap}" role="button" tabindex="0"` : '';
  return `<div class="pt-card${tilt ? ` pt-tilt-${tilt}` : ''}${cls ? ` ${cls}` : ''}"`
    + `${style ? ` style="${style}"` : ''}${id ? ` id="${id}"` : ''}${attrs ? ` ${attrs}` : ''}${tapAttr}>${inner}`
    + (tap ? `<div class="pt-tap${tapAt === 'l' ? ' l' : ''}">${es(tapLabel)}</div>` : '')
    + '</div>';
}

const lab = (t, color = '') => `<div class="pt-lab"${color ? ` style="color:${color}"` : ''}>${es(t)}</div>`;
const hand = (t, size = 18, cls = '') => `<span class="pt-hand${cls ? ` ${cls}` : ''}" style="font-size:${size}px">${es(t)}</span>`;
const tape = (style) => `<span class="pt-tape" style="${style}" aria-hidden="true"></span>`;
const stamp = (t, style) => `<span class="pt-stamp" style="${style}" aria-hidden="true">${es(t)}</span>`;
/* 원형 점수 도장은 두 줄(점수 + 한 단어)이라 HTML을 그대로 넣는다 — 값은 이미 esc 처리된 것만 넘긴다 */
const stampRound = (html, style) => `<span class="pt-stamp-round" style="${style}" aria-hidden="true">${html}</span>`;
const sticker = (t, style) => `<span class="pt-sticker" style="${style}" aria-hidden="true">${es(t)}</span>`;
const chip = (t, act, attrs = '', on = false) => `<button type="button" class="pt-chip${on ? ' on' : ''}" data-act="${act}" ${attrs}>${es(t)}</button>`;

const topRow = (title, side) => `<div class="pt-top"><span class="pt-title">${es(title)}</span>${side || ''}</div>`;
const dateSide = (t) => `<span class="pt-date">${es(t)}</span>`;
const handSide = (t, size = 19) => `<span class="pt-hand" style="font-size:${size}px">${es(t)}</span>`;

/** 오행 막대 — 개수에 비례, 0이면 얇은 회색 선 하나 */
function barWidth(n, max) {
  if (!n) return 4;
  return Math.round(8 + (n / Math.max(1, max)) * 62);
}
function barLine(label, n, color, max, note = '') {
  const w = n ? barWidth(n, max) : 4;
  const bg = n ? color : '#d6d3d1';
  return `<div class="pt-barline"><b>${es(label)}</b>`
    + `<span class="pt-bar" style="width:${w}px;background:${bg}"></span>`
    + `<span class="pt-barn">${n}</span>`
    + (note ? hand(note, 15) : '')
    + '</div>';
}


/* ── 홈 ───────────────────────────────────────────────── */

function homeMeValues(app) {
  const st = app.state.me || {};
  const dr = app.ui.draft || {};
  return {
    name: dr.name ?? st.name ?? '',
    birth: normBirth(dr.birth ?? st.birth ?? ''),
    time: dr.time ?? (st.time || ''),
    gender: dr.gender ?? st.gender ?? '',
    cal: dr.cal ?? (st.cal === 'lunar' ? 'lunar' : 'solar'),
    leap: dr.cal ? Boolean(dr.leap) : Boolean(st.leap),
  };
}

/** '1987.06.17' · '19870617' · '1987-06-17' → '1987-06-17' (초안 값이 패널을 옮겨도 살아남게) */
function normBirth(v) {
  const s = String(v || '');
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const digits = s.replace(/\D/g, '');
  return digits.length === 8 ? `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}` : s;
}

function homePartnerValues(app) {
  const id = app.state.lastPair?.bId;
  const saved = (id && app.state.people.find((p) => p.id === id)) || app.state.people[app.state.people.length - 1] || {};
  const dr = app.ui.draftPartner || {};
  return {
    name: dr.name ?? saved.name ?? '',
    birth: normBirth(dr.birth ?? saved.birth ?? ''),
    time: dr.time ?? (saved.time || ''),
    gender: dr.gender ?? saved.gender ?? '',
    relation: dr.relation ?? saved.relation ?? '친구',
    cal: dr.cal ?? (saved.cal === 'lunar' ? 'lunar' : 'solar'),
    leap: dr.cal ? Boolean(dr.leap) : Boolean(saved.leap),
  };
}

const birthText = (iso) => {
  const s = String(iso || '');
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[1]}.${m[2]}.${m[3]}` : '';
};

/** 홈 한 사람 카드 — 종이 위에 이름·생년월일·시간을 손으로 적는 자리 */
function homePersonCard({ prefix, who, kicker, person = {}, withRelation = false, meSync = false, tilt = 'l3', bg = '', note = '' }) {
  const cal = person.cal === 'lunar' ? 'lunar' : 'solar';
  const hs = (k) => (meSync ? ` data-hs="me.${k}"` : ` data-hs="partner.${k}"`);
  const tapeStyle = who === 'you' ? 'right:14px;top:-15px;transform:rotate(4deg)' : 'left:14px;top:-15px;transform:rotate(-5deg)';
  return card(
    `${tape(tapeStyle)}
    <div class="pt-lab">${es(kicker)} ${meSync && person.birth ? hand('지난번 정보 채워뒀어요', 15) : ''}</div>
    <div class="pt-frow">
      <label class="pt-f"><span class="pt-fk">이름 <span class="pt-fopt">선택 · 16자까지</span></span>
        <input class="pt-in" type="text" id="${prefix}-name" value="${d.esc(person.name || '')}" placeholder="이름" maxlength="16" autocomplete="off" aria-label="이름 또는 별명 (선택, 16자까지)"${hs('name')}/>
      </label>
      <span class="pt-seg" data-seg="${prefix}-cal">
        <button type="button" class="pt-chip${cal === 'solar' ? ' on' : ''}" data-act="cal" data-target="${prefix}" data-value="solar" aria-pressed="${cal === 'solar' ? 'true' : 'false'}">양력</button>
        <button type="button" class="pt-chip${cal === 'lunar' ? ' on' : ''}" data-act="cal" data-target="${prefix}" data-value="lunar" aria-pressed="${cal === 'lunar' ? 'true' : 'false'}">음력</button>
      </span>
    </div>
    <div class="pt-frow" data-birth-field="${prefix}">
      <label class="pt-f"><span class="pt-fk" data-cal-label>${cal === 'lunar' ? '음력 생년월일' : '생년월일'}</span>
        <input class="pt-in" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-birth" value="${d.esc(birthText(person.birth) || '')}" placeholder="1992.05.14" maxlength="10" aria-label="생년월일 (예: 1992.05.14)"${hs('birth')}/>
      </label>
      <span class="pt-seg" data-leap-seg="${prefix}" ${cal === 'lunar' ? '' : 'hidden'}>
        <button type="button" class="pt-chip${person.leap ? '' : ' on'}" data-act="leap" data-target="${prefix}" data-value="0" aria-pressed="${person.leap ? 'false' : 'true'}">평달</button>
        <button type="button" class="pt-chip${person.leap ? ' on' : ''}" data-act="leap" data-target="${prefix}" data-value="1" aria-pressed="${person.leap ? 'true' : 'false'}">윤달</button>
      </span>
    </div>
    <div class="pt-frow">
      <label class="pt-f"><span class="pt-fk">출생시간</span>
        <input class="pt-in" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-time" value="${d.esc(person.time || '')}" placeholder="모르면 비움" maxlength="5" aria-label="출생시간 (모르면 비워 두세요)"${hs('time')}/>
      </label>
      <span class="pt-seg" data-seg="${prefix}">
        <button type="button" class="pt-chip${person.gender === 'F' ? ' on' : ''}" data-act="gender" data-target="${prefix}" data-value="F" aria-pressed="${person.gender === 'F' ? 'true' : 'false'}">여성</button>
        <button type="button" class="pt-chip${person.gender === 'M' ? ' on' : ''}" data-act="gender" data-target="${prefix}" data-value="M" aria-pressed="${person.gender === 'M' ? 'true' : 'false'}">남성</button>
      </span>
    </div>
    ${withRelation ? `<div class="pt-frow pt-relrow"><span class="pt-fk">관계 <span class="pt-fopt">필수</span></span>
      <span class="pt-seg" data-rel-seg="${prefix}">
        ${RELATIONS.map((r) => `<button type="button" class="pt-chip${person.relation === r ? ' on' : ''}" data-act="relation" data-target="${prefix}" data-value="${r}" aria-pressed="${person.relation === r ? 'true' : 'false'}">${r}</button>`).join('')}
      </span>
      ${person.relation ? '' : hand('관계 골라 주세요', 16)}
      <input type="hidden" id="${prefix}-relation" value="${d.esc(person.relation || '')}"/>
    </div>` : ''}
    <input type="hidden" id="${prefix}-cal" value="${cal}"/>
    <input type="hidden" id="${prefix}-leap" value="${person.leap ? '1' : '0'}"/>
    <input type="hidden" id="${prefix}-gender" value="${d.esc(person.gender || '')}"/>
    <p class="pt-note hidden" id="${prefix}-cal-note" data-cal-note></p>`,
    { tilt, style: bg ? `background:${bg}` : '' },
  );
}

/** 홈 — 큰 케미 로고 · 두 갈래 토글 · 나/상대 종이 카드 */
/** 저장된 사람 한 장 — 이름·생일·시간을 종이에 적어 두고 '수정' 칩만 남긴다 */
function savedPersonCard({ who, kicker, name, birth, time, gender, cal, relation, id, tilt, bg, note }) {
  const meta = [gender === 'M' ? '남성' : '여성', cal === 'lunar' ? '음력' : '양력'].filter(Boolean).join(' · ');
  const tapeStyle = who === 'you' ? 'right:14px;top:-15px;transform:rotate(4deg)' : 'left:14px;top:-15px;transform:rotate(-5deg)';
  return card(`${tape(tapeStyle)}
    <div class="pt-lab">${es(kicker)} ${note ? hand(note, 15) : ''}</div>
    <div class="pt-frow pt-namerow" style="align-items:center">
      <span class="pt-pname">${es(name)}</span>
      <span class="pt-sub pt-pmeta" style="margin:0">${es(meta)}</span>
      ${who === 'me'
    ? '<button type="button" class="pt-chip" data-act="open-edit-me">수정</button>'
    : `<button type="button" class="pt-chip" data-act="open-edit-person" data-id="${d.esc(id || '')}">수정</button>`}
    </div>
    <div class="pt-sub pt-birthline">${es(birth || '')}${time ? ` · ${es(time)}` : ' · 시간 모름'}</div>
    ${relation ? `<div class="pt-tags" data-rel-save="${d.esc(id || '')}">
      ${RELATIONS.map((r) => `<button type="button" class="pt-chip${relation === r ? ' on' : ''}" data-act="rel-save" data-id="${d.esc(id || '')}" data-rel="${r}" aria-pressed="${relation === r ? 'true' : 'false'}">${r}</button>`).join('')}
    </div>` : ''}`,
  { tilt, style: bg ? `background:${bg}` : '' });
}

/** 홈 미리보기 — 계산값이 없을 때는 안내 문구, 있을 때는 실제 엔진 계산값 */
export function homePreviewInner(kind, info) {
  if (kind === 'me') {
    if (!info) {
      return `<div class="pt-pv-k">☀️ 오늘의 한 줄 미리보기</div>
        <div class="pt-pv-t">생일을 넣으면 오늘 점수와 한 줄을 바로 미리 보여드려요.</div>`;
    }
    return `<div class="pt-pv-k">☀️ 오늘의 한 줄 미리보기 · ${es(String(info.score))}점</div>
      <div class="pt-pv-t">“${es(info.line || '')}”</div>
      <button type="button" class="pt-pv-link" data-act="home-panel" data-panel="chemi">친구나 연인과 케미도 바로 맞춰볼까요? →</button>`;
  }
  if (!info) {
    return `<div class="pt-pv-k">💞 오늘의 케미 미리보기</div>
      <div class="pt-pv-t">두 사람 생일을 넣으면 오늘 케미 점수와 한 줄을 미리 보여드려요.</div>`;
  }
  return `<div class="pt-pv-k">💞 ${es(info.title || '')} · 오늘 케미 ${es(String(info.score))}점</div>
    <div class="pt-pv-t">“${es(info.line || '')}”</div>`;
}

/** 결과 화면 큰 공유 CTA — 포스터 PNG 저장 · 초대 링크 · 카톡·인스타용 카드 */
function shareCta(kind) {
  const isMe = kind === 'me';
  return `<div class="pt-share ${isMe ? 'me' : 'chemi'}" data-share="${kind}">
    <button type="button" class="pt-share-hero" data-act="share-image" data-kind="${kind}">📸 결과 이미지 저장하고 공유하기</button>
    <div class="pt-share-sub">
      <button type="button" class="pt-share-subbtn" data-act="open-invite">🔗 초대 링크 보내기</button>
      ${isMe
    ? '<button type="button" class="pt-share-subbtn" data-act="open-self-share">🖼 전체 이미지 미리보기</button>'
    : '<button type="button" class="pt-share-subbtn" data-act="open-share">🖼 전체 이미지 미리보기</button>'}
    </div>
  </div>`;
}

/** 홈 — 두 갈래 모드 필 · 안심 배너 · 나/상대 종이 카드 · 오늘 미리보기 */
export function renderHome(app) {
  const me = homeMeValues(app);
  const partner = homePartnerValues(app);
  const panel = app.ui.homePanel === 'me' ? 'me' : 'chemi';
  const isMe = panel === 'me';
  const meSaved = Boolean(app.state.me?.birth);
  const partnerId = app.state.lastPair?.bId || '';
  const partnerSaved = Boolean(partnerId && app.state.people.find((p) => p.id === partnerId)?.birth);
  const now = app.todayDate || new Date();
  const meName = app.state.me?.name || '나';

  /* 내 사주 패널 — 저장돼 있으면 요약 카드 + 열어보기, 처음이면 입력 카드 */
  const meBlock = meSaved
    ? `${savedPersonCard({ who: 'me', kicker: '나 · ME', name: meName, birth: birthText(app.state.me.birth), time: app.state.me.time, gender: app.state.me.gender, cal: app.state.me.cal, tilt: 'l3', note: '지난번 정보 채워뒀어요' })}
      <button type="button" class="pt-btn" data-act="go-me">내 사주 열어보기</button>
      <div class="pt-preview" id="home-pv-me" aria-live="polite">${homePreviewInner('me', null)}</div>
      <p class="pt-note">바꾸면 오늘 운세부터 다시 계산돼요</p>`
    : `<form id="form-home-me" autocomplete="off">
      ${homePersonCard({ prefix: 'hm', who: 'me', kicker: '나 · ME', person: me, meSync: true, tilt: 'l3' })}
      <button type="submit" class="pt-btn">내 사주 열어보기</button>
      <div class="pt-preview" id="home-pv-me" aria-live="polite">${homePreviewInner('me', null)}</div>
    </form>`;

  /* 케미 패널 — 나와 상대는 위아래가 아니라 왼쪽·오른쪽 두 열로 나란히 놓는다 */
  const pairBlock = (meSaved && partnerSaved)
    ? `<div class="pt-hcols">
        ${savedPersonCard({ who: 'me', kicker: '나 · ME', name: meName, birth: birthText(app.state.me.birth), time: app.state.me.time, gender: app.state.me.gender, cal: app.state.me.cal, tilt: 'l3' })}
        ${savedPersonCard({ who: 'you', kicker: '상대 · YOU', name: partner.name, birth: birthText(partner.birth), time: partner.time, gender: partner.gender, cal: partner.cal, relation: partner.relation, id: partnerId, tilt: 'r3', bg: 'var(--pt-earth-bg)' })}
      </div>
      <button type="button" class="pt-btn" data-act="go-chemi">우리 케미 열어보기</button>
      <div class="pt-preview" id="home-pv-chemi" aria-live="polite">${homePreviewInner('chemi', null)}</div>
      ${app.people.length ? `<div class="pt-handcenter">${hand('상대를 바꾸려면 사람 카드를 눌러요', 15)}</div>` : ''}`
    : `<form id="form-home-chemi" autocomplete="off">
      <div class="pt-hcols">
        ${meSaved ? savedPersonCard({ who: 'me', kicker: '나 · ME', name: meName, birth: birthText(app.state.me.birth), time: app.state.me.time, gender: app.state.me.gender, cal: app.state.me.cal, tilt: 'l3' })
    : homePersonCard({ prefix: 'hc', who: 'me', kicker: '나 · ME', person: me, meSync: true, tilt: 'l3' })}
        ${homePersonCard({ prefix: 'hp', who: 'you', kicker: '상대 · YOU', person: partner, withRelation: true, tilt: 'r3', bg: 'var(--pt-earth-bg)' })}
      </div>
      <button type="submit" class="pt-btn">우리 케미 열어보기</button>
      <div class="pt-preview" id="home-pv-chemi" aria-live="polite">${homePreviewInner('chemi', null)}</div>
      <div class="pt-handcenter">${hand(app.people.length ? '시간을 넣으면 네 번째 기둥까지!' : '상대 생일을 넣으면 케미가 바로 열려요', 15)}</div>
    </form>`;

  return `<div class="pt-view on" id="pt-v-home">
  <div class="pt-home pt-grain" data-mode="${panel}">
    <div class="pt-top"><span class="pt-logo-text">SAJU-CHEMI</span><span class="pt-date">${now.getFullYear()}.${pad2(now.getMonth() + 1)}</span></div>
    <div class="pt-hero">
      <div class="pt-hero-h">${isMe ? '생일 하나로,<br>내 사주 전부.' : '둘의 생일로,<br>우리 사이 전부.'}</div>
      <div class="pt-sub pt-hero-sub">${isMe ? '가입 없이 오늘 운세부터 타고난 결까지 바로 열려요.' : '친구·동료·연인, 두 사람 결이 어디서 통하는지 바로 봐요.'}</div>
    </div>
    <div class="pt-modes" role="tablist" aria-label="입력 갈래">
      <button type="button" role="tab" class="pt-chip pt-mode ${isMe ? 'on on-me' : 'off'}" data-act="home-panel" data-panel="me" aria-selected="${isMe}">👤 내 사주 보기</button>
      <button type="button" role="tab" class="pt-chip pt-mode ${isMe ? 'off' : 'on on-chemi'}" data-act="home-panel" data-panel="chemi" aria-selected="${!isMe}">💞 케미 보기</button>
    </div>
    <div class="pt-privacy">🔒 가입 없이 이 기기에만 안전하게 저장돼요</div>
    <section class="pt-hpanel" data-hpanel="me" ${isMe ? '' : 'hidden'}>${meBlock}</section>
    <section class="pt-hpanel" data-hpanel="chemi" ${isMe ? 'hidden' : ''}>${pairBlock}</section>
    <nav class="pt-seo-links" aria-label="사주 가이드">
      <span class="pt-seo-k">사주 가이드</span>
      <a href="./today/">오늘의 사주 운세</a>
      <a href="./couple/">커플 사주 궁합</a>
      <a href="./work/">직장 동료 케미</a>
      <a href="./friend/">친구 케미</a>
    </nav>
  </div>
  </div>`;
}

/* ── 초대장 (링크로 들어온 화면) ─────────────────────────── */

export function renderInvitePaper(app) {
  const inv = app.invite;
  const done = app.invitePair;
  const now = app.todayDate || new Date();
  const head = `<div class="pt-top"><span class="pt-logo-text">SAJU-CHEMI</span><span class="pt-date">${now.getFullYear()}.${pad2(now.getMonth() + 1)} · 초대장</span></div>`;

  if (done) {
    const { pair } = done;
    return `<div class="pt-phone"><div class="pt-view on" id="pt-v-invite">
      <div class="pt-home pt-grain">
        ${head}
        <div class="pt-hero">
          <div class="pt-center-h">${es(pair.nickname)}</div>
          <div class="pt-sub pt-hero-sub">${es(pair.a.name)} × ${es(pair.b.name)} · ${pair.score}점 · ${es(pair.band.label)}</div>
          <div class="pt-handcenter">${hand('이제 우리 사이, 저장해 둘까요?', 17)}</div>
        </div>
        ${card(`${tape('left:50%;top:-11px;transform:translateX(-50%) rotate(-3deg)')}
          ${lab('SAJU-CHEMI · 케미')}
          <div class="pt-big pt-big-2">${es(pair.a.name)} × ${es(pair.b.name)}</div>
          <div class="pt-poster-score">${pair.score}점</div>
          <div class="pt-big">${es(pair.band.label)}</div>
          <div class="pt-sub" style="padding-right:64px">${es(clip(pair.band.line, 44))}</div>
          ${pair.score >= 80 ? stamp('케미 인증', 'right:14px;bottom:14px;font-size:12px') : ''}`,
    { tilt: 'l2', style: 'background:var(--pt-wood-bg)' })}
        <button type="button" class="pt-btn" data-act="invite-save">케미 목록에 저장하고 전체 보기</button>
        <button type="button" class="pt-btn-sub" data-act="invite-restart">다른 사람으로 다시 보기</button>
        <div class="pt-handcenter">${hand('저장하면 이 기기 목록에 남아요', 15)}</div>
      </div>
      </div></div>`;
  }

  return `<div class="pt-phone"><div class="pt-view on" id="pt-v-invite">
    <div class="pt-home pt-grain">
      ${head}
      <div class="pt-hero">
        <div class="pt-logo-wrap" style="animation:none">
          <div class="pt-logo-box" style="background:var(--pt-earth-bg)">
            <div class="pt-logo-word">초대</div>
            <div class="pt-logo-hand">케미 한 장</div>
          </div>
          <span class="pt-sticker" style="right:-18px;bottom:-8px;transform:rotate(7deg);background:#fef9c3">생일만</span>
        </div>
        <div class="pt-hero-h">${inv.n ? `${es(inv.n)}님이<br>케미 초대장을 보냈어요` : '친구가<br>케미 초대장을 보냈어요'}</div>
        <div class="pt-sub pt-hero-sub">내 생일만 넣으면 케미가 바로 나와요. 시간은 몰라도 돼요.</div>
      </div>
      <form id="form-invite" autocomplete="off">
        ${homePersonCard({ prefix: 'iv', who: 'me', kicker: '내 정보', person: {}, tilt: 'l3' })}
        <button type="submit" class="pt-btn">케미 열기</button>
        <div class="pt-handcenter">${hand('재미로 보는 콘텐츠예요 · 내 정보는 이 기기에만', 14)}</div>
      </form>
    </div>
    </div></div>`;
}

/* ── 내 사주 ──────────────────────────────────────────── */

function meTodayPage(app) {
  const h = app.todayHub;
  const f = app.todayFortune;
  const el = app.today?.stemElement || app.sajuDetail.dayElement || '수';
  const pts = f?.points || [];
  const lucky = f?.lucky || {};
  const checks = (h.chapters.find((c) => c.key === 'night')?.items || [])
    .find((i) => i.key === 'checks')?.checks || [];
  const dec = h.summary.decision || {};

  const ptLine = (p) => `<div class="pt-rowline"><b>${es(p.k)}</b><span>${clip(p.v, 40)}</span></div>`;

  return `<section class="pt-pg pt-grain" data-page="1" data-label="오늘">
    ${topRow('오늘', dateSide(`${app.todayDate.getMonth() + 1}.${app.todayDate.getDate()} ${WEEK[app.todayDate.getDay()]}요일 · ${h.iljinLabel}`))}
    <div class="pt-grid2 pt-grow">
      ${card(`${tape('left:16px;top:-11px;transform:rotate(-6deg)')}
        ${lab(`오늘의 기운 · ${elLab(el)}의 날`, EL_INK[el] || '')}
        <div class="pt-score">${h.score}<span>점</span></div>
        <div class="pt-big">${es(clip(h.summary.line, 34))}</div>
        <div class="pt-tags"><span class="pt-chip">${es(h.tierWord)}</span><span class="pt-chip">${decMark(dec.code)} ${es(dec.label)}</span></div>
        <div class="pt-hand-corner pt-hand-left">${hand(clip(h.amulet, 16), 17)}</div>`,
    { tilt: 'l2', cls: 'pt-tall', tap: 'today-energy', tapLabel: '자세히', style: `background:${EL_BG[el] || 'var(--pt-water-bg)'}` })}
      ${card(`${lab('행운 3종', 'var(--pt-earth)')}
        <div class="pt-rows">
          <div class="pt-rowline"><b>색</b><span>${es(lucky.color || '')}</span></div>
          <div class="pt-rowline"><b>방향</b><span>${es(lucky.direction || '')}</span></div>
          <div class="pt-rowline"><b>자리</b><span>${clip(lucky.place, 34)}</span></div>
          <div class="pt-rowline"><b>시간</b><span>${es(h.golden || '')}</span></div>
        </div>
        <div class="pt-tags">${chip('오늘 몸', 'detail', 'data-key="today-body"')}</div>`,
    { tilt: 'l2', cls: 'pt-tall', tap: 'today-lucky', tapLabel: '여기로!', style: 'background:var(--pt-earth-bg)' })}
    </div>
    ${shareCta('me')}
    ${card(`${lab('분야별 운세')}<div class="pt-rows">${pts.map(ptLine).join('')}</div>`,
    { cls: 'pt-slim', tap: 'today-areas', tapLabel: '분야별로 더 보기' })}
    <div class="pt-grid2 pt-quad">
      ${card(`${lab('조심할 것', '#b91c1c')}<div class="pt-mini-body">${clip(h.summary.mistake, 44)}</div>
        ${stamp('주의', 'right:8px;bottom:8px;font-size:10px;border-width:2px')}`,
    { cls: 'pt-third', tap: 'today-caution', tapAt: 'l', tapLabel: '왜 조심?', style: 'background:var(--pt-fire-bg)' })}
      ${card(`${lab('챙길 것')}<div class="pt-checks">${checks.map((c) => `<button type="button" class="pt-check${app.checks?.[c.id] ? ' on' : ''}" data-act="check-item" data-check="${c.id}">${es(c.text)}</button>`).join('')}</div>
        ${sticker('할 일', 'right:8px;top:-11px;transform:rotate(6deg);background:#fef9c3')}`,
    { tilt: 'r2', cls: 'pt-third', style: 'background:var(--pt-wood-bg)' })}
    </div>
  </section>`;
}

function meIljuPage(app) {
  const sd = app.sajuDetail;
  const r = app.self;
  const day = sd.pillars.find((p) => p.isDay) || {};
  const order = ['hour', 'day', 'month', 'year'];
  const byKey = Object.fromEntries(sd.pillars.map((p) => [p.key, p]));
  const stemImg = STEM_IMAGE[day.stem] || {};
  const tags = [`${sd.strong.label} 기운`, `${sd.weak.label} 부족`, sd.geukguk.name];

  const cells = order.map((k) => {
    const p = byKey[k];
    if (!p) {
      return `<button type="button" class="pt-pil is-empty" data-act="pillar-sheet" data-key="${k}">
        <span class="pt-pil-k">${k === 'hour' ? '시주' : ''}</span><b>?</b><span class="pt-pil-g">시간 모름</span></button>`;
    }
    return `<button type="button" class="pt-pil${p.isDay ? ' is-day' : ''}" data-act="pillar-sheet" data-key="${k}">
      <span class="pt-pil-k">${es(p.label)}</span><b>${es(p.stemHanja)}${es(p.branchHanja)}</b>
      <span class="pt-pil-g">${es(p.stem)}${es(p.branch)} · ${es(p.stemGod)}</span></button>`;
  }).join('');

  return `<section class="pt-pg pt-grain" data-page="2" data-label="내 일주">
    ${topRow('내 일주', handSide(r.character.nickname, 20))}
    <div class="pt-grid2 pt-grow">
      ${card(`${tape('right:18px;top:-11px;transform:rotate(5deg)')}
        ${lab('일주')}
        <div class="pt-hanja">${es(day.stemHanja)}${es(day.branchHanja)}</div>
        <div class="pt-big">${es(day.stem)}${es(day.branch)}일주</div>
        <div class="pt-sub">${es(sd.dayPoint)}</div>
        <div class="pt-tags">${tags.map((t) => `<span class="pt-chip">#${es(t)}</span>`).join('')}</div>
        <div class="pt-hand-corner">${hand(clip(sd.geukguk.plain, 14), 15)}</div>`,
    { tilt: 'l2', cls: 'pt-tall', tap: 'me-ilju', tapAt: 'l', tapLabel: '일주 풀이', style: 'background:var(--pt-wood-bg)' })}
      <div class="pt-col">
        ${card(`${lab('일간')}<div class="pt-big">${es(day.stem)} ${es(day.stemHanja)}</div>
          <div class="pt-sub">${es(elLab(day.stemElement))} · ${es(stemImg.image || '')}</div>`, { tilt: 'r2', cls: 'pt-half', tap: 'me-daystem', tapLabel: '일간 자세히' })}
        ${card(`${lab('별명', 'var(--pt-earth)')}<div class="pt-big">${es(r.character.nickname)}</div>
          <div class="pt-sub">${es(clip(r.character.tag, 18))}</div>`, { tilt: 'l2', cls: 'pt-half', tap: 'me-nickname', tapLabel: '왜 이 별명?', style: 'background:var(--pt-earth-bg)' })}
      </div>
    </div>
    ${card(`${lab(`사주 여덟 글자 ${sd.hasHour ? '' : '· 시주 비어 있음'}`)}${hand('누르면 기둥 풀이', 15)}
      <div class="pt-pils">${cells}</div>`,
    { cls: 'pt-slim' })}
  </section>`;
}

function meElementPage(app) {
  const sd = app.sajuDetail;
  const max = Math.max(1, ...sd.bars.map((b) => b.n));
  const bars = sd.bars.map((b) => {
    /* 같은 개수면 같은 말 — 목 2에만 '넘침'이 붙는 일이 없게 개수로만 가른다 */
    const over = (sd.overflowing || []).includes(b.e);
    const empty = (sd.emptyEls || []).includes(b.e) && b.n <= 1;
    const note = empty ? '비어 있어요' : (over ? '넘치는 기운!' : '');
    return barLine(b.label, b.n, EL_LINE[b.e], max, note);
  }).join('');
  const fit = String(sd.geukguk.fit || '').split(' · ').filter(Boolean);

  return `<section class="pt-pg pt-grain" data-page="3" data-label="오행과 성향">
    ${topRow('오행과 성향', handSide(sd.strength.score != null ? `균형 ${sd.strength.score}점` : sd.strength.plain, 19))}
    ${card(`${lab('오행 분포')}<div class="pt-bars">${bars}</div>
      <div class="pt-tags">${chip('사주 근거', 'open-why', 'data-why="me-4"')}</div>`, { cls: 'pt-slim', tap: 'me-element', tapLabel: '오행 자세히' })}
    <div class="pt-grid2 pt-quad pt-grow">
      ${card(`${lab('성격 · 강점')}<div class="pt-mini-body">${es(clip(sd.strong.text, 44))}</div>`,
    { tilt: 'l2', cls: 'pt-third', tap: 'me-strong', style: 'background:var(--pt-wood-bg)' })}
      ${card(`${lab('약점 · 조심', '#b91c1c')}<div class="pt-mini-body">${es(`${sd.weak.label}이 비면 — ${clip(sd.weak.text, 40)}`)}</div>`,
    { tilt: 'r2', cls: 'pt-third', tap: 'me-weak', style: 'background:var(--pt-fire-bg)' })}
      ${card(`${lab('잘 맞는 일', 'var(--pt-earth)')}<div class="pt-mini-body">${es(clip(fit[0] || sd.geukguk.plain, 26))}</div>`,
    { cls: 'pt-third', tap: 'me-fit', style: 'background:var(--pt-earth-bg)' })}
      ${card(`${lab('채울 기운', '#1d4ed8')}<div class="pt-mini-body">${es(sd.yongsin.label)}<br>${es(clip((sd.yongsin.how || [])[0] || '', 24))}</div>`,
    { tilt: 'l2', cls: 'pt-third', tap: 'me-fill', style: 'background:var(--pt-water-bg)' })}
    </div>
  </section>`;
}

function meDaeunPage(app) {
  const sd = app.sajuDetail;
  const cur = sd.daeun.current;
  const list = sd.daeun.list || [];
  const year = sd.year || {};
  const chips = list.slice(0, 8).map((x) => {
    const on = cur && x.startAge === cur.startAge;
    return `<span class="pt-chip${on ? ' on' : ''}">${x.startAge}~${x.endAge} ${es(x.ganzhi || '')}</span>`;
  }).join('');

  return `<section class="pt-pg pt-grain" data-page="4" data-label="대운과 올해">
    ${topRow('대운과 올해', handSide(cur ? '지금 여기!' : '올해부터', 19))}
    ${card(`${tape('left:18px;top:-11px;transform:rotate(-4deg)')}
      ${lab(cur ? `현재 대운 · ${cur.startAge}~${cur.endAge}세` : '대운')}
      <div class="pt-hanja pt-hanja-sm">${es(cur ? (cur.ganzhi || '') : '–')}</div>
      <div class="pt-big">${es(cur ? `${cur.stemGod} 대운` : '시간을 넣으면 대운이 열려요')}</div>
      <div class="pt-sub">${es(cur ? clip(cur.tip || sd.strength.desc, 52) : sd.strength.desc)}</div>
      ${sticker('지금!', 'right:12px;top:-12px;transform:rotate(7deg);background:#fef9c3')}`,
    { tilt: 'l3', cls: 'pt-slim', tap: 'me-daeun', tapLabel: '10년 대운 자세히', style: 'background:var(--pt-wood-bg)' })}
    ${card(`${lab('대운 흐름')}<div class="pt-tags">${chips}</div>
      <div>${chip('사주 근거', 'open-why', 'data-why="me-7"')}</div>`, { cls: 'pt-slim', tap: 'me-daeun', tapLabel: '대운 타임라인' })}
    ${card(`${lab(`올해 흐름 · ${year.label || ''}`, 'var(--pt-earth)')}
      <div class="pt-big">${es(clip(year.head, 24))}</div>
      <div class="pt-sub">${es(clip(year.body, 60))}</div>
      <div class="pt-tags"><span class="pt-chip">${es(year.pillar || '')} ${es(year.stemGod || '')}</span>
        <span class="pt-chip">이달 ${es(sd.month?.pillar || '')} ${es(sd.month?.stemGod || '')}</span></div>`,
    { tilt: 'r3', cls: 'pt-slim', tap: 'me-year', tapLabel: '올해·이달 흐름 자세히', style: 'background:var(--pt-earth-bg)' })}
  </section>`;
}

/** 고른 날 하루 — 달력에서 날짜를 누르면 이 카드가 갈아끼워진다 */
export function paperDayInner(sel) {
  if (!sel) return `${lab('고른 날')}<div class="pt-big">날짜를 눌러 보세요</div>`;
  const tapHint = '<span class="pt-tap">이 날 자세히</span>';
  const red = sel.level === 'bad' || sel.level === 'caution';
  return `${lab(`${sel.month}월 ${sel.day}일 · ${sel.iljinLabel}`, red ? '#b91c1c' : 'var(--pt-earth)')}
    <div class="pt-dayrow"><b>${sel.score}</b><span>점</span><i>${es(sel.levelWord)}</i></div>
    <div class="pt-sub">${es(clip(sel.line, 46))}</div>
    <div class="pt-tags"><span class="pt-chip">${decMark(sel.decision.code)} ${es(sel.decision.label)}</span>
      <span class="pt-chip">${es(sel.levelWord)}</span></div>${tapHint}`;
}

function calGrid(app, cal, sel) {
  const head = WEEK.map((w) => `<div class="pt-calw">${w}</div>`).join('');
  const cells = (cal.rows || []).flat().map((c) => {
    if (c.blank) return '<div class="pt-calc"></div>';
    const on = sel && c.date === sel.date;
    const tone = c.level === 'good' ? 'good' : (c.level === 'bad' || c.level === 'caution') ? 'care' : '';
    /* 색만으로 가르지 않고 모양(○·△··)으로도 읽히게 — 색약 사용자도 구분된다 */
    const mark = tone === 'good' ? '<i class="pt-mark good" aria-hidden="true">○</i>'
      : tone === 'care' ? '<i class="pt-mark care" aria-hidden="true">△</i>'
        : '<i class="pt-mark none" aria-hidden="true">·</i>';
    const label = `${c.day}일${c.isToday ? ' 오늘' : ''}${c.level === 'good' ? ' 좋은 날' : (c.level === 'bad' || c.level === 'caution') ? ' 조심할 날' : ''}${on ? ' · 고른 날' : ''}`;
    return `<button type="button" class="pt-calc vcal-cell${on ? ' sel' : ''}${c.isToday ? ' today' : ''}" data-act="day" data-date="${c.date}" aria-label="${label}" aria-pressed="${on ? 'true' : 'false'}">`
      + `<span>${c.day}</span>${mark}</button>`;
  }).join('');
  return `<div class="pt-cal">${head}${cells}</div>`;
}

function meCalendarPage(app) {
  const cal = app.calendar;
  const sel = app.calendarDay;
  const me = app.state.me || {};
  const goodDays = (cal?.rows || []).flat().filter((c) => c.date && c.level === 'good').map((c) => c.day);
  const busy = cal?.rows?.flat().filter((c) => c.date && (c.level === 'bad' || c.level === 'caution')).length || 0;

  return `<section class="pt-pg pt-grain" data-page="5" data-label="운세 달력">
    ${topRow('운세 달력', dateSide(`${cal ? cal.label : ''} · 12달 보기`))}
    ${card(`${lab('이달 달력')}
      <div class="pt-calnav">
        <button type="button" class="pt-mini" data-act="month-prev" aria-label="이전 달">${arrowSvg('l')}</button>
        <button type="button" class="pt-mini" data-act="month-next" aria-label="다음 달">${arrowSvg('r')}</button>
        <button type="button" class="pt-mini pt-mini-wide" data-act="year-sheet">12달</button>
        <button type="button" class="pt-mini pt-mini-wide" data-act="today-jump" aria-label="이번 달 오늘로 돌아가기">오늘로</button>
        <span class="pt-legend"><i class="pt-mark good" aria-hidden="true">○</i> 좋은 날 <i class="pt-mark care" aria-hidden="true">△</i> 조심 <i class="pt-ring" aria-hidden="true"></i> 오늘</span>
      </div>
      ${cal ? calGrid(app, cal, sel) : '<p class="pt-sub">생일을 넣으면 하루하루 흐름이 열려요.</p>'}
      <div class="pt-daycard" id="cal-day" data-paper="1" data-act="detail" data-key="cal-day" role="button" tabindex="0">${paperDayInner(sel)}</div>`,
    { cls: 'pt-calcard' })}
    <div class="pt-grid2 pt-quad">
      ${card(`${lab('이달의 좋은 날', 'var(--pt-earth)')}
        <div class="pt-mini-body pt-days">${goodDays.length ? `${es(goodDays.slice(0, 10).join('·'))}일${goodDays.length > 10 ? `<br>외 ${goodDays.length - 10}일` : ''}` : '이번 달은 눈에 띄게 좋은 날이 적어요'}</div>
        <div class="pt-sub">좋은 날 ${goodDays.length}개 · 조심할 날 ${busy}개</div>`, { tilt: 'l3', cls: 'pt-third', tap: 'cal-month', tapLabel: '이달 흐름', style: 'background:var(--pt-earth-bg)' })}
      ${card(`${lab('내 정보')}
        <div class="pt-mini-body">${es(me.name || '나')} · ${es(birthText(me.birth) || '')} · ${es(me.time || '시간 모름')}<br>${me.gender === 'M' ? '남성' : '여성'} · ${me.cal === 'lunar' ? '음력' : '양력'}</div>
        <div class="pt-tags"><button type="button" class="pt-chip" data-act="dl-me">전체 이미지</button><button type="button" class="pt-chip" data-act="open-edit-me">정보 수정</button></div>`,
    { tilt: 'r2', cls: 'pt-third', tap: 'me-basic', style: '' })}
    </div>
  </section>`;
}

export function renderMe(app) {
  if (!app.me || !app.sajuDetail || !app.self || !app.todayHub) return renderHome(app);
  return `<div class="pt-view on" id="pt-v-me">
    <div class="pt-sc" data-sc="me">
      ${meTodayPage(app)}${meIljuPage(app)}${meElementPage(app)}${meDaeunPage(app)}${meCalendarPage(app)}
    </div>
  </div>`;
}

/* ── 케미 ─────────────────────────────────────────────── */

function personRow(app, p) {
  const score = app.scores?.[p.id]?.score;
  const rel = relationOf(p);
  return `<button type="button" class="pt-person" data-act="open-person" data-id="${p.id}">
    <span class="pt-ava" style="background:${EL_BG[p.dayElement] || 'var(--pt-water-bg)'}">${es(d.initials(p.name))}</span>
    <span class="pt-pinfo"><b>${es(p.name)}${p.preset ? ' <i class="pt-tagx">예시</i>' : ''}</b>
      <span class="pt-sub">${es(rel)} · ${es(d.birthLabel(p.raw))}</span></span>
    <span class="pt-pscore-wrap"><b class="pt-pscore">${score ?? '–'}</b><i class="pt-pscore-k">오늘</i></span>
  </button>`;
}

function chemiPeoplePage(app) {
  const all = app.people;
  const rel = app.ui.rel || 'all';
  const list = all.filter((p) => rel === 'all' || relationOf(p) === rel);
  const best = app.bestPartner;

  const heroGood = best && best.pair.todayScore >= 80;
  const hero = best ? card(`${tape('left:18px;top:-11px;transform:rotate(-5deg)')}
      ${lab('가장 잘 맞는 사람 · 오늘')}
      <div class="pt-hero-person" data-act="open-person" data-id="${best.person.id}" role="button" tabindex="0">
        <span class="pt-ava pt-ava-lg" style="background:${EL_BG[best.person.dayElement] || 'var(--pt-earth-bg)'}">${es(d.initials(best.person.name))}</span>
        <span class="pt-pinfo"><b>${es(best.person.name)}</b>
          <span class="pt-sub">${es(relationOf(best.person))} · ${es(d.birthLabel(best.person.raw))}</span>
          <span class="pt-sub">오늘 ${es(best.pair.todayBand?.label || '')} · 기본 궁합 ${best.pair.score}점</span></span>
        <b class="pt-pscore pt-pscore-lg">${best.pair.todayScore}</b>
      </div>
      ${heroGood ? stamp('케미 인증', 'right:12px;bottom:12px;font-size:11px;border-width:2px') : ''}
      <div class="pt-hero-note">${hand('눌러서 상세 보기', 16)}</div>`,
  { tilt: 'l2', cls: 'pt-hero-card', style: 'background:var(--pt-wood-bg)' }) : '';

  const filters = all.length >= 2 ? `<div class="pt-tags pt-filters">
      ${['all', ...RELATIONS].map((r) => `<button type="button" class="pt-chip${rel === r ? ' on' : ''}" data-act="rel" data-rel="${r}">${r === 'all' ? `전체 ${all.length}` : r}</button>`).join('')}
    </div>` : '';

  const sampleCard = all.length < 3 ? card(`${lab('예시로 먼저')}
      <div class="pt-mini-body">생일만 알면 돼요 · 눌러서 바로 케미 보기</div>
      <div class="pt-tags">${(SAMPLE_PEOPLE || []).slice(0, 3).map((x) => chip(`${x.name} · ${x.role}`, 'add-sample', `data-key="${x.key}"`)).join('')}</div>`,
  { tilt: 'r3', style: 'background:var(--pt-water-bg)' }) : '';

  const emptyCard = !all.length ? card(`${lab('첫 사람')}
      <div class="pt-big">생일만 알면 케미가 열려요</div>
      <div class="pt-sub">이름과 생일만 넣으면 오늘 둘 사이가 바로 나와요. 시간은 몰라도 돼요.</div>
      ${hand('예시로 먼저 볼까요?', 17)}`, { tilt: 'l2', style: 'background:var(--pt-earth-bg)' }) : '';

  return `<section class="pt-pg pt-grain" data-page="1" data-label="나의 케미">
    ${topRow('나의 케미', dateSide(all.length ? `함께한 사람들 · ${all.length}명` : '생일만 알면'))}
    ${hero}
    ${emptyCard}
    ${filters}
    ${sampleCard}
    <div class="pt-people">${list.map((p) => personRow(app, p)).join('')}
      <button type="button" class="pt-person pt-add" data-act="open-add">
        <span class="pt-ava" style="background:#fff">＋</span>
        <span class="pt-pinfo"><b>사람 추가</b><span class="pt-sub">생일만 알면 돼요</span></span>
      </button>
    </div>
    <div class="pt-btnrow" style="margin-top:0">
      <button type="button" class="pt-btn" data-act="open-invite">초대 링크로 받기</button>
    </div>
  </section>`;
}

function chemiEmptyPage(label, no) {
  return `<section class="pt-pg pt-grain" data-page="${no}" data-label="${label}">
    ${topRow(label, handSide('사람 먼저', 19))}
    ${card(`${lab('아직 사람이 없어요')}
      <div class="pt-big">생일 하나로<br>케미가 열려요</div>
      <div class="pt-sub">이름과 생일만 넣으면 두 사람 사이가 바로 나와요. 시간은 몰라도 돼요.</div>
      ${hand('첫 사람을 올려보세요', 18)}`, { tilt: 'l2', cls: 'pt-empty', style: 'background:var(--pt-earth-bg)' })}
    <div class="pt-btnrow">
      <button type="button" class="pt-btn" data-act="open-add">+ 사람 추가</button>
      <button type="button" class="pt-btn-sub" data-act="open-invite">초대 링크로 받기</button>
    </div>
  </section>`;
}

function chemiPairPages(app) {
  const v = pairView(app);
  const { pair, a, b, rel, meta, voice, point, fitPoint, fightPoint, together, action2, day, golden } = v;
  const today = day || { talk: {}, between: {}, state: {} };
  const topics = paperTopics(app);
  const idx = (app.ui.topicIdx || 0) % Math.max(1, topics.length);
  const tags = (pair.chips || []).slice(0, 3)
    .map((t) => String(t).replace(/^#/, '').replace(/^(일간|일지|중심|부족)_/, '').replace(/_/g, ' '));
  const maxA = Math.max(1, ...ELS.map((e) => a.elementCount?.[e] || 0));
  const maxB = Math.max(1, ...ELS.map((e) => b.elementCount?.[e] || 0));
  const maxBoth = Math.max(maxA, maxB, 1);
  const twoBars = ELS.map((e) => {
    const na = a.elementCount?.[e] || 0;
    const nb = b.elementCount?.[e] || 0;
    return `<div class="pt-barline pt-two"><b>${elLab(e)}</b><span class="pt-bk">나</span>
      <span class="pt-bar" style="width:${na ? Math.round(6 + (na / maxBoth) * 50) : 4}px;background:${na ? EL_LINE[e] : '#d6d3d1'}"></span>
      <span class="pt-barn">${na}</span><span class="pt-bsep">·</span><span class="pt-bk">${es(d.initials(b.name))}</span>
      <span class="pt-bar" style="width:${nb ? Math.round(6 + (nb / maxBoth) * 50) : 4}px;background:${nb ? EL_SOFT[e] : '#d6d3d1'}"></span>
      <span class="pt-barn">${nb}</span></div>`;
  }).join('');
  const fill = (v.origin?.fill || [])[0] || '';
  const fillShort = v.origin?.fillShort || (fill ? '서로 다른 자리를 채우는 사이예요' : '');

  /* 2장 — 우리 케미 */
  const p2 = `<section class="pt-pg pt-grain" data-page="2" data-label="우리 케미">
    ${topRow('우리 케미', dateSide(`나 × ${b.name}`))}
    <div class="pt-grid2 pt-grow">
      ${card(`${tape('right:18px;top:-11px;transform:rotate(5deg)')}
        ${lab(rel)}
        <div class="pt-big pt-big-2">${es(voice.nickname)}</div>
        <div class="pt-sub">나 ${es(a.dayStem)}${es(a.dayBranch)}<br>${es(b.name)} ${es(b.dayStem)}${es(b.dayBranch)}</div>
        <div class="pt-tags">${tags.map((t) => `<span class="pt-chip">#${es(t)}</span>`).join('')}</div>
        <div class="pt-hand-corner pt-hand-left pt-hand-clamp">${hand(String(pair.band.line).split('. ')[0], 16)}</div>`,
    { tilt: 'l2', cls: 'pt-tall', tap: 'chemi-us', tapLabel: '자세히', style: 'background:var(--pt-wood-bg)' })}
      <div class="pt-col">
        ${card(`${lab('기본 궁합')}<div class="pt-score pt-score-sm">${pair.score}</div>
          ${pair.score >= 80 ? stampRound('합격', 'right:12px;top:10px;width:46px;height:46px;font-size:12px') : ''}`,
    { tilt: 'r', cls: 'pt-half', tap: 'chemi-score', tapAt: 'l', tapLabel: '점수 구성', style: 'background:var(--pt-fluoro)' })}
        ${card(`${lab('등급')}<div class="pt-big">${es(pair.band.label)}</div>
          <div class="pt-sub">오늘은 ${pair.todayScore}점 · ${es(pair.todayBand?.label || '')}</div>
          ${sticker(`오늘 ${pair.todayScore}점`, 'right:6px;bottom:7px;transform:rotate(6deg);background:#fef9c3')}`,
    { tilt: 'l2', cls: 'pt-half', tap: 'chemi-score', tapAt: 'l', tapLabel: '점수 읽기' })}
      </div>
    </div>
    ${shareCta('chemi')}
    ${card(`${lab('점수 구성')}
      <div class="pt-rows">
        <div class="pt-rowline"><b>일간</b><span>${es(a.dayStem)} · ${es(b.dayStem)} → ${es(pair.stemLine || pair.stemRelation)}</span></div>
        <div class="pt-rowline"><b>일지</b><span>${es(a.dayBranch)} · ${es(b.dayBranch)} → ${es(pair.branchRelation)}</span></div>
        <div class="pt-rowline"><b>오늘</b><span>${pair.todayScore}점 · ${es(pair.todayBand?.label || '')}</span></div>
      </div>
      <div>${chip('사주 근거', 'open-why', 'data-why="chemi-2"')}${chip(pair.how.label, 'open-why', 'data-why="chemi-1"')}</div>`,
    { cls: 'pt-slim', tap: 'chemi-score', tapLabel: '점수 구성 자세히' })}
  </section>`;

  /* 3장 — 두 사람의 오행 */
  const p3 = `<section class="pt-pg pt-grain" data-page="3" data-label="두 사람의 오행">
    ${topRow('두 사람의 오행', handSide(fill && pair.score >= 70 ? '서로 채워줘' : '오행을 견줘 봐요', 19))}
    ${card(`${lab(`나 vs ${b.name}`)}<div class="pt-bars">${twoBars}</div>
      ${fillShort ? `<div>${hand(fillShort, 16)}</div>` : ''}`, { cls: 'pt-slim', tap: 'chemi-us', tapLabel: '오행 관계 자세히' })}
    <div class="pt-grid2 pt-quad pt-grow">
      ${card(`${lab('잘 맞는 점')}<div class="pt-mini-body">${es(clip(fitPoint || point, 44))}</div>`,
    { tilt: 'l2', cls: 'pt-third', tap: 'chemi-fit', style: 'background:var(--pt-wood-bg)' })}
      ${card(`${lab('부딪히는 점', '#b91c1c')}<div class="pt-mini-body">${es(clip(fightPoint, 44))}</div>
        ${stamp('주의', 'right:8px;bottom:8px;font-size:10px;border-width:2px')}`,
    { tilt: 'r2', cls: 'pt-third', tap: 'chemi-fight', tapAt: 'l', tapLabel: '어디서 부딪히나', style: 'background:var(--pt-fire-bg)' })}
      ${card(`${lab('대화 방식', 'var(--pt-earth)')}<div class="pt-mini-body">${es(clip(voice.lens.translated, 40))}</div>`,
    { cls: 'pt-third', tap: 'chemi-talk', style: 'background:var(--pt-earth-bg)' })}
      ${card(`${lab('함께하면 좋은 일', '#1d4ed8')}<div class="pt-mini-body">${es(clip(String(together).split(' — ')[0], 40))}</div>`,
    { tilt: 'l2', cls: 'pt-third', tap: 'chemi-together', style: 'background:var(--pt-water-bg)' })}
    </div>
  </section>`;

  /* 4장 — 오늘의 우리 */
  const p4 = `<section class="pt-pg pt-grain" data-page="4" data-label="오늘의 우리">
    ${topRow('오늘의 우리', dateSide(d.todayLabel(app.todayDate)))}
    ${card(`${tape('left:18px;top:-11px;transform:rotate(-5deg)')}
      ${lab('오늘 케미 지수', '#1d4ed8')}
      <div class="pt-score">${pair.todayScore}<span>점</span></div>
      <div class="pt-big">${es(clip(today.between?.head, 34))}</div>
      <div>${hand(golden ? `골든타임 ${golden}` : clip(today.state?.tip, 20), 17)}</div>
      ${sticker('오늘!', 'right:14px;top:-12px;transform:rotate(7deg);background:#fef9c3')}`,
    { tilt: 'l2', cls: 'pt-slim pt-grow', tap: 'chemi-today', tapLabel: '오늘 둘 사이 자세히', style: 'background:var(--pt-water-bg)' })}
    <div class="pt-grid2 pt-quad">
      ${card(`${lab('추천 행동 1')}<div class="pt-mini-body">${es(clip((v.cheats || [])[0] || '', 40))}</div>`,
    { cls: 'pt-third', tap: 'chemi-today', style: 'background:var(--pt-wood-bg)' })}
      ${card(`${lab('추천 행동 2', 'var(--pt-earth)')}<div class="pt-mini-body">${es(clip(String(action2 || together).split(' — ')[0], 40))}</div>`,
    { tilt: 'r2', cls: 'pt-third', tap: 'chemi-action2', tapLabel: '이 행동 자세히', style: 'background:var(--pt-earth-bg)' })}
    </div>
    ${card(`${lab('오늘의 대화 주제')}
      <div class="pt-big pt-quote" id="pt-topic">“${es(clip(topics[idx] || '', 44))}”</div>
      <div class="pt-tags">${chip('다른 주제 ↻', 'topic-shuffle')}${hand('끊지 말고 끝까지 듣기', 15)}</div>`,
    { cls: 'pt-slim', tap: 'chemi-topics', tapAt: 'l', tapLabel: '주제 더 보기' })}
    ${card(`${lab('오늘 둘의 기운')}<div class="pt-mini-body">${es(clip(today.between?.bonds, 60))}</div>
      <div class="pt-sub">${es(clip(today.between?.advice, 52))}</div>`,
    { cls: 'pt-slim' })}
  </section>`;

  /* 5장 — 포스터·상대 정보·다운로드 */
  const p5 = `<section class="pt-pg pt-grain" data-page="5" data-label="포스터">
    ${topRow('포스터', handSide('마지막!', 19))}
    ${card(`${tape('left:50%;top:-11px;transform:translateX(-50%) rotate(-3deg)')}
      ${lab('SAJU-CHEMI')}
      <div class="pt-big pt-big-2">나 × ${es(b.name)}</div>
      <div class="pt-poster-score">${pair.score}점</div>
      <div class="pt-big">${es(clip(pair.band.label, 20))}</div>
      <div class="pt-tags">${tags.map((t) => `<span class="pt-chip">#${es(t)}</span>`).join('')}<span class="pt-chip">${es(rel)}</span></div>
      ${pair.score >= 80 ? stamp('케미 인증', 'right:14px;top:-12px;font-size:12px') : ''}
      ${sticker('★', 'left:10px;top:-13px;transform:rotate(-8deg);background:#fef9c3')}`,
    { tilt: 'l2', cls: 'pt-poster pt-grow', style: 'background:var(--pt-wood-bg)' })}
    <div class="pt-grid2 pt-quad">
      ${card(`${lab('두 사람')}
        <div class="pt-mini-body">나 ${es(a.dayStem)}${es(a.dayBranch)}<br>${es(b.name)} ${es(b.dayStem)}${es(b.dayBranch)}</div>`,
    { cls: 'pt-third', tap: 'chemi-us', style: 'background:var(--pt-water-bg)' })}
      ${card(`${lab('기준')}
        <div class="pt-mini-body">${es(pair.how.badge || pair.how.label)}<br>일지 ${es(pair.branchRelation)} · 일간 ${es(pair.stemRelation)}</div>`,
    { tilt: 'r2', cls: 'pt-third' })}
    </div>
    ${card(`${lab('상대 정보')}
      <div class="pt-mini-body">${es(b.name)} · ${es(birthText(b.raw?.birth) || '')} · ${es(b.raw?.time || '시간 모름')}<br>${b.raw?.gender === 'M' ? '남성' : '여성'} · ${es(rel)} · ${b.raw?.cal === 'lunar' ? '음력' : '양력'}</div>`,
    { cls: 'pt-slim' })}
    <div class="pt-btnrow">
      <button type="button" class="pt-btn" data-act="dl-chemi">전체 이미지 저장</button>
      <button type="button" class="pt-btn-sub" data-act="open-edit-person" data-id="${d.esc(b.id)}">상대 정보 수정</button>
    </div>
    <div class="pt-handcenter">${hand(voiceLabelFor(rel, pair.score) || '저장이 안 되면 길게 눌러 저장', 15)}</div>
  </section>`;

  return p2 + p3 + p4 + p5;
}

/** 대화 주제 셔플 — 오늘 주제 + 평소·싸웠을 때·가까워질 때 풀에서 실제 계산된 문장만 */
export function paperTopics(app) {
  if (!app.pair) return [];
  const out = [];
  const day = app.pair.today?.topic;
  if (day) out.push(day);
  ['usual', 'closer', 'fight'].forEach((k) => {
    try {
      const t = talkOf(app.pair, k);
      if (t && t.point) out.push(t.point);
    } catch (e) { /* noop */ }
  });
  return [...new Set(out.filter(Boolean))];
}

export function renderChemi(app) {
  if (!app.me) return renderHome(app);
  const hasPair = Boolean(app.pair);
  return `<div class="pt-view on" id="pt-v-chemi">
    <div class="pt-sc" data-sc="chemi">
      ${chemiPeoplePage(app)}
      ${hasPair ? chemiPairPages(app) : chemiEmptyPage('우리 케미', 2) + chemiEmptyPage('두 사람의 오행', 3) + chemiEmptyPage('오늘의 우리', 4) + chemiEmptyPage('포스터', 5)}
    </div>
  </div>`;
}

/* ── 껍데기: 아치 타일 · 탭 · 스크롤 ─────────────────── */

const ARC_SETS = {
  me: [
    { label: '오늘', bg: '#dbeafe' },
    { label: '내 일주', bg: '#dcfce7' },
    { label: '오행<br>성향', bg: '#fef3c7' },
    { label: '대운<br>올해', bg: '#fee2e2' },
    { label: '달력<br>내 정보', bg: '#e0e7ff' },
  ],
  chemi: [
    { label: '내 사람들', bg: '#fef3c7' },
    { label: '우리<br>케미', bg: '#dcfce7' },
    { label: '오행<br>관계의 결', bg: '#fee2e2' },
    { label: '오늘의<br>우리', bg: '#dbeafe' },
    { label: '포스터', bg: '#e0e7ff' },
  ],
};

const ARC_CY = 202;
const ARC_R = 140;
const ARC_STEP = 37;
const TILE = 62;

const TABS = [['home', '홈'], ['me', '내 사주'], ['chemi', '케미']];

/** 화면 한 벌 — 홈/내 사주/케미 + 아치 바 + 하단 탭 3개 */
export function renderApp(app) {
  const tab = app.tab === 'me' || app.tab === 'chemi' ? app.tab : 'home';
  const body = app.invite ? ''
    : tab === 'me' ? renderMe(app)
      : tab === 'chemi' ? renderChemi(app)
        : renderHome(app);
  const tabs = TABS.map(([key, label]) => `<button type="button" data-act="tab" data-tab="${key}" class="${tab === key ? 'on' : ''}">${label}</button>`).join('');
  const arcOn = tab === 'home' ? '' : ' on';
  return `<div class="pt-phone">
    ${body}
    <div class="pt-arcbar${arcOn}" id="pt-arcbar" data-arc="${tab}">
      <div id="pt-minis"></div>
      <div class="pt-remain-wrap"><span class="pt-remain" id="pt-remain">1 / 5</span></div>
    </div>
    <div class="pt-tabbar" id="pt-tabbar">${tabs}</div>
  </div>`;
}

let rafId = 0;

function pageHeight(sc) {
  return sc ? sc.clientHeight || 1 : 1;
}

/** 반달 아치 위에 손글씨 타일을 늘어놓고 스크롤 위치에 맞춰 돌린다 */
export function mountPaper(app) {
  const sc = document.querySelector('.pt-sc.on') || document.querySelector('.pt-sc');
  const arc = document.getElementById('pt-arcbar');
  const minisEl = document.getElementById('pt-minis');
  if (!sc || !arc || !minisEl || !arc.classList.contains('on')) return;

  const view = arc.dataset.arc === 'chemi' ? 'chemi' : 'me';
  const set = ARC_SETS[view];
  minisEl.innerHTML = set.map((it, i) => `<button type="button" class="pt-arcmini" data-arc-page="${i}" style="background:${it.bg}">${it.label}</button>`).join('');
  const minis = Array.from(minisEl.children);

  const renderArc = () => {
    const phone = document.querySelector('.pt-phone');
    const phoneW = phone ? phone.clientWidth : 390;
    const cx = phoneW * 0.5;
    const pos = Math.min(4, Math.max(0, sc.scrollTop / pageHeight(sc)));
    minis.forEach((tile, i) => {
      const offset = i - pos;
      const angle = ((-90 + offset * ARC_STEP) * Math.PI) / 180;
      const x = cx + ARC_R * Math.cos(angle) - TILE / 2;
      const y = ARC_CY + ARC_R * Math.sin(angle) - TILE / 2;
      const dist = Math.abs(offset);
      const scale = Math.max(0.58, 1.24 - dist * 0.26);
      tile.style.left = `${x}px`;
      tile.style.top = `${y}px`;
      tile.style.transform = `rotate(${offset * 17}deg) scale(${scale})`;
      tile.style.opacity = dist > 2.3 ? '0' : String(1 - dist * 0.24);
      tile.style.zIndex = String(10 - Math.round(dist * 2));
      tile.style.boxShadow = dist < 0.5
        ? '0 0 0 3px #292524, 3px 5px 0 rgba(41,37,36,.2)'
        : '2px 4px 0 rgba(41,37,36,.18)';
      tile.style.filter = i < Math.round(pos) ? 'saturate(.45)' : 'none';
    });
    const idx = Math.min(4, Math.max(0, Math.round(pos)));
    const left = 4 - idx;
    const remain = document.getElementById('pt-remain');
    if (remain) {
      const label = String(set[idx]?.label || '').replace(/<br>/g, ' ');
      remain.textContent = `${idx + 1} / 5 · ${label}${left > 0 ? ` · ${left}장 남음` : ' · 마지막 장'}`;
    }
    if (!app.ui.paperPage) app.ui.paperPage = {};
    app.ui.paperPage[view] = idx;
  };

  const onScroll = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(renderArc);
  };
  sc.addEventListener('scroll', onScroll, { passive: true });

  minis.forEach((tile, i) => {
    tile.addEventListener('click', () => {
      sc.scrollTo({ top: i * pageHeight(sc), behavior: 'smooth' });
    });
  });

  /* 다시 그려도 보던 장을 지킨다 */
  const saved = app.ui.paperPage?.[view] || 0;
  if (saved) sc.scrollTop = saved * pageHeight(sc);
  renderArc();
  window.addEventListener('resize', renderArc);
}

/** 아치 타일이 부르는 장 번호 */
export function paperPageIndex(app) {
  const sc = document.querySelector('.pt-sc.on') || document.querySelector('.pt-sc');
  if (!sc) return 0;
  return Math.min(4, Math.max(0, Math.round(sc.scrollTop / pageHeight(sc))));
}

/** 케미에서 사람을 고르면 2장(우리 케미)으로 넘긴다 */
export function scrollPaperTo(page) {
  const sc = document.querySelector('.pt-sc.on') || document.querySelector('.pt-sc');
  if (!sc) return;
  sc.scrollTop = Math.max(0, page) * pageHeight(sc);
}
