/**
 * 종이 지면 (v13.0) — 뮤즈 레퍼런스(chemi-talk-reference)의 톤을 그대로 옮긴 화면
 *
 *  · 디자인 토큰: 연한 초록 배경 · 흰 종이 카드 · 잉크 테두리 1.5px · 3px 4px 그림자
 *  · 질감: SVG feTurbulence 종이 노이즈(.pt-grain) · 기울어진 카드 · 테이프 · 빨간 도장 · 스티커
 *  · 하단 고정 5탭: 홈 · 오늘 · 내사주 · 오늘케미 · 케미궁합
 *      - 오늘     : 오늘 점수·한 줄·행운 3종·일/돈·사람/컨디션·10일 달력
 *      - 내사주   : 여덟 글자·십성·신살·오행·대운·계산 기준
 *      - 오늘케미 : 오늘 케미·상대 컨디션·추천 행동·자리·조심할 점·관계 모드
 *      - 케미궁합 : 케미 지수·오행의 결·실전 처방·저장/초대
 *  · 탭마다 지면을 100dvh scroll-snap으로 넘기고, 하단 아치 타일이 따라 움직인다
 *
 * 원칙: 여기서는 껍데기만 만든다. 계산·데이터는 core/ 와 main.js가 넘겨준 실제 값만 쓴다.
 *       레퍼런스의 예시 숫자(82점·김대리 같은 값)는 하나도 남기지 않는다.
 */
import { ELEMENT_LABEL, tenGod, branchRelation, godPlain, PILLAR_SHORT } from '../core/saju.js';
import { STEM_IMAGE, RELATION_PLAIN } from '../content/sajuReport.js';
import { salPlain } from '../content/sajuAdvanced.js';
import { RELATIONS, relationOf, voiceLabelFor, relationSelectHtml } from '../content/relation.js';
import { dayOf } from '../core/calendarMonth.js';
import { pairView } from './views.js';
import { basicDeckOf, detailDeckOf, familyMetaOf, pairDayStory } from '../content/pairDetail.js';
import { calcBasis } from './evidence.js';
import { todaySelfStory, todaySelfSceneDeck, todaySelfDetailDeck } from '../core/todayHub.js';
import { safe, clip } from './feed.js';
import * as d from './dom.js';

const es = (t) => d.esc(safe(t));
/* 누를 수 있는 카드의 화살표 — Gaegu·Nanum Pen Script에 '›' 글리프가 없어
   화살표만 시스템 산세리프로 그린다 (화면에는 `펼쳐서 보기 ›`) */
const TAP_ARROW = '<i class="pt-tap-ar" aria-hidden="true"> ›</i>';
/* ↻(새로 입력) — 손글씨 폰트에 글리프가 없어 시스템 산세리프로 그린다 */
const REFRESH_ICON = '<i class="pt-refresh-ar" aria-hidden="true">↻</i>';
const tapText = (label) => `${es(label)}${TAP_ARROW}`;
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
 *  tapLabel: 누를 수 있는 카드는 모두 `펼쳐서 보기`로 통일 (화살표는 CSS가 그린다 —
 *  Gaegu·Nanum Pen Script에 '›' 글리프가 없어 iOS 사파리에서 빈칸으로 보이기 때문)
 */
