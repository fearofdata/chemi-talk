/**
 * 화면 렌더 — 풀스크린 피드 (순수 문자열 템플릿). 이벤트는 main.js 위임 처리.
 * 탭 3개: 내 사람들(카탈로그) · 케미 토크(7쪽 피드) · 나(오늘·원국·달력·운세 서사 피드)
 * 지면 한 장은 100dvh 안에서 끝난다 — 안쪽 스크롤 없이 지면을 나눠 담는다.
 */
import { powerDynamic, originOf, todayPairView, remedyOf, analyzeGroup, pick, pairGolden } from '../core/scoring.js';
import { SITUATIONS } from '../content/archetype.js';
import { SAMPLE_PEOPLE } from '../content/samples.js';
import { ELEMENT_LABEL, TEN_GOD_GROUP, godPlain } from '../core/saju.js';
import { NEXT, CALM, DAY_CHECK, PAIR_CHECK } from '../content/trust.js';
import { calcBasis } from './evidence.js';
import { lunarNote } from '../core/lunar.js';
import { STEM_IMAGE, BRANCH_IMAGE, ELEMENT_TRAIT, GOD_GROUP_LABEL, RELATION_PLAIN } from '../content/sajuReport.js';
import {
  RELATIONS, RELATION_META, relationOf, metaOf, defaultModeFor, WORK_GROUP, WORK_VOICE, WORK_ROLE,
  WORK_MEET, WORK_PRAISE, FRIEND_LABEL, LOVE_LINE, friendTone, relationSelectHtml,
} from '../content/relation.js';
import { voicePackOf, fixOf } from '../content/relationVoice.js';
import { pairDailyOf, siblingWordOf } from '../content/pairDaily.js';
import {
  page, vField, vTodayScore, vNum, vGlyph, vDuo, vBars, vPillars, vMonth, vSplit, vFlow, vClock, vMoves, vPoster,
  feedShell, topbar, tabbar, clip, clip2, clipLines, safe, makeLedger, pad2, colorHex, colorSoft, hjNote,
  EL_HANJA, legendHtml, monthGrid,
} from './feed.js';
import { birthText, timeParts, parseBirth } from '../core/parseInput.js';
import * as d from './dom.js';

const hanjaOfStem = (stem) => (STEM_IMAGE[stem] || {}).hanja || '';
const hanjaOfBranch = (branch) => (BRANCH_IMAGE[branch] || {}).hanja || '';
const elLabel = (e) => ELEMENT_LABEL[e] || e || '';
const es = (t) => d.esc(safe(t));

/** 헤드라인과 설명이 같은 말로 시작하면 설명에서 그 말을 덜어낸다 */
function dedupeLead(head = '', desc = '') {
  const tokens = ['오늘은 ', '오늘 ', '이 사이는 ', '지금은 '];
  for (const t of tokens) {
    if (head.startsWith(t) && desc.startsWith(t)) return desc.slice(t.length);
  }
  return desc;
}

/** 결정 표시 — O / △ / X 를 기호로 */
const decMark = (code) => ({ O: '○', X: '×', '△': '△' }[code] || code || '');

function josa(name, withJong, withoutJong) {
  const ch = Array.from(String(name || '')).pop() || '';
  const code = ch.charCodeAt(0);
  const has = code >= 0xac00 && code <= 0xd7a3 ? (code - 0xac00) % 28 !== 0 : false;
  return `${name}${has ? withJong : withoutJong}`;
}

const themeMeta = (app, meta, opts = {}) => topbar(app, { meta, ...opts });

/* ── 3대 디테일 공통 조각 ─────────────────────────────────
 * ① 쉬운 결론(p-h) → ② 바로 할 것(p-act) → ③ 사주 근거(눌러서 펴는 시트)
 * 카드마다 같은 자리에 같은 순서로 놓는다.
 */

/** 문구 풀에서 씨앗으로 하나 고른다 */
function nextOf(pool, seed) {
  const arr = Array.isArray(pool) ? pool.filter(Boolean) : [];
  return arr.length ? pick(arr, seed) : '';
}

/** 오늘 해치울 작은 것 3개 — 처방 시트와 같은 값을 카드 행동 줄로 나눠 쓴다 */
function todayActions(h) {
  const it = (h?.chapters || []).find((c) => c.key === 'night')?.items?.find((i) => i.key === 'checks');
  return (it?.checks || []).map((c) => c.text).filter(Boolean);
}

/** 오늘 세 장에 쓸 행동 — 결론과 행동이 같은 말인 날은 두 장을 맞바꾼다 */
function todayActPlan(h) {
  const acts = todayActions(h);
  const move = clip(h.summary.move, 46).trim();
  const clash = Boolean(acts[1] && acts[2]) && clip(acts[1], 46).trim() === move;
  return {
    first: acts[0] || '',
    move: clash ? acts[2] : (acts[1] || acts[0] || ''),
    amulet: clash ? acts[1] : (acts[2] || acts[0] || ''),
  };
}

/** 경고를 예언으로 읽지 않게 범위를 좁히고, 실제로 챙길 것 하나를 붙인다 */
function calmBlock(note, check, label = '오늘 챙길 것') {
  if (!note && !check) return '';
  return `<div class="p-calm">
    ${note ? `<p class="pc-note">${es(note)}</p>` : ''}
    ${check ? `<p class="pc-check"><span class="pcc-k">${es(label)}</span>${es(check)}</p>` : ''}
  </div>`;
}

/* ── 본문 조각 ─────────────────────────────────────────── */
const BB = (label, lines, cls = '') => `<div class="bb ${cls}">
  ${label ? `<div class="bb-k">${es(label)}</div>` : ''}
  ${(lines || []).filter(Boolean).map((l) => (/^\s*</.test(l) ? l : `<p class="bb-l">${l}</p>`)).join('')}
</div>`;

const ROWS = (items) => `<div class="brows">${items.filter((x) => x && x.v).map((x) => `<div class="brow">
  <span class="br-k">${es(x.k)}</span><span class="br-v">${es(x.v)}</span>
</div>`).join('')}</div>`;

const KEYLINE = (k, v) => `<p class="bb-l"><span class="k">${es(k)}</span>${es(v)}</p>`;

/* ---------------- 메인(랜딩) ---------------- */
export function renderLanding(app) {
  return `${themeMeta(app, '표지')}
  <main class="docpage landing" data-page="landing">
    <section class="doc-cover">
      <div class="kick"><span>SAJU-CHEMI</span><span class="kick-sep"></span><span>생일 하나로</span></div>
      <h1 class="doc-h">오늘의 나부터,<br/>사람 사이까지</h1>
      <p class="doc-lead">생일만 넣으면 오늘 운세와 내 사주, 사람과의 케미가 열려요. 가입 없이 이 기기에만 저장돼요.</p>
    </section>
    <div class="stack mt24">
      <button class="btn primary" data-act="start">생일 넣고 시작하기</button>
    </div>
  </main>
  ${tabbar('me')}`;
}

/* ---------------- 입력 (3단계) ---------------- */
/* 관계·성별은 미리 골라두지 않는다 — 잘못 저장되는 걸 막으려면 직접 고르게 */
function genderSeg(prefix, value = '') {
  return `<div class="seg" role="group" aria-label="성별" data-seg="${prefix}">
    <button type="button" data-act="gender" data-target="${prefix}" data-value="F" class="${value === 'F' ? 'on' : ''}" aria-pressed="${value === 'F' ? 'true' : 'false'}">여성</button>
    <button type="button" data-act="gender" data-target="${prefix}" data-value="M" class="${value === 'M' ? 'on' : ''}" aria-pressed="${value === 'M' ? 'true' : 'false'}">남성</button>
  </div>
  <input type="hidden" id="${prefix}-gender" value="${value}"/>`;
}

function relationSeg(prefix, value = '') {
  return `${relationSelectHtml({ value, act: 'relation-select', target: prefix, id: `${prefix}-relation`, cls: 'pt-sel sel-rel', placeholder: '관계를 골라 주세요' })}`;
}

export function timeField(prefix, value = '') {
  const t = timeParts(value);
  return `<div class="label">출생시간 <span class="opt">모르면 넘어가도 됨</span></div>
    <div class="time-row">
      <div class="seg seg-sm ampm" role="group" aria-label="오전 오후" data-seg="${prefix}-ampm">
        <button type="button" data-act="ampm" data-target="${prefix}" data-value="AM" class="${t.ampm === 'AM' ? 'on' : ''}" aria-pressed="${t.ampm === 'AM' ? 'true' : 'false'}">오전</button>
        <button type="button" data-act="ampm" data-target="${prefix}" data-value="PM" class="${t.ampm === 'PM' ? 'on' : ''}" aria-pressed="${t.ampm === 'PM' ? 'true' : 'false'}">오후</button>
      </div>
      <div class="inputwrap">
        <input class="input typing" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-time" value="${d.esc(t.text)}" placeholder="예: 0930" maxlength="5" aria-label="출생시간 (예: 0930 또는 9:30)"/>
        <span class="input-hint">여기에 입력</span>
      </div>
      <button type="button" class="btn ghost sm tgl" data-act="time-none" data-target="${prefix}">시간 모름</button>
    </div>
    <input type="hidden" id="${prefix}-ampm" value="${t.ampm}"/>
    <p class="input-guide">0930이나 9:30처럼 넣으면 돼요.</p>`;
}

export function birthField(prefix, p = {}) {
  const cal = p.cal === 'lunar' ? 'lunar' : 'solar';
  const leap = p.leap ? '1' : '0';
  const note = cal === 'lunar' ? lunarNote({ birth: p.birth, cal, leap: Boolean(p.leap) }) : '';
  return `<div class="field" data-birth-field="${prefix}">
      <div class="label"><span data-cal-label>${cal === 'lunar' ? '음력 생년월일' : '생년월일'}</span>
        <span class="opt">이거 하나로 사주가 나옴</span></div>
      <div class="seg seg-sm" role="group" aria-label="양력 음력" data-seg="${prefix}-cal">
        <button type="button" data-act="cal" data-target="${prefix}" data-value="solar" class="${cal === 'solar' ? 'on' : ''}" aria-pressed="${cal === 'solar' ? 'true' : 'false'}">양력</button>
        <button type="button" data-act="cal" data-target="${prefix}" data-value="lunar" class="${cal === 'lunar' ? 'on' : ''}" aria-pressed="${cal === 'lunar' ? 'true' : 'false'}">음력</button>
      </div>
      <div class="inputwrap mt8">
        <input class="input typing" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-birth" value="${d.esc(birthText(p.birth))}" placeholder="예: 1992.05.14" maxlength="10" aria-label="생년월일 (예: 1992.05.14)"/>
        <span class="input-hint">여기에 입력</span>
      </div>
      <div class="seg seg-sm mt8" role="group" aria-label="평달 윤달" data-leap-seg="${prefix}" ${cal === 'lunar' ? '' : 'hidden'}>
        <button type="button" data-act="leap" data-target="${prefix}" data-value="0" class="${leap === '0' ? 'on' : ''}" aria-pressed="${leap === '0' ? 'true' : 'false'}">평달</button>
        <button type="button" data-act="leap" data-target="${prefix}" data-value="1" class="${leap === '1' ? 'on' : ''}" aria-pressed="${leap === '1' ? 'true' : 'false'}">윤달</button>
      </div>
      <input type="hidden" id="${prefix}-cal" value="${cal}"/>
      <input type="hidden" id="${prefix}-leap" value="${leap}"/>
      <p class="input-guide">숫자 8자리로 넣으면 1992.05.14로 정리돼요.</p>
      <p class="birth-note ${note ? '' : 'hidden'}" id="${prefix}-cal-note" data-cal-note>${d.esc(note)}</p>
    </div>`;
}

