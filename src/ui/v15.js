/**
 * chemi-talk v16.0.0 — 스토리·장면 중심 개편 (3탭: 나 / 오늘 / 케미)
 *
 *  · v15.2.0 모노 모눈 노트 다꾸 토큰(모눈 #f5f5f2 · 차콜 #1f2937 · 딥그린 #0f766e · 빨간 도장 ·
 *    Gaegu 손글씨 · 메모지 #fdf8e6)은 그대로 두고, 표·라벨 나열을 걷어내고 스토리·장면으로 다시 짰다.
 *  · 오늘: 매거진형 프롤로그(SCENE · TODAY + 점수/어제 대비 + 훅 헤드라인 + 리드)
 *    → 오전 → 오늘 제일 잘 풀리는 시간(피크) → 저녁 타임라인 3장면
 *    → 테이프 붙은 노란 메모지(오늘 딱 하나만 기억하기 + ※ 피할 것)
 *    → 점선 접이식 `왜 이런 하루가 나왔는지 (사주 풀이)` 안에 사주 근거·상세 기운.
 *  · 케미: 상단 한 줄(나 × 상대 · 관계 알약 + 오늘 | 기본 세그먼트)
 *    → 오늘 우리: TODAY US 프롤로그 → 오늘 나 vs 오늘 상대 2열 카드 → 복사되는 말풍선 카드
 *      → 빨간 취소선 `이 말은 오늘은 참기` 메모 → 접이식 `왜 오늘 둘이 이런 공기인지 (사주 풀이)`.
 *    → 기본 궁합: 같은 에디토리얼 톤(핵심 한 줄 스토리 + 잘 맞는 점/부딪히는 점 + 실전 처방) + 접이식.
 *  · 나: MY SAJU 프롤로그(한 줄 소개 + 스토리 문단) 아래로 성향 그래프·신살 고유명사 병기·4기둥 팝업 유지.
 *  · 데이터는 core/ 가 이미 낸 값만 쓴다. 새 계산·추측 없음.
 */
import { computeTodayIljin, ELEMENT_LABEL, tenGod, branchRelation, godPlain, elementRelationText } from '../core/saju.js';
import { todayScore } from '../core/todayFortune.js';
import { dayOf } from '../core/calendarMonth.js';
import { todaySelfStory, todaySelfSceneDeck, todaySelfDetailDeck, todayHook } from '../core/todayHub.js';
import { STEM_IMAGE, RELATION_PLAIN } from '../content/sajuReport.js';
import { salLabel } from '../content/sajuAdvanced.js';
import { familyMetaOf, basicDeckOf, detailDeckOf, pairDayStory } from '../content/pairDetail.js';
import { RELATIONS, relationOf, relationSelectHtml, voiceLabelFor } from '../content/relation.js';
import { calcBasis } from './evidence.js';
import { safe, clip } from './feed.js';
import { pairView } from './views.js';
import * as d from './dom.js';

const es = (t) => d.esc(safe(t));
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
const pad2 = (n) => String(n).padStart(2, '0');
const elLab = (e) => ELEMENT_LABEL[e] || e || '';
const decMark = (code) => ({ O: '○', X: '×', '△': '△' }[code] || code || '');

const EL_BG = { 목: '#e8f3ec', 화: '#fdecec', 토: '#fdf3e2', 금: '#f1f2f3', 수: '#e8f0fa' };
const EL_LINE = { 목: '#65a30d', 화: '#ef4444', 토: '#d97706', 금: '#a8a29e', 수: '#38bdf8' };
const GOD_LINE = { 비겁: '#65a30d', 식상: '#ef4444', 재성: '#d97706', 관성: '#a8a29e', 인성: '#38bdf8' };
const ELS = ['목', '화', '토', '금', '수'];

export const V15_TABS = [['me', '나'], ['today', '오늘'], ['chemi', '케미']];

const mdw = (date) => `${date.getMonth() + 1}.${date.getDate()} ${WEEK[date.getDay()]}`;
const detOpen = (app, key) => (app.ui?.detailsOpen?.[key] ? ' open' : '');
/* v15.2.0 — 모노 모눈 노트 다꾸 장식: 마스킹 테이프 + 작은 빨간 도장 (둘 다 pointer-events: none) */
const tape = (pos = 'a') => `<i class="v15-tape v15-tape-${pos}" aria-hidden="true"></i>`;
const stamp = (text) => `<span class="v16-stamp" aria-hidden="true">${es(text)}</span>`;
/* v16.0.0 — 훅 헤드라인의 {{강조}} 구간을 형광펜 <em>으로 */
const hl = (text) => es(text).replace(/\{\{([\s\S]+?)\}\}/g, '<em>$1</em>');

/* ── 공통 조각 ─────────────────────────────────────────────── */

function tabbar(tab) {
  return `<nav class="v15-tabbar" role="tablist" aria-label="화면 고르기">${
    V15_TABS.map(([key, label]) => `<button type="button" role="tab" data-act="tab" data-tab="${key}" class="${tab === key ? 'on' : ''}" aria-selected="${tab === key ? 'true' : 'false'}" aria-current="${tab === key ? 'page' : 'false'}"><span class="v15-tn">${label}</span></button>`).join('')
  }</nav>`;
}

const row = (k, v) => (v ? `<div class="v15-row"><b>${es(k)}</b><span>${es(v)}</span></div>` : '');

function barRow(label, n, max, color, note = '') {
  const pct = n ? Math.max(6, Math.round((n / Math.max(1, max)) * 100)) : 0;
  return `<div class="v15-barline"><b>${es(label)}</b><span class="v15-bar"><i style="width:${pct}%;background:${color}"></i></span><span class="v15-barn">${n}${note ? ` · ${es(note)}` : ''}</span></div>`;
}

/* 받침에 따라 조사 고르기 */
const josaPart = (w, wf, wo) => {
  const s = String(w || '').trim();
  const c = s.charCodeAt(s.length - 1);
  const fin = c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0;
  if (wf === '으로' && fin === 8) return wo;
  return fin ? wf : wo;
};

/* v15.1.0 — 팝업 대신 본문에 바로 읽히는 한 줄 목록 */
function listRow(title, sub = '') {
  return `<div class="v15-taprow v15-taprow-plain"><b>${es(title)}</b>${sub ? `<span>${es(sub)}</span>` : ''}</div>`;
}

/* v15.1.0 — 화면 맨 아래 하나뿐인 접이식 `사주 풀이` (나 탭) */
function sajuFold(app, key, inner) {
  return `<details class="v15-card v15-details" data-dkey="${es(key)}"${detOpen(app, key)}><summary class="v15-sum"><span>사주 풀이</span><i class="v15-chev" aria-hidden="true">›</i></summary><div class="v15-dbody">${inner}</div></details>`;
}

/* v16.0.0 — 점선 테두리 한 줄 접이식: 왼쪽 질문 + 오른쪽 `열어 보기 ▾` */
function storyFold(app, key, title, inner) {
  return `<details class="v15-details v16-details" data-dkey="${es(key)}"${detOpen(app, key)}><summary class="v15-sum v16-sum"><span class="v16-sum-t">${es(title)}</span><span class="v16-sum-r"><span class="v16-sum-open">열어 보기</span><span class="v16-sum-close">접기</span><i class="v16-chev" aria-hidden="true">▾</i></span></summary><div class="v15-dbody v16-dbody">${inner}</div></details>`;
}

function ctaRow(kind) {
  const k = ['today', 'me', 'todayChemi', 'chemi'].includes(kind) ? kind : 'chemi';
  return `<div class="v15-cta-row" data-cta="${k}">
    <button type="button" class="v15-btn v15-btn-primary" data-act="share-image" data-kind="${k}">결과 저장</button>
    <button type="button" class="v15-btn v15-btn-kakao" data-act="share-kakao" data-kind="${k}">카톡 공유</button>
    <button type="button" class="v15-btn v15-btn-light" data-act="open-invite">초대 링크</button>
  </div>`;
}

/* ══════════════════════════════════════════════════════════
   온보딩 — 내 생일 하나만 넣으면 `오늘` 탭으로 직행
   ══════════════════════════════════════════════════════════ */