function card(inner, opt = {}) {
  const { cls = '', style = '', tilt = '', id = '', attrs = '', tap = '', tapLabel = '펼쳐서 보기', tapAt = 'r' } = opt;
  const tapAttr = tap ? ` data-act="detail" data-key="${tap}" role="button" tabindex="0"` : '';
  return `<div class="pt-card${tilt ? ` pt-tilt-${tilt}` : ''}${cls ? ` ${cls}` : ''}"`
    + `${style ? ` style="${style}"` : ''}${id ? ` id="${id}"` : ''}${attrs ? ` ${attrs}` : ''}${tapAttr}>${inner}`
    + (tap && tapLabel !== false ? `<div class="pt-tap${tapAt === 'l' ? ' l' : ''}">${tapText(tapLabel)}</div>` : '')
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
  /* v14.1.1 — `상대 ↻`로 비운 뒤에는 남은 사람의 저장값으로 카드를 다시 채우지 않는다 */
  const id = app.state.lastPair?.bId;
  const saved = (id && app.state.people.find((p) => p.id === id)) || {};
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
function homePersonCard({ prefix, who, kicker, person = {}, withRelation = false, meSync = false, tilt = 'l3', bg = '', note = '', editing = false }) {
  const cal = person.cal === 'lunar' ? 'lunar' : 'solar';
  const hs = (k) => (meSync ? ` data-hs="me.${k}"` : ` data-hs="partner.${k}"`);
  const tapeStyle = who === 'you' ? 'right:14px;top:-15px;transform:rotate(4deg)' : 'left:14px;top:-15px;transform:rotate(-5deg)';
  /* 고치는 자리 — 저장·취소를 카드 안에 두고, 시간은 '시간 모름'으로 비울 수 있다 */
  const editRow = editing
    ? `<div class="pt-frow pt-editrow">
        <button type="button" class="pt-chip pt-chip-go" data-act="home-me-save" data-target="${prefix}">저장</button>
        <button type="button" class="pt-chip" data-act="home-me-cancel" data-target="${prefix}">취소</button>
        <button type="button" class="pt-chip" data-act="home-me-time-none" data-target="${prefix}" data-time-none="1" aria-pressed="false">시간 모름</button>
      </div>
      <p class="pt-note pt-err hidden" id="${prefix}-err" role="alert"></p>`
    : '';
  return card(
    `${tape(tapeStyle)}
    <div class="pt-lab">${es(kicker)} ${editing ? hand('고친 뒤 저장을 눌러요', 15) : meSync && person.birth ? hand('지난번 정보 채워뒀어요', 15) : ''}</div>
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
        <input class="pt-in" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-birth" value="${d.esc(birthText(person.birth) || '')}" placeholder="예: 1992.05.14" maxlength="10" aria-label="생년월일 (예: 1992.05.14)"${hs('birth')}/>
      </label>
      <span class="pt-seg" data-leap-seg="${prefix}" ${cal === 'lunar' ? '' : 'hidden'}>
        <button type="button" class="pt-chip${person.leap ? '' : ' on'}" data-act="leap" data-target="${prefix}" data-value="0" aria-pressed="${person.leap ? 'false' : 'true'}">평달</button>
        <button type="button" class="pt-chip${person.leap ? ' on' : ''}" data-act="leap" data-target="${prefix}" data-value="1" aria-pressed="${person.leap ? 'true' : 'false'}">윤달</button>
      </span>
    </div>
    <div class="pt-frow">
      <label class="pt-f"><span class="pt-fk">출생시간 <span class="pt-fopt">· 모르면 비움</span></span>
        <input class="pt-in" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-time" value="${d.esc(person.time || '')}" placeholder="예: 0930" maxlength="5" aria-label="출생시간 (모르면 비워 두세요)"${hs('time')}/>
      </label>
      <span class="pt-seg" data-seg="${prefix}">
        <button type="button" class="pt-chip${person.gender === 'F' ? ' on' : ''}" data-act="gender" data-target="${prefix}" data-value="F" aria-pressed="${person.gender === 'F' ? 'true' : 'false'}">여성</button>
        <button type="button" class="pt-chip${person.gender === 'M' ? ' on' : ''}" data-act="gender" data-target="${prefix}" data-value="M" aria-pressed="${person.gender === 'M' ? 'true' : 'false'}">남성</button>
      </span>
    </div>
    ${withRelation ? `<div class="pt-frow pt-relrow"><span class="pt-fk">관계 <span class="pt-fopt">필수</span></span>
      ${relationSelectHtml({ value: person.relation || '', act: 'relation-select', target: prefix, id: `${prefix}-relation`, cls: 'pt-sel', placeholder: '관계 고르기' })}
    </div>` : ''}
    ${editRow}
    <input type="hidden" id="${prefix}-cal" value="${cal}"/>
    <input type="hidden" id="${prefix}-leap" value="${person.leap ? '1' : '0'}"/>
    <input type="hidden" id="${prefix}-gender" value="${d.esc(person.gender || '')}"/>
    <p class="pt-note hidden" id="${prefix}-cal-note" data-cal-note></p>`,
    { tilt, style: bg ? `background:${bg}` : '' },
  );
}

/** 홈 — 큰 케미 로고 · 두 갈래 토글 · 나/상대 종이 카드 */
/** 저장된 사람 한 장 — 이름·생일·시간을 종이에 적어 두고 '↻ 새로 입력' 칩만 남긴다 */
function savedPersonCard({ who, kicker, name, birth, time, gender, cal, relation, id, tilt, bg, note }) {
  const meta = [gender === 'M' ? '남성' : '여성', cal === 'lunar' ? '음력' : '양력'].filter(Boolean).join(' · ');
  const tapeStyle = who === 'you' ? 'right:14px;top:-15px;transform:rotate(4deg)' : 'left:14px;top:-15px;transform:rotate(-5deg)';
  return card(`${tape(tapeStyle)}
    <div class="pt-lab">${es(kicker)} ${note ? hand(note, 15) : ''}</div>
    <div class="pt-frow pt-namerow" style="align-items:center">
      <span class="pt-pname">${es(name)}</span>
      <span class="pt-sub pt-pmeta" style="margin:0">${es(meta)}</span>
      ${who === 'me'
    ? `<button type="button" class="pt-chip" data-act="home-me-reset" aria-label="새로 입력" title="새로 입력">${REFRESH_ICON}</button>`
    : `<button type="button" class="pt-chip" data-act="home-you-reset" data-id="${d.esc(id || '')}" aria-label="새로 입력" title="새로 입력">${REFRESH_ICON}</button>`}
    </div>
    <div class="pt-sub pt-birthline">${es(birth || '')}${time ? ` · ${es(time)}` : ' · 시간 모름'}</div>
    ${relation ? `<div class="pt-tags pt-relsave" data-rel-save="${d.esc(id || '')}">
      <span class="pt-fk">관계</span>
      ${relationSelectHtml({ value: relation, act: 'rel-change', idData: d.esc(id || ''), cls: 'pt-sel pt-sel-sm', aria: '관계 바꾸기' })}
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

/** 결과 화면 공유 CTA — 탭마다 그 탭 내용만 담은 한 장을 따로 저장한다 (v14.1)
 *  today(오늘) · me(내사주) · todayChemi(오늘케미) · chemi(케미궁합)
 *  v14.3.0 — 4버튼 2줄 배치(링크 복사 제거). 1줄 [📸 결과 저장][💬 카톡 공유(노랑)] 반반 ·
 *  2줄 [🔗 초대 링크][🖼 미리보기] 반반. 각 탭 맨 마지막 장에만 붙는다. */
const SHARE_KINDS = {
  today: { cls: 'today' },
  me: { cls: 'me' },
  todayChemi: { cls: 'todaychemi' },
  chemi: { cls: 'chemi' },
};

function shareCta(kind) {
  const k = SHARE_KINDS[kind] ? kind : 'chemi';
  const L = SHARE_KINDS[k];
  return `<div class="pt-share ${L.cls}" data-share="${k}">
    <div class="pt-share-sub pt-share-row1">
      <button type="button" class="pt-share-hero" data-act="share-image" data-kind="${k}">📸 결과 저장</button>
      <button type="button" class="pt-share-subbtn pt-share-kakao" data-act="share-kakao" data-kind="${k}">💬 카톡 공유</button>
    </div>
    <div class="pt-share-sub pt-share-row2">
      <button type="button" class="pt-share-subbtn" data-act="open-invite">🔗 초대 링크</button>
      <button type="button" class="pt-share-subbtn" data-act="share-preview" data-kind="${k}">🖼 미리보기</button>
    </div>
  </div>`;
}

/** 홈 — 내 사람들 · 누르면 그 사람 오늘 케미로 (v13: 사람 목록은 홈으로 모였다)
 *  v14.2.8 — 헤더 줄 오른쪽 `＋ 추가` 칩(open-add)을 두고,
 *  사람 카드는 `.pt-person-row` 안에 왼쪽 정보 버튼(open-person)과 오른쪽 `-` 빼기 버튼(home-remove-person)을 형제로 놓는다.
 *  (버튼 안에 버튼을 넣지 않는다 — 기존 `.pt-home-people .pt-person[data-id]` 클릭도 그대로 통한다) */
function homePeopleBlock(app) {
  const addChip = `<button type="button" class="pt-chip pt-people-addchip" data-act="open-add" aria-label="사람 추가" title="사람 추가">＋ 추가</button>`;
  const add = `<button type="button" class="pt-person pt-add" data-act="open-add" style="margin-top:6px">
      <span class="pt-ava" style="background:#fff">＋</span>
      <span class="pt-pinfo"><b>새 사람 생일 넣기</b><span class="pt-sub">생일만 알면 오늘 케미가 바로 나와요</span></span>
    </button>`;
  const head = (n) => `<div class="pt-people-head">
      <div class="pt-lab">내 사람들 · ${n}명</div>
      ${addChip}
    </div>`;
  if (!app.people.length) {
    return `<div class="pt-home-people">
      ${head(0)}
      ${add}
    </div>`;
  }
  const rows = app.people.map((p) => {
    const score = app.scores?.[p.id]?.score;
    return `<div class="pt-person-row">
    <button type="button" class="pt-person" data-act="open-person" data-id="${d.esc(p.id)}">
      <span class="pt-ava" style="background:${EL_BG[p.dayElement] || 'var(--pt-water-bg)'}">${es(d.initials(p.name))}</span>
      <span class="pt-pinfo"><b>${es(p.name)}</b>
        <span class="pt-sub">${es(relationOf(p))} · ${es(d.birthLabel(p.raw))}</span></span>
      <span class="pt-pscore-wrap"><b class="pt-pscore">${score ?? '–'}</b><i class="pt-pscore-k">오늘</i></span>
    </button>
    <button type="button" class="pt-person-remove" data-act="home-remove-person" data-id="${d.esc(p.id)}" aria-label="목록에서 빼기" title="목록에서 빼기">−</button>
  </div>`;
  }).join('');
  return `<div class="pt-home-people">
    ${head(app.people.length)}
    <div class="pt-people">${rows}${add}</div>
    <div class="pt-handcenter" style="margin-top:4px">${hand('사람을 누르면 그 사람 오늘 케미로 가요', 14)}</div>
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
  /* v14.0.1 — 홈 왼쪽 `나 · ME`의 `수정`은 별도 시트 대신 그 카드가 입력 칸으로 바뀐다.
     오른쪽 `상대 · YOU` 카드와 같은 종이 톤·같은 칸 순서를 쓴다.
     v14.1.1 — 저장된 카드의 버튼은 `↻`(새로 입력): 누르면 저장값·캐시를 지우고 빈 입력 칸으로 돌아간다. */
  const editingMe = Boolean(app.ui.homeEditMe);
  const meCol = (prefix) => (editingMe
    ? homePersonCard({ prefix, who: 'me', kicker: '나 · ME', person: me, meSync: true, tilt: 'l3', editing: true })
    : savedPersonCard({ who: 'me', kicker: '나 · ME', name: meName, birth: birthText(app.state.me.birth), time: app.state.me.time, gender: app.state.me.gender, cal: app.state.me.cal, tilt: 'l3', note: prefix === 'hm' ? '지난번 정보 채워뒀어요' : '' }));

  /* 내 사주 패널 — 저장돼 있으면 요약 카드 + 열어보기, 처음이면 입력 카드 */
  const meBlock = meSaved
    ? `${meCol('hm')}
      ${editingMe ? '' : '<button type="button" class="pt-btn" data-act="go-me">내 사주 열어보기</button>'}
      <div class="pt-preview" id="home-pv-me" aria-live="polite">${homePreviewInner('me', null)}</div>
      <p class="pt-note">${editingMe ? '고친 뒤 저장을 누르면 오늘 운세부터 다시 계산돼요' : '바꾸면 오늘 운세부터 다시 계산돼요'}</p>`
    : `<form id="form-home-me" autocomplete="off">
      ${homePersonCard({ prefix: 'hm', who: 'me', kicker: '나 · ME', person: me, meSync: true, tilt: 'l3' })}
      <button type="submit" class="pt-btn">내 사주 열어보기</button>
      <div class="pt-preview" id="home-pv-me" aria-live="polite">${homePreviewInner('me', null)}</div>
    </form>`;

  /* 케미 패널 — 나와 상대는 위아래가 아니라 왼쪽·오른쪽 두 열로 나란히 놓는다 */
  /* v14.1.2 — 두 열은 서로 독립이다. `나 ↻`는 왼쪽만, `상대 ↻`는 오른쪽만 빈 입력으로 바꾸고
     반대쪽 저장 카드는 그대로 둔다(저장 카드에는 `↻`가 남는다). */
  const youCol = () => (partnerSaved
    ? savedPersonCard({ who: 'you', kicker: '상대 · YOU', name: partner.name, birth: birthText(partner.birth), time: partner.time, gender: partner.gender, cal: partner.cal, relation: partner.relation, id: partnerId, tilt: 'r3', bg: 'var(--pt-earth-bg)' })
    : homePersonCard({ prefix: 'hp', who: 'you', kicker: '상대 · YOU', person: partner, withRelation: true, tilt: 'r3', bg: 'var(--pt-earth-bg)' }));
  const pairHint = meSaved
    ? (app.people.length ? '상대를 바꾸려면 사람 카드를 눌러요' : '상대 생일을 넣으면 케미가 바로 열려요')
    : (partnerSaved ? '내 생일을 넣으면 케미가 바로 열려요' : (app.people.length ? '시간을 넣으면 네 번째 기둥까지!' : '상대 생일을 넣으면 케미가 바로 열려요'));
  const pairBlock = (meSaved && partnerSaved)
    ? `<div class="pt-hcols">
        ${meCol('hc')}
        ${youCol()}
      </div>
      <button type="button" class="pt-btn" data-act="go-chemi">우리 케미 열어보기</button>
      <div class="pt-preview" id="home-pv-chemi" aria-live="polite">${homePreviewInner('chemi', null)}</div>
      ${app.people.length ? `<div class="pt-handcenter">${hand('상대를 바꾸려면 사람 카드를 눌러요', 15)}</div>` : ''}`
    : `<form id="form-home-chemi" autocomplete="off">
      <div class="pt-hcols">
        ${meSaved ? meCol('hc')
    : homePersonCard({ prefix: 'hc', who: 'me', kicker: '나 · ME', person: me, meSync: true, tilt: 'l3' })}
        ${youCol()}
      </div>
      <button type="submit" class="pt-btn">우리 케미 열어보기</button>
      <div class="pt-preview" id="home-pv-chemi" aria-live="polite">${homePreviewInner('chemi', null)}</div>
      <div class="pt-handcenter">${hand(pairHint, 15)}</div>
    </form>`;

  return `<div class="pt-view on" id="pt-v-home">
  <div class="pt-home pt-grain" data-mode="${panel}">
    <div class="pt-top"><span class="pt-logo-text">SAJU-CHEMI</span><span class="pt-date">${now.getFullYear()}.${pad2(now.getMonth() + 1)}</span></div>
    <div class="pt-hero">
      <div class="pt-hero-h">${isMe ? '생일 하나로,<br>내 사주 전부.' : '둘의 생일로,<br>우리 사이 전부.'}</div>
      <div class="pt-sub pt-hero-sub">${isMe ? '가입 없이 오늘 운세부터 타고난 결까지 바로 열려요.' : '상사·연인·가족·친구, 13가지 관계로 두 사람 결을 봐요.'}</div>
    </div>
    <div class="pt-modes" role="tablist" aria-label="입력 갈래">
      <button type="button" role="tab" class="pt-chip pt-mode ${isMe ? 'on on-me' : 'off'}" data-act="home-panel" data-panel="me" aria-selected="${isMe}">👤 내 사주 보기</button>
      <button type="button" role="tab" class="pt-chip pt-mode ${isMe ? 'off' : 'on on-chemi'}" data-act="home-panel" data-panel="chemi" aria-selected="${!isMe}">💞 케미 보기</button>
    </div>
    <div class="pt-privacy">🔒 가입 없이 이 기기에만 안전하게 저장돼요</div>
    <section class="pt-hpanel" data-hpanel="me" ${isMe ? '' : 'hidden'}>${meBlock}</section>
    <section class="pt-hpanel" data-hpanel="chemi" ${isMe ? 'hidden' : ''}>${pairBlock}</section>
    ${homePeopleBlock(app)}
    <nav class="pt-seo-links" aria-label="사주 가이드">
      <span class="pt-seo-k">사주 가이드</span>
      <a href="./today/">오늘의 사주 운세</a>
      <a href="./couple/">커플 사주 궁합</a>
      <a href="./work/">직장 동료 케미</a>
      <a href="./friend/">친구 케미</a>
    </nav>
    <nav class="pt-legal" aria-label="약관과 방침">
      <button type="button" data-act="legal" data-kind="privacy">개인정보처리방침</button>
      <span class="pt-legal-dot" aria-hidden="true">·</span>
      <button type="button" data-act="legal" data-kind="terms">이용약관</button>
      <span class="pt-legal-dot" aria-hidden="true">·</span>
      <button type="button" data-act="legal" data-kind="contact">문의처</button>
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
          <div class="pt-poster-score">${pair.score}<span style="font-size:13px;font-weight:800">점</span></div>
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

/* ════════════════════════════════════════════════════════════
   v13.0 — 하단 고정 5탭: 홈 · 오늘 · 내사주 · 오늘케미 · 케미궁합
   · 오늘     : 매일 오는 내 데일리 (오늘 점수·한 줄·행운 3종·일/돈·사람/컨디션·10일 달력)
   · 내사주   : 한 번 깊게 보는 본질 (여덟 글자·십성·신살·오행·대운·계산 기준)
   · 오늘케미 : 매일 바뀌는 둘의 데일리 (오늘 점수·상대 컨디션·추천 행동·자리·조심할 점·관계 모드)
   · 케미궁합 : 둘의 본질 궁합 (케미 지수·인증 도장·오행 상생상극·실전 처방·저장/초대)
   ============================================================ */

const GOD_LINE = {
  비겁: 'var(--pt-wood)', 식상: 'var(--pt-fire)', 재성: 'var(--pt-earth)', 관성: 'var(--pt-metal)', 인성: 'var(--pt-water)',
};
const hubItem = (app, ch, k) => (app.todayHub?.chapters || [])
  .find((c) => c.key === ch)?.items?.find((i) => i.key === k) || {};
const rowLine = (k, v, n = 46) => `<div class="pt-rowline"><b>${es(k)}</b><span>${es(clip(v, n))}</span></div>`;

/* ── v14.7.0 접이식 '사주 풀이' — 탭마다 첫 장 아래 한 곳에 모은다 ──
 * 팝업마다 반복하던 사주 풀이 줄은 걷어내고, 원리가 궁금할 때만 여기서 펼쳐 본다.
 * 한자를 쓰지 않고 한글·오행 이름만 쓴다(화면의 다른 카드와 같은 표기). */
const josaPart = (w, withF, withoutF) => {
  const s = String(w || '').trim();
  const c = s.charCodeAt(s.length - 1);
  const fin = c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0;
  if (withF === '으로' && fin === 8) return withoutF;
  return fin ? withF : withoutF;
};
const BR_WORD = {
  육합: '서로 자연스럽게 끌리는 사이예요', 삼합: '같은 방향으로 힘이 확 모여요', 반합: '반쪽만 같은 방향을 봐요',
  합: '서로 묶이는 사이예요', 충: '정면으로 마주 서 부딪히는 사이예요', 형: '서로 예민해지는 사이예요',
  파: '슬그머니 어긋나기 쉬워요', 해: '속으로 상하기 쉬워요', 무관: '서로 부딪히는 데가 없어 호흡이 편해요',
};

function sajuPuriDetails({ key, title, lead, rows: list = [] }) {
  const lines = list.filter((x) => x && x[1]);
  return `<details class="pt-saju" data-saju="${d.esc(key)}">
    <summary class="pt-saju-sum">
      <span class="pt-saju-k">${es(title)}</span>
      <span class="pt-saju-cta"><span class="pt-saju-more">펼쳐서 보기${TAP_ARROW}</span><span class="pt-saju-less">접기</span></span>
    </summary>
    <div class="pt-saju-body">
      ${lead ? `<p class="pt-saju-lead">${es(lead)}</p>` : ''}
      <div class="pt-rows">${lines.map(([k, v]) => `<div class="pt-rowline"><b>${es(k)}</b><span>${es(v)}</span></div>`).join('')}</div>
    </div>
  </details>`;
}

/** 오늘 탭 1장 — 오늘 일진 천간·지지 × 내 일간·일지 */
function todaySajuPuri(app) {
  const t = app.today || {};
  const h = app.todayHub || {};
  const sd = app.sajuDetail || {};
  const f = app.todayFortune || {};
  const day = (sd.pillars || []).find((x) => x.isDay) || {};
  const sEl = elLab(t.stemElement);
  const bEl = elLab(t.branchElement);
  const myEl = elLab(sd.dayElement);
  const dayBrEl = elLab(day.branchElement);
  const iljin = h.iljinLabel || `${t.stem || ''}${t.branch || ''}일`;
  const god = t.stem && sd.stem ? tenGod(sd.stem, t.stem) : '';
  const br = t.branch && day.branch ? branchRelation(t.branch, day.branch) : (f.branchRel || '무관');
  return sajuPuriDetails({
    key: 'today',
    title: '오늘의 사주 풀이',
    lead: `오늘 ${iljin}은 위 글자 ${t.stem}(${sEl}) 기운이 나를 뜻하는 글자 ${sd.stem}(${myEl})에게 '${f.relationLabel || ''}' 쪽으로 닿아요. 아래 글자 ${t.branch}(${bEl})는 내 아래 글자 ${day.branch}(${dayBrEl})와 ${BR_WORD[br] || BR_WORD.무관}.`,
    rows: [
      ['오늘 기운', `${iljin} · 위 ${t.stem}(${sEl}) · 아래 ${t.branch}(${bEl})`],
      ['나를 뜻하는 글자', `${sd.stem}(${myEl}) · 나를 뜻하는 글자`],
      ['내 아래 글자', `${day.branch}(${dayBrEl}) · 내가 발을 딛는 글자`],
      ['오늘 강해지는 기분', `${godPlain(god)} · ${f.relationLabel || ''}`],
      ['오늘의 결', `${f.elementLine || ''}`],
    ],
  });
}

/** 오늘케미 탭 1장 — 오늘 일진 × 나·상대 일간·일지·십성 */
function todayPairSajuPuri(app, v) {
  const { pair, a, b, daily } = v;
  const t = app.today || {};
  const h = app.todayHub || {};
  const sEl = elLab(t.stemElement);
  const bEl = elLab(t.branchElement);
  const iljin = h.iljinLabel || daily.iljinLabel || `${t.stem || ''}${t.branch || ''}일`;
  return sajuPuriDetails({
    key: 'todaychemi',
    title: '오늘 둘의 사주 풀이',
    lead: `오늘 ${iljin}은 위 글자 ${t.stem}(${sEl}) 기운이 나를 뜻하는 글자 ${a.dayStem}(${elLab(a.dayElement)})에게 ${daily.godA}, ${b.name}의 나를 뜻하는 글자 ${b.dayStem}(${elLab(b.dayElement)})에게 ${daily.godB}${josaPart(daily.godB, '으로', '로')} 들어와요. 아래 글자 ${t.branch}(${bEl})는 아래 글자로 내 쪽 ${a.dayBranch}(${elLab(a.dayBranchElement)})에 ${daily.brA}, ${b.name} 쪽 ${b.dayBranch}(${elLab(b.dayBranchElement)})에 ${daily.brB} 쪽이에요.`,
    rows: [
      ['오늘 기운', `${iljin} · 위 ${t.stem}(${sEl}) · 아래 ${t.branch}(${bEl})`],
      ['나를 뜻하는 글자', `${a.dayStem}(${elLab(a.dayElement)}) · 오늘 ${daily.godA}`],
      [`${b.name}의 글자`, `${b.dayStem}(${elLab(b.dayElement)}) · 오늘 ${daily.godB}`],
      ['내 아래 글자', `${a.dayBranch}(${elLab(a.dayBranchElement)}) · 오늘 ${daily.brA}`],
      [`${b.name}의 아래 글자`, `${b.dayBranch}(${elLab(b.dayBranchElement)}) · 오늘 ${daily.brB}`],
      ['두 사람 사이', `${pair.elementLine || ''} · ${b.name}${josaPart(b.name, '은', '는')} 내게 ${godPlain(pair.tenGod || '')}`],
    ],
  });
}

/** 케미궁합 탭 1장 — 나·상대 일간·일지·오행·십성 */
function chemiSajuPuri(app, v) {
  const { pair, a, b } = v;
  return sajuPuriDetails({
    key: 'chemi',
    title: '기본 궁합 사주 풀이',
    lead: `나 ${a.dayStem}(${elLab(a.dayElement)}) 나를 뜻하는 글자 · ${a.dayBranch}(${elLab(a.dayBranchElement)}) 아래 글자와 ${b.name} ${b.dayStem}(${elLab(b.dayElement)}) 나를 뜻하는 글자 · ${b.dayBranch}(${elLab(b.dayBranchElement)}) 아래 글자의 궁합이에요. ${pair.elementLine || ''}. ${b.name}${josaPart(b.name, '은', '는')} 내게 '${godPlain(pair.tenGod || '')}'${josaPart(godPlain(pair.tenGod || ''), '으로', '로')} 들어와요.`,
    rows: [
      ['나', `${a.dayStem}(${elLab(a.dayElement)}) 나를 뜻하는 글자 · ${a.dayBranch}(${elLab(a.dayBranchElement)}) 아래 글자`],
      [b.name, `${b.dayStem}(${elLab(b.dayElement)}) 나를 뜻하는 글자 · ${b.dayBranch}(${elLab(b.dayBranchElement)}) 아래 글자`],
      ['기운', pair.elementLine || ''],
      ['아래 글자', `${RELATION_PLAIN[pair.branchRelation] || pair.branchRelation} · ${BR_WORD[pair.branchRelation] || ''}`],
      ['오늘 성향', `${b.name}${josaPart(b.name, '은', '는')} 내게 ${godPlain(pair.tenGod || '')}`],
      ['기본 케미', `${pair.score}점 · ${pair.band.label}`],
    ],
  });
}

/** 고른 날 하루 — 달력에서 날짜를 누르면 이 카드가 갈아끼워진다 */
export function paperDayInner(sel) {
  if (!sel) return `${lab('고른 날')}<div class="pt-big">날짜를 눌러 보세요</div>`;
  const tapHint = `<span class="pt-tap">${tapText('펼쳐서 보기')}</span>`;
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

/* ── 오늘 탭 (v14.6.0 B안) — 4장 큐브: 오늘(하루 전체 이야기) → 일상팁(4장면) → 속사정(6가지) → 공유 ── */

const TODAY_CIRC = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];

/** 1장 — 오늘 총점 · 한 줄 요약 · 오늘 내 하루 전체 이야기(원인→현상→남는 법) · 오전/오후/밤 기분 · 오늘 챙길 것 3개 */
function todayScorePage(app) {
  const h = app.todayHub;
  const el = app.today?.stemElement || app.sajuDetail.dayElement || '수';
  const dec = h.summary.decision || {};
  const timeRows = hubItem(app, 'day', 'time').rows || [];
  const checks = (h.chapters.find((c) => c.key === 'night')?.items || [])
    .find((i) => i.key === 'checks')?.checks || [];
  const story = todaySelfStory(app);

  return `<section class="pt-pg pt-grain" data-page="1" data-label="오늘" data-cube="오늘">
    ${topRow('오늘', dateSide(`${app.todayDate.getMonth() + 1}.${app.todayDate.getDate()} ${WEEK[app.todayDate.getDay()]}요일 · ${h.iljinLabel}`))}
    ${card(`${tape('left:16px;top:-11px;transform:rotate(-6deg)')}
      ${lab(`오늘의 기운 · ${elLab(el)}의 날`, EL_INK[el] || '')}
      <div class="pt-score">${h.score}<span>점</span></div>
      <div class="pt-big">${es(clip(h.summary.headline || h.summary.line, 34))}</div>
      <div class="pt-story" data-story="today">
        <div class="pt-story-k">오늘 내 하루 전체 이야기</div>
        <div class="pt-story-t">${es(story)}</div>
      </div>
      <div class="pt-tags"><span class="pt-chip">${es(h.tierWord)}</span><span class="pt-chip">${decMark(dec.code)} ${es(dec.label)}</span></div>
      <div class="pt-hand-corner pt-hand-left">${hand(clip(h.amulet, 16), 17)}</div>
      <div class="pt-tags">${chip('사주 근거', 'open-why', 'data-why="today-1"')}</div>`,
    { tilt: 'l2', cls: 'pt-tall', tap: 'today-energy', tapLabel: '펼쳐서 보기', style: `background:${EL_BG[el] || 'var(--pt-water-bg)'}` })}
    ${todaySajuPuri(app)}
    <div class="pt-grid2 pt-quad">
      ${card(`${lab('오전 · 오후 · 밤 기분', 'var(--pt-earth)')}
        <div class="pt-rows">${timeRows.map((r) => rowLine(r.k, r.v, 62)).join('')}</div>
        <div class="pt-tags">${chip('시간대 더 보기', 'open-flow-sheet')}</div>`,
    { tilt: 'r2', cls: 'pt-third', style: 'background:var(--pt-earth-bg)' })}
      ${card(`${lab('오늘 챙길 것')}
        <div class="pt-checks">${checks.map((c) => `<button type="button" class="pt-check${app.checks?.[c.id] ? ' on' : ''}" data-act="check-item" data-check="${c.id}">${es(c.text)}</button>`).join('')}</div>
        ${sticker('할 일', 'right:8px;top:-11px;transform:rotate(6deg);background:#fef9c3')}`,
    { tilt: 'l2', cls: 'pt-third', style: 'background:var(--pt-card)' })}
    </div>
    ${card(`<div class="pt-cardhead">${lab('이번 주에서 오늘', 'var(--pt-earth)')}${chip('부적 카드 저장', 'open-today-share')}</div>
      <div class="pt-mini-body">${es(clip(hubItem(app, 'day', 'week').body, 84))}</div>`,
    { tilt: 'r2', cls: 'pt-slim', tap: 'today-quote', tapAt: 'l', tapLabel: '펼쳐서 보기', style: 'background:var(--pt-earth-bg)' })}
    <div class="pt-handcenter">${hand(clip(h.summary.move, 30), 16)}</div>
  </section>`;
}

/** 오늘 카드 한 장 — 라벨 · 본문(또는 행) · 설명 · 칩 · 손글씨 */
function todayDeckCard(it, opt = {}) {
  const inner = `${lab(`${TODAY_CIRC[it.no - 1] || it.no} ${it.title}`)}`
    + (it.rows && it.rows.length
      ? `<div class="pt-rows">${it.rows.map((r) => rowLine(r.k, r.v, 24)).join('')}</div>`
      : `<div class="${it.big ? 'pt-big' : 'pt-dmid'}">${es(it.mid)}</div>`)
    + `<div class="pt-sub">${es(clip(it.sub, 96))}</div>`
    + `<div class="pt-tags">${(it.chips || []).map((c) => `<span class="pt-chip">${es(c)}</span>`).join('')}</div>`
    + (it.hand ? `<div class="pt-handcenter" style="margin-top:4px">${hand(it.hand, 13)}</div>` : '');
  return card(inner, {
    tilt: opt.tilt || 'l2',
    cls: opt.cls || 'pt-third',
    style: `background:${it.bg}`,
    tap: it.key,
    tapLabel: '펼쳐서 보기',
  });
}

/** 2장 — 하루 시간선 4장면 (4장면 모두 펼쳐서 보기 팝업 · 2×2) */
function todayBasicPage(app) {
  const h = app.todayHub;
  const deck = todaySelfSceneDeck(app);
  const dec = h.summary.decision || {};
  const md = `${app.todayDate.getMonth() + 1}.${app.todayDate.getDate()}`;
  const wd = WEEK[app.todayDate.getDay()];

  return `<section class="pt-pg pt-grain pt-pg-tall" data-page="2" data-label="오늘 일상팁 4장면" data-cube="일상팁">
    ${topRow('오늘 일상팁 · 하루 4장면', dateSide(`${md} ${wd}요일 · ${h.iljinLabel}`))}
    <div class="pt-strip">
      <span class="pt-chip on">${es(h.tierWord)}</span>
      <span class="pt-chip">오늘 ${h.score}점</span>
      <span class="pt-chip">${decMark(dec.code)} ${es(dec.label)}</span>
      ${hand('4장면이 매일 새로 나와요', 14.5)}
    </div>
    <div class="pt-grid2 pt-quad pt-scenes">
      ${deck.map((it, i) => todayDeckCard(it, {
        tilt: i % 2 === 0 ? 'l2' : 'r2',
        cls: it.no === 3 ? 'pt-third pt-hcard' : 'pt-third',
      })).join('')}
    </div>
    <div class="pt-handcenter"><span class="pt-hand" style="font-size:15px">4장면 모두 눌러서 스토리로 볼 수 있어요</span></div>
  </section>`;
}

/** 3장 — 오늘을 만든 속사정 6가지 (6가지 모두 펼쳐서 보기 팝업 · 자물쇠·결제 없음) */
function todaySelfDetailPage(app) {
  const h = app.todayHub;
  const deck = todaySelfDetailDeck(app);
  const md = `${app.todayDate.getMonth() + 1}.${app.todayDate.getDate()}`;
  const wd = WEEK[app.todayDate.getDay()];

  return `<section class="pt-pg pt-grain pt-pg-tall" data-page="3" data-label="내 사주 속사정 6가지" data-cube="속사정">
    ${topRow('내 사주 속사정 6가지', dateSide(`${md} ${wd}요일 · ${h.iljinLabel}`))}
    <div class="pt-detailbar">
      <span class="pt-tape" aria-hidden="true"></span>
      <div class="pt-detailbar-title">내 사주 × 오늘 기운 <em>·</em> 6가지 속사정</div>
      <div class="pt-detailbar-sub">${es(`${h.dateLabel} · ${h.iljinLabel} · ${h.tierWord} ${h.score}점`)}</div>
    </div>
    <div class="pt-pstrip">
      <span class="pt-chip on">${es(h.tierWord)}</span>
      <span class="pt-chip">오늘 ${h.score}점</span>
      ${hand('6가지 모두 무료로 열려 있어요', 14)}
    </div>
    ${deck.map((it, i) => card(`<div class="pt-dhead">
      <span class="pt-dtitle">${TODAY_CIRC[i] || it.no} ${es(it.title)}</span>
      <span class="pt-pill-open">펼쳐서 보기${TAP_ARROW}</span>
    </div>
    <div class="pt-dteaser">${es(it.teaser)}</div>
    <div class="pt-tags">${(it.chips || []).map((c) => `<span class="pt-chip">${es(c)}</span>`).join('')}</div>`,
    { cls: 'pt-dcard', tilt: i % 2 === 0 ? 'l3' : 'r3', style: `background:${it.bg}`, tap: it.key, tapLabel: false })).join('')}
    <div class="pt-handcenter"><span class="pt-hand" style="font-size:15px">카드를 누르면 오늘 내 사주로 푼 이야기가 열려요</span></div>
  </section>`;
}

/** 4장 — 10일 달력 · 공유 (앞으로 10일 + 이달 달력 + 카톡 공유 · 결과 저장) */
function todayFlowPage(app) {
  const cal = app.calendar;
  const sel = app.calendarDay;
  const now = app.todayDate;
  const goodList = (cal?.rows || []).flat().filter((c) => c.date && c.level === 'good').map((c) => c.day);
  const goodDays = goodList.length;
  const busy = (cal?.rows || []).flat().filter((c) => c.date && (c.level === 'bad' || c.level === 'caution')).length;

  const strip = Array.from({ length: 10 }, (_, i) => {
    const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const day = dayOf(app.me, dt);
    const tone = day.level === 'good' ? 'good' : (day.level === 'bad' || day.level === 'caution') ? 'care' : '';
    const mark = tone === 'good' ? '○' : tone === 'care' ? '△' : '·';
    const label = `${dt.getMonth() + 1}월 ${dt.getDate()}일 ${WEEK[dt.getDay()]}요일 · ${day.score}점${tone === 'good' ? ' 좋은 날' : tone === 'care' ? ' 조심할 날' : ''}`;
    return `<button type="button" class="pt-calc vcal-cell${i === 0 ? ' today' : ''}" data-act="day" data-date="${day.date}" aria-label="${es(label)}">`
      + `<span class="pt-calw" style="font-size:8.5px">${WEEK[dt.getDay()]}</span>`
      + `<span>${dt.getDate()}</span>`
      + `<i class="pt-mark ${tone || 'none'}" aria-hidden="true">${mark}</i></button>`;
  }).join('');

  return `<section class="pt-pg pt-grain" data-page="4" data-label="10일 달력 · 공유" data-cube="공유">
    ${topRow('10일 달력 · 공유', dateSide(cal ? cal.label : '앞으로 10일'))}
    ${card(`${lab('앞으로 10일', 'var(--pt-earth)')}${hand('○ 좋은 날 · △ 조심', 14)}
      <div class="pt-strip" style="display:grid;grid-template-columns:repeat(10,1fr);gap:2px;text-align:center;margin-top:5px;">${strip}</div>
      <div class="pt-sub">좋은 날 ${goodDays}개 · 조심할 날 ${busy}개${goodList.length ? ` · 이달 좋은 날 ${es(goodList.slice(0, 6).join('·'))}일` : ''}</div>`,
    { cls: 'pt-slim', tilt: 'l2' })}
    ${card(`${lab('이달 달력')}
      <div class="pt-calnav">
        <button type="button" class="pt-mini" data-act="month-prev" aria-label="이전 달">${arrowSvg('l')}</button>
        <button type="button" class="pt-mini" data-act="month-next" aria-label="다음 달">${arrowSvg('r')}</button>
        <button type="button" class="pt-mini pt-mini-wide" data-act="year-sheet">12달</button>
        <button type="button" class="pt-mini pt-mini-wide" data-act="today-jump" aria-label="이번 달 오늘로 돌아가기">오늘로</button>
      </div>
      ${cal ? calGrid(app, cal, sel) : '<p class="pt-sub">생일을 넣으면 하루하루 운세가 열려요.</p>'}
      <div class="pt-daycard" id="cal-day" data-paper="1" data-act="detail" data-key="cal-day" role="button" tabindex="0" style="margin-top:auto">${paperDayInner(sel)}</div>`,
    { cls: 'pt-calcard pt-fill' })}
    ${shareCta('today')}
  </section>`;
}

export function renderToday(app) {
  if (!app.me || !app.sajuDetail || !app.self || !app.todayHub) return renderHome(app);
  return `<div class="pt-view on" id="pt-v-today">
    <div class="pt-sc" data-sc="today">
      ${todayScorePage(app)}${todayBasicPage(app)}${todaySelfDetailPage(app)}${todayFlowPage(app)}
    </div>
  </div>`;
}

/* ── 내사주 탭 ───────────────────────────────────────────── */

/** 1장 — 사주 여덟 글자 (일주·일간·별명·네 기둥) */
function mePillarsPage(app) {
  const sd = app.sajuDetail;
  const r = app.self;
  const day = sd.pillars.find((p) => p.isDay) || {};
  const order = ['hour', 'day', 'month', 'year'];
  const byKey = Object.fromEntries(sd.pillars.map((p) => [p.key, p]));
  const stemImg = STEM_IMAGE[day.stem] || {};
  const tags = [`${sd.strong.label} 기운`, `${sd.weak.label} 부족`];

  const cells = order.map((k) => {
    const p = byKey[k];
    if (!p) {
      return `<button type="button" class="pt-pil is-empty" data-act="pillar-sheet" data-key="${k}">
        <span class="pt-pil-k">때 기둥</span><b>?</b><span class="pt-pil-g">시간 모름</span></button>`;
    }
    return `<button type="button" class="pt-pil${p.isDay ? ' is-day' : ''}" data-act="pillar-sheet" data-key="${k}">
      <span class="pt-pil-k">${es(p.label)}</span><b>${es(p.stemHanja)}${es(p.branchHanja)}</b>
      <span class="pt-pil-g">${es(p.stem)}${es(p.branch)} · ${es(godPlain(p.stemGod))}</span></button>`;
  }).join('');

  return `<section class="pt-pg pt-grain" data-page="1" data-label="사주 여덟 글자" data-cube="사주">
    ${topRow('내 사주', sd.hasHour ? handSide(r.character.nickname, 20)
    : `<span class="pt-topside">${chip('출생시간 넣기', 'edit-me-time')}${handSide(r.character.nickname, 20)}</span>`)}
    <div class="pt-grid2 pt-grow">
      ${card(`${tape('right:18px;top:-11px;transform:rotate(5deg)')}
        ${lab('날 기둥')}
        <div class="pt-hanja">${es(day.stemHanja)}${es(day.branchHanja)}</div>
        <div class="pt-big">${es(day.stem)}${es(day.branch)}</div>
        <div class="pt-sub">${es(sd.dayPoint)}</div>
        <div class="pt-tags">${tags.map((t) => `<span class="pt-chip">#${es(t)}</span>`).join('')}${chip('사주 근거', 'open-why', 'data-why="me-1"')}</div>
        <div class="pt-hand-corner">${hand(clip(sd.geukguk.plain, 14), 15)}</div>`,
    { tilt: 'l2', cls: 'pt-tall', tap: 'me-ilju', tapAt: 'l', tapLabel: '펼쳐서 보기', style: 'background:var(--pt-wood-bg)' })}
      <div class="pt-col">
        ${card(`${lab('나를 뜻하는 글자')}<div class="pt-big">${es(day.stem)} ${es(day.stemHanja)}</div>
          <div class="pt-sub">${es(elLab(day.stemElement))} · ${es(stemImg.image || '')}</div>`, { tilt: 'r2', cls: 'pt-half', tap: 'me-daystem', tapLabel: '펼쳐서 보기' })}
        ${card(`${lab('별명', 'var(--pt-earth)')}<div class="pt-big">${es(r.character.nickname)}</div>
          <div class="pt-sub">${es(clip(r.character.tag, 18))}</div>`, { tilt: 'l2', cls: 'pt-half', tap: 'me-nickname', tapLabel: '펼쳐서 보기', style: 'background:var(--pt-earth-bg)' })}
      </div>
    </div>
    ${card(`${lab(`사주 여덟 글자 ${sd.hasHour ? '' : '· 때 기둥 비어 있음'}`)}${hand('누르면 기둥 풀이', 15)}
      <div class="pt-pils">${cells}</div>
      <div class="pt-rows" style="margin-top:auto; padding-top:12px">
        ${rowLine('타고난 결', sd.geukguk.plain, 40)}
        ${rowLine('균형', sd.strength.label, 30)}
      </div>`,
    { cls: 'pt-slim pt-fill' })}
    <div class="pt-handcenter">${hand(`계산 기준 · ${calcBasis(app.state.me || {})}`, 14)}</div>
  </section>`;
}

/** 2장 — 십성 분포 · 네 기둥의 십성 · 신살 */
function meTenGodPage(app) {
  const sd = app.sajuDetail;
  const max = Math.max(1, ...sd.godBars.map((b) => b.n));
  const bars = sd.godBars.map((b) => barLine(b.label, b.n, GOD_LINE[b.group], max)).join('');
  const pillarRows = ['year', 'month', 'day', 'hour'].map((k) => {
    const p = sd.panels?.[k];
    const names = p && !p.empty ? p.rows.map((x) => x.name).filter(Boolean).join(' · ') : '시간 모름';
    return rowLine(p && !p.empty ? p.label : '때 기둥', names, 40);
  }).join('');
  const core = sd.sinsal?.core || [];
  const second = sd.sinsal?.second || [];
  const salChips = [
    ...core.map((s) => `<span class="pt-chip on">${es(salPlain(s.name))}</span>`),
    ...second.map((s) => `<span class="pt-chip">${es(salPlain(s.name))}</span>`),
  ].join('');

  return `<section class="pt-pg pt-grain" data-page="2" data-label="타고난 성향과 특징" data-cube="성향">
    ${topRow('타고난 성향과 특징', handSide(sd.godTopLabel, 19))}
    ${card(`${lab('성향 분포')}
      <div class="pt-bars">${bars}</div>
      <div>${hand(`${sd.godTopLabel} 쪽이 제일 두꺼워요`, 16)}</div>`,
    { cls: 'pt-slim' })}
    ${card(`${lab('내 안의 4가지 성향')}<div class="pt-rows">${pillarRows}</div>`,
    { tilt: 'l2', cls: 'pt-slim', tap: 'me-ilju', tapAt: 'l', tapLabel: '펼쳐서 보기' })}
    ${card(`${lab('타고난 특징 · 핵심', 'var(--pt-earth)')}
      <div class="pt-tags">${salChips || '<span class="pt-chip">눈에 띄는 특징은 없어요</span>'}</div>
      ${core[0] ? `<div class="pt-sub">${es(clip(core[0].plain, 70))}</div>` : `<div class="pt-sub">${es('이 사주에서는 크게 튀는 특징 없이 담백한 편이에요.')}</div>`}`,
    { tilt: 'r2', cls: 'pt-slim', style: 'background:var(--pt-earth-bg)' })}
    ${card(`${lab('다섯 갈래, 한 줄 뜻', 'var(--pt-earth)')}
      <div class="pt-sub">내 힘은 내 몫을 챙기고 버티는 힘, 표현은 안에 있는 걸 꺼내 보여주는 힘이에요. 돈은 현실로 잡아 손에 쥐는 힘, 규칙은 평가와 기준 안에서 서는 힘, 배움은 받아들이고 채우는 힘이에요.</div>`,
    { tilt: 'l3', cls: 'pt-slim pt-hideshort', style: '' })}
    ${core[0] ? `<div class="pt-handcenter">${hand(clip(core[0].desc, 40), 14)}</div>` : ''}
  </section>`;
}

/** 3장 — 오행 분포 · 성향 */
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

  return `<section class="pt-pg pt-grain" data-page="3" data-label="기운과 성향" data-cube="기운">
    ${topRow('기운과 성향', handSide(sd.strength.innerPct != null ? `내 편 ${sd.strength.innerPct}%` : sd.strength.plain, 19))}
    ${card(`${lab('다섯 기운 분포')}<div class="pt-bars">${bars}</div>
      <div class="pt-tags">${chip('사주 근거', 'open-why', 'data-why="me-4"')}</div>`, { cls: 'pt-slim', tap: 'me-element', tapLabel: '펼쳐서 보기' })}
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

/** 4장 — 대운과 올해 */
function meDaeunPage(app) {
  const sd = app.sajuDetail;
  const cur = sd.daeun.current;
  const list = sd.daeun.list || [];
  const year = sd.year || {};
  const chips = list.slice(0, 8).map((x) => {
    const on = cur && x.startAge === cur.startAge;
    return `<span class="pt-chip${on ? ' on' : ''}">${x.startAge}~${x.endAge} ${es(x.ganzhi || '')}</span>`;
  }).join('');

  return `<section class="pt-pg pt-grain" data-page="4" data-label="큰 운과 올해" data-cube="큰운">
    ${topRow('큰 운과 올해', handSide(cur ? '지금 여기!' : '올해부터', 19))}
    ${card(`${tape('left:18px;top:-11px;transform:rotate(-4deg)')}
      ${lab(cur ? `지금 큰 운 · ${cur.startAge}~${cur.endAge}세` : '큰 운')}
      <div class="pt-hanja pt-hanja-sm">${es(cur ? (cur.ganzhi || '') : '–')}</div>
      <div class="pt-big">${es(cur ? `${godPlain(cur.stemGod)} 큰 운` : '시간을 넣으면 큰 운이 열려요')}</div>
      <div class="pt-sub">${es(cur ? clip(cur.tip || sd.strength.desc, 52) : sd.strength.desc)}</div>
      ${sticker('지금!', 'right:12px;top:-12px;transform:rotate(7deg);background:#fef9c3')}`,
    { tilt: 'l3', cls: 'pt-slim', tap: 'me-daeun', tapLabel: '펼쳐서 보기', style: 'background:var(--pt-wood-bg)' })}
    ${card(`${lab('10년 큰 운')}<div class="pt-tags">${chips}</div>
      <div>${chip('사주 근거', 'open-why', 'data-why="me-7"')}</div>`, { cls: 'pt-slim', tap: 'me-daeun', tapLabel: '펼쳐서 보기' })}
    ${card(`${lab(`올해 운세 · ${year.label || ''}`, 'var(--pt-earth)')}
      <div class="pt-big">${es(clip(year.head, 24))}</div>
      <div class="pt-sub">${es(clip(year.body, 60))}</div>
      <div class="pt-tags"><span class="pt-chip">${es(Array.isArray(year.pillar) ? year.pillar.join('') : (year.pillar || ''))} · ${es(godPlain(year.stemGod) || '')}</span>
        <span class="pt-chip">이달 ${es(Array.isArray(sd.month?.pillar) ? sd.month.pillar.join('') : (sd.month?.pillar || ''))} · ${es(godPlain(sd.month?.stemGod) || '')}</span></div>`,
    { tilt: 'r3', cls: 'pt-slim', tap: 'me-year', tapAt: 'l', tapLabel: '펼쳐서 보기', style: 'background:var(--pt-earth-bg)' })}
    ${shareCta('me')}
  </section>`;
}

export function renderMe(app) {
  if (!app.me || !app.sajuDetail || !app.self || !app.todayHub) return renderHome(app);
  return `<div class="pt-view on" id="pt-v-me">
    <div class="pt-sc" data-sc="me">
      ${mePillarsPage(app)}${meTenGodPage(app)}${meElementPage(app)}${meDaeunPage(app)}
    </div>
  </div>`;
}

/* ── 오늘케미 탭 ─────────────────────────────────────────── */

function pairEmptyPage(label, page, app) {
  const people = app?.people || [];
  if (!people.length) {
    return `<section class="pt-pg pt-grain" data-page="${page}" data-label="${label}" data-cube="케미">
    ${topRow(label, handSide('생일만', 18))}
    ${card(`${lab('아직 사람이 없어요')}
      <div class="pt-big">생일 하나로<br>오늘 케미가 열려요</div>
      <div class="pt-sub">이름과 생일만 넣으면 두 사람 사이가 바로 나와요. 시간은 몰라도 돼요.</div>
      ${hand('첫 사람을 올려보세요', 18)}`, { tilt: 'l2', cls: 'pt-empty', style: 'background:var(--pt-earth-bg)' })}
    <div class="pt-btnrow">
      <button type="button" class="pt-btn" data-act="open-add">+ 사람 추가</button>
      <button type="button" class="pt-btn-sub" data-act="go-home">홈으로</button>
    </div>
  </section>`;
  }
  /* v14.4.3 — 아직 이번 화면에서 상대를 고르지 않았을 때: 이전 상대 결과 대신 상대 선택 화면 */
  const what = label === '케미궁합' ? '궁합' : '오늘 케미';
  const goTab = label === '케미궁합' ? 'chemi' : 'todaychemi';
  const rows = people.map((p) => {
    const score = app.scores?.[p.id]?.score;
    return `<button type="button" class="pt-person" data-act="open-person" data-id="${d.esc(p.id)}" data-tab="${goTab}">
      <span class="pt-ava" style="background:${EL_BG[p.dayElement] || 'var(--pt-water-bg)'}">${es(d.initials(p.name))}</span>
      <span class="pt-pinfo"><b>${es(p.name)}</b>
        <span class="pt-sub">${es(relationOf(p))} · ${es(d.birthLabel(p.raw))}</span></span>
      <span class="pt-pscore-wrap"><b class="pt-pscore">${score ?? '–'}</b><i class="pt-pscore-k">오늘</i></span>
    </button>`;
  }).join('');
  return `<section class="pt-pg pt-grain" data-page="${page}" data-label="${label}" data-cube="케미" data-select="you">
    ${topRow(label, handSide('상대 고르기', 18))}
    ${card(`${lab('상대를 골라 주세요')}
      <div class="pt-big">누구와의 ${es(what)}인지<br>골라 주세요</div>
      <div class="pt-sub">아직 이번에 고른 상대가 없어요. 내 사람들에서 한 명을 누르거나, 새 사람 생일을 넣어 주세요.</div>
      ${hand('누르면 바로 열려요', 18)}`, { tilt: 'l2', cls: 'pt-empty', style: 'background:var(--pt-earth-bg)' })}
    <div class="pt-home-people">
      <div class="pt-people-head"><div class="pt-lab">내 사람들 · ${people.length}명</div></div>
      <div class="pt-people">${rows}</div>
    </div>
    <div class="pt-btnrow">
      <button type="button" class="pt-btn" data-act="open-add">+ 사람 추가</button>
      <button type="button" class="pt-btn-sub" data-act="go-home">홈으로</button>
    </div>
  </section>`;
}

/** 1장 — 오늘 온도차: 기본 궁합 대비 오늘 케미 · 나 vs 상대 온도차 · 오늘 이 기운 (v14.3.0) */
function pairTodayPage(app) {
  const v = pairView(app);
  const { pair, a, b, daily, golden } = v;
  const sh = daily.scoreShift || {};
  const story = pairDayStory(app, v);

  return `<section class="pt-pg pt-grain" data-page="1" data-label="오늘 온도차" data-cube="오늘">
    ${topRow(daily.pageLabel, dateSide(`${app.todayDate.getMonth() + 1}.${app.todayDate.getDate()} · 나 × ${b.name}`))}
    ${card(`${tape('left:18px;top:-11px;transform:rotate(-5deg)')}
      ${lab(daily.scoreLabel, '#1d4ed8')}
      <div class="pt-score">${pair.todayScore}<span>점</span></div>
      <div class="pt-big">${es(clip(daily.head, 34))}</div>
      <div class="pt-shift">
        <span class="pt-shift-k">기본 궁합 ${pair.score}점</span>
        <i class="pt-shift-ar" aria-hidden="true">→</i>
        <b class="pt-shift-v ${sh.dir || 'same'}">오늘 ${pair.todayScore}점</b>
        <em class="pt-shift-d ${sh.dir || 'same'}">${es(sh.label || '')}</em>
      </div>
      <div class="pt-story" data-story="todaychemi">
        <div class="pt-story-k">오늘 둘 사이 하루 이야기</div>
        <div class="pt-story-t">${es(story)}</div>
      </div>
      <div class="pt-sub">${es(clip(daily.scoreWhy, 78))}</div>
      <div>${hand(golden ? `${daily.timeLabel} ${golden}` : daily.gapWord, 16)}</div>
      <div class="pt-tags">
        <span class="pt-chip">나 · ${es(daily.tempA.word)}</span>
        <span class="pt-chip">${es(b.name)} · ${es(daily.tempB.word)}</span>
        ${chip('사주 근거', 'open-why', 'data-why="chemi-3"')}
      </div>
      ${sticker('오늘!', 'right:14px;top:-12px;transform:rotate(7deg);background:#fef9c3')}`,
    { tilt: 'l2', tap: 'chemi-today', tapLabel: '펼쳐서 보기', style: 'background:var(--pt-water-bg)' })}
    ${todayPairSajuPuri(app, v)}
    <div class="pt-grid2 pt-quad">
      ${card(`${lab('오늘 온도차')}
        ${hand(daily.gapWord, 15)}
        <div class="pt-rows">
          ${rowLine('나', `${daily.tempA.word} · ${daily.godA}`, 26)}
          ${rowLine(b.name, `${daily.tempB.word} · ${daily.godB}`, 26)}
        </div>
        <div class="pt-sub">${es(clip(daily.gapLine, 54))}</div>`,
    { tilt: 'l2', cls: 'pt-third', tap: 'chemi-today', style: 'background:var(--pt-wood-bg)' })}
      ${card(`${lab(daily.bondsLabel, 'var(--pt-earth)')}
        <div class="pt-mini-body">${es(clip(daily.bondsText, 48))}</div>
        <div class="pt-rows">
          ${rowLine('오늘 기운', `${daily.iljinLabel} · ${daily.todayEl} 기운`, 24)}
          ${rowLine('나', `${daily.godA} · ${daily.brA}`, 22)}
          ${rowLine(b.name, `${daily.godB} · ${daily.brB}`, 22)}
        </div>`,
    { tilt: 'r2', cls: 'pt-third', tap: 'chemi-today', style: 'background:var(--pt-earth-bg)' })}
    </div>
    ${card(`${lab(daily.lineLabel)}
      <div class="pt-big pt-quote">“${es(clip(daily.lineQuote, 54))}”</div>
      <div class="pt-tags"><span class="pt-chip">${es(v.rel)}</span><span class="pt-chip">기본 궁합 ${pair.score}점</span></div>`,
    { cls: 'pt-slim' })}
  </section>`;
}

/** 2장 — 하루 시간선 4장면: 오늘 둘의 온도차와 첫 호흡 · 화제와 한 끼·장소 · 칭찬과 피할 말 · 오늘 밤과 내일 (v14.6.0) */
function pairBasicPage(app) {
  const v = pairView(app);
  const { b, rel, pair, daily } = v;
  const topics = paperTopics(app);
  const idx = (app.ui.topicIdx || 0) % Math.max(1, topics.length);
  const topic = topics[idx] || daily.topic;
  const [b1, b2, b3, b4] = basicDeckOf(app, v, { topic });
  const md = `${app.todayDate.getMonth() + 1}.${app.todayDate.getDate()}`;
  const wd = WEEK[app.todayDate.getDay()];

  return `<section class="pt-pg pt-grain pt-pg-tall" data-page="2" data-label="오늘 일상팁 4장면" data-cube="일상팁">
    <div class="pt-top">
      <span class="pt-title">오늘 케미</span>
      <span class="pt-date">${es(`${md} ${wd}요일 · 나 × ${b.name}`)}</span>
    </div>
    <div class="pt-strip">
      <span class="pt-chip on">${es(rel)}</span>
      <span class="pt-chip">오늘 ${pair.todayScore}점</span>
      <span class="pt-chip">기본 궁합 ${pair.score}점</span>
      ${hand('4장면이 매일 새로 나와요', 14.5)}
    </div>
    ${card(`${tape('left:18px;top:-11px;transform:rotate(-5deg)')}
      ${sticker('오늘!', 'right:14px;top:-12px;transform:rotate(7deg);background:#fef9c3')}
      ${lab(`① ${b1.title}`, '#1d4ed8')}
      <div class="pt-big">${b1.big}</div>
      <div class="pt-sub">${es(b1.sub)}</div>
      <div class="pt-tags">${b1.tags.map((t) => `<span class="pt-chip">${es(t)}</span>`).join('')}</div>
      ${b1.hand ? `<div class="pt-handcenter" style="margin-top:4px">${hand(b1.hand, 14)}</div>` : ''}`,
    { tilt: 'l2', cls: 'pt-hcard', tap: 'basic-1', style: 'background:var(--pt-water-bg)' })}
    <div class="pt-grid2 pt-quad">
      ${card(`${lab(`② ${b2.title}`, 'var(--pt-earth)')}
        <div class="pt-big pt-quote" id="pt-topic">${es(b2.mid)}</div>
        <div class="pt-say">${es(b2.say)}</div>
        <div class="pt-sub">${es(b2.sub)}</div>
        <div class="pt-tags">${chip('다른 주제 ↻', 'topic-shuffle')}${chip('톡 그대로 복사', 'copy-first', `data-text="${d.esc(b2.copySay)}"`)}</div>`,
    { tilt: 'l2', cls: 'pt-third', tap: 'basic-2', style: 'background:var(--pt-wood-bg)' })}
      ${card(`${lab(`③ ${b3.title}`, '#1d4ed8')}
        <div class="pt-big pt-quote">${es(b3.mid)}</div>
        <div class="pt-sub">${es(b3.sub)}</div>
        ${hand(b3.hand, 13)}`,
    { tilt: 'r2', cls: 'pt-third', tap: 'basic-3', style: 'background:var(--pt-earth-bg)' })}
    </div>
    ${card(`${sticker('내일!', 'right:14px;top:-12px;transform:rotate(7deg);background:#fef9c3')}
      ${lab(`④ ${b4.title}`)}
      <div class="pt-big">${es(b4.dateLine)}<br>${es(b4.head)}</div>
      <div class="pt-sub">${es(b4.sub)}</div>
      <div class="pt-tags">${b4.tags.map((t) => `<span class="pt-chip">${es(t)}</span>`).join('')}</div>`,
    { tilt: 'l2', cls: 'pt-hcard', tap: 'basic-4', style: 'background:var(--pt-wood-bg)' })}
    <div class="pt-handcenter"><span class="pt-hand" style="font-size:15px">4장면 모두 눌러서 스토리로 볼 수 있어요</span></div>
  </section>`;
}

/** 3장 — 둘 사이 속사정 6가지: 13종 관계에 맞춰 자동 전환 (v14.6.0 · 자물쇠·가격 없이 전부 열림) */
function pairDetailPage(app) {
  const v = pairView(app);
  const { a, b, pair } = v;
  const meta = familyMetaOf(v.rel);
  const items = detailDeckOf(app, v);
  const md = `${app.todayDate.getMonth() + 1}.${app.todayDate.getDate()}`;
  const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥'];

  return `<section class="pt-pg pt-grain pt-pg-tall" data-page="3" data-label="${es(meta.heading)}" data-cube="속사정">
    <div class="pt-top">
      <span class="pt-title">${es(meta.heading)}</span>
      <span class="pt-date">${es(`${md} · ${a.name} × ${b.name}`)}</span>
    </div>
    <div class="pt-detailbar">
      <span class="pt-tape" aria-hidden="true"></span>
      <div class="pt-detailbar-title">${es(meta.line)}</div>
      <div class="pt-detailbar-sub">${es(meta.sectionSub)}</div>
    </div>
    <div class="pt-pstrip">
      <span class="pt-chip on">${es(meta.pill)}</span>
      <span class="pt-chip">오늘 ${pair.todayScore}점</span>
      ${hand(meta.strip, 14)}
    </div>
    ${items.map((it, i) => card(`<div class="pt-dhead">
      <span class="pt-dtitle">${CIRCLED[i] || it.no} ${es(it.title)}</span>
      <span class="pt-pill-open">${es(it.pill)}${TAP_ARROW}</span>
    </div>
    <div class="pt-dteaser">${es(it.teaser)}</div>
    <div class="pt-tags">${it.chips.map((c) => `<span class="pt-chip">${es(c)}</span>`).join('')}</div>`,
    { cls: 'pt-dcard', tilt: i % 2 === 0 ? 'l3' : 'r3', style: `background:${it.bg}`, tap: it.key, tapLabel: false })).join('')}
    <div class="pt-handcenter"><span class="pt-hand" style="font-size:15px">${es(meta.foot)}</span></div>
  </section>`;
}

/** 보기 방식 두 칸 — 직장 4종은 '일할 때/사석에서', 나머지는 '편하게/조심스럽게'(기본이 앞) */
function modeTabsFor(rel, mode, modeDefault) {
  const work = ['상사', '동료', '부하직원', '거래처'];
  if (work.includes(rel)) return [['work', '일할 때'], ['life', '사석에서']];
  if (['썸', '연인', '배우자'].includes(rel)) return [['life', '사석에서'], ['work', '마주 앉았을 때']];
  return [['life', '편하게'], ['work', '예의 갖춰서']];
}

/** '미영 쪽은 …' 앞의 이름을 덜어 낸다 — 줄 라벨에 이미 이름이 있다 */
function speakText(text, name) {
  const t = String(text || '');
  const n = String(name || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!n) return t;
  return t.replace(new RegExp(`^${n}\\s*(님은|님께는|님께|쪽은|쪽 말투는)?\\s*`), '');
}

/** 3장 — 오늘 관계 모드. 동료는 [일할 때], 친구·연인은 [사석에서]가 기본으로 열린다 */
function pairModePage(app) {
  const v = pairView(app);
  const { a, b, rel, daily, golden, avoidHour, mode } = v;
  const rows = mode === 'work' ? daily.workRows : daily.lifeRows;
  /* 3장 첫 줄 — 관계 13종마다 다른 때 이름을 쓴다 */
  const TIME_LABELS = {
    상사: { best: '보고하기 좋은 때', worst: '말 아껴야 할 때' },
    동료: { best: '일할 때 잘 맞는 때', worst: '업무로 부딪히는 때' },
    부하직원: { best: '말 걸기 좋은 때', worst: '피드백 피할 때' },
    거래처: { best: '연락하기 좋은 때', worst: '조건이 어긋나는 때' },
    썸: { best: '연락이 닿는 때', worst: '답장이 늦는 때' },
    연인: { best: '마음이 열리는 때', worst: '부딪히기 쉬운 때' },
    배우자: { best: '말이 통하는 때', worst: '피곤이 올라오는 때' },
    부모님: { best: '통화가 이어지는 때', worst: '말이 어긋나는 때' },
    '형제·자매': { best: '연락이 닿는 때', worst: '티격태격하는 때' },
    '장인·장모': { best: '인사드리기 좋은 때', worst: '조심해야 할 때' },
    시부모님: { best: '연락 올리기 좋은 때', worst: '눈치 보이는 때' },
    친척: { best: '안부하기 좋은 때', worst: '어색해지기 쉬운 때' },
    친구: { best: '분위기 좋은 때', worst: '농담이 세지는 때' },
  };
  const timeLabels = TIME_LABELS[rel] || TIME_LABELS.친구;

  return `<section class="pt-pg pt-grain" data-page="4" data-label="관계 모드 · 공유" data-cube="공유">
    ${topRow('오늘 관계 모드', handSide(rel, 18))}
    ${card(`${lab('오늘 관계 모드')}${hand(mode === v.modeDefault ? '이 관계는 여기부터 봐요' : '눌러서 바로 바꿔요', 15)}
      <div class="pt-tags" role="tablist" aria-label="보는 방식">
        ${modeTabsFor(rel, mode, v.modeDefault).map(([k, l]) => `<button type="button" class="pt-chip${mode === k ? ' on' : ''}" data-act="pair-mode" data-key="${k}" role="tab" aria-selected="${mode === k}">${l}</button>`).join('')}
      </div>
      <div class="pt-rows">
        ${rowLine(timeLabels.best, golden || daily.planSide, 24)}
        ${rowLine(timeLabels.worst, avoidHour || '길게 붙는 약속', 24)}
      </div>
      <div class="pt-rows">${rows.map((r) => rowLine(r.k, r.v, 54)).join('')}</div>
      <div class="pt-handcenter" style="margin-top:6px">${hand(mode === 'work' ? daily.handMode : daily.handLife, 15)}</div>`,
    { cls: '', tilt: 'l2', tap: 'today-chemi-mode', tapLabel: '펼쳐서 보기', style: 'background:var(--pt-wood-bg)' })}
    ${card(`${lab(daily.talkCardLabel, 'var(--pt-earth)')}
      <div class="pt-rows">
        ${rowLine(a.name, speakText(daily.talkA, a.name), 56)}
        ${rowLine(b.name, speakText(daily.talkB, b.name), 56)}
      </div>
      <div class="pt-tags"><span class="pt-chip">${es(clip(daily.comfort, 30))}</span></div>`,
    { tilt: 'r2', cls: 'pt-slim', tap: 'today-chemi-talk', style: 'background:var(--pt-earth-bg)' })}
    <div class="pt-btnrow">
      <button type="button" class="pt-btn" data-act="go-chemi-fit">케미궁합 자세히 보기</button>
      <button type="button" class="pt-btn-sub" data-act="go-home">상대 바꾸기</button>
    </div>
    ${shareCta('todayChemi')}
  </section>`;
}

export function renderTodayChemi(app) {
  if (!app.me) return renderHome(app);
  const pages = app.pair
    ? `${pairTodayPage(app)}${pairBasicPage(app)}${pairDetailPage(app)}${pairModePage(app)}`
    : pairEmptyPage('오늘 케미', 1, app);
  return `<div class="pt-view on" id="pt-v-todaychemi">
    <div class="pt-sc" data-sc="todaychemi">${pages}</div>
  </div>`;
}

/* ── 케미궁합 탭 ─────────────────────────────────────────── */

function pairScorePage(app) {
  const v = pairView(app);
  const { pair, a, b, rel } = v;
  const tags = (pair.chips || []).slice(0, 3)
    .map((t) => String(t).replace(/^#/, '').replace(/_/g, ' '));

  return `<section class="pt-pg pt-grain" data-page="1" data-label="케미 지수" data-cube="케미">
    ${topRow('케미궁합', dateSide(`나 × ${b.name}`))}
    ${card(`${tape('left:18px;top:-11px;transform:rotate(-5deg)')}
      ${lab('사주 궁합')}
      <div class="pt-big pt-big-2">${es(a.dayStem)}${es(a.dayBranch)} × ${es(b.dayStem)}${es(b.dayBranch)}</div>
      <div class="pt-sub">태어난 날의 여덟 글자로 두 사람 결이 어디서 통하고 어디서 부딪히는지 봐요. 오늘 기운은 ‘오늘케미’ 탭에 따로 담았어요.</div>
      <div class="pt-tags">${tags.map((t) => `<span class="pt-chip">#${es(t)}</span>`).join('')}<span class="pt-chip">${es(rel)}</span>${chip('사주 근거', 'open-why', 'data-why="chemi-1"')}</div>`,
    { tilt: 'l2', cls: 'pt-slim', tap: 'chemi-us', tapLabel: '펼쳐서 보기', style: 'background:var(--pt-wood-bg)' })}
    ${chemiSajuPuri(app, v)}
    ${card(`${lab('케미 지수')}
      <div class="pt-poster-score">${pair.score}<span style="font-size:13px;font-weight:800">점</span></div>
      <div class="pt-big">${es(pair.band.label)}</div>
      <div class="pt-sub">${es(clip(pair.band.line, 58))}</div>
      ${pair.score >= 80 ? stamp('케미 인증', 'right:14px;top:-12px;font-size:12px') : ''}
      <div class="pt-tags"><span class="pt-chip">${es(pair.how.badge || pair.how.label)}</span></div>
      <div class="pt-handcenter" style="margin-top:auto; padding-top:8px">${hand('숫자보다 어디서 부딪히는지가 먼저예요', 14)}</div>`,
    { tilt: 'r2', cls: 'pt-slim pt-fill', tap: 'chemi-score', tapAt: 'l', tapLabel: '펼쳐서 보기', style: 'background:var(--pt-fluoro)' })}
    ${card(`${lab('점수 구성')}
      <div class="pt-rows">
        ${rowLine('나를 뜻하는 글자', `${a.dayStem} · ${b.dayStem} → ${pair.stemLine || pair.stemRelation}`, 44)}
        ${rowLine('아래 글자', `${a.dayBranch} · ${b.dayBranch} → ${RELATION_PLAIN[pair.branchRelation] || pair.branchRelation}`, 40)}
        ${rowLine('기운', pair.elementLine || '', 44)}
      </div>
      <div class="pt-tags">${chip('사주 근거', 'open-why', 'data-why="chemi-2"')}</div>`,
    { cls: 'pt-slim', tap: 'chemi-score', tapLabel: '펼쳐서 보기' })}
  </section>`;
}

/** 2장 — 오행의 결 · 잘 맞는 점/부딪히는 점 · 실전 처방 */
function pairElementPage(app) {
  const v = pairView(app);
  const { pair, a, b, point, fitPoint, fightPoint, rem } = v;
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

  return `<section class="pt-pg pt-grain" data-page="2" data-label="기운의 결" data-cube="기운">
    ${topRow('기운의 결', handSide(pair.elementRelation?.type === '비' ? '같은 결' : (pair.elementLine || ''), 17))}
    ${card(`${lab(`나 vs ${b.name}`)}
      <div class="pt-bars">${twoBars}</div>
      <div class="pt-sub">${es(clip(pair.elementLine || '', 60))}</div>
      ${fill ? `<div>${hand(clip(fill, 30), 15)}</div>` : ''}`,
    { cls: 'pt-slim', tap: 'chemi-us', tapLabel: '펼쳐서 보기' })}
    <div class="pt-grid2 pt-quad">
      ${card(`${lab('잘 맞는 점')}<div class="pt-mini-body">${es(clip(fitPoint || point, 48))}</div>`,
    { tilt: 'l2', cls: 'pt-third', tap: 'chemi-fit', style: 'background:var(--pt-wood-bg)' })}
      ${card(`${lab('부딪히는 점', '#b91c1c')}<div class="pt-mini-body">${es(clip(fightPoint, 48))}</div>
        ${stamp('주의', 'right:8px;bottom:8px;font-size:10px;border-width:2px')}`,
    { tilt: 'r2', cls: 'pt-third', tap: 'chemi-fight', tapAt: 'l', tapLabel: '펼쳐서 보기', style: 'background:var(--pt-fire-bg)' })}
    </div>
    ${card(`${lab('실전 처방', '#1d4ed8')}
      <div class="pt-rows">
        ${rowLine('피할 말', (rem.mines || [])[0] || '', 52)}
        ${rowLine('피할 행동', (rem.mines || [])[1] || '', 52)}
        ${rowLine('건넬 말', rem.opener || '', 52)}
        ${rowLine('기분 풀기', rem.praise?.say || '', 52)}
        ${rowLine('어울리는 곳', rem.place || '', 40)}
      </div>
      <div class="pt-tags">${chip('처방 자세히', 'open-prescription')}</div>`,
    { cls: 'pt-slim pt-grow', tap: 'chemi-action2', tapLabel: '펼쳐서 보기', style: 'background:var(--pt-water-bg)' })}
  </section>`;
}

/** 3장 — 세로 롱 이미지 저장 · 초대 링크 · 상대 정보 */
function pairSavePage(app) {
  const v = pairView(app);
  const { pair, a, b, rel, voice } = v;
  const tags = (pair.chips || []).slice(0, 3)
    .map((t) => String(t).replace(/^#/, '').replace(/_/g, ' '));

  return `<section class="pt-pg pt-grain" data-page="3" data-label="저장 · 초대" data-cube="저장">
    ${topRow('저장 · 초대', handSide('한 장으로', 19))}
    ${card(`${tape('left:50%;top:-11px;transform:translateX(-50%) rotate(-3deg)')}
      ${lab('SAJU-CHEMI')}
      <div class="pt-big pt-big-2">나 × ${es(b.name)}</div>
      <div class="pt-poster-score">${pair.score}점</div>
      <div class="pt-big">${es(clip(pair.band.label, 20))}</div>
      <div class="pt-tags">${tags.map((t) => `<span class="pt-chip">#${es(t)}</span>`).join('')}<span class="pt-chip">${es(rel)}</span></div>
      ${pair.score >= 80 ? stamp('케미 인증', 'right:14px;top:-12px;font-size:12px') : ''}
      ${sticker('★', 'left:10px;top:-13px;transform:rotate(-8deg);background:#fef9c3')}`,
    { tilt: 'l2', cls: 'pt-poster pt-grow', style: 'background:var(--pt-wood-bg)' })}
    ${card(`${lab('상대 정보')}
      <div class="pt-mini-body">${es(b.name)} · ${es(birthText(b.raw?.birth) || '')} · ${es(b.raw?.time || '시간 모름')}<br>${b.raw?.gender === 'M' ? '남성' : '여성'} · ${es(rel)} · ${b.raw?.cal === 'lunar' ? '음력' : '양력'}</div>
      <div class="pt-tags">${chip('상대 정보 수정', 'open-edit-person', `data-id="${d.esc(b.id)}"`)}</div>`,
    { cls: 'pt-slim' })}
    ${shareCta('chemi')}
    <div class="pt-handcenter">${hand(voiceLabelFor(rel, pair.score) || '저장이 안 되면 길게 눌러 저장', 15)}</div>
  </section>`;
}

export function renderChemi(app) {
  if (!app.me) return renderHome(app);
  const pages = app.pair
    ? `${pairScorePage(app)}${pairElementPage(app)}${pairSavePage(app)}`
    : pairEmptyPage('케미궁합', 1, app);
  return `<div class="pt-view on" id="pt-v-chemi">
    <div class="pt-sc" data-sc="chemi">${pages}</div>
  </div>`;
}

/** 대화 주제 셔플 — 관계별 대화 질문만 담는다 (v14.1)
 *  갈등 설명문(`talkOf().point`)은 `다른 주제 ↻`에 끼우지 않는다 — 주제가 아닌 문장이 나오던 원인
 */
export function paperTopics(app) {
  if (!app.pair) return [];
  const out = [];
  try {
    const v = pairView(app);
    if (v?.daily?.topic) out.push(v.daily.topic);
    (v?.daily?.topics || []).forEach((t) => { if (t && !out.includes(t)) out.push(t); });
  } catch (e) { /* noop */ }
  const day = app.pair.today?.topic;
  if (day && !out.includes(day)) out.push(day);
  return [...new Set(out.filter(Boolean))];
}


/* ── 껍데기: 아치 타일 · 하단 5탭 · 스크롤 ─────────────────── */

/* v13 — 하단 고정 5탭. 라벨은 390px에서 한 줄로 들어가야 한다 */
export const TABS = [
  ['home', '🏠', '홈'],
  ['today', '☀️', '오늘'],
  ['me', '📜', '내사주'],
  ['todaychemi', '💘', '오늘케미'],
  ['chemi', '💞', '케미궁합'],
];
export const PAIR_TABS = ['todaychemi', 'chemi'];

/** 화면 한 벌 — 홈/오늘/내사주/오늘케미/케미궁합 + 반원 큐브 장 네비 + 하단 탭 5개 */
export function renderApp(app) {
  const tab = app.tab === 'today' || app.tab === 'me' || app.tab === 'todaychemi' || app.tab === 'chemi'
    ? app.tab : 'home';
  const body = app.invite ? ''
    : tab === 'today' ? renderToday(app)
      : tab === 'me' ? renderMe(app)
        : tab === 'todaychemi' ? renderTodayChemi(app)
          : tab === 'chemi' ? renderChemi(app)
            : renderHome(app);
  const tabs = TABS.map(([key, icon, label]) => `<button type="button" data-act="tab" data-tab="${key}" class="${tab === key ? 'on' : ''}" aria-current="${tab === key ? 'page' : 'false'}"><span class="ti" aria-hidden="true">${icon}</span><span class="tn">${label}</span></button>`).join('');
  /* 사람이 없으면 케미 탭은 빈 장 한 장 — 큐브 아치도 띄우지 않는다. 홈에서는 항상 숨김 */
  const arcOn = PAIR_TABS.includes(tab) ? Boolean(app.pair) : tab !== 'home';
  return `<div class="pt-phone">
    ${body}
    <div class="pt-arcbar${arcOn ? ' on' : ''}" id="pt-arcbar" data-arc="${tab}">
      <div class="pt-cubedeck" id="pt-cubedeck" role="navigation" aria-label="장 바로가기"></div>
      <button type="button" class="pt-arccap" id="pt-arccap" data-act="arc-capsule" aria-label="다음 장"></button>
    </div>
    <div class="pt-tabbar" id="pt-tabbar" role="tablist" aria-label="화면 고르기">${tabs}</div>
  </div>`;
}

let rafId = 0;

function pageHeight(sc) {
  return sc ? sc.clientHeight || 1 : 1;
}

/** v14.2.9 — 반원 큐브 네비 아래 작은 캡슐 문구
 *  1/4 · 오늘 · 3장 남음  /  마지막 장: 4/4 · 달력 · ↑ 처음으로 */
export function arcNavState(labels, idx) {
  const list = (labels || []).map((s) => String(s || '').replace(/\s+/g, ' ').trim());
  const total = Math.max(1, list.length);
  const last = total - 1;
  const i = Math.min(last, Math.max(0, Number(idx) || 0));
  const left = last - i;
  const label = list[i] || '';
  if (left > 0) {
    const next = list[i + 1] || '';
    return {
      last: false, dir: 'next', index: i + 1, total, label, next,
      leftText: `${left}장 남음`, target: i + 1,
      text: `${i + 1}/${total} · ${label} · ${left}장 남음`,
      aria: `${i + 1}장 ${label} — 다음 장 ${next}로`,
    };
  }
  return {
    last: true, dir: 'top', index: total, total, label, next: list[0] || '',
    leftText: '↑ 처음으로', target: 0,
    text: `${total}/${total} · ${label} · ↑ 처음으로`,
    aria: `처음으로 ${list[0] || ''} — 맨 위로`,
  };
}

/** v14.2.9 — 반원 호 위 큐브 자세(offset = i - 현재 장)
 *  0: 중앙 위로 크게·똑바로 / ±1: 좌우로 내려가며 기울어짐 /
 *  |offset| >= 2: 호 바깥으로 더 내려가 작고 투명하게 (그래도 누를 수는 있다) */
export function cubePose(offset) {
  const off = Number(offset) || 0;
  const a = Math.abs(off);
  const dir = off === 0 ? 0 : (off < 0 ? -1 : 1);
  if (a === 0) return { dx: 0, dy: -14, rot: 0, scale: 1.12, opacity: 1, z: 5, far: false };
  if (a === 1) return { dx: dir * 76, dy: -6, rot: dir * 15, scale: 0.86, opacity: 0.95, z: 4, far: false };
  if (a === 2) return { dx: dir * 122, dy: 22, rot: dir * 27, scale: 0.68, opacity: 0.55, z: 3, far: true };
  return { dx: dir * 152, dy: 38, rot: dir * 34, scale: 0.52, opacity: 0.30, z: 2, far: true };
}

/** 각 장의 짧은 큐브 라벨 — data-cube 우선, 없으면 장 제목의 첫 토막 */
export function cubeLabelOf(pg, i) {
  const cube = String(pg?.dataset?.cube || '').trim();
  if (cube) return cube;
  const label = String(pg?.dataset?.label || '').trim();
  const first = label.split(/\s*·\s*/)[0].split(' ')[0];
  return (first || `${i + 1}`).slice(0, 4);
}

/** v14.2.9 — 하단 5탭 바로 위 반원 큐브 장 네비게이션
 *  모든 장(.pt-pg)마다 짧은 라벨 큐브(data-act="jump-page", data-page="i")를 만들고,
 *  스크롤에 따라 현재 장 큐브는 중앙 위로, 좌우 큐브는 반원 호를 따라 기울어지게 CSS transition으로 옮긴다.
 *  아치 아래 캡슐은 `1/4 · 오늘 · 3장 남음`, 마지막 장에서는 `4/4 · 달력 · ↑ 처음으로`. */
export function mountPaper(app) {
  const sc = document.querySelector('.pt-sc.on') || document.querySelector('.pt-sc');
  const arc = document.getElementById('pt-arcbar');
  const deck = document.getElementById('pt-cubedeck');
  const cap = document.getElementById('pt-arccap');
  if (!sc || !arc || !deck || !arc.classList.contains('on')) return;

  const pages = Array.from(sc.querySelectorAll('.pt-pg'));
  if (!pages.length) return;
  const view = arc.dataset.arc || app.tab || 'me';
  const labels = pages.map((pg, i) => cubeLabelOf(pg, i));
  const lastPos = Math.max(0, pages.length - 1);
  const escAttr = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  deck.innerHTML = labels.map((label, i) => {
    const full = pages[i].dataset.label || label;
    return `<button type="button" class="pt-cube" data-act="jump-page" data-page="${i}" data-tone="${i % 4}" aria-label="${i + 1}장 ${escAttr(full)} — 바로 가기">${d.esc(label)}</button>`;
  }).join('');
  const cubes = Array.from(deck.querySelectorAll('.pt-cube'));
  let cur = -1;

  /* v14.4.0 — 장마다 높이가 달라도(일상팁 4장면·속사정 6가지는 길다) 각 장의 위쪽 위치로 현재 장을 찾는다 */
  const topOf = (pg) => {
    const scRect = sc.getBoundingClientRect();
    return Math.max(0, Math.round(pg.getBoundingClientRect().top - scRect.top + sc.scrollTop));
  };
  const idxNow = () => {
    const at = sc.scrollTop + 12;
    let idx = 0;
    for (let i = 0; i < pages.length; i += 1) {
      if (topOf(pages[i]) <= at) idx = i;
    }
    return Math.min(lastPos, Math.max(0, idx));
  };

  const renderArc = () => {
    const idx = idxNow();
    if (idx !== cur) {
      cur = idx;
      cubes.forEach((el, i) => {
        const off = i - idx;
        const p = cubePose(off);
        el.style.transform = `translate(-50%, 0) translate(${p.dx}px, ${p.dy}px) rotate(${p.rot}deg) scale(${p.scale})`;
        el.style.opacity = String(p.opacity);
        el.style.zIndex = String(p.z);
        el.classList.toggle('is-on', off === 0);
        el.classList.toggle('is-far', p.far);
        el.setAttribute('aria-current', off === 0 ? 'true' : 'false');
      });
      if (cap) {
        const st = arcNavState(labels, idx);
        cap.textContent = st.text;
        cap.classList.toggle('is-last', st.last);
        cap.setAttribute('aria-label', st.aria);
      }
    }
    if (!app.ui.paperPage) app.ui.paperPage = {};
    app.ui.paperPage[view] = idx;
  };

  const onScroll = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(renderArc);
  };
  sc.addEventListener('scroll', onScroll, { passive: true });

  /* 다시 그려도 보던 장을 지킨다 */
  const saved = Math.min(lastPos, app.ui.paperPage?.[view] || 0);
  if (saved) sc.scrollTop = topOf(pages[saved]);
  renderArc();
  window.addEventListener('resize', renderArc);
}

/** 지금 보고 있는 장 번호 — 각 장의 위쪽 위치 기준(장 높이가 달라도 맞다) */
export function paperPageIndex(app) {
  const sc = document.querySelector('.pt-sc.on') || document.querySelector('.pt-sc');
  if (!sc) return 0;
  const pages = Array.from(sc.querySelectorAll('.pt-pg'));
  if (!pages.length) return 0;
  const scRect = sc.getBoundingClientRect();
  const at = sc.scrollTop + 12;
  let idx = 0;
  pages.forEach((pg, i) => {
    const top = Math.max(0, Math.round(pg.getBoundingClientRect().top - scRect.top + sc.scrollTop));
    if (top <= at) idx = i;
  });
  return Math.min(pages.length - 1, Math.max(0, idx));
}

/** 지면 번호로 바로 넘긴다 — smooth면 부드럽게 스크롤 */
export function scrollPaperTo(page, smooth = false) {
  const sc = document.querySelector('.pt-sc.on') || document.querySelector('.pt-sc');
  if (!sc) return;
  const pages = Array.from(sc.querySelectorAll('.pt-pg'));
  const i = Math.min(pages.length - 1, Math.max(0, Number(page) || 0));
  let target = i * pageHeight(sc);
  if (pages[i]) {
    const scRect = sc.getBoundingClientRect();
    target = Math.max(0, Math.round(pages[i].getBoundingClientRect().top - scRect.top + sc.scrollTop));
  }
  if (smooth) sc.scrollTo({ top: target, behavior: 'smooth' });
  else sc.scrollTop = target;
}