const STEP_LABELS = ['기본 정보', '생년월일', '시간'];

/** 3단계 입력 틀 — 한 번에 다 보여주지 않고 한 단계씩 */
function stepForm({ id, prefix, person, submitLabel, step = 1, withRelation = false, needName = true, extra = '', attrs = '' }) {
  const s = Math.min(3, Math.max(1, Number(step) || 1));
  return `<form id="${id}" autocomplete="off" data-step="${s}" ${attrs}>
    <div class="fsteps" data-fsteps>
      ${STEP_LABELS.map((lab, i) => `<span class="fstep-pill ${s === i + 1 ? 'on' : ''} ${s > i + 1 ? 'done' : ''}" data-step-pill="${i + 1}">
        <b>${pad2(i + 1)}</b>${lab}</span>`).join('')}
    </div>
    <div class="fstep" data-fstep="1">
      <div class="field">
        <label class="label" for="${prefix}-name">이름 / 별명 <span class="opt">${needName ? '필수' : '선택'} · 16자까지</span></label>
        <div class="inputwrap">
          <input class="input" id="${prefix}-name" placeholder="${withRelation ? '예: 김대리' : '나'}" value="${d.esc(person.name || (withRelation ? '' : '나'))}" maxlength="16" aria-label="이름 또는 별명 (16자까지)"/>
          <span class="input-hint">여기에 입력</span>
        </div>
      </div>
      ${withRelation ? `<div class="field"><div class="label">관계 <span class="opt">필수 · 말투가 여기서 갈려요</span></div>${relationSeg(prefix, person.relation || '')}</div>` : ''}
      <div class="field"><div class="label">성별 <span class="opt">필수 · 큰 운·인연 해석에 쓰여요</span></div>${genderSeg(prefix, person.gender || '')}</div>
      ${extra}
    </div>
    <div class="fstep" data-fstep="2" ${s === 2 ? '' : 'hidden'}>
      ${birthField(prefix, person)}
    </div>
    <div class="fstep" data-fstep="3" ${s === 3 ? '' : 'hidden'}>
      <div class="field">${timeField(prefix, person.time || '')}</div>
      <p class="fstep-note">시간을 넣으면 네 번째 기둥까지 채워져요. 몰라도 지금 결과는 나와요.</p>
    </div>
    <div class="fstep-nav">
      <button type="button" class="btn ghost" data-act="step-back" ${s === 1 ? 'disabled' : ''}>이전</button>
      <button type="button" class="btn primary" data-act="step-next" ${s === 3 ? 'hidden' : ''}>다음</button>
      <button type="submit" class="btn primary" ${s === 3 ? '' : 'hidden'}>${es(submitLabel)}</button>
    </div>
  </form>`;
}

/* ---------------- 홈 — 입력 허브 (내 사주 · 케미 두 패널) ---------------- */
/** 저장된 내 정보 → 홈 입력칸에 그대로 채운다 (없으면 빈 칸) */
function homeMeValues(app) {
  const st = app.state.me || {};
  const dr = app.ui.draft || {};
  return {
    name: dr.name ?? st.name ?? '',
    birth: dr.birth ?? birthText(st.birth || ''),
    birthIso: dr.birth ? (parseBirth(dr.birth) || st.birth || '') : (st.birth || ''),
    time: dr.time ?? (st.time || ''),
    gender: dr.gender ?? st.gender ?? '',
    cal: dr.cal ?? (st.cal === 'lunar' ? 'lunar' : 'solar'),
    leap: dr.cal ? Boolean(dr.leap) : Boolean(st.leap),
  };
}

/** v14.4.3 — 이번 화면에서 고른 상대가 있을 때만 그 사람을 채운다 (마지막 사람 자동 채움 제거) */
function homePartnerValues(app) {
  const id = app.state.lastPair?.bId;
  const saved = (id && app.state.people.find((p) => p.id === id)) || {};
  const dr = app.ui.draftPartner || {};
  return {
    name: dr.name ?? saved.name ?? '',
    birth: dr.birth ?? birthText(saved.birth || ''),
    birthIso: dr.birth ? (parseBirth(dr.birth) || saved.birth || '') : (saved.birth || ''),
    time: dr.time ?? (saved.time || ''),
    gender: dr.gender ?? saved.gender ?? '',
    relation: dr.relation ?? saved.relation ?? '친구',
    cal: dr.cal ?? (saved.cal === 'lunar' ? 'lunar' : 'solar'),
    leap: dr.cal ? Boolean(dr.leap) : Boolean(saved.leap),
  };
}

/** 홈 한 사람 입력 카드 — 이름 · 생년월일 · (관계) · 시간 · 성별
 *  카드 지면 자체가 노랑(나) / 빨강(상대)이라 입력칸은 흰 종이 한 겹으로 얹는다.
 */
function homeCard({ prefix, who, kicker, person = {}, withRelation = false, meSync = false, note: footNote = '' }) {
  const hs = (k) => (meSync ? ` data-hs="me.${k}"` : ` data-hs="partner.${k}"`);
  const cal = person.cal === 'lunar' ? 'lunar' : 'solar';
  const gender = person.gender || '';
  const note = cal === 'lunar' ? lunarNote({ birth: person.birthIso, cal, leap: Boolean(person.leap) }) : '';
  return `<div class="hp hcard ${who}" data-hp="${prefix}">
    <div class="hc-t">
      <span class="hc-k">${d.esc(kicker)}</span>
      <span class="seg seg-sm hc-cal" data-seg="${prefix}-cal">
        <button type="button" data-act="cal" data-target="${prefix}" data-value="solar" class="${cal === 'solar' ? 'on' : ''}">양력</button>
        <button type="button" data-act="cal" data-target="${prefix}" data-value="lunar" class="${cal === 'lunar' ? 'on' : ''}">음력</button>
      </span>
    </div>
    <div class="field hc-f">
      <div class="label">이름 <span class="opt">선택</span></div>
      <input class="hp-name" id="${prefix}-name" value="${d.esc(person.name || '')}" placeholder="이름" maxlength="16" autocomplete="off"${hs('name')}/>
    </div>
    <div class="field hc-f" data-birth-field="${prefix}">
      <div class="label"><span data-cal-label>${cal === 'lunar' ? '음력 생년월일' : '생년월일'}</span></div>
      <input class="hc-in" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-birth" value="${d.esc(person.birth || '')}" placeholder="1992.05.14" maxlength="10"${hs('birth')}/>
      <div class="hc-leapwrap">
        <span class="seg seg-sm hc-leap" data-leap-seg="${prefix}" ${cal === 'lunar' ? '' : 'hidden'}>
          <button type="button" data-act="leap" data-target="${prefix}" data-value="0" class="${person.leap ? '' : 'on'}">평달</button>
          <button type="button" data-act="leap" data-target="${prefix}" data-value="1" class="${person.leap ? 'on' : ''}">윤달</button>
        </span>
      </div>
      <input type="hidden" id="${prefix}-cal" value="${cal}"/>
      <input type="hidden" id="${prefix}-leap" value="${person.leap ? '1' : '0'}"/>
      <p class="birth-note ${note ? '' : 'hidden'}" id="${prefix}-cal-note" data-cal-note>${d.esc(note)}</p>
    </div>
    <div class="field hc-f">
      <div class="label">출생시간 <span class="opt">모르면 비움</span></div>
      <input class="hc-in" type="text" inputmode="numeric" autocomplete="off" id="${prefix}-time" value="${d.esc(person.time || '')}" placeholder="예: 0930" maxlength="5"${hs('time')}/>
    </div>
    <div class="field hc-f">
      <div class="label">성별</div>
      <span class="seg hc-seg" data-seg="${prefix}">
        <button type="button" data-act="gender" data-target="${prefix}" data-value="F" class="${gender === 'F' ? 'on' : ''}">여성</button>
        <button type="button" data-act="gender" data-target="${prefix}" data-value="M" class="${gender === 'M' ? 'on' : ''}">남성</button>
      </span>
      <input type="hidden" id="${prefix}-gender" value="${gender}"/>
    </div>
    ${withRelation ? `<div class="field hc-f">
      <div class="label">관계 <span class="opt">필수 · 13종</span></div>
      ${relationSelectHtml({ value: person.relation || '', act: 'relation-select', target: prefix, id: `${prefix}-relation`, cls: 'pt-sel', placeholder: '관계 고르기' })}
    </div>` : ''}
    ${footNote ? `<p class="hc-note">${d.esc(footNote)}</p>` : ''}
  </div>`;
}

/**
 * 홈 — 위에는 큰 '사주케미', 아래 절반은 입력 카드.
 * 오른쪽 케미가 기본(나·상대 좌우 2컬럼)이고, 왼쪽은 내 사주(노란 카드 하나).
 * 저장된 값이 있으면 그대로 채워 두고, 입력 중인 내 정보는 두 패널이 같이 쓴다.
 */
export function renderHome(app) {
  const me = homeMeValues(app);
  const partner = homePartnerValues(app);
  const panel = app.ui.homePanel === 'me' ? 'me' : 'chemi';
  const saved = Boolean(app.state.me?.birth);
  const note = saved ? '지난번 정보를 채워뒀어요' : '가입 없이 이 기기에만 저장돼요';
  return `${themeMeta(app, false)}
  <main class="docpage home" data-page="home" data-panel="${panel}">
    <div class="home-cover">
      <h1 class="hc-title">사주케미</h1>
      <p class="hc-kick"><span class="hc-sq" aria-hidden="true"></span>SAJU-CHEMI</p>
      <p class="hc-line">생일 하나로 내 사주도, 두 사람 사이도 열려요</p>
      <div class="home-seg" role="tablist" aria-label="입력 갈래">
        <button type="button" role="tab" class="home-tab ${panel === 'me' ? 'on' : ''}" data-act="home-panel" data-panel="me" aria-selected="${panel === 'me'}">내 사주 보기</button>
        <button type="button" role="tab" class="home-tab ${panel === 'chemi' ? 'on' : ''}" data-act="home-panel" data-panel="chemi" aria-selected="${panel === 'chemi'}">케미 보기</button>
      </div>
    </div>
    <div class="home-swap" data-home-swap>
      <div class="home-track" data-home-track>
        <section class="home-panel" data-panel="me"${panel === 'me' ? '' : ' inert'}>
          <form id="form-home-me" autocomplete="off">
            ${homeCard({ prefix: 'hm', who: 'me', kicker: '나 · ME', person: me, meSync: true, note: '시간을 넣으면 네 번째 기둥까지 채워져요. 몰라도 지금 사주는 나와요.' })}
            <button type="submit" class="btn primary home-go">내 사주 보기</button>
            <p class="home-save">${note}</p>
          </form>
        </section>
        <section class="home-panel" data-panel="chemi"${panel === 'chemi' ? '' : ' inert'}>
          <form id="form-home-chemi" autocomplete="off">
            <div class="home-cols">
              ${homeCard({ prefix: 'hc', who: 'me', kicker: '나 · ME', person: me, meSync: true, note: '시간을 넣으면 네 번째 기둥까지 채워져요.' })}
              ${homeCard({ prefix: 'hp', who: 'you', kicker: '상대 · YOU', person: partner, withRelation: true })}
            </div>
            <button type="submit" class="btn primary home-go">두 사람의 결 열어보기</button>
            <p class="home-save">${note}</p>
          </form>
        </section>
      </div>
    </div>
  </main>
  ${tabbar('home')}`;
}