function onboardingView() {
  return `<div class="v15-phone v15-onboard-phone">
    <div class="v15-scroll" id="v15-scroll">
      <main class="v15-main v15-onboard" data-v15tab="onboarding">
        <div class="v15-brand">SAJU-CHEMI</div>
        <h1 class="v15-onboard-h">내 생일만 넣으면<br>오늘 운세가 바로 열려요</h1>
        <p class="v15-onboard-sub">가입 없이 이 기기에만 저장돼요. 출생시간은 몰라도 돼요.</p>
        <form id="form-v15-onboard" class="v15-card v15-form" autocomplete="off" novalidate>${tape('a')}
          <div class="v15-field">
            <label class="v15-label" for="me-name"><span>이름</span><em>선택 · 16자까지</em></label>
            <input class="v15-input" type="text" id="me-name" placeholder="이름 또는 별명" maxlength="16" autocomplete="off" aria-label="이름 또는 별명 (선택)"/>
          </div>
          <div class="v15-field" data-birth-field="me">
            <div class="v15-label"><span data-cal-label>생년월일</span>
              <span class="v15-segsm" role="group" aria-label="양력 음력" data-seg="me-cal">
                <button type="button" data-act="cal" data-target="me" data-value="solar" class="on" aria-pressed="true">양력</button>
                <button type="button" data-act="cal" data-target="me" data-value="lunar" aria-pressed="false">음력</button>
              </span>
            </div>
            <input class="v15-input" type="text" inputmode="numeric" autocomplete="off" id="me-birth" placeholder="예: 1992.05.14" maxlength="10" aria-label="생년월일 (예: 1992.05.14)"/>
            <span class="v15-segsm" role="group" aria-label="평달 윤달" data-leap-seg="me" hidden>
              <button type="button" data-act="leap" data-target="me" data-value="0" class="on" aria-pressed="true">평달</button>
              <button type="button" data-act="leap" data-target="me" data-value="1" aria-pressed="false">윤달</button>
            </span>
            <input type="hidden" id="me-cal" value="solar"/>
            <input type="hidden" id="me-leap" value="0"/>
            <p class="birth-note hidden" id="me-cal-note" data-cal-note></p>
          </div>
          <div class="v15-field">
            <div class="v15-label"><span>출생시간</span><em>선택 · 모르면 비워도 돼요</em></div>
            <div class="v15-time">
              <span class="v15-segsm" role="group" aria-label="오전 오후" data-seg="me-ampm">
                <button type="button" data-act="ampm" data-target="me" data-value="AM" class="on" aria-pressed="true">오전</button>
                <button type="button" data-act="ampm" data-target="me" data-value="PM" aria-pressed="false">오후</button>
              </span>
              <input class="v15-input" type="text" inputmode="numeric" autocomplete="off" id="me-time" placeholder="예: 0930" maxlength="5" aria-label="출생시간 (예: 0930)"/>
              <button type="button" class="v15-ghost" data-act="time-none" data-target="me">시간 모름</button>
            </div>
            <input type="hidden" id="me-ampm" value="AM"/>
          </div>
          <div class="v15-field">
            <div class="v15-label"><span>성별</span><em>필수</em></div>
            <span class="v15-segsm v15-segsm-wide" role="group" aria-label="성별" data-seg="me">
              <button type="button" data-act="gender" data-target="me" data-value="F" aria-pressed="false">여성</button>
              <button type="button" data-act="gender" data-target="me" data-value="M" aria-pressed="false">남성</button>
            </span>
            <input type="hidden" id="me-gender" value=""/>
          </div>
          <button type="submit" class="v15-btn v15-btn-primary v15-btn-lg">오늘 운세 보기</button>
          <p class="v15-note">재미로 보는 콘텐츠예요 · 입력한 정보는 이 기기에만 저장돼요</p>
        </form>
      </main>
    </div>
  </div>`;
}

/* ══════════════════════════════════════════════════════════
   오늘 탭 (v16) — 프롤로그 → 타임라인 3장면 → 메모지 → 접이식
   ══════════════════════════════════════════════════════════ */

function yesterdayDelta(app) {
  try {
    const base = app.todayDate || new Date();
    const y = new Date(base.getFullYear(), base.getMonth(), base.getDate() - 1);
    const ys = todayScore(app.me, computeTodayIljin(y));
    const diff = Number(app.todayHub?.score || 0) - ys.score;
    if (!Number.isFinite(diff)) return null;
    if (diff === 0) return { dir: 'same', text: '어제와 비슷' };
    return { dir: diff > 0 ? 'up' : 'down', text: `어제보다 ${diff > 0 ? '+' : ''}${diff}` };
  } catch (e) {
    return null;
  }
}

function todaySajuRows(app) {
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
  const brWord = {
    육합: '서로 자연스럽게 끌리는 사이예요', 삼합: '같은 방향으로 힘이 확 모여요', 반합: '반쪽만 같은 방향을 봐요',
    합: '서로 묶이는 사이예요', 충: '정면으로 마주 서 부딪히는 사이예요', 형: '서로 예민해지는 사이예요',
    파: '슬그머니 어긋나기 쉬워요', 해: '속으로 상하기 쉬워요', 무관: '서로 부딪히는 데가 없어 호흡이 편해요',
  };
  return {
    lead: `오늘 ${iljin}은 위 글자 ${t.stem}(${sEl}) 기운이 나를 뜻하는 글자 ${sd.stem}(${myEl})에게 '${f.relationLabel || ''}' 쪽으로 닿아요. 아래 글자 ${t.branch}(${bEl})는 내 아래 글자 ${day.branch}(${dayBrEl})와 ${brWord[br] || brWord.무관}.`,
    rows: [
      ['오늘 기운', `${iljin} · 위 ${t.stem}(${sEl}) · 아래 ${t.branch}(${bEl})`],
      ['나를 뜻하는 글자', `${sd.stem}(${myEl}) · 나를 뜻하는 글자`],
      ['내 아래 글자', `${day.branch}(${dayBrEl}) · 내가 발을 딛는 글자`],
      ['오늘 강해지는 기분', `${godPlain(god)} · ${f.relationLabel || ''}`],
      ['오늘의 결', f.elementLine || ''],
    ].filter((x) => x[1]),
  };
}

function tenDayStrip(app) {
  const now = app.todayDate || new Date();
  const cells = Array.from({ length: 10 }, (_, i) => {
    const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const day = dayOf(app.me, dt);
    const tone = day.level === 'good' ? 'good' : (day.level === 'bad' || day.level === 'caution') ? 'care' : '';
    const mark = tone === 'good' ? '○' : tone === 'care' ? '△' : '·';
    const label = `${dt.getMonth() + 1}월 ${dt.getDate()}일 ${WEEK[dt.getDay()]}요일 · ${day.score}점`;
    return `<button type="button" class="v15-daycell${i === 0 ? ' today' : ''}${tone ? ` ${tone}` : ''}" data-act="v15-day" data-date="${day.date}" aria-label="${es(label)}"><em>${WEEK[dt.getDay()]}</em><b>${dt.getDate()}</b><i aria-hidden="true">${mark}</i></button>`;
  }).join('');
  return `<div class="v15-daystrip">${cells}</div>`;
}