/* 예전 온보딩 자리 — 이제는 홈이 첫 화면이다 */
export const renderOnboarding = renderHome;

/* ---------------- 공통 조각 ---------------- */
export function tenGodPanelHtml(sd, key) {
  const p = sd && sd.panels ? sd.panels[key] : null;
  if (!p) return '';
  const head = `<div class="tghead"><span class="tgpill">${es(p.label)}</span><span class="tgstage">${es(p.stageText)}</span></div>
    <p class="tglead">${es(p.lead)}</p>`;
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
      <div class="tgtag">${es(r.tag)}</div>
      <div class="tgtop"><span class="tgname">${es(r.name)}</span><span class="tgplain">${es(r.plain)}</span></div>
      <p class="tgdesc">${es(r.desc)}</p>
      <p class="tgread">${es(r.read)}</p>
    </div>`).join('');
  return `<div class="tengod" data-tengod-panel data-pillar="${p.key}">${head}<div class="tgrows">${rows}</div></div>`;
}

/* ── 오늘 ─────────────────────────────────────────────── */
function pageTodayCover(app, h, sd) {
  const ij = app.today || {};
  const glyph = `${hanjaOfStem(ij.stem)}${hanjaOfBranch(ij.branch)}`;
  return page({
    no: 1,
    label: '오늘',
    first: true,
    cls: 'cover-today',
    why: 'today-1',
    visual: vTodayScore({
      score: h.score,
      tierWord: h.tierWord,
      bandLabel: '오늘 지수',
      dateLabel: h.dateLabel,
      iljinLabel: `${h.iljinLabel} · ${glyph}`,
      elementLabel: h.elementLabel,
      who: `${app.state.me?.name || '나'}의 오늘`,
      bars: sd?.bars,
    }),
    head: es(clip2(h.summary.headline || `${h.tierWord} 쪽으로 기운 날이에요.`, 46)),
    desc: es(dedupeLead(clip2(h.summary.headline || '', 46), clip(h.summary.line, 64))),
    act: todayActPlan(h).first,
    body: `<div class="chips">
      <span class="chip ac">${decMark(h.summary.decision.code)} ${es(h.summary.decision.label)}</span>
      <span class="chip">${es(h.golden)}</span>
    </div>`,
    foot: `<span class="foot-note">오늘 지수는 내 네 기둥과 오늘 날짜로 계산했어요.</span>`,
  });
}

const TODAY_CAUSE = {
  in: '받는 쪽으로 기운이 열린 날이라, 거절을 잘 못 하고 다 받아버려요.',
  out: '내 힘이 밖으로 나가는 날이라, 챙겨주다가 정작 내 몫이 비어요.',
  same: '평소와 같은 기운이 들어와서, 하던 습관이 그대로 나와요.',
  press: '누르는 기운이 들어와서, 예민한 지점이 먼저 튀어나와요.',
  push: '내가 밀어야 하는 날이라, 말이 세게 나가기 쉬워요.',
};

function pageTodayMistake(app, h) {
  const item = (ch, key) => h.chapters?.find((c) => c.key === ch)?.items?.find((i) => i.key === key);
  const distract = item('work', 'distract');
  const words = item('people', 'words');
  const dcs = h.summary.decision;
  return page({
    no: 2,
    label: '피할 실수',
    why: 'today-2',
    visual: vGlyph({ glyph: '忌', en: 'AVOID TODAY', sub: `${dcs.code} ${dcs.label} · ${h.tierWord}`, bars: [{ n: 1, pct: 70, color: 'var(--el-hwa)' }, { n: 1, pct: 30, color: 'var(--el-to)' }] }),
    head: es(clip(h.summary.mistake, 46)),
    desc: es(clip(dcs.why, 64)),
    act: clip(words?.body, 52),
    actLabel: '오늘 참을 것',
    body: [
      BB('왜 오늘인가', [`<span class="k">오늘 기운</span>${es(TODAY_CAUSE[h.key] || '')}`]),
      `<div class="chips"><span class="chip">${es(dcs.code === 'X' ? '×' : dcs.code === 'O' ? '○' : dcs.code)} ${es(dcs.label)}</span></div>`,
    ].join(''),
  });
}

function pageTodayMove(app, h) {
  const item = (ch, key) => h.chapters?.find((c) => c.key === ch)?.items?.find((i) => i.key === key);
  const golden = item('day', 'golden');
  const time = item('day', 'time');
  const plan = todayActPlan(h);
  return page({
    no: 3,
    label: '먹히는 한 수',
    why: 'today-3',
    visual: vClock({ label: h.golden }),
    head: es(clip(h.summary.move, 46)),
    desc: es(clip(golden?.body, 64)),
    act: plan.move,
    body: [
      time ? ROWS((time.rows || []).map((r) => ({ k: r.k, v: clip(r.v, 40) }))) : '',
      `<div class="chips"><span class="chip ac">${es(h.golden)}</span>${golden?.chip ? `<span class="chip">${es(golden.chip)}</span>` : ''}</div>`,
    ].join(''),
  });
}

/** 오늘 컨디션 — 체질 · 컨디션 · 세 끼 · 움직임을 한 장에 */
function pageBodyDay(app, w, sd) {
  if (!w) return page({ no: 4, label: '오늘 컨디션', visual: vGlyph({ glyph: '身', en: 'BODY' }), head: '오늘 컨디션을 먼저 챙겨요', desc: '생일을 넣으면 체질에 맞춰 하루를 짚어줘요.' });
  const tags = [
    { k: '체질', v: w.label },
    { k: '오늘', v: w.today?.label || '' },
    { k: '받쳐주는 기운', v: elLabel(sd?.yongsin?.element || w.element) },
  ].filter((t) => t.v);
  const avoid = (w.avoid || []).slice(0, 2).join(' · ');
  return page({
    no: 4,
    label: '오늘 컨디션',
    why: 'today-4',
    visual: vField(`
      <div class="vglyph mid" style="color:${w.color || 'var(--ink)'}">${es(EL_HANJA[w.element] || '身')}</div>
      ${hjNote(EL_HANJA[w.element] || '')}
      <div class="vsub">${es(w.label)} 체질 · ${es(w.today?.condition?.label || '')}</div>
      <div class="velg in">${tags.map((t) => `<span>${es(t.k)}<em>${es(t.v)}</em></span>`).join('')}</div>
    `, { bars: sd?.bars, cls: 'v-body' }),
    head: es(clip(w.today?.condition?.line, 46)),
    desc: es(clip((w.activity || []).join(' · '), 64)),
    act: clip(w.sleep, 52),
    actLabel: '오늘 챙길 것',
    body: ROWS([
      ...(w.meals || []).slice(0, 3).map((m) => ({ k: m.when, v: clip(m.menu, 30) })),
      { k: '움직임', v: clip(w.workout || (w.activity || [])[0] || '', 42) },
      { k: '덜어낼 것', v: clip(avoid || w.eat, 42) },
    ]),
    foot: `<span class="foot-note">한 접시는 오늘 기운에 맞춰 골랐어요.</span>`,
  });
}

/** ① 일주 정체성 — 쉬운 한국어 한 줄이 먼저, 한자·용어는 그 아래 */
function pageIdentity(app, sd, r) {
  const day = sd.pillars.find((p) => p.isDay);
  const row = sd.panels?.day?.rows?.[0];
  const glyph = day ? `${day.stemHanja}${day.branchHanja}` : '';
  const plain = row?.plain || (day ? `${day.stem}${day.branch} 날 기둥` : '내 날 기둥');
  const tech = [glyph ? `${glyph} (${day.stem}${day.branch})` : '', sd.geukguk.plain, sd.strength.plain].filter(Boolean).join(' · ');
  return page({
    no: 1,
    label: '날 기둥 정체성',
    first: true,
    why: 'me-1',
    action: `<button class="mini" data-act="ilju-detail">날 기둥 자세히</button>`,
    visual: vField(`
      <div class="vplain">${es(plain)}</div>
      <div class="vline" aria-hidden="true"></div>
      <div class="vsub">${es(tech)}</div>
    `, { bars: sd.bars, cls: 'v-identity' }),
    head: es(clip(row?.read || sd.dayPoint, 54)),
    desc: es(clip(`${r.character.nickname} · ${r.character.tag}`, 60)),
    act: nextOf(NEXT.identity[sd.dayElement] || NEXT.identity[sd.strong.e] || NEXT.identity[sd.weak.e], `${app.me?.key}|identity`),
    body: BB('한자로는', [`<span class="k">${es(glyph)}</span>(${es(day ? `${day.stem}${day.branch}` : '')}) — ${es(clip(sd.story?.pillars?.find((x) => x.key === 'day')?.headline || sd.dayPoint, 44))}`]),
    foot: `<span class="foot-note">${es(r.name)} · ${es(d.birthLabel(app.state.me))} 기준</span>`,
  });
}

/** ② 원국표 — 일주 하이라이트 + 네 기둥 + 계산 기준 한 줄 */
function pageWonguk(app, sd, r) {
  const day = sd.pillars.find((p) => p.isDay);
  const basis = calcBasis(app.state.me || {});
  const badge = `<button class="calc-badge" data-act="open-why" data-why="me-2" aria-label="계산 기준 자세히 보기">
    <span class="cb-k">계산 기준</span><span class="cb-v">${es(basis)}</span><span class="cb-i">자세히</span>
  </button>`;
  return page({
    no: 2,
    label: '네 기둥 표',
    why: 'me-2',
    action: `<button class="mini" data-act="ilju-detail">기둥 풀이</button>`,
    visual: vPillars(sd.pillars, sd.hasHour),
    head: es(clip2(`태어난 네 기둥 — 나는 ${day ? `${day.stem}${day.branch}` : ''} 날 기둥`, 34)),
    desc: es('빨간 칸이 나를 뜻해요. 칸을 누르면 그 자리 풀이가 열려요.'),
    act: sd.hasHour ? NEXT.pillars[0] : NEXT.pillars[2],
    body: `${badge}${BB('날 기둥 한 줄', [`<p class="bb-l">${es(clip(sd.panels?.day?.rows?.[0]?.read || sd.dayPoint, 66))}</p>`])}`,
    foot: `<span class="foot-note">${es(r.name)} · ${es(d.birthLabel(app.state.me))} 기준</span>`,
  });
}

function pagePillars(app, sd) {
  const story = sd.story;
  const order = ['year', 'month', 'day', 'hour'];
  const cards = order.map((key) => {
    const p = story?.pillars?.find((x) => x.key === key);
    if (!p) return '';
    return `<div class="pcard ${key === 'day' ? 'is-day' : ''}">
      <div class="pc-top"><span class="pc-key">${es(p.label)}</span><span class="pc-field">${es(p.field)}</span><span class="pc-stage">${es(stagePlainOf(p.stageLabel || p.stage || ''))}</span></div>
      <p class="pc-h">${es(clip(p.headline, 34))}</p>
    </div>`;
  }).join('');
  return page({
    no: 3,
    label: '네 기둥 이야기',
    why: 'me-3',
    visual: vGlyph({ glyph: '四柱', en: 'FOUR PILLARS', sub: sd.hasHour ? '연 · 월 · 일 · 시 네 자리' : '연 · 월 · 일 세 자리' }),
    head: es(clip2(story?.pillars?.find((x) => x.key === 'day')?.headline || sd.dayPoint, 40)),
    desc: es(clip(story?.summary?.paragraphs?.[0] || sd.dayPoint, 64)),
    act: sd.hasHour ? NEXT.pillars[1] : NEXT.pillars[3],
    body: `<div class="pcards">${cards}</div>`,
  });
}

/** ④ 오행 · 십성 · 살리는 기운 — 기운 구조를 한 장에 */
function pageEnergy(app, sd) {
  const top = [...sd.godBars].sort((a, b) => b.n - a.n)[0];
  const rel = (sd.relations || []).slice(0, 2).map((r) => r.text).join(' · ');
  const how = sd.yongsin.how || [];
  return page({
    no: 4,
    label: '기운 구조',
    why: 'me-4',
    visual: vBars({ bars: sd.bars }),
    head: es(clip2(`넘치는 쪽은 ${sd.strong.label}, 비어 있는 쪽은 ${sd.weak.label}`, 34)),
    desc: es(clip(sd.weak.text, 64)),
    act: how[0] || '',
    actLabel: '살리는 법',
    body: ROWS([
      { k: '넘치는 기운', v: `${sd.strong.label} — ${clip(sd.strong.text, 34)}` },
      { k: '비어 있는 기운', v: `${sd.weak.label} — ${clip(sd.weak.text, 34)}` },
      { k: '살리는 기운', v: `${clip(sd.yongsin.label, 18)}${how[1] ? ` — ${clip(how.slice(1, 3).join(', '), 44)}` : ''}` },
      { k: '성격 기운', v: `${sd.godTopLabel} ${top ? top.pct : 0}% — ${top ? top.label : ''}` },
      rel ? { k: '기둥 사이', v: clip(rel, 40) } : null,
    ]),
    foot: `<span class="foot-note">${es(sd.geukguk.plain)} · ${es(sd.strength.plain)}</span>`,
  });
}

/** ⑤⑥ 실전 영역 — 일·재물 / 연애·사람 */
function pageAreas(app, sd, opts) {
  const list = (opts.keys || []).map((k) => sd.areas.find((a) => a.key === k)).filter(Boolean);
  if (!list.length) return '';
  const lead = list[0];
  const next = list[1];
  return page({
    no: opts.no,
    label: opts.label,
    why: `me-${opts.no}`,
    visual: vPoster({
      big: opts.glyph,
      en: opts.en,
      title: list.map((a) => a.title).join(' · '),
      rows: list.map((a) => ({ k: a.title.split(' ')[0], v: clip(a.head, 30) })),
      sub: '지금 사주에서 이렇게 쓰면 돼요',
    }),
    head: es(clip(lead.head, 46)),
    desc: es(clip(lead.body, 64)),
    act: clip(lead.tip, 56),
    body: [
      next ? BB(next.title, [`<p class="bb-l">${es(clip(next.head, 54))}</p>`, `<p class="bb-l">${es(clip(next.tip, 62))}</p>`]) : '',
    ].join(''),
  });
}

function pageFlow(app, sd) {
  const cur = sd.daeun?.current;
  const next = sd.daeun?.next;
  const year = sd.year || {};
  const month = sd.month || {};
  const glyphOf = (o) => (o ? `${hanjaOfStem(o.stem)}${hanjaOfBranch(o.branch)}` : '');
  const flowKey = (cur && TEN_GOD_GROUP[cur.stemGod]) || '균형';
  return page({
    no: 7,
    label: '지금과 앞으로',
    why: 'me-7',
    visual: vFlow({
      rows: [
        { k: '지금', glyph: glyphOf(cur), title: cur ? `${cur.ganzhi} · ${cur.startAge}–${cur.endAge}살` : '지금 큰 운' },
        { k: '올해', glyph: '', title: `${year.label || ''} ${year.stemGod || ''}`.trim() },
        { k: '이달', glyph: '', title: `${month.label || ''} ${month.stemGod || ''}`.trim() },
      ],
      sub: cur ? `${cur.stemGod} · ${cur.startAge}살부터 이어진 자리` : '',
    }),
    head: es(clip2(cur ? `지금은 '${godPlain(cur.stemGod)}' 큰 운` : `${year.label || '올해'}의 결`, 30)),
    desc: es(clip(cur?.tip || year.head || '', 64)),
    act: nextOf(NEXT.flow[flowKey] || NEXT.flow.균형, `${app.me?.key}|flow`),
    body: [
      ROWS([
        { k: '올해', v: clip(year.body || year.head || '', 46) },
        { k: '이달', v: clip(month.body || month.head || '', 46) },
        next ? { k: '다음', v: `${next.ganzhi} · ${next.stemGod} · ${next.startAge}살부터` } : null,
      ]),
    ].join(''),
    foot: `<div class="ctas">
      <button class="btn primary" data-act="go-chemi">케미 보러 가기</button>
      <button class="btn ghost" data-act="open-self-share">내 사주 카드 저장</button>
    </div>`,
  });
}

/** 처방 한 줄 — 오늘의 처방 시트에서도 같은 조각을 쓴다 */
function rxItemHtml(app, it) {
  if (it.checks) {
    return `<div class="rx">
      <p class="rx-t">${es(it.title)}</p>
      ${it.checks.map((c) => {
    const on = Boolean(app.checks?.[c.id]);
    return `<button class="chk ${on ? 'on' : ''}" data-act="check-item" data-check="${c.id}" aria-pressed="${on ? 'true' : 'false'}">
        <span class="box" aria-hidden="true"></span><span class="tx">${es(c.text)}</span></button>`;
  }).join('')}
    </div>`;
  }
  const bodyText = it.key === 'golden' ? '' : it.body;
  const lines = it.rows
    ? it.rows.map((r) => `<p class="rx-b"><span class="k">${es(r.k)}</span>${es(clip(r.v, 54))}</p>`).join('')
    : (bodyText ? `<p class="rx-b">${es(clip(bodyText, 96))}</p>` : '');
  const links = (it.links || []).map((l) => `<p class="rx-b"><span class="k">${es(l.name)} ${l.score}점</span>${es(clip(l.line, 44))}</p>`).join('');
  const chips = (it.chips || []).map((c) => `<span class="achip">${es(c.k)} ${es(c.v)}</span>`).join('');
  return `<div class="rx"><p class="rx-t">${es(it.title)}</p>${lines}${links}${chips ? `<div class="rx-chips">${chips}</div>` : ''}${it.chip ? `<div class="rx-chips"><span class="achip">${es(it.chip)}</span></div>` : ''}</div>`;
}

/** 오늘의 처방 — 네 챕터를 시트 한 장에 모은다 (체크도 여기서) */
export function prescriptionSheetHtml(app) {
  const h = app.todayHub;
  if (!h) return '';
  return `<h2>오늘의 처방</h2>
    <p class="sub">오늘 하루에만 쓰는 것들이에요. 해치운 건 눌러서 체크해두세요.</p>
    ${(h.chapters || []).map((ch) => `<div class="rxg">
      <p class="rxg-k">${es(ch.title)}</p>
      ${(ch.items || []).map((it) => rxItemHtml(app, it)).join('')}
    </div>`).join('')}`;
}


/** ⑤ 한 줄 부적 — 오늘 쓸 한 줄 + 다음 행동 */
function pageTodayClosing(app, h, sd) {
  const chapters = h.chapters || [];
  const rows = chapters.map((ch) => {
    const first = (ch.items || []).find((i) => i.key !== 'amulet' && (i.body || i.rows));
    const line = first?.body || (first?.rows || []).map((r) => r.v).join(' · ') || '';
    return `<div class="rx"><p class="rx-t">${es(ch.title)}</p><p class="rx-b">${es(clip(line, 46))}</p></div>`;
  }).join('');
  /* 네 가지 목록은 아래 본문(rx)이 이미 보여준다 — 비주얼에는 큰 한자와 날짜만 남겨
     낮은 화면에서도 한자 영역이 본문을 잡아먹지 않게 한다 */
  return page({
    no: 5,
    label: '한 줄 부적',
    cls: 'tight',
    why: 'today-5',
    visual: `<div class="v-amt">${vPoster({
      big: '符',
      en: 'TALISMAN · TODAY',
      title: '오늘 쓸 네 가지',
      sub: `${h.dateLabel} · ${h.score}점`,
      bands: (sd?.bars || []).map((b) => b.color),
    })}</div>`,
    head: es(clip(h.amulet, 46)),
    desc: es('하루 한 번 떠올려 보세요. 오늘 쓸 네 가지는 아래에 있어요.'),
    act: todayActPlan(h).amulet,
    body: rows,
    foot: `<div class="ctas">
      <button class="btn ghost" data-act="open-prescription">처방 전체 보기</button>
      <button class="btn primary" data-act="go-chemi">케미 보러 가기</button>
    </div>`,
  });
}

/** ── '오늘' 탭 — 다섯 장 ── */
export function renderToday(app) {
  const h = app.todayHub;
  const sd = app.sajuDetail;
  if (!app.me || !h || !sd) return renderOnboarding(app);
  const who = `${app.state.me?.name || '나'} 님의 사주`;
  const pages = [
    pageTodayCover(app, h, sd),
    pageTodayMistake(app, h),
    pageTodayMove(app, h),
    pageBodyDay(app, app.dailyWellbeing, sd),
    pageTodayClosing(app, h, sd),
  ].filter(Boolean);
  return feedShell(app, 'today', pages, { who });
}

/** ── '내 사주' 탭 — 일주 정체성 → 원국 → 네 기둥 → 기운 → 실전 → 앞으로 ── */
export function renderMe(app) {
  const h = app.todayHub;
  const sd = app.sajuDetail;
  const r = app.self;
  if (!app.me || !h || !sd || !r) return renderOnboarding(app);
  const who = `${app.state.me?.name || '나'} 님의 사주`;
  const pages = [
    pageIdentity(app, sd, r),
    pageWonguk(app, sd, r),
    pagePillars(app, sd),
    pageEnergy(app, sd),
    pageAreas(app, sd, { no: 5, label: '일과 돈', glyph: '職', en: 'WORK · MONEY', keys: ['work', 'money'] }),
    pageAreas(app, sd, { no: 6, label: '연애와 사람', glyph: '緣', en: 'LOVE · PEOPLE', keys: ['love', 'people'] }),
    pageFlow(app, sd),
  ].filter(Boolean);
  return feedShell(app, 'me', pages, { who });
}

/** ── '달력' 탭 — 한 달 격자 + 고른 날 상세 ── */
export function dayCardHtml(app, sel) {
  if (!sel) return '';
  /* 조심할 날은 사건 예언이 아니다 — 범위를 좁힌 한 문장과 실제로 챙길 것 하나를 같이 둔다 */
  const red = sel.level === 'bad' || sel.level === 'caution';
  const check = red ? pick(DAY_CHECK[sel.level === 'bad' ? 'bad' : 'caution'], `${sel.date}|check`) : '';
  return `<div class="cd-top"><span class="cd-date">${sel.month}월 ${sel.day}일</span><span class="cd-iljin">${es(sel.iljinLabel)}</span></div>
    <div class="cd-score">${sel.score}<i>점</i><span class="cd-word">${es(sel.levelWord)}</span></div>
    <p class="cd-line">${es(clip(sel.line, 80))}</p>
    <div class="chips">
      <span class="chip ac">${decMark(sel.decision.code)} ${es(sel.decision.label)}</span>
      <span class="chip">${es(clip(sel.relLine, 28))}</span>
    </div>
    ${red ? `<div class="p-calm day-calm">
      <p class="pc-note">${es(CALM.calendar)}</p>
      <p class="pc-check"><span class="pcc-k">이날 챙길 것</span>${es(check)}</p>
    </div>` : ''}`;
}

export function renderCalendar(app) {
  if (!app.me) return renderOnboarding(app);
  const cal = app.calendar;
  const sel = app.calendarDay;
  const who = `${app.state.me?.name || '나'} 님의 사주`;
  const nav = `<div class="cal-nav">
    <button class="mini" data-act="month-prev" aria-label="이전 달"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" style="display:block;margin:0 auto"><path d="M7.5 2 L3.5 6 L7.5 10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <button class="mini" data-act="month-next" aria-label="다음 달"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" style="display:block;margin:0 auto"><path d="M4.5 2 L8.5 6 L4.5 10" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <button class="mini" data-act="year-sheet">12달</button>
  </div>`;
  return `${themeMeta(app, '달력', { who })}
  <main class="docpage calpage" data-page="calendar">
    <section class="cal-top">
      <div class="cal-title">
        <div class="kick"><span>달력</span><span class="kick-sep"></span><span>좋은 날 · 조심할 날</span></div>
        <h1 class="doc-h">${cal ? es(cal.label) : '달력'}</h1>
      </div>
      ${nav}
    </section>
    ${cal ? `<p class="doc-lead">${es(cal.monthLine)}</p>
      ${legendHtml()}
      <div class="calgrid">${monthGrid(cal, sel, { cls: 'compact' })}</div>
      <div class="cal-day" id="cal-day" aria-live="polite">${dayCardHtml(app, sel)}</div>
      <p class="foot-note">날짜를 누르면 그날 하루가 바로 아래에 열려요. 좋은 날은 금색, 조심할 날은 빨간색 칸이에요.</p>`
      : '<p class="sub">생일을 넣으면 하루하루 운세가 열려요.</p>'}
    <p class="colophon">오늘 기운과 내 네 기둥이 만나는 방식으로 봤어요. 재미로 보는 콘텐츠이고 사람을 단정하지 않아요.</p>
  </main>
  ${tabbar('calendar')}`;
}

/* ---------------- 달력 12달 시트 ---------------- */
export function yearSheetHtml(app) {
  const chips = app.yearChips || [];
  const y = app.ui.month?.y ?? app.todayDate.getFullYear();
  if (!chips.length) return '<p class="sub">아직 달력을 준비하고 있어요.</p>';
  return `<h2>${y}년 12달</h2>
    <p class="sub">달마다 운세만 짚었어요. 달을 누르면 그 달 달력으로 가요.</p>
    <div class="ychips">
      ${chips.map((c) => `<button class="ychip ${c.level}" data-act="jump-month" data-month="${c.month}"><b>${c.month}월</b><span>${es(c.word)}</span><span>${es(c.pillar)} · ${es(c.stemGod)}</span></button>`).join('')}
    </div>
    <button class="btn ghost mt16" data-act="close-sheet">닫기</button>`;
}

/* ---------------- 케미 토크 ---------------- */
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

/** 같은 결이라도 관계에 따라 다른 목소리 — 관계 13종 전용 팩(relationVoice)에서 고른다 */
function voiceOf(pair, relation, L) {
  const arch = pair.arch;
  const seed = pair.pairKey;
  const pack = voicePackOf(relation);
  const archKey = pair.archKey;
  return {
    pack,
    nickname: (pack.nickname && pack.nickname[archKey]) || arch.nickname,
    tag: L.pick(pack.tag, `${seed}|tag`) || arch.tag,
    fact: L.pick(pack.fact, `${seed}|fact`) || arch.factBomb,
    fit: L.pick(pack.fit, `${seed}|fit`),
    lens: {
      myLens: L.pick(pack.myLens, `${seed}|my`),
      theirLens: L.pick(pack.theirLens, `${seed}|their`),
      translated: L.pick(pack.translated, `${seed}|tr`),
      experiment: L.pick(pack.experiment, `${seed}|exp`),
    },
  };
}

function sitTabs(meta, current) {
  const list = meta.situations || SITUATIONS;
  return `<div class="sit" role="tablist" aria-label="상황 고르기">
    ${list.map((s) => `<button data-act="situation" data-key="${s.key}" class="${current === s.key ? 'on' : ''}" role="tab" aria-selected="${current === s.key}">${es(s.label)}</button>`).join('')}
  </div>`;
}

/** 케미 한 사람 몫 — 피드와 포스터가 같은 계산을 함께 쓴다 */
export function pairView(app) {
  const pair = app.pair;
  const { a, b } = pair;
  const rel = relationOf(b);
  const meta = metaOf(rel);
  const L = makeLedger();
  const voice = voiceOf(pair, rel, L);
  /* 형제·자매는 두 사람 성별에 맞는 말로 — 자매·형제·남매 (이름표만 바꿔 끼운다) */
  if (rel === '형제·자매') {
    const sib = siblingWordOf(a, b);
    if (sib !== '남매' && voice.nickname) voice.nickname = String(voice.nickname).split('남매').join(sib);
  }
  const pack = voice.pack;
  const seed = pair.pairKey;
  const sit = app.ui.situation || 'usual';
  /* 13종 관계 전용 문구 — 결(arch) 풀 대신 관계 팩에서 고른다 */
  /* 이름 뒤 조사를 받침에 맞춘다 — '현욱가' 같은 어색한 말이 나오지 않게 */
  const josa = (name, w, wo) => {
    const n = String(name || '');
    if (!n) return '';
    const code = n.charCodeAt(n.length - 1);
    const final = code >= 0xac00 && code <= 0xd7a3 ? (code - 0xac00) % 28 !== 0 : false;
    return `${n}${final ? w : wo}`;
  };
  const nameFill = (t, name) => String(t || '')
    .replace(/\{(b|a)\}(가|이)/g, (m, who, p) => josa(who === 'b' ? b.name : a.name, '이', '가'))
    .replace(/\{(b|a)\}(는|은)/g, (m, who, p) => josa(who === 'b' ? b.name : a.name, '은', '는'))
    .replace(/\{(b|a)\}(를|을)/g, (m, who, p) => josa(who === 'b' ? b.name : a.name, '을', '를'))
    .replace(/\{(b|a)\}(와|과)/g, (m, who, p) => josa(who === 'b' ? b.name : a.name, '과', '와'))
    .replace(/\{(b|a)\}(랑)/g, (m, who) => josa(who === 'b' ? b.name : a.name, '이랑', '랑'))
    .replace(/\{b\}/g, b.name)
    .replace(/\{a\}/g, a.name);
  const fillB = (t) => nameFill(t, b.name);
  const point = voice.fit || '';
  const fitPoint = voice.fit || '';
  const fightPoint = L.pick(pack.clash, `${seed}|fight|p`);
  const bans = L.pickMany(pack.avoidWords, 2, `${seed}|${sit}|ban`);
  const cheatsRaw = L.pickMany(pack.say, 2, `${seed}|${sit}|cheat`).map(fillB);
  const together = L.pick(pack.together, `${seed}|${sit}|do`);
  const fightBans = L.pickMany(pack.avoidActs, 2, `${seed}|fight|ban`);
  const fightCheats = L.pickMany(fixOf(rel), 2, `${seed}|fight|cheat`);
  const fightAfter = L.pick(pack.closer, `${seed}|fight|after`);
  const closerPoint = L.pick(pack.closer, `${seed}|closer|p`);
  const closerCheats = L.pickMany(pack.say, 2, `${seed}|closer|cheat`).map(fillB);

  const role = powerDynamic(a, b);
  const roleLine = rel === '동료'
    ? { ...role, ...(WORK_ROLE[role.god] || WORK_ROLE.비견) }
    : role;
  const origin = originOf(a, b);
  const meet = rel === '동료' ? (WORK_MEET[origin.elementKey] || WORK_MEET.same) : origin.meet;
  /* 골든타임은 두 사람 일지·빈 기운까지 보고 고른다 — 같은 날이라도 쌍마다 달라진다 */
  const goldenInfo = pairGolden(pair, app.today);
  const golden = goldenInfo.label;
  const avoidHour = goldenInfo.avoid || '';
  /* 보기 방식 — 손대지 않았으면 관계 기본값(동료=일할 때, 친구·연인=사석에서)부터 */
  const modeDefault = defaultModeFor(rel);
  const mode = app.ui.pairModeRel === rel && (app.ui.pairMode === 'work' || app.ui.pairMode === 'life')
    ? app.ui.pairMode
    : modeDefault;
  const day = todayPairView(pair, app.today, golden);
  /* 오늘케미 문구 — 같은 사람이라도 동료·연인·친구가 다르면 통째로 갈아 끼운다 */
  const daily = pairDailyOf({ rel, a, b, pair, day, golden, origin, roleLine });
  /* 오늘 결론과 반대되는 행동을 앞세우지 않는다 (좋은 날에 '연락을 줄이면', 조심할 날에 '먼저') */
  const contra = day.verdict === 'caution' ? ['먼저 다가', '먼저 연락', '먼저 말'] : ['줄이면', '기다려', '비워'];
  const clean = cheatsRaw.filter((t) => !contra.some((w) => String(t).includes(w)));
  const contraCheats = cheatsRaw.filter((t) => contra.some((w) => String(t).includes(w)));
  const cheats = [...clean, ...contraCheats].slice(0, 2);
  const rem = {
    ...remedyOf(pair, day.verdict),
    mines: pack.avoidWords.slice(0, 2),
    opener: daily.opener,
    praise: { point: daily.praisePoint, say: daily.praiseSay },
    place: daily.place,
    avoid: daily.avoidText,
    action: daily.action,
  };
  /* 두 번째 행동은 오늘 결론과 부딪히지 않는 문장으로 채운다 */
  const action2 = clean[1] || together || rem.action || cheats[1] || '';
  const fit = FIT_GLYPH[pair.archKey] || { g: '速', en: 'SAME SPEED' };
  const clash = CLASH_GLYPH[pair.archKey] || { g: '異', en: 'DIFFERENT' };
  const praise = { point: daily.praisePoint, say: daily.praiseSay };
  const praiseLine = String(praise.say || '').replace(/\{b\}/g, b.name);
  const loveLine = rel === '연인' ? LOVE_LINE[pair.archKey] || '' : '';

  /* 상황 탭 — 관계 팩의 문장을 관계별 상황 이름에 맞춰 채운다 */
  const sitBlocks = (meta.situations || SITUATIONS).map((s) => {
    if (s.key === 'fight') {
      return {
        ...s,
        point: L.pick(pack.clash, `${seed}|sb|fight`),
        doTogether: L.pick(fixOf(rel), `${seed}|sb|fix`),
        cheats: L.pickMany(pack.say, 2, `${seed}|sb|fsay`).map(fillB),
      };
    }
    if (s.key === 'closer') {
      return {
        ...s,
        point: L.pick(pack.closer, `${seed}|sb|closer`),
        doTogether: L.pick(pack.together, `${seed}|sb|tog`),
        cheats: L.pickMany(pack.say, 2, `${seed}|sb|csay`).map(fillB),
      };
    }
    return {
      ...s,
      point: L.pick(pack.fit, `${seed}|sb|usual`),
      doTogether: L.pick(pack.together, `${seed}|sb|usualdo`),
      cheats: L.pickMany(pack.say, 2, `${seed}|sb|usay`).map(fillB),
    };
  });

  return {
    pair, a, b, rel, meta, sit, sitBlocks, voice, pack, fightPoint, point, fitPoint, bans, cheats, action2, together,
    fightBans, fightCheats, fightAfter, closerPoint, closerCheats, roleLine, origin, meet,
    golden, avoidHour, mode, modeDefault, daily, day, rem, praise, fit, clash, praiseLine, loveLine,
  };
}

export function renderPairFeed(app) {
  const {
    pair, a, b, rel, meta, sit, voice, fightPoint, point, bans, cheats, together,
    fightBans, fightCheats, fightAfter, closerPoint, closerCheats, roleLine, origin, meet,
    golden, mode, day, rem, fit, clash, praiseLine, loveLine,
  } = pairView(app);

  const rail = `<div class="prail" role="list" aria-label="사람 바꾸기">
    ${app.people.map((p) => `<button class="prail-item ${p.id === b.id ? 'on' : ''}" data-act="open-person" data-id="${p.id}" role="listitem">${es(p.name)}</button>`).join('')}
    <button class="prail-item add" data-act="open-add">+ 새 사람</button>
    <button class="prail-item add" data-act="close-pair">‹ 목록</button>
  </div>`;

  const modeTabs = `<div class="mtabs" role="tablist" aria-label="보는 방식">
    ${[['work', '일할 때'], ['life', '사석에서']].map(([k, l]) => `<button data-act="pair-mode" data-key="${k}" class="${mode === k ? 'on' : ''}" role="tab" aria-selected="${mode === k}">${l}</button>`).join('')}
  </div>`;

  const workA = origin.work.a.split(a.name).join('').trim();
  const workB = origin.work.b.split(b.name).join('').trim();
  const sameWork = workA === workB;
  const modeBody = mode === 'work'
    ? [
      sameWork
        ? `<p class="bb-l">${es(a.name)}·${es(b.name)} 둘 다 ${es(clip(workA.replace(/^쪽은\s*/, ''), 46))}</p>`
        : `<p class="bb-l">${es(clip(origin.work.a, 58))}</p><p class="bb-l">${es(clip(origin.work.b, 58))}</p>`,
      KEYLINE('부딪히는 지점', clip(origin.work.diff, 42)),
    ].join('')
    : [
      `<p class="bb-l">${es(clip(origin.life.a, 52))}</p>`,
      `<p class="bb-l">${es(clip(origin.life.b, 52))}</p>`,
      KEYLINE('서운한 날', clip(origin.life.diff, 44)),
      KEYLINE('편해지는 법', clip(origin.life.comfort, 40)),
    ].join('');

  const pages = [
    page({
      no: 1,
      label: '케미 커버',
      first: true,
      why: 'chemi-1',
      action: `<button class="mini" data-act="close-pair" aria-label="내 사람들 목록으로">‹ 목록</button><button class="mini" data-act="open-edit-person" data-id="${b.id}">상대 정보 수정</button><button class="mini" data-act="open-share">포스터</button>`,
      visual: vDuo({
        score: pair.score,
        band: `${pair.band.label} · 오늘 ${pair.todayScore}점`,
        title: voice.nickname,
        line: meta.voiceLabel,
        a: a.name,
        b: b.name,
        elA: elLabel(a.dayElement),
        elB: elLabel(b.dayElement),
        relLabel: meta.kicker,
        colorA: colorHex(a.dayElement),
        softA: colorSoft(a.dayElement),
        colorB: colorHex(b.dayElement),
        softB: colorSoft(b.dayElement),
        dateLabel: d.todayLabel(app.todayDate),
      }),
      head: es(clip(pair.band.line, 46)),
      desc: es(clip(`${voice.tag} · ${pair.how.label}`, 60)),
      act: nextOf(NEXT.pairRelation[rel], `${pair.pairKey}|rel`),
      body: [
        rail,
        BB('관계 주도권', [
          `<p class="bb-l"><span class="k">나 · ${es(roleLine.me)}</span> ${es(pair.b.name)} · ${es(roleLine.other)}</p>`,
          `<p class="bb-l">${es(clip(roleLine.line, 56))}</p>`,
        ]),
      ].join(''),
      foot: `<div class="ctas">
        <button class="btn primary" data-act="open-share">포스터 이미지 저장</button>
        <button class="btn ghost" data-act="copy-chemi">케미 요약 복사</button>
      </div>`,
    }),
    page({
      no: 2,
      label: '사주로 본 두 사람',
      why: 'chemi-2',
      visual: vGlyph({ glyph: `${EL_HANJA[a.dayElement] || ''}${EL_HANJA[b.dayElement] || ''}`, en: 'TWO CHARTS', sub: `${elLabel(a.dayElement)} × ${elLabel(b.dayElement)}`, bars: [{ n: 1, pct: 50, color: colorHex(a.dayElement) }, { n: 1, pct: 50, color: colorHex(b.dayElement) }] }),
      head: es(clip2(meet.title, 30)),
      desc: es(clip(meet.line, 64)),
      act: nextOf(NEXT.pairChart[pair.elementRelation?.type] || NEXT.pairChart.무관, `${pair.pairKey}|chart`),
      body: [
        BB('이 사이의 요령', [`<p class="bb-l">${es(clip(meet.tip, 62))}</p>`]),
        BB('채워주는 자리', origin.fill.slice(0, 2).map((t) => `<p class="bb-l">${es(clip(t, 58))}</p>`)),
        BB('이 사이 한 가지', [`<p class="bb-l">${es(clip(voice.fact, 62))}</p>`]),
        BB('MODE', [`${modeTabs}<div class="mode-body">${modeBody}</div>`]),
      ].join(''),
    }),
    page({
      no: 3,
      label: '오늘 둘의 케미',
      why: 'chemi-3',
      visual: `<div class="v-ink">${vNum({ num: pair.todayScore, unit: '점', en: 'TODAY', who: `${a.name} × ${b.name}`, sub: `${app.todayHub?.dateLabel || d.todayLabel(app.todayDate)} · ${pair.todayBand.label}` })}</div>`,
      head: es(clip(day.between.head, 34)),
      desc: es(clip(day.state.line, 64)),
      act: clip2(day.state.tip, 52),
      body: [
        ROWS([
          { k: '둘 사이', v: clip(day.between.bonds, 66) },
          { k: '대화 주제', v: clip(day.talk.topic, 40) },
          { k: golden ? '골든타임' : '자리', v: golden || clip(day.talk.place, 40) },
        ]),
        day.verdict === 'caution' ? calmBlock(CALM.pair, nextOf(PAIR_CHECK, `${pair.pairKey}|calm`)) : '',
      ].join(''),
    }),
    page({
      no: 4,
      label: '잘 맞는 것',
      why: 'chemi-4',
      visual: vPoster({
        big: fit.g,
        en: `SYNC · ${fit.en}`,
        title: `${(meta.situations || SITUATIONS).find((s) => s.key === sit)?.label || ''}에 맞는 결`,
        rows: [
          { k: '관계', v: meta.kicker },
          { k: '오늘', v: `${pair.todayScore}점 · ${pair.todayBand.label}` },
        ],
        sub: pair.how.label,
        bands: [colorHex(a.dayElement), colorHex(b.dayElement)],
      }),
      head: es(clip(point, 46)),
      desc: es(clip(closerPoint, 64)),
      act: nextOf(NEXT.pairFit, `${pair.pairKey}|fit`),
      body: [
        sitTabs(meta, sit),
        BB('같이 하면 좋은 것', [`<p class="bb-l">${es(clip(together, 62))}</p>`]),
        BB('이렇게 말하면 통해요', cheats.map((t) => `<p class="bb-l">${es(clip(t, 56))}</p>`)),
        sit === 'fight' ? '' : BB('오늘은 아껴둘 말', bans.slice(0, 1).map((t) => `<p class="bb-l">${es(clip(t, 56))}</p>`)),
      ].join(''),
    }),
    page({
      no: 5,
      label: '부딪히는 것',
      why: 'chemi-5',
      visual: vPoster({
        big: clash.g,
        en: `FRICTION · ${clash.en}`,
        title: '부딪히는 지점과 조율법',
        rows: [
          { k: '관계', v: meta.kicker },
          { k: '총점', v: `${pair.score}점 · ${pair.band.label}` },
        ],
        bands: [colorHex(a.dayElement), colorHex(b.dayElement)],
      }),
      head: es(clip(fightPoint, 46)),
      desc: es(clip(day.between.advice, 64)),
      act: nextOf(NEXT.pairFriction, `${pair.pairKey}|friction`),
      body: [
        calmBlock(CALM.friction, nextOf(PAIR_CHECK, `${pair.pairKey}|paircheck`)),
        BB('이 말은 금지', fightBans.map((t) => `<p class="bb-l">${es(clip(t, 56))}</p>`)),
        BB('조율법', fightCheats.map((t) => `<p class="bb-l">${es(clip(t, 56))}</p>`)),
        BB('정리한 다음', [`<p class="bb-l">${es(clip(fightAfter, 60))}</p>`]),
      ].join(''),
    }),
    page({
      no: 6,
      label: '서로를 보는 시선',
      why: 'chemi-6',
      visual: vGlyph({ glyph: '眼', en: 'BOTH LENSES', sub: `내가 보는 ${b.name} · ${josa(b.name, '이', '가')} 보는 나` }),
      head: es(clip(voice.lens.myLens, 46)),
      desc: es('같은 장면을 저쪽에서 보면 이렇게 보여요.'),
      act: clip(voice.lens.experiment, 58),
      body: [
        BB(`그 사람 눈에 비친 나`, [`<p class="bb-l">${es(clip(voice.lens.theirLens, 64))}</p>`]),
        BB('이 말로 옮기면', [`<p class="bb-l">${es(clip(voice.lens.translated, 54))}</p>`]),
        loveLine ? BB('마음 한 줄', [`<p class="bb-l">${es(clip(loveLine, 60))}</p>`]) : '',
      ].join(''),
    }),
    page({
      no: 7,
      label: '실전 처방',
      why: 'chemi-7',
      visual: vMoves([
        { no: '01', k: '피할 말', s: '꺼내면 안 되는 말' },
        { no: '02', k: '건넬 말', s: '오늘 바로 던질 한마디' },
        { no: '03', k: '기분 풀기', s: '기분이 상했을 때 쓰는 말' },
        { no: '04', k: '어울리는 곳', s: '만나면 편한 곳·피할 약속' },
      ], '오늘 쓸 네 가지만'),
      head: es(clip(closerCheats[0] || closerPoint, 46)),
      desc: es(clip('오늘 쓸 네 가지만 한 장에 모았어요.', 40)),
      act: nextOf(NEXT.pairRx, `${pair.pairKey}|rx`),
      body: [
        `<div class="rx"><p class="rx-k">01 피할 말</p><p class="rx-b">${es(clip(day.between.avoid, 62))}</p></div>`,
        `<div class="rx"><p class="rx-k">02 건넬 말</p><div class="say"><p>${es(rem.opener)}</p><button class="mini" data-act="copy-first" data-text="${es(rem.opener)}">복사</button></div></div>`,
        `<div class="rx"><p class="rx-k">03 기분 풀기</p><p class="rx-b">${es(clip(praiseLine, 62))}</p></div>`,
        `<div class="rx"><p class="rx-k">04 어울리는 곳</p><p class="rx-b">${es(clip(rem.place, 62))}</p></div>`,
      ].join(''),
      foot: `<div class="ctas">
        <button class="btn primary" data-act="open-share">포스터 이미지 저장</button>
        <button class="btn ghost" data-act="copy-chemi">케미 요약 복사</button>
      </div>
      <div class="p-subcta">
        ${app.people.length > 1 ? '<button class="mini" data-act="compare-others">다른 사람과 비교</button><button class="mini" data-act="next-person">다음 사람</button>' : ''}
        <button class="mini" data-act="open-add">+ 새 사람 등록</button>
        <button class="mini" data-act="open-invite">초대장 보내기</button>
      </div>`,
    }),
  ];
  const who = `${a.name} 님의 사주`;
  return feedShell(app, 'chemi', pages, { total: pages.length, who });
}

/* ── 케미 풀 포스터 데이터 — 케미 탭 일곱 장의 내용을 한 장에 모은다 ── */
const BRANCH_ANIMAL = {
  자: '쥐', 축: '소', 인: '호랑이', 묘: '토끼', 진: '용', 사: '뱀',
  오: '말', 미: '양', 신: '원숭이', 유: '닭', 술: '개', 해: '돼지',
};
const EL_NAME = { 목: '나무', 화: '불', 토: '흙', 금: '쇠', 수: '물' };

function iljuOf(p) {
  const dayP = (p.pillars && p.pillars.day) || [];
  const stem = p.dayStem || dayP[0] || '';
  const branch = p.dayBranch || dayP[1] || '';
  return {
    name: p.name,
    ko: `${stem}${branch}`,
    hanja: `${hanjaOfStem(stem)}${hanjaOfBranch(branch)}`,
    animal: BRANCH_ANIMAL[branch] || '',
    element: `${EL_NAME[p.dayElement] || elLabel(p.dayElement)}${p.dayBranchElement && p.dayBranchElement !== p.dayElement ? ` · ${EL_NAME[p.dayBranchElement] || elLabel(p.dayBranchElement)}` : ''}`,
  };
}

/* ── 롱 이미지 데이터 (v12.5) ─────────────────────────────
 * 저장 버튼 한 번에 지면 다섯 장을 세로로 길게 담기 위한 값 묶음.
 * 지면 카드처럼 잘라 쓰지 않고, 문장은 끝까지 담는다(줄바꿈·카드 높이는 그릴 때 계산).
 */

/** 내 사주 다섯 장 — 오늘 · 내 일주 · 오행과 성향 · 일/재물/연애/대인 · 올해/이달 */
export function selfLongData(app) {
  const sd = app.sajuDetail;
  const r = app.self;
  const h = app.todayHub;
  const f = app.todayFortune;
  if (!sd || !r || !h) return null;
  const me = app.state.me || {};
  const day = sd.pillars.find((p) => p.isDay) || {};
  const byKey = Object.fromEntries(sd.pillars.map((p) => [p.key, p]));
  const cells = ['hour', 'day', 'month', 'year'].map((k) => {
    const p = byKey[k];
    if (!p) return { key: k, label: '때 기둥', empty: true };
    return {
      key: k,
      label: p.label,
      hanja: `${p.stemHanja}${p.branchHanja}`,
      ganji: `${p.stem}${p.branch}`,
      god: godPlain(p.stemGod),
      isDay: p.isDay,
    };
  });
  const checks = ((h.chapters.find((c) => c.key === 'night')?.items || []).find((i) => i.key === 'checks')?.checks || []).map((c) => c.text);
  const cal = app.calendar;
  const cells30 = (cal?.rows || []).flat().filter((c) => c.date);
  const goodDays = cells30.filter((c) => c.level === 'good').map((c) => c.day);
  const careDays = cells30.filter((c) => c.level === 'bad' || c.level === 'caution').map((c) => c.day);
  const el = app.today?.stemElement || sd.dayElement;
  const yongHow = (sd.yongsin.how || []).filter(Boolean);
  /* v12.5.1 — 01 오늘을 웹 상세(paperDetail) 수준으로: 밤 챕터·일·사람 챕터·오늘 컨디션 */
  const itemOf = (ch, k) => ((h.chapters || []).find((c) => c.key === ch)?.items || []).find((i) => i.key === k) || {};
  const nightItem = (k) => itemOf('night', k);
  const peopleItem = (k) => itemOf('people', k);
  const workItems = ['worktime', 'money', 'focus', 'distract']
    .map((k) => { const it = itemOf('work', k); return { title: it.title || '', body: it.body || '' }; })
    .filter((x) => x.body);
  const bite = nightItem('bite');
  const wb = app.dailyWellbeing;
  const wellbeing = sd.hasHour && wb ? {
    label: wb.label || '',
    body: wb.body || '',
    condLabel: wb.today?.condition?.label || '',
    condLine: wb.today?.condition?.line || '',
    meals: (wb.meals || []).map((m) => ({ when: m.when || '', menu: m.menu || m.base || '' })),
    eat: (wb.eat || []).map((x) => (typeof x === 'string' ? { name: x, why: '' } : { name: x.name || '', why: x.why || '' })).filter((x) => x.name),
    sleep: wb.sleep || '',
    workout: wb.workout || (wb.activity || [])[0] || '',
    avoid: (wb.avoid || []).filter(Boolean),
  } : null;

  return {
    name: me.name || '나',
    dateLabel: d.todayLabel(app.todayDate),
    nickname: r.character.nickname,
    tag: r.character.tag,
    modeLabel: sd.hasHour ? '출생시간까지 본 사주' : '생년월일로 본 사주',
    chips: [sd.geukguk.plain, sd.strength.label, `${sd.dayElementLabel} 기운`].filter(Boolean),
    meLine: [
      me.name || '나',
      birthText(me.birth) || '',
      me.time || '시간 모름',
      me.gender === 'M' ? '남성' : '여성',
      me.cal === 'lunar' ? '음력' : '양력',
    ].filter(Boolean).join(' · '),
    today: {
      element: el,
      elementLabel: elLabel(el),
      iljinLabel: h.iljinLabel,
      score: h.score,
      tierWord: h.tierWord,
      line: h.summary.line,
      headline: h.summary.headline || '',
      amulet: h.amulet,
      decision: h.summary.decision,
      mistake: h.summary.mistake,
      move: h.summary.move,
      golden: h.golden,
      lucky: {
        color: f?.lucky?.color || '',
        direction: f?.lucky?.direction || '',
        place: f?.lucky?.place || '',
      },
      luckyDetail: {
        color: '가방·지갑·입는 옷 한 조각이면 충분해요.',
        direction: '앉는 자리나 걷는 코스를 그쪽으로 잡아보세요.',
        place: '커피 한 잔을 들고 앉을 곳을 여기로 정해두면 좋아요.',
        time: itemOf('day', 'golden').body || '',
      },
      bite: { body: bite.body || '', chips: bite.chips || [] },
      work: workItems,
      people: {
        talk: peopleItem('talk').body || '',
        handle: peopleItem('handle').body || '',
        words: peopleItem('words').body || '',
      },
      night: {
        empty: nightItem('empty').body || '',
        chance: nightItem('chance').body || '',
        night: nightItem('night').body || '',
      },
      wellbeing,
      wellbeingNote: '출생시간을 넣으면 오늘 컨디션 패턴까지 맞춰 드려요.',
      points: (f?.points || []).map((p) => ({ k: p.k, v: p.v })),
      checks: checks.filter(Boolean),
    },
    ilju: {
      hanja: `${day.stemHanja || ''}${day.branchHanja || ''}`,
      ko: `${day.stem || ''}${day.branch || ''} 날 기둥`,
      dayPoint: sd.dayPoint,
      nickname: r.character.nickname,
      tag: r.character.tag,
      fact: r.character.fact,
      innate: r.innate,
      stem: day.stem || '',
      stemHanja: day.stemHanja || '',
      stemElement: elLabel(day.stemElement),
      stemImage: day.stemImage || '',
      tags: [`${sd.strong.label} 기운`, `${sd.weak.label} 부족`, sd.geukguk.plain].filter(Boolean),
      geukgukPlain: sd.geukguk.plain,
      geukgukDesc: sd.geukguk.desc,
      geukgukBasis: sd.geukguk.basis,
      cells,
      hasHour: sd.hasHour,
    },
    element: {
      bars: sd.bars,
      overflowing: sd.overflowing || [],
      emptyEls: sd.emptyEls || [],
      strengthScore: sd.strength.score,
      strengthLabel: sd.strength.label,
      strengthPlain: sd.strength.plain,
      innerPct: sd.strength.innerPct,
      outerPct: sd.strength.outerPct,
      inner: sd.strength.inner,
      outer: sd.strength.outer,
      strengthDesc: sd.strength.desc,
      strong: sd.strong,
      strongLife: sd.strong.life || {},
      weak: sd.weak,
      weakLife: sd.weak.life || {},
      fit: String(sd.geukguk.fit || '').split(' · ').filter(Boolean),
      geukgukName: sd.geukguk.plain,
      godTopLabel: sd.godTopLabel,
      yongsin: { label: sd.yongsin.label, why: sd.yongsin.why, how: yongHow },
    },
    areas: (sd.areas || []).map((a) => ({ key: a.key, title: a.title, head: a.head, body: a.body, tip: a.tip })),
    flow: {
      daeun: sd.daeun.current,
      daeunList: (sd.daeun.list || []).slice(0, 8),
      daeunStart: sd.daeun.startAge,
      year: sd.year,
      month: sd.month,
      cal: {
        label: cal?.label || '',
        goodDays,
        careDays,
        careCount: careDays.length,
      },
    },
    caption: '재미로 보는 콘텐츠예요 · 내 정보는 이 기기에만 저장돼요',
  };
}

/** 케미 다섯 장 — 오늘 케미 · 기본 궁합 · 잘 맞는 점 · 부딪히는 점 · 실전 처방 */
export function chemiLongData(app) {
  if (!app.pair) return null;
  const v = pairView(app);
  const { pair, a, b, meta, day, rem, voice } = v;
  const between = (day || {}).between || {};
  const talk = (day || {}).talk || {};
  const state = (day || {}).state || {};
  return {
    dateLabel: d.todayLabel(app.todayDate),
    kicker: meta.kicker,
    situationLabel: (meta.situations || SITUATIONS).find((s) => s.key === v.sit)?.label || '',
    a: iljuOf(a),
    b: iljuOf(b),
    nickname: voice.nickname,
    tag: voice.tag,
    score: pair.score,
    bandLabel: pair.band.label,
    bandLine: pair.band.line,
    todayScore: pair.todayScore,
    todayBandLabel: pair.todayBand?.label || '',
    howLabel: pair.how?.label || '',
    howBadge: pair.how?.badge || '',
    relLabel: relationOf(b),
    stemLine: pair.stemLine || pair.stemRelation || '',
    stemRelation: pair.stemRelation || '',
    branchRelation: RELATION_PLAIN[pair.branchRelation] || pair.branchRelation || '',
    dayStem: { a: a.dayStem || '', b: b.dayStem || '' },
    dayBranch: { a: a.dayBranch || '', b: b.dayBranch || '' },
    roleLine: v.roleLine || {},
    today: {
      head: between.head || '',
      line: state.line || '',
      tip: state.tip || '',
      bonds: between.bonds || '',
      advice: between.advice || '',
      avoid: between.avoid || '',
      topic: talk.topic || '',
      place: talk.place || '',
      golden: v.golden || '',
      verdict: day?.verdict || '',
      action1: (v.cheats || [])[0] || '',
      action2: v.action2 || v.together || '',
      remAction: rem.action || '',
      remPlace: rem.place || '',
    },
    /* 오늘케미 저장 이미지 — 탭 2·3장의 주제·말투를 그대로 담는다 */
    topics: (v.daily?.topics || []).filter(Boolean).slice(0, 4),
    talk: {
      lead: v.daily?.talkLead || '',
      say: v.daily?.talkSay || '',
      a: v.daily?.talkA || '',
      b: v.daily?.talkB || '',
    },
    meet: { title: v.meet?.title || '', line: v.meet?.line || '', tip: v.meet?.tip || '' },
    fill: (v.origin?.fill || []).filter(Boolean),
    fit: {
      point: v.point || '',
      fitPoint: v.fitPoint || '',
      together: v.together || '',
      closer: v.closerPoint || '',
      cheats: (v.cheats || []).filter(Boolean),
      bans: (v.bans || []).filter(Boolean),
    },
    clash: {
      point: v.fightPoint || '',
      bans: (v.fightBans || []).filter(Boolean),
      cheats: (v.fightCheats || []).filter(Boolean),
      after: v.fightAfter || '',
      myLens: voice.lens?.myLens || '',
      theirLens: voice.lens?.theirLens || '',
      translated: voice.lens?.translated || '',
    },
    rx: [
      { k: '01', t: '피할 말', s: '오늘 피해야 할 말·자리', v: between.avoid || '' },
      { k: '02', t: '건넬 말', s: '오늘 바로 던질 한마디', v: rem.opener || '' },
      { k: '03', t: '기분 풀기', s: '기분이 상했을 때 쓰는 말', v: v.praiseLine || '' },
      { k: '04', t: '어울리는 곳', s: '만나면 편한 곳 · 피할 약속', v: rem.place || '' },
    ].filter((x) => x.v),
    els: { a: a.elementCount || {}, b: b.elementCount || {}, aEl: a.dayElement, bEl: b.dayElement },
    caption: '재미로 보는 콘텐츠예요 · 사람을 단정하지 않아요',
  };
}

export function renderChemi(app) {
  if (app.pair && app.ui.pairOpen) return renderPairFeed(app);
  return renderPeople(app);
}

/* ---------------- 내 사람들 (카탈로그) ---------------- */
function relOf(p) {
  const r = p?.raw?.relation || p?.relation;
  return RELATIONS.includes(r) ? r : '친구';
}

function catCard(app, p, i) {
  const score = app.scores?.[p.id]?.score;
  const selecting = Boolean(app.ui.selectMode);
  const on = selecting && (app.ui.selected || []).includes(p.id);
  return `<div class="citem ${on ? 'on' : ''}" data-name="${d.esc(p.name)}">
    <button class="citem-main" data-act="${selecting ? 'select' : 'open-person'}" data-id="${p.id}" aria-pressed="${on}">
      <span class="citem-no">No.${pad2(i + 1)}</span>
      <span class="citem-ini" aria-hidden="true">${d.esc(d.initials(p.name))}</span>
      <span class="citem-name">${d.esc(p.name)}${p.preset ? '<i class="pc-tag">예시</i>' : ''}</span>
      <span class="citem-meta">${relOf(p)} · ${d.esc(d.birthLabel(p.raw))}</span>
      <span class="citem-foot">
        <span class="citem-el"><i style="background:${colorHex(p.dayElement)}"></i>${d.esc(elLabel(p.dayElement))}</span>
        ${selecting ? `<span class="hbox ${on ? 'on' : ''}" aria-hidden="true"></span>` : (score != null ? `<span class="citem-score">${score}<i>점</i></span>` : '<span></span>')}
      </span>
    </button>
    ${selecting ? '' : `<button class="citem-cover" data-act="save-cover" data-id="${p.id}" aria-label="${d.esc(p.name)} 케미 포스터 저장">포스터</button>`}
  </div>`;
}

export function renderPeople(app) {
  const all = app.people;
  const rel = app.ui.rel || 'all';
  const list = all.filter((p) => rel === 'all' || relOf(p) === rel);
  const who = `${app.state.me?.name || '나'} 님의 사주`;
  const filters = `<div class="filters">
    <button class="fl ${rel === 'all' ? 'on' : ''}" data-act="rel" data-rel="all">전체 ${all.length}</button>
    ${RELATIONS.map((r) => `<button class="fl ${rel === r ? 'on' : ''}" data-act="rel" data-rel="${r}">${r}</button>`).join('')}
  </div>`;

  /* 걸러낸 목록이 비었을 때 — 뚫린 화면 대신 이유와 다음 행동 */
  const filterEmpty = all.length && !list.length ? `<div class="empty-filter">
    <b>${rel}으로 등록된 사람이 없어요</b>
    <p>+ 를 눌러 ${rel}을 추가하면 바로 케미가 열려요.</p>
    <div class="cta-row">
      <button class="btn primary" data-act="open-add">${rel} 추가</button>
      <button class="btn ghost" data-act="rel" data-rel="all">전체 보기</button>
    </div>
  </div>` : '';

  const grid = all.length ? `<div class="cgrid">
    ${list.map((p) => catCard(app, p, all.indexOf(p))).join('')}
    <button class="citem add" data-act="open-add">
      <span class="citem-no">No.+</span>
      <span class="citem-plus" aria-hidden="true">+</span>
      <span class="citem-name">새 사람</span>
      <span class="citem-meta">생일만 알면 돼요</span>
    </button>
  </div>` : '';

  /* 사람이 적을 때 빈 자리를 안내로 채운다 */
  const guide = all.length < 4 ? `<div class="ppl-guide">
    <b>함께 일하는 동료나 친구의 생일을 넣어보세요</b>
    <p>생일만 알면 그 사람과 내 사주가 어디서 맞고 어디서 부딪히는지 일곱 장으로 펼쳐 볼 수 있어요.</p>
    <div class="cta-row">
      <button class="btn primary" data-act="open-add">사람 추가</button>
      <button class="btn ghost" data-act="open-invite">초대 링크 보내기</button>
    </div>
  </div>` : '';

  const samples = `<div class="sample-box">
    <div class="sample-head"><b>예시로 먼저 볼까요</b><span>누르면 예시 사람이 올라가고 케미가 바로 열려요</span></div>
    <div class="cta-row">
      ${SAMPLE_PEOPLE.map((s) => `<button class="mini" data-act="add-sample" data-key="${s.key}">${d.esc(s.name)} · ${d.esc(s.role)}</button>`).join('')}
    </div>
  </div>`;

  const empty = !all.length ? `<div class="empty-box">
    <b>아직 등록된 사람이 없어요</b>
    <p>첫 사람을 올려보세요. 상대 생일만 알면 바로 케미가 나와요.</p>
    <div class="cta-row">
      <button class="btn primary" data-act="open-add">상대 추가</button>
      <button class="btn ghost" data-act="open-invite">초대 링크</button>
    </div>
  </div>` : '';

  return `${themeMeta(app, '내 사람들', { who })}
  <main class="docpage people" data-page="people">
    <section class="doc-cover">
      <div class="kick"><span>내 사람들</span><span class="kick-sep"></span><span>생일만 알면</span></div>
      <h1 class="doc-h">사람마다,<br/>케미는 다르니까</h1>
      <p class="doc-lead">${all.length ? `${all.length}명과 케미를 봤어요. 카드를 누르면 일곱 장이 열립니다.` : '생일만 알면 그 사람과 내 사주가 어디서 맞고 어디서 부딪히는지 일곱 장으로 펼쳐 볼 수 있어요.'}</p>
    </section>
    ${filters}
    ${filterEmpty}
    ${grid}
    ${guide}
    ${samples}
    ${empty}
    ${all.length >= 2 ? `<div class="ppl-tools">
      ${app.ui.selectMode ? '<button class="btn ghost sm" data-act="toggle-select">선택 그만두기</button>' : '<button class="btn ghost sm" data-act="toggle-select">여러 명 비교하기</button>'}
      <button class="btn ghost sm" data-act="open-invite">초대 링크</button>
    </div>` : ''}
    ${app.ui.selectMode ? `<div class="compare-bar">
      <span>${app.ui.selected.length}명 선택</span>
      <button class="btn primary sm" data-act="open-group" ${app.ui.selected.length >= 2 ? '' : 'disabled'}>${app.ui.selected.length >= 3 ? '모임 케미 보기' : '둘 사이 케미'}</button>
    </div>` : ''}
    <p class="colophon">생일로 네 기둥을 세우고, 두 사람의 기운이 만나는 방식으로 봤어요. 재미로 보는 콘텐츠이고 사람을 단정하지 않아요.</p>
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
    return `${themeMeta(app, '초대장')}
    <main class="docpage" data-page="invite-result">
      <section class="doc-cover">
        <div class="kick"><span>SAJU-CHEMI</span><span class="kick-sep"></span><span>케미 초대장</span></div>
        <h1 class="doc-h">${es(pair.nickname)}</h1>
        <p class="doc-lead">${es(pair.a.name)} × ${es(pair.b.name)} · ${pair.score}점 · ${es(pair.band.label)}</p>
      </section>
      <div class="talk">
        <h3>둘이 만나면</h3>
        <p>${es(clip(pair.band.line, 70))}</p>
      </div>
      <div class="stack mt24">
        <button class="btn primary" data-act="invite-save">케미 목록에 저장하고 전체 보기</button>
        <button class="btn ghost" data-act="invite-restart">다른 사람으로 다시 보기</button>
      </div>
      <p class="colophon">초대장으로 만든 케미예요. 저장하면 이 기기 목록에 남아요.</p>
    </main>`;
  }
  return `${themeMeta(app, '초대장')}
  <main class="docpage" data-page="invite">
    <section class="doc-cover">
      <div class="kick"><span>SAJU-CHEMI</span><span class="kick-sep"></span><span>가입 없이 바로</span></div>
      <h1 class="doc-h">${es(inv.n)}님이<br/>케미 초대장을 보냈어요</h1>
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
        <div class="field"><div class="label">성별 <span class="opt">필수</span></div>${genderSeg('iv', '')}</div>
      </div>
      <button type="submit" class="btn primary mt16">케미 열기</button>
    </form>
    <p class="colophon">재미로 보는 콘텐츠예요. 내 정보는 이 기기에만 저장돼요.</p>
  </main>`;
}

export function stepFormHtml(o) {
  return stepForm(o);
}

/** 공유 카드에 쓸 한 벌 — 관계 톤이 적용된 이름·한 줄·금지말 */
export function shareVoiceFor(pair) {
  const rel = relationOf(pair.b);
  const meta = metaOf(rel);
  const L = makeLedger();
  const v = voiceOf(pair, rel, L);
  const sit = v.sit('usual') || {};
  const rawBan = L.pick(sit.ban, `${pair.pairKey}|share|ban`) || '';
  const ban = rel === '친구' ? friendTone(rawBan) : rawBan;
  return {
    relation: rel,
    kicker: meta.kicker,
    coverLabel: meta.coverLabel,
    nickname: v.nickname,
    tag: v.tag,
    fact: v.fact,
    ban,
  };
}

export { RELATIONS };