function todayView(app) {
  const h = app.todayHub || {};
  const f = app.todayFortune || {};
  const sd = app.sajuDetail || {};
  const t = app.today || {};
  const now = app.todayDate || new Date();
  const myName = app.state.me?.name || '나';
  const chapters = h.chapters || [];
  const dayItems = (chapters.find((c) => c.key === 'day') || {}).items || [];
  const nightItems = (chapters.find((c) => c.key === 'night') || {}).items || [];
  const timeRows = (dayItems.find((i) => i.key === 'time') || {}).rows || [];
  const goldenItem = dayItems.find((i) => i.key === 'golden') || {};
  const nightItem = (k) => nightItems.find((i) => i.key === k) || {};
  const checks = (nightItem('checks').checks) || [];
  const dec = h.summary?.decision || {};
  const delta = yesterdayDelta(app);
  const lucky = f.lucky || {};
  const story = todaySelfStory(app);
  const scenes = todaySelfSceneDeck(app);
  const details = todaySelfDetailDeck(app);
  const pts = f.points || [];
  const saju = todaySajuRows(app);
  const hook = todayHook(app);
  const iljin = h.iljinLabel || `${t.stem || ''}${t.branch || ''}일`;

  const topbar = `<div class="v16-top" data-v16top>
    <span class="v16-top-date">${es(mdw(now))} · ${es(myName)}의 오늘</span>
    <span class="v16-top-side">${es(iljin)}</span>
  </div>`;

  /* 프롤로그 — 박스 없는 매거진형 도입: 도장 + 점수 + 훅 헤드라인 + 리드 한 단락 */
  const prologue = `<section class="v16-prologue" data-v16prologue data-hero="today">
    <div class="v16-pro-row">
      ${stamp('SCENE · TODAY')}
      <div class="v16-score-badge">
        <span class="v16-score-num">${h.score}<small>점</small></span>
        ${delta ? `<span class="v16-score-sub ${delta.dir}">${es(delta.text)}</span>` : ''}
      </div>
    </div>
    <h1 class="v16-headline">${hl(hook)}</h1>
    <p class="v16-lead">${es(h.summary?.headline || h.summary?.line || '')}</p>
  </section>`;

  /* 타임라인 — 오전 → 오늘 제일 잘 풀리는 시간(피크) → 저녁 */
  const morningText = (timeRows.find((r) => r.k === '오전') || {}).v || scenes[0]?.sub || '';
  const nightText = (timeRows.find((r) => r.k === '밤') || {}).v || '';
  const beat = [
    { key: 'am', label: '오전 · 하루를 여는 때', text: morningText, peak: false },
    { key: 'peak', label: h.golden || '오늘 제일 잘 풀리는 시간', text: goldenItem.body || '', peak: true },
    { key: 'pm', label: '저녁 · 하루를 닫을 때', text: nightText, peak: false },
  ];
  const timeline = `<section class="v16-timeline" data-v16timeline>${beat.map((s) => `<div class="v16-scene${s.peak ? ' peak' : ''}" data-scene="${s.key}">
      <span class="v16-dot" aria-hidden="true"></span>
      <div class="v16-scene-time"><span class="v16-scene-hand">${es(s.label)}</span>${s.peak ? '<span class="v16-peak-tag">오늘 제일 잘 풀리는 때</span>' : ''}</div>
      ${s.peak ? `<div class="v16-scene-card"><p class="v16-scene-text">${es(s.text)}</p></div>` : `<p class="v16-scene-text">${es(s.text)}</p>`}
    </div>`).join('')}</section>`;

  /* 테이프 붙은 노란 메모지 — 오늘 딱 하나만 기억하기 + ※ 피할 것 */
  const sticky = `<div class="v16-sticky" data-v16sticky>
    <i class="v15-tape v15-tape-a" aria-hidden="true"></i>
    <div class="v16-sticky-label">오늘 딱 하나만 기억하기</div>
    <div class="v16-sticky-body">“${es(h.amulet || '')}” — ${es(h.summary?.move || '')} · 결정은 ${es(h.golden || '')}에.</div>
    <div class="v16-sticky-note">※ 피할 것: ${es(h.summary?.mistake || '')}</div>
  </div>`;

  /* 접이식 `왜 이런 하루가 나왔는지 (사주 풀이)` — 사주 근거 + 상세 기운 */
  const foldInner = `
    <div class="v16-fold-sec" data-v15story>
      <div class="v16-fold-k">오늘 내 하루 전체 이야기</div>
      <p class="v15-p">${es(story)}</p>
      <div class="v16-fold-k v16-mt8">사주 근거</div>
      <p class="v15-p">${es(saju.lead)}</p>
      <div class="v15-rows v16-mt8">${saju.rows.map(([k, val]) => row(k, val)).join('')}${row('오늘 결정', `${decMark(dec.code)} ${dec.label}${dec.why ? ` — ${dec.why}` : ''}`)}</div>
    </div>
    <div class="v16-fold-sec">
      <div class="v16-fold-k">오전 · 오후 · 밤 기분</div>
      <div class="v15-rows">${timeRows.map((x) => row(x.k, x.v)).join('')}</div>
      <button type="button" class="v15-more v15-more-b" data-act="open-flow-sheet">시간대 더 보기 ›</button>
    </div>
    <div class="v16-fold-sec" data-v15areas>
      <div class="v16-fold-k">오늘 일 · 돈 · 사람</div>
      <div class="v15-rows">${pts.map((x) => row(x.k, x.v)).join('')}</div>
    </div>
    <div class="v16-fold-sec" data-v15lucky>
      <div class="v16-fold-k">행운 3종 <span class="v15-handnote">오늘 챙겨보기!</span></div>
      <div class="v15-lucky-grid">
        <div class="v15-lucky-i"><i class="v15-swatch" style="background:${es(lucky.colorHex || '#e5e7eb')}"></i><b>색</b><span>${es(lucky.color || '–')}</span></div>
        <div class="v15-lucky-i"><b>방향</b><span>${es(lucky.direction || '–')}</span></div>
        <div class="v15-lucky-i"><b>장소</b><span>${es(lucky.place || '–')}</span></div>
      </div>
      <div class="v15-lucky-time"><b>잘 풀리는 시간</b><span>${es(h.golden || '–')}</span></div>
    </div>
    <div class="v16-fold-sec">
      <div class="v16-fold-k">오늘 바로 챙길 3가지</div>
      <div class="v15-checks" data-hub-checklist>
        ${checks.map((c, i) => `<button type="button" class="v15-check${app.checks?.[c.id] ? ' on' : ''}" data-act="check-item" data-check="${es(c.id)}" aria-pressed="${app.checks?.[c.id] ? 'true' : 'false'}"><i class="v15-num">${i + 1}</i><span>${es(c.text)}</span></button>`).join('')}
      </div>
    </div>
    <div class="v16-fold-sec">
      <div class="v16-fold-k">잠들기 전</div>
      <div class="v15-rows">
        ${row('비울 것 하나', nightItem('empty').body)}
        ${row('잠들기 전 한 생각', nightItem('night').body)}
        ${row('은근히 들어오는 기회', nightItem('chance').body)}
      </div>
    </div>
    <div class="v16-fold-sec" data-v15scenes>
      <div class="v16-fold-k">오늘 일상팁 · 하루 4장면</div>
      <div class="v15-taprows">${scenes.map((s) => listRow(s.title, s.sub || s.mid || '')).join('')}</div>
    </div>
    <div class="v16-fold-sec" data-v15reasons>
      <div class="v16-fold-k">내 사주 속사정 6가지</div>
      <div class="v15-taprows">${details.map((s) => listRow(s.title, s.teaser)).join('')}</div>
    </div>
    <div class="v16-fold-sec">
      <div class="v16-fold-k">앞으로 10일</div>
      ${tenDayStrip(app)}
      <p class="v15-note v16-mt8">○ 좋은 날 · △ 조심할 날 · 날짜를 누르면 그날 풀이가 열려요</p>
    </div>
    <p class="v15-note">계산 기준 · ${es(calcBasis(app.state.me || {}))}</p>`;

  const fold = storyFold(app, 'today-saju', '왜 이런 하루가 나왔는지 (사주 풀이)', foldInner);

  return `${topbar}
    ${prologue}
    ${timeline}
    ${sticky}
    ${fold}
    ${ctaRow('today')}
    <p class="v15-footnote">재미로 보는 콘텐츠예요 · 내 정보는 이 기기에만 저장돼요</p>
    <nav class="v15-seolinks" aria-label="사주 가이드">
      <a href="./today/">오늘의 사주 운세</a><span aria-hidden="true">·</span>
      <a href="./couple/">커플 사주 궁합</a><span aria-hidden="true">·</span>
      <a href="./work/">직장 동료 케미</a><span aria-hidden="true">·</span>
      <a href="./friend/">친구 케미</a>
    </nav>`;
}

/* ══════════════════════════════════════════════════════════
   나 탭 — MY SAJU 프롤로그 + 성향·고유명사·4기둥
   ══════════════════════════════════════════════════════════ */

function meView(app) {
  const r = app.self || {};
  const sd = app.sajuDetail || {};
  const st = app.state.me || {};
  const day = (sd.pillars || []).find((p) => p.isDay) || {};
  const stemImg = STEM_IMAGE[day.stem] || {};
  const salCore = sd.sinsal?.core || [];
  const salSecond = sd.sinsal?.second || [];
  const maxGod = Math.max(1, ...(sd.godBars || []).map((b) => b.n));
  const godBars = (sd.godBars || []).map((b) => barRow(b.label, b.n, maxGod, GOD_LINE[b.group] || '#0f766e')).join('');
  /* v15.1.0 — 시그니처 고유명사 · 쉬운 풀이 병기 (같은 이름표는 한 번만) */
  const seenSal = new Set();
  const salItems = [
    ...salCore.map((s) => ({ s, on: true })),
    ...salSecond.map((s) => ({ s, on: false })),
  ].map((x) => ({ ...x, label: salLabel(x.s.name) }))
    .filter((x) => { if (!x.label || seenSal.has(x.label)) return false; seenSal.add(x.label); return true; });
  const salChips = salItems.map((x) => `<span class="v15-chip${x.on ? ' on' : ''}">${es(x.label)}</span>`).join('');

  /* 4기둥 — 사주 여덟 글자 (기둥을 누르면 그 자리 풀이 팝업) */
  const order = ['hour', 'day', 'month', 'year'];
  const byKey = Object.fromEntries((sd.pillars || []).map((p) => [p.key, p]));
  const pillarCells = order.map((k) => {
    const p = byKey[k];
    if (!p) {
      return `<button type="button" class="v15-pil is-empty" data-act="pillar-sheet" data-key="${k}"><span>때 기둥</span><b>?</b><em>시간 모름</em></button>`;
    }
    const godTxt = godPlain(p.stemGod);
    return `<button type="button" class="v15-pil${p.isDay ? ' is-day' : ''}" data-act="pillar-sheet" data-key="${k}"><span>${es(p.label)}</span><b>${es(p.stemHanja)}${es(p.branchHanja)}</b><em>${es(p.stem)}${es(p.branch)}${godTxt ? ` · ${es(godTxt)}` : ''}</em></button>`;
  }).join('');

  /* 내 안의 4가지 성향 — 기둥별 성향 이름 */
  const pillarRows = ['year', 'month', 'day', 'hour'].map((k) => {
    const p = sd.panels?.[k];
    const names = p && !p.empty ? (p.rows || []).map((x) => x.name).filter(Boolean).join(' · ') : '시간 모름';
    return `<button type="button" class="v15-taprow" data-act="pillar-sheet" data-key="${k}"><b>${es(p && !p.empty ? p.label : '때 기둥')}</b><span>${es(names)}</span><i aria-hidden="true">›</i></button>`;
  }).join('');

  /* 다섯 기운 분포 */
  const maxEl = Math.max(1, ...(sd.bars || []).map((b) => b.n));
  const elBars = (sd.bars || []).map((b) => {
    const over = (sd.overflowing || []).includes(b.e);
    const empty = (sd.emptyEls || []).includes(b.e) && b.n <= 1;
    const note = empty ? '비어 있어요' : (over ? '넘치는 기운' : '');
    return barRow(b.label, b.n, maxEl, EL_LINE[b.e], note);
  }).join('');
  const fitBits = String(sd.geukguk?.fit || '').split(' · ').filter(Boolean);

  /* 10년 큰 운 */
  const cur = sd.daeun?.current;
  const daeunList = sd.daeun?.list || [];
  const daeunChips = daeunList.slice(0, 8).map((x) => {
    const on = cur && x.startAge === cur.startAge;
    return `<span class="v15-chip${on ? ' on' : ''}">${x.startAge}~${x.endAge} ${es(x.ganzhi || '')}</span>`;
  }).join('');
  const year = sd.year || {};
  const mon = sd.month || {};
  const monPillar = Array.isArray(mon.pillar) ? mon.pillar.join('') : (mon.pillar || '');

  const topbar = `<div class="v16-top" data-v16top>
    <span class="v16-top-date">${es(st.name || '나')}의 사주</span>
    <span class="v16-top-side">${es(day.stemHanja || '')}${es(day.branchHanja || '')} · ${es(day.stem || '')}${es(day.branch || '')}</span>
  </div>`;

  const profile = `<section class="v15-card v15-profile" data-v15profile>
    <span class="v15-ava" style="background:${EL_BG[sd.dayElement] || '#eef2f1'}">${es(d.initials(st.name || '나'))}</span>
    <span class="v15-profile-info"><b>${es(st.name || '나')}</b><span>${es(d.birthLabel(st))} · ${st.gender === 'M' ? '남성' : '여성'} · ${st.cal === 'lunar' ? '음력' : '양력'}</span></span>
    <button type="button" class="v15-btn v15-btn-light v15-btn-sm" data-act="open-edit-me">수정</button>
  </section>`;

  /* v16 — 매거진형 프롤로그: MY SAJU 도장 + 강렬한 한 줄 소개 + 이야기 문단 */
  const prologue = `<section class="v16-prologue v16-pro-me" data-hero="me" data-v16mepro>
    <div class="v16-pro-row">
      ${stamp('MY SAJU')}
      <span class="v16-me-meta">${es(stemImg.image || '')} 같은 결</span>
    </div>
    <h1 class="v16-headline">${es(r.character?.nickname || '')}</h1>
    <p class="v16-lead">${es([r.character?.fact, sd.geukguk?.desc].filter(Boolean).join(' '))}</p>
    <div class="v16-pro-foot">
      ${r.character?.tag ? `<span class="v15-pill">${es(r.character.tag)}</span>` : ''}
      ${r.balance?.label ? `<span class="v15-tag">${es(r.balance.label)}</span>` : ''}
      ${sd.geukguk?.plain ? `<span class="v15-tag">${es(sd.geukguk.plain)}</span>` : ''}
    </div>
  </section>`;

  const traits = `<section class="v15-card" data-v15traits>
    ${tape('b')}
    <div class="v15-k">타고난 성향과 특징</div>
    <div class="v15-bars">${godBars}</div>
    <p class="v15-note v15-mt">${es(sd.godTopLabel || '')} 쪽이 제일 두꺼워요</p>
    ${r.innate ? `<p class="v15-p v15-mt">${es(r.innate)}</p>` : ''}
    <div class="v15-chips v15-mt">${salChips || '<span class="v15-chip">눈에 띄는 특징은 없어요</span>'}</div>
    ${salCore[0] ? `<p class="v15-note v15-mt">${es(salCore[0].desc || '')}</p>` : ''}
  </section>`;

  const pillarsCard = `<section class="v15-card" data-v15pillars>
    <div class="v15-k">사주 여덟 글자</div>
    <div class="v15-pillars">${pillarCells}</div>
    <p class="v15-note v15-mt">기둥을 누르면 그 자리의 풀이가 열려요</p>
    <div class="v15-rows v15-mt">
      ${row('타고난 결', sd.geukguk?.plain)}
      ${row('균형', sd.strength?.plain)}
      ${row('잘 맞는 일', fitBits.slice(0, 2).join(' · ') || sd.geukguk?.plain)}
    </div>
  </section>`;

  const daystemCard = `<section class="v15-card" data-v15daystem>
    <div class="v15-k">나를 뜻하는 글자</div>
    <div class="v15-rows">
      ${row('나를 뜻하는 글자', `${sd.stemHanja || ''} ${sd.stem || ''} · ${elLab(sd.dayElement)}`)}
      ${row('기운의 그림', `${sd.stemImage || ''}${sd.stemVerb ? ` — ${sd.stemVerb}` : ''}`)}
      ${row('겉으로 보이는 나', sd.dayPoint)}
    </div>
    <p class="v15-p v15-mt">${sd.stemImage ? `${es(sd.stemImage)}처럼 ` : ''}${es(sd.stemVerb || '')} 쪽으로 삶이 흐르는 사람이에요.</p>
  </section>`;

  const innerCard = `<section class="v15-card" data-v15inner>
    <div class="v15-k">내 안의 4가지 성향</div>
    <div class="v15-taprows">${pillarRows}</div>
    <p class="v15-note v15-mt">기둥을 누르면 그 자리의 성향 풀이가 열려요</p>
  </section>`;

  const elementsCard = `<section class="v15-card" data-v15elements>
    <div class="v15-k">다섯 기운 분포</div>
    <div class="v15-bars">${elBars}</div>
    <div class="v15-rows v15-mt">
      ${row('넉넉한 기운', `${sd.strong?.label || ''} — ${sd.strong?.text || ''}`)}
      ${row('비는 기운', `${sd.weak?.label || ''} — ${sd.weak?.text || ''}`)}
    </div>
    <div class="v15-2box v15-2box-gap">
      <div class="v15-mini"><b>채울 기운</b><span>${es(sd.yongsin?.label || '')}</span></div>
      <div class="v15-mini"><b>잘 맞는 일</b><span>${es(fitBits[0] || sd.geukguk?.plain || '')}</span></div>
    </div>
    ${sd.yongsin?.why ? `<p class="v15-note v15-mt">${es(sd.yongsin.why)}</p>` : ''}
  </section>`;

  const daeunCard = `<section class="v15-card" data-v15daeun>
    <div class="v15-k">10년 큰 운</div>
    ${cur
    ? `<div class="v15-mini v15-mini-text"><b>지금 큰 운 · ${cur.startAge}~${cur.endAge}세</b><span>${es(cur.ganzhi || '')} · ${es(godPlain(cur.stemGod))} 큰 운</span><p class="v15-note">${es(cur.tip || sd.strength?.desc || '')}</p></div>`
    : `<p class="v15-note">출생시간을 넣으면 10년 큰 운이 열려요</p><button type="button" class="v15-more v15-more-b" data-act="edit-me-time">출생시간 넣기 ›</button>`}
    ${daeunChips ? `<div class="v15-chips v15-mt">${daeunChips}</div>` : ''}
    <div class="v15-rows v15-mt">
      ${row(`올해 운세 · ${year.label || ''}`, clip(year.head || year.body || '', 90))}
      ${row('이달', `${monPillar} · ${godPlain(mon.stemGod) || ''}`)}
    </div>
  </section>`;

  /* 사주 풀이 — 화면 맨 아래 하나뿐인 접이식 */
  const dayName = `${day.stem || ''}${day.branch || ''}`;
  const dayWhy = `태어난 날의 두 글자 ${dayName}${josaPart(dayName, '이', '가')} 바로 나를 뜻하는 날 기둥이에요. 위 글자 ${day.stem || ''}(${elLab(day.stemElement)})${josaPart(elLab(day.stemElement), '은', '는')} 내가 타고난 성질이고, 아래 글자 ${day.branch || ''}(${elLab(day.branchElement)})${josaPart(elLab(day.branchElement), '은', '는')} 내가 발을 딛고 사는 자리예요. 그 둘이 만나 '${sd.dayPoint || ''}' 쪽으로 읽히고, ${sd.strength?.plain || ''}${josaPart(sd.strength?.plain || '', '이라', '라')} ${sd.geukguk?.plain || ''}${josaPart(sd.geukguk?.plain || '', '이에요', '예요')}.`;
  const relRows = (sd.relations || []).map((x) => row(RELATION_PLAIN[x.type] || x.type, x.text)).join('');
  const gm = sd.gongmangStory || {};
  const meSajuInner = `<p class="v15-p">${es(dayWhy)}</p>
    ${relRows ? `<div class="v15-sec"><div class="v15-k">기둥 사이 관계</div><div class="v15-rows">${relRows}</div></div>` : ''}
    ${gm.desc ? `<div class="v15-sec"><div class="v15-k">조금 비어 있는 부분</div><p class="v15-p">${es(gm.desc)}</p>${(gm.how || []).length ? `<ul class="v15-ul">${gm.how.map((x) => `<li>${es(x)}</li>`).join('')}</ul>` : ''}</div>` : ''}
    <p class="v15-note">계산 기준 · ${es(calcBasis(st))}</p>`;

  return `${topbar}
    ${profile}
    ${prologue}
    ${traits}
    ${pillarsCard}
    ${daystemCard}
    ${innerCard}
    ${elementsCard}
    ${daeunCard}
    ${sajuFold(app, 'me-saju', meSajuInner)}
    ${ctaRow('me')}
    <button type="button" class="v15-resetme" data-act="v15-reset-me">내 정보 지우고 다시 넣기</button>
    <p class="v15-footnote">재미로 보는 콘텐츠예요 · 내 정보는 이 기기에만 저장돼요</p>`;
}

/* ══════════════════════════════════════════════════════════
   케미 탭 — 오늘 우리 | 기본 궁합 · 상대/관계 바꾸기
   ══════════════════════════════════════════════════════════ */

function partnerFormHtml(app) {
  const dr = app.ui.draftPartner || {};
  const rel = RELATIONS.includes(dr.relation) ? dr.relation : '';
  const cal = 'solar';
  /* v15.1.1 — `상대 추가` 시트(#form-add-person, prefix np)와 겹치지 않는 전용 prefix.
     폼 안의 ID·data-target·data-seg·data-birth-field·data-leap-seg를 전부 v15np로 맞춘다 */
  const pf = 'v15np';
  return `<form id="form-v15-add-partner" class="v15-form" autocomplete="off" novalidate>
    <div class="v15-field">
      <label class="v15-label" for="${pf}-name"><span>상대 이름</span><em>선택 · 16자까지</em></label>
      <input class="v15-input" type="text" id="${pf}-name" placeholder="예: 지은" maxlength="16" autocomplete="off"/>
    </div>
    <div class="v15-field">
      <label class="v15-label" for="${pf}-relation"><span>관계</span><em>13종 · 말투가 여기서 갈려요</em></label>
      ${relationSelectHtml({ value: rel, act: 'relation-select', target: pf, id: `${pf}-relation`, cls: 'v15-select', placeholder: '관계를 골라 주세요' })}
    </div>
    <div class="v15-field" data-birth-field="${pf}">
      <div class="v15-label"><span data-cal-label>생년월일</span>
        <span class="v15-segsm" role="group" aria-label="양력 음력" data-seg="${pf}-cal">
          <button type="button" data-act="cal" data-target="${pf}" data-value="solar" class="on" aria-pressed="true">양력</button>
          <button type="button" data-act="cal" data-target="${pf}" data-value="lunar" aria-pressed="false">음력</button>
        </span>
      </div>
      <input class="v15-input" type="text" inputmode="numeric" autocomplete="off" id="${pf}-birth" placeholder="예: 1990.07.02" maxlength="10"/>
      <span class="v15-segsm" role="group" aria-label="평달 윤달" data-leap-seg="${pf}" hidden>
        <button type="button" data-act="leap" data-target="${pf}" data-value="0" class="on" aria-pressed="true">평달</button>
        <button type="button" data-act="leap" data-target="${pf}" data-value="1" aria-pressed="false">윤달</button>
      </span>
      <input type="hidden" id="${pf}-cal" value="${cal}"/>
      <input type="hidden" id="${pf}-leap" value="0"/>
      <p class="birth-note hidden" id="${pf}-cal-note" data-cal-note></p>
    </div>
    <div class="v15-field">
      <div class="v15-label"><span>출생시간</span><em>선택 · 모르면 비워도 돼요</em></div>
      <div class="v15-time">
        <span class="v15-segsm" role="group" aria-label="오전 오후" data-seg="${pf}-ampm">
          <button type="button" data-act="ampm" data-target="${pf}" data-value="AM" class="on" aria-pressed="true">오전</button>
          <button type="button" data-act="ampm" data-target="${pf}" data-value="PM" aria-pressed="false">오후</button>
        </span>
        <input class="v15-input" type="text" inputmode="numeric" autocomplete="off" id="${pf}-time" placeholder="예: 0930" maxlength="5"/>
        <button type="button" class="v15-ghost" data-act="time-none" data-target="${pf}">시간 모름</button>
      </div>
      <input type="hidden" id="${pf}-ampm" value="AM"/>
    </div>
    <div class="v15-field">
      <div class="v15-label"><span>성별</span><em>필수</em></div>
      <span class="v15-segsm v15-segsm-wide" role="group" aria-label="성별" data-seg="${pf}">
        <button type="button" data-act="gender" data-target="${pf}" data-value="F" aria-pressed="false">여성</button>
        <button type="button" data-act="gender" data-target="${pf}" data-value="M" aria-pressed="false">남성</button>
      </span>
      <input type="hidden" id="${pf}-gender" value=""/>
    </div>
    <button type="submit" class="v15-btn v15-btn-primary v15-btn-lg">케미 보기</button>
  </form>`;
}

function partnerPickerHtml(app) {
  const people = app.people || [];
  const rows = people.map((p) => {
    const score = app.scores?.[p.id]?.score;
    return `<button type="button" class="v15-person" data-act="v15-pick" data-id="${es(p.id)}">
      <span class="v15-ava" style="background:${EL_BG[p.dayElement] || '#eef2f1'}">${es(d.initials(p.name))}</span>
      <span class="v15-pinfo"><b>${es(p.name)}</b><span>${es(relationOf(p))} · ${es(d.birthLabel(p.raw || p))}</span></span>
      <span class="v15-pscore">${score ?? '–'}<i>오늘</i></span>
    </button>`;
  }).join('');
  return `<section class="v15-card" data-v15picker>
    <div class="v15-k">누구와의 케미를 볼까요?</div>
    <div class="v15-people">${rows}</div>
    <button type="button" class="v15-btn v15-btn-light v15-cta-mt" data-act="open-add">+ 새 사람 추가</button>
  </section>`;
}

function pairTodaySajuRows(app, v) {
  const { pair, a, b, daily } = v;
  const t = app.today || {};
  const h = app.todayHub || {};
  const sEl = elLab(t.stemElement);
  const bEl = elLab(t.branchElement);
  const iljin = h.iljinLabel || daily.iljinLabel || `${t.stem || ''}${t.branch || ''}일`;
  const josa = (w, wf, wo) => {
    const s = String(w || '').trim();
    const c = s.charCodeAt(s.length - 1);
    const fin = c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0;
    if (wf === '으로' && fin === 8) return wo;
    return fin ? wf : wo;
  };
  return {
    lead: `오늘 ${iljin}은 위 글자 ${t.stem}(${sEl}) 기운이 나를 뜻하는 글자 ${a.dayStem}(${elLab(a.dayElement)})에게 ${daily.godA}, ${b.name}의 나를 뜻하는 글자 ${b.dayStem}(${elLab(b.dayElement)})에게 ${daily.godB}${josa(daily.godB, '으로', '로')} 들어와요. 아래 글자 ${t.branch}(${bEl})는 아래 글자로 내 쪽 ${a.dayBranch}(${elLab(a.dayBranchElement)})에 ${daily.brA}, ${b.name} 쪽 ${b.dayBranch}(${elLab(b.dayBranchElement)})에 ${daily.brB} 쪽이에요.`,
    rows: [
      ['오늘 기운', `${iljin} · 위 ${t.stem}(${sEl}) · 아래 ${t.branch}(${bEl})`],
      ['나를 뜻하는 글자', `${a.dayStem}(${elLab(a.dayElement)}) · 오늘 ${daily.godA}`],
      [`${b.name}의 글자`, `${b.dayStem}(${elLab(b.dayElement)}) · 오늘 ${daily.godB}`],
      ['내 아래 글자', `${a.dayBranch}(${elLab(a.dayBranchElement)}) · 오늘 ${daily.brA}`],
      [`${b.name}의 아래 글자`, `${b.dayBranch}(${elLab(b.dayBranchElement)}) · 오늘 ${daily.brB}`],
      ['두 사람 사이', `${pair.elementLine || ''} · ${b.name}${josa(b.name, '은', '는')} 내게 ${godPlain(pair.tenGod || '')}`],
    ].filter((x) => x[1]),
  };
}

function baseSajuRows(v) {
  const { pair, a, b } = v;
  const josa = (w, wf, wo) => {
    const s = String(w || '').trim();
    const c = s.charCodeAt(s.length - 1);
    const fin = c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0;
    if (wf === '으로' && fin === 8) return wo;
    return fin ? wf : wo;
  };
  const brWord = {
    육합: '서로 자연스럽게 끌리는 사이예요', 삼합: '같은 방향으로 힘이 확 모여요', 반합: '반쪽만 같은 방향을 봐요',
    합: '서로 묶이는 사이예요', 충: '정면으로 마주 서 부딪히는 사이예요', 형: '서로 예민해지는 사이예요',
    파: '슬그머니 어긋나기 쉬워요', 해: '속으로 상하기 쉬워요', 무관: '서로 부딪히는 데가 없어 호흡이 편해요',
  };
  return {
    lead: `나 ${a.dayStem}(${elLab(a.dayElement)}) 나를 뜻하는 글자 · ${a.dayBranch}(${elLab(a.dayBranchElement)}) 아래 글자와 ${b.name} ${b.dayStem}(${elLab(b.dayElement)}) 나를 뜻하는 글자 · ${b.dayBranch}(${elLab(b.dayBranchElement)}) 아래 글자의 궁합이에요. ${pair.elementLine || ''}. ${b.name}${josa(b.name, '은', '는')} 내게 '${godPlain(pair.tenGod || '')}'${josa(godPlain(pair.tenGod || ''), '으로', '로')} 들어와요.`,
    rows: [
      ['나', `${a.dayStem}(${elLab(a.dayElement)}) 나를 뜻하는 글자 · ${a.dayBranch}(${elLab(a.dayBranchElement)}) 아래 글자`],
      [b.name, `${b.dayStem}(${elLab(b.dayElement)}) 나를 뜻하는 글자 · ${b.dayBranch}(${elLab(b.dayBranchElement)}) 아래 글자`],
      ['기운', pair.elementLine || ''],
      ['아래 글자', `${RELATION_PLAIN[pair.branchRelation] || pair.branchRelation} · ${brWord[pair.branchRelation] || ''}`],
      ['오늘 성향', `${b.name}${josa(b.name, '은', '는')} 내게 ${godPlain(pair.tenGod || '')}`],
      ['기본 케미', `${pair.score}점 · ${pair.band.label}`],
    ].filter((x) => x[1]),
  };
}

function pairBaseBar(app, v) {
  const { a, b } = v;
  const maxA = Math.max(1, ...ELS.map((e) => a.elementCount?.[e] || 0));
  const maxB = Math.max(1, ...ELS.map((e) => b.elementCount?.[e] || 0));
  const maxBoth = Math.max(maxA, maxB, 1);
  return ELS.map((e) => {
    const na = a.elementCount?.[e] || 0;
    const nb = b.elementCount?.[e] || 0;
    return `<div class="v15-two-bar">
      <b>${es(elLab(e))}</b>
      <span class="v15-bar"><i style="width:${na ? Math.max(6, Math.round((na / maxBoth) * 100)) : 0}%;background:${EL_LINE[e]}"></i></span>
      <span class="v15-barn">${na}</span>
      <span class="v15-barn v15-barn-2">${nb}</span>
      <span class="v15-bar v15-bar-soft"><i style="width:${nb ? Math.max(6, Math.round((nb / maxBoth) * 100)) : 0}%;background:${EL_LINE[e]};opacity:.45"></i></span>
    </div>`;
  }).join('');
}

/* 오늘 상대 카드의 손글씨 힌트 — temp.line `이름 쪽은 무난한 날 — ○○ 날이에요.` 에서 ○○만 */
function tempHint(temp) {
  const s = String(temp?.line || '');
  const i = s.indexOf(' — ');
  return i >= 0 ? s.slice(i + 3).replace(/이에요\.?$/, '').replace(/\.$/, '').trim() : '';
}

function chemiTodayHtml(app, v) {
  const { pair, a, b, rel, daily, golden, avoidHour, mode } = v;
  const now = app.todayDate || new Date();
  const sh = daily.scoreShift || {};
  const diff = Number.isFinite(Number(sh.diff)) ? Number(sh.diff) : 0;
  const deltaText = diff > 0 ? `기본보다 +${diff}` : diff < 0 ? `기본보다 ${diff}` : '기본과 비슷';
  const deltaCls = diff > 0 ? 'up' : diff < 0 ? 'down' : 'same';
  const story = pairDayStory(app, v);
  const basicDeck = basicDeckOf(app, v, { topic: daily.topic });
  const detailDeck = detailDeckOf(app, v);
  const saju = pairTodaySajuRows(app, v);
  const modeRows = mode === 'work' ? daily.workRows : daily.lifeRows;
  const timeLabels = {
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
  const tl = timeLabels[rel] || timeLabels.친구;
  const modeTabs = (() => {
    const work = ['상사', '동료', '부하직원', '거래처'];
    if (work.includes(rel)) return [['work', '일할 때'], ['life', '사석에서']];
    if (['썸', '연인', '배우자'].includes(rel)) return [['life', '사석에서'], ['work', '마주 앉았을 때']];
    return [['life', '편하게'], ['work', '예의 갖춰서']];
  })();
  const stripSpeaker = (text, name) => {
    const t = String(text || '');
    const n = String(name || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (!n) return t;
    return t.replace(new RegExp(`^${n}\\s*(님은|님께는|님께|쪽은|쪽 말투는)?\\s*`), '');
  };

  /* 프롤로그 — TODAY US 도장 + 점수/기본 대비 + 훅 헤드라인 + 두 사람의 공기를 한 문단으로 */
  const prologue = `<section class="v16-prologue" data-v16uspro data-hero="today-us">
    <div class="v16-pro-row">
      ${stamp('TODAY US')}
      <div class="v16-score-badge">
        <span class="v16-score-num">${pair.todayScore}<small>점</small></span>
        <span class="v16-score-sub ${deltaCls}">${es(deltaText)}</span>
      </div>
    </div>
    <h1 class="v16-headline">${es(daily.head || '')}</h1>
    <p class="v16-lead">${es(daily.tempA?.line || '')} ${es(daily.tempB?.line || '')} ${es(daily.lineQuote || '')}</p>
  </section>`;

  /* 2인 대비 카드 — 오늘 나 vs 오늘 상대 */
  const contrast = `<div class="v16-contrast" data-v16contrast data-v15states>
    <div class="v16-mood">
      <div class="v16-mood-name">오늘 ${es(a.name)}</div>
      <div class="v16-mood-line">${es(daily.tempA?.word || '')}</div>
      <div class="v16-mood-hint">${es(tempHint(daily.tempA))}</div>
    </div>
    <div class="v16-mood">
      <div class="v16-mood-name">오늘 ${es(b.name)}</div>
      <div class="v16-mood-line">${es(daily.tempB?.word || '')}</div>
      <div class="v16-mood-hint">${es(tempHint(daily.tempB))}</div>
    </div>
  </div>`;

  /* 복사 가능한 말풍선 카드 — 오늘 그냥 이렇게 보내 보세요 */
  const openerText = daily.opener || '';
  const say = `<section class="v16-say" data-v16say>
    <i class="v15-tape v15-tape-a" aria-hidden="true"></i>
    <div class="v16-say-label">오늘 그냥 이렇게 보내 보세요</div>
    <div class="v16-bubble">“${es(openerText)}”</div>
    <div class="v16-copy-row">
      <button type="button" class="v16-copy-btn" data-act="copy-opener" data-text="${es(openerText)}">톡 문장 복사</button>
    </div>
  </section>`;

  /* 빨간 취소선 메모 — 이 말은 오늘은 참기 */
  const avoidCard = `<div class="v16-avoid" data-v16avoid>
    <div class="v16-avoid-label">이 말은 오늘은 참기</div>
    <div class="v16-avoid-text">${es(daily.avoidText || daily.avoidTwo || '')}</div>
    <div class="v16-avoid-why">→ ${es(daily.caution || '')}</div>
  </div>`;

  /* 접이식 — 왜 오늘 둘이 이런 공기인지 (사주 풀이) */
  const foldInner = `
    <div class="v16-fold-sec">
      <div class="v16-fold-k">사주 근거</div>
      <p class="v15-p">${es(saju.lead)}</p>
      <div class="v15-rows v16-mt8">${saju.rows.map(([k, val]) => row(k, val)).join('')}</div>
    </div>
    <div class="v16-fold-sec" data-v15gap>
      <div class="v16-fold-k">오늘 둘의 공기</div>
      <div class="v15-rows">
        ${row('온도차', daily.gapWord)}
        ${row('기본 → 오늘', sh.dir === 'up' ? `기본 ${sh.base} → 오늘 ${sh.today} (+${sh.diff})` : sh.dir === 'down' ? `기본 ${sh.base} → 오늘 ${sh.today} (${sh.diff})` : '기본 궁합과 비슷')}
        ${row('좋은 대화 시간', golden || daily.timeLabel)}
        ${row('오늘 둘의 기운', daily.bondsText)}
        ${row('오늘의 대화 주제', daily.topic)}
      </div>
      ${daily.gapLine ? `<p class="v15-p v16-mt8">${es(daily.gapLine)}</p>` : ''}
      ${daily.scoreWhy ? `<p class="v15-note v16-mt8">${es(daily.scoreWhy)}</p>` : ''}
    </div>
    <div class="v16-fold-sec" data-v15acts>
      <div class="v16-fold-k">오늘 이렇게 해보기</div>
      <div class="v15-rows">
        ${row('오늘 해볼 것', daily.action)}
        ${row('한 가지 더', daily.action2)}
      </div>
    </div>
    <div class="v16-fold-sec" data-v15mode>
      <div class="v16-fold-k">오늘 관계 모드</div>
      <div class="v15-chips">${modeTabs.map(([k, l]) => `<button type="button" class="v15-chip${mode === k ? ' on' : ''}" data-act="pair-mode" data-key="${k}" aria-pressed="${mode === k}">${l}</button>`).join('')}</div>
      <div class="v15-rows v16-mt8">
        ${row(tl.best, golden || daily.planSide)}
        ${row(tl.worst, avoidHour || '길게 붙는 약속')}
        ${modeRows.map((x) => row(x.k, x.v)).join('')}
      </div>
      <div class="v15-rows v16-mt8">
        ${row(a.name, stripSpeaker(daily.talkA, a.name))}
        ${row(b.name, stripSpeaker(daily.talkB, b.name))}
      </div>
    </div>
    <div class="v16-fold-sec" data-v15basic>
      <div class="v16-fold-k">오늘 일상팁 · 하루 4장면</div>
      <div class="v15-taprows">${basicDeck.map((x) => listRow(x.title, x.sub || x.mid || '')).join('')}</div>
    </div>
    <div class="v16-fold-sec" data-v15pairreasons>
      <div class="v16-fold-k">${es(familyMetaOf(rel).heading || '둘 사이 속사정')} 6가지</div>
      <div class="v15-taprows">${detailDeck.map((x) => listRow(x.title, x.teaser)).join('')}</div>
    </div>
    <div class="v16-fold-sec" data-v15pairstory>
      <div class="v16-fold-k">오늘 둘 사이 하루 이야기</div>
      <p class="v15-p">${es(story)}</p>
    </div>`;

  const fold = storyFold(app, 'chemi-today-saju', '왜 오늘 둘이 이런 공기인지 (사주 풀이)', foldInner);

  return `${prologue}${contrast}${say}${avoidCard}${fold}${ctaRow('todayChemi')}`;
}

function chemiBaseHtml(app, v) {
  const { pair, a, b, rel, fitPoint, point, fightPoint, rem, voice, origin, meet, roleLine } = v;
  /* v15.1.0 — 길고 어색한 해시태그를 짧게 (#정불 · #불이 흙을 낳는 쪽) */
  const tags = [
    `${a.dayStem}${elLab(a.dayElement)}`,
    `${b.dayStem}${elLab(b.dayElement)}`,
    elementRelationText(a.dayElement, b.dayElement),
    RELATION_PLAIN[pair.branchRelation] || pair.branchRelation,
  ].filter(Boolean);
  const saju = baseSajuRows(v);
  const fitText = fitPoint || point || '';
  const remRows = [
    ['피할 말', (rem.mines || [])[0] || ''],
    ['건넬 말', rem.opener || ''],
    ['기분 풀기', rem.praise?.say || ''],
    ['어울리는 곳', rem.place || ''],
  ].filter((x) => x[1]);
  const oneLine = voiceLabelFor(rel, pair.score) || pair.tag || '';
  const fill = (origin?.fill || []).filter(Boolean);

  /* v16 — 같은 에디토리얼 톤: 핵심 한 줄 스토리 + 잘 맞는 점/부딪히는 점 + 실전 처방 + 접이식 */
  const prologue = `<section class="v16-prologue" data-v16basepro data-hero="base">
    <div class="v16-pro-row">
      ${stamp('CHEMI')}
      <div class="v16-score-badge">
        <span class="v16-score-num">${pair.score}<small>점</small></span>
        <span class="v16-score-sub same">기본 궁합 · ${es(pair.band.label)}</span>
      </div>
    </div>
    <h1 class="v16-headline">${es(pair.nickname || pair.band.label)}</h1>
    <p class="v16-lead">${es(pair.band.line || '')}</p>
    <div class="v15-chips v16-mt8">${tags.map((t) => `<span class="v15-chip">#${es(t)}</span>`).join('')}</div>
  </section>`;

  const usLine = `<section class="v16-lineblock" data-v16us>
    <div class="v16-line-k">${es(voice.nickname || '')}${voice.tag ? ` <span class="v16-line-tag">${es(voice.tag)}</span>` : ''}</div>
    ${voice.fact ? `<p class="v16-line-p">${es(voice.fact)}</p>` : ''}
  </section>`;

  const fitFight = `<section class="v16-fitfight" data-v15fitfight>
    <div class="v16-fit v16-fit-good"><b>잘 맞는 점</b><p>${es(clip(fitText, 90))}</p></div>
    <div class="v16-fit v16-fit-warn"><b>부딪히는 점</b><p>${es(clip(fightPoint, 90))}</p></div>
  </section>`;

  const remedy = `<section class="v16-remedy" data-v15remedy>
    <div class="v16-fold-k">실전 처방</div>
    <div class="v15-rows">${remRows.map(([k, val]) => row(k, val)).join('')}</div>
  </section>`;

  /* 접이식 — 왜 우리가 이렇게 맞는지 (사주 풀이) */
  const foldInner = `
    <div class="v16-fold-sec">
      <div class="v16-fold-k">사주 근거</div>
      <p class="v15-p">${es(saju.lead)}</p>
      <div class="v15-rows v16-mt8">${saju.rows.map(([k, val]) => row(k, val)).join('')}</div>
    </div>
    <div class="v16-fold-sec" data-v15us>
      <div class="v16-fold-k">우리 케미</div>
      <p class="v15-quote">${es(voice.nickname || '')}</p>
      ${voice.tag ? `<p class="v15-note v16-mt8">${es(voice.tag)}</p>` : ''}
      <div class="v15-rows v16-mt8">
        ${row('나', `${a.dayStem}${a.dayBranch}일 · ${elLab(a.dayElement)}`)}
        ${row(b.name, `${b.dayStem}${b.dayBranch}일 · ${elLab(b.dayElement)}`)}
        ${row('나를 뜻하는 글자', pair.stemLine || pair.stemRelation || '')}
        ${row('아래 글자', RELATION_PLAIN[pair.branchRelation] || pair.branchRelation || '')}
        ${row('기운', `${elLab(a.dayElement)} · ${elLab(b.dayElement)}`)}
        ${roleLine && (roleLine.me || roleLine.other) ? row('관계 주도권', `나 · ${roleLine.me || ''} / ${b.name} · ${roleLine.other || ''}${roleLine.line ? ` — ${roleLine.line}` : ''}`) : ''}
        ${fill.length ? row('서로 채워주는 자리', fill.join(' ')) : ''}
        ${voice.fact ? row('이 사이 한 가지', voice.fact) : ''}
      </div>
      ${meet?.line ? `<p class="v15-p v16-mt8">${es(meet.line)}</p>` : ''}
    </div>
    <div class="v16-fold-sec" data-v15score>
      <div class="v16-fold-k">점수 구성</div>
      <div class="v15-rows">
        ${row('나를 뜻하는 글자', `${a.dayStem} · ${b.dayStem} → ${pair.stemLine || pair.stemRelation || ''}`)}
        ${row('아래 글자', `${a.dayBranch} · ${b.dayBranch} → ${RELATION_PLAIN[pair.branchRelation] || pair.branchRelation || ''}`)}
        ${row('기운', pair.elementLine || '')}
        ${row('오늘 성향', `상대는 내게 ${godPlain(pair.tenGod || '')}`)}
      </div>
      <div class="v15-sec v16-mt8">
        <div class="v16-fold-k">기운의 결 · 나 vs ${es(b.name)}</div>
        <div class="v15-twobars">${pairBaseBar(app, v)}</div>
        <p class="v15-note v16-mt8">각 기운의 개수를 나와 ${es(b.name)} 순서로 나란히 비교했어요</p>
      </div>
      ${oneLine ? `<p class="v15-p v16-mt8">${es(oneLine)}</p>` : ''}
    </div>`;

  const fold = storyFold(app, 'chemi-base-saju', '왜 우리가 이렇게 맞는지 (사주 풀이)', foldInner);

  return `${prologue}${usLine}${fitFight}${remedy}${fold}${ctaRow('chemi')}`;
}

function chemiView(app) {
  const seg = app.ui.chemiSeg === 'base' ? 'base' : 'today';
  const now = app.todayDate || new Date();
  const meName = app.state.me?.name || '나';
  const people = app.people || [];
  const pair = app.pair;
  const b = pair?.b || null;

  const segSwitch = `<div class="v16-seg" role="tablist" aria-label="케미 보기">
    <button type="button" role="tab" data-act="v15-seg" data-seg="today" class="${seg === 'today' ? 'on' : ''}" aria-selected="${seg === 'today' ? 'true' : 'false'}">오늘</button>
    <button type="button" role="tab" data-act="v15-seg" data-seg="base" class="${seg === 'base' ? 'on' : ''}" aria-selected="${seg === 'base' ? 'true' : 'false'}">기본</button>
  </div>`;

  const pairPill = pair
    ? `<button type="button" class="v16-pair-pill" data-act="v15-pair-sheet" data-v15pairbar aria-label="상대와 관계 바꾸기"><b>${es(meName)} × ${es(b.name)}</b><em class="rel">${es(relationOf(b))} ▾</em></button>`
    : `<button type="button" class="v16-pair-pill v16-pair-pill-empty" data-act="v15-pair-sheet" data-v15pairbar aria-label="상대 고르기"><b>${es(meName)} × 상대</b><em class="rel">고르기 ▾</em></button>`;

  let body = '';
  if (!pair) {
    if (!people.length) {
      body = `<section class="v15-card" data-v15partner-entry>
        <div class="v15-k">상대 생일만 넣으면 오늘 우리 케미가 바로 열려요</div>
        <p class="v15-note v15-mb">관계는 13종 중에서 고르면 그 관계 말투로 문구가 바뀌어요. 시간은 몰라도 돼요.</p>
        ${partnerFormHtml(app)}
      </section>`;
    } else {
      body = partnerPickerHtml(app);
    }
  } else {
    let v = null;
    try { v = pairView(app); } catch (e) { v = null; }
    if (!v) {
      body = `<section class="v15-card"><div class="v15-k">케미를 계산하지 못했어요</div><p class="v15-note">상대를 다시 골라 주세요.</p></section>`;
    } else if (seg === 'base') {
      body = chemiBaseHtml(app, v);
    } else {
      body = chemiTodayHtml(app, v);
    }
  }

  return `<div class="v16-controls" data-v16controls>${pairPill}${segSwitch}</div>
    ${body}
    <p class="v15-footnote">재미로 보는 콘텐츠예요 · 내 정보는 이 기기에만 저장돼요</p>`;
}

/* ══════════════════════════════════════════════════════════
   케미 — 상대·관계 바꾸기 시트
   ══════════════════════════════════════════════════════════ */

export function sheetPairManagerHtml(app) {
  const people = app.people || [];
  const curId = app.state.lastPair?.bId || '';
  const rows = people.map((p) => {
    const score = app.scores?.[p.id]?.score;
    const on = p.id === curId;
    return `<div class="v15-pm-row${on ? ' on' : ''}" data-pm-id="${es(p.id)}">
      <button type="button" class="v15-pm-pick" data-act="v15-pick-person" data-id="${es(p.id)}" aria-label="${es(p.name)} 케미 보기">
        <span class="v15-ava" style="background:${EL_BG[p.dayElement] || '#eef2f1'}">${es(d.initials(p.name))}</span>
        <span class="v15-pinfo"><b>${es(p.name)}${on ? ' · 보고 있는 중' : ''}</b><span>${es(d.birthLabel(p.raw || p))} · 오늘 ${score ?? '–'}점</span></span>
        <span class="v15-pm-go" aria-hidden="true">›</span>
      </button>
      <div class="v15-pm-tools">
        ${relationSelectHtml({ value: relationOf(p), act: 'rel-change', idData: es(p.id), cls: 'v15-select v15-select-sm', aria: `${p.name} 관계 바꾸기` })}
        <button type="button" class="v15-iconbtn" data-act="open-edit-person" data-id="${es(p.id)}">수정</button>
        <button type="button" class="v15-iconbtn danger" data-act="v15-remove-person" data-id="${es(p.id)}">삭제</button>
      </div>
    </div>`;
  }).join('');
  return `<h2>상대·관계 바꾸기</h2>
    <p class="sub">보고 싶은 사람을 고르거나, 새 사람을 추가해요. 관계는 13종 중에서 고르면 말투가 바뀌어요.</p>
    <div class="v15-pm-list">${rows || '<p class="v15-note">아직 저장한 사람이 없어요. 아래에서 새 사람을 추가해 주세요.</p>'}</div>
    <div class="v15-cta-row v15-cta-mt">
      <button type="button" class="v15-btn v15-btn-primary" data-act="open-add">+ 새 사람 추가</button>
      <button type="button" class="v15-btn v15-btn-light" data-act="close-sheet">닫기</button>
    </div>`;
}

/* ══════════════════════════════════════════════════════════
   화면 한 벌
   ══════════════════════════════════════════════════════════ */

export function renderV15(app) {
  if (!app.state?.me?.birth) return onboardingView();
  const tab = ['me', 'today', 'chemi'].includes(app.tab) ? app.tab : 'today';
  const body = tab === 'today' ? todayView(app) : tab === 'me' ? meView(app) : chemiView(app);
  return `<div class="v15-phone"><div class="v15-scroll" id="v15-scroll"><main class="v15-main v15-${tab}" data-v15tab="${tab}">${body}</main></div>${tabbar(tab)}</div>`;
}

export function mountV15() {
  /* v15 — 스크롤·펼침 상태는 main.js render() 후처리가 맡는다 (여기서 할 일 없음) */
}
