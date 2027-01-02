import { computeSaju, computeTodayIljin, computeFlow } from './core/saju.js';
import { computeAdvanced } from './core/sajuEngine.js';
import { analyzePair, dailyMatches, analyzeGroup, bestPartner, talkOf, todayPairView, pairGolden } from './core/scoring.js';
import { buildSelfReport } from './core/selfReport.js';
import { buildSajuDetail } from './core/sajuDetail.js';
import { buildToday } from './core/todayFortune.js';
import { buildTodayHub } from './core/todayHub.js';
import { buildWellbeing } from './core/wellbeing.js';
import { buildMonth, buildYearChips, dayOf } from './core/calendarMonth.js';
import {
  renderHome, dayCardHtml, prescriptionSheetHtml,
  renderInvite, yearSheetHtml, tenGodPanelHtml, birthField, timeField, stepFormHtml, shareVoiceFor,
  selfLongData, chemiLongData,
} from './ui/views.js';
import {
  renderTodayBento, renderMeBento, renderChemiBento, renderCalendarBento, renderPeopleBento,
  dayCardInner, calDayCards,
} from './ui/bento.js';
import { parseBirth, formatBirthTyping, parseTime } from './core/parseInput.js';
import { evidenceSheetHtml } from './ui/evidence.js';
import { loadLunar, bridge, solarOf, lunarError, lunarNote, needsLunarBridge } from './core/lunar.js';
import { sampleByKey } from './content/samples.js';
import { drawTodayCard, downloadCanvas } from './ui/share.js';
import { drawTodayLong, drawSajuLong, drawTodayChemiLong, drawChemiLong, warmShareFonts } from './ui/shareLong.js';
import { SITUATIONS } from './content/archetype.js';
import { salLabel } from './content/sajuAdvanced.js';
import { relationOf } from './content/relation.js';
import { renderApp, mountPaper, paperDayInner, paperTopics, scrollPaperTo, paperPageIndex, renderInvitePaper, homePreviewInner } from './ui/paper.js';
import { renderV15, sheetPairManagerHtml, themeSheetHtml, sitSheetHtml } from './ui/v15.js';
import { tipSheetHtml } from './ui/v186.js';
import { pillarDecodeSheetHtml } from './ui/v184.js';
import { partnerPillarSheetHtml, triangleSheetHtml } from './ui/v185.js';
import { paperDetailHtml } from './ui/paperDetail.js';
import { LEGAL, legalBodyHtml } from './content/legal.js';
import * as d from './ui/dom.js';

const KEY = 'chemitalk.v1';
const PREVIEW_ID = 'preview';
const CHECK_KEY = 'chemitalk.checks.v1';
const THEME_KEY = 'chemitalk.theme';
const EMPTY = { me: null, people: [], lastPair: null };

function isoOf(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

/* v14.4.2 — `나` 조합 키: 생일·시간·성별·양음력·윤달이 하나라도 다르면 다른 사람 */
function meKeyOf(me) {
  if (!me || !me.birth) return '';
  return [
    String(me.birth).trim(),
    String(me.time || '').trim(),
    me.gender === 'M' ? 'M' : 'F',
    me.cal === 'lunar' ? 'lunar' : 'solar',
    me.leap ? '1' : '0',
  ].join('|');
}

/* 오늘 해치울 것 체크 상태 — 날짜가 바뀌거나 `나`가 다른 사람으로 바뀌면 자동으로 새로 시작 */
function loadChecks(meKey = meKeyOf(app.state.me)) {
  try {
    const saved = JSON.parse(localStorage.getItem(CHECK_KEY));
    if (saved && meKey && saved.date === isoOf(new Date()) && saved.me === meKey && saved.done) return saved.done;
  } catch (e) { /* noop */ }
  return {};
}

function saveChecks(done) {
  try {
    localStorage.setItem(CHECK_KEY, JSON.stringify({ date: isoOf(new Date()), me: meKeyOf(app.state.me), done }));
  } catch (e) { /* noop */ }
}

/* ── v14.4.2 — 조합이 바뀌면 이전 조합의 파생 캐시를 모두 버린다 ── */
/* `나`·`상대`·`관계`가 바뀌거나 오늘케미·케미궁합에 새로 들어올 때
   이전 조합 기준의 케미 계산값·이미지 캐시를 지우고 새로 계산하게 한다 */
function resetPairCaches() {
  app.pair = null;
  app.view = null;
  app.todayPairView = null;
  app.chemiDetail = null;
  app.group = null;
  app.scores = {};
  app.daily = null;
  app.bestPartner = null;
  app.shareDataUrl = null;
  app.longDataUrl = {};
}

/* `나`가 바뀌면(수정·비움) 내 사주·오늘·달력 파생 값과 이미지 캐시, 체크를 새 사람 기준으로 다시 잡는다 */
function resetMeCaches() {
  app.self = null;
  app.flow = null;
  app.sajuDetail = null;
  app.todayFortune = null;
  app.todayHub = null;
  app.wellbeing = null;
  app.dailyWellbeing = null;
  app.calendar = null;
  app.calendarDay = null;
  app.yearChips = [];
  app.selfDataUrl = null;
  app.todayDataUrl = null;
  app.longDataUrl = {};
  app.checks = loadChecks();
  resetPairCaches();
}

/* 지면은 라이트 고정 — 시스템 다크모드도 따르지 않는다.
   예전에 눌러 남은 밤 지면 설정(chemitalk.theme)이 있으면 지운다. */
function loadTheme() {
  try { localStorage.removeItem(THEME_KEY); } catch (e) { /* noop */ }
  return 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#141310' : '#ffffff');
}

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (!raw || typeof raw !== 'object') return { ...EMPTY };
    const st = { ...EMPTY, ...raw, people: Array.isArray(raw.people) ? raw.people : [] };
    /* v14.4.3 — `나`(me)와 `내 사람들`(people)만 복원한다.
       `상대 · YOU` 선택(lastPair.bId / rel · 예전 lastPersonId)은 되살리지 않고 늘 빈 칸에서 시작한다.
       새로고침·재진입할 때마다 상대는 그 자리에서 다시 입력하거나 목록에서 고르게 한다. */
    st.lastPair = null;
    delete st.lastPersonId;
    // 예전 저장값에 남아 있는 MBTI 흔적은 지운다
    if (st.me && 'mbti' in st.me) delete st.me.mbti;
    st.people = st.people.map((p) => { const c = { ...p }; delete c.mbti; return c; });
    return st;
  } catch (e) {
    return { ...EMPTY };
  }
}

const app = {
  state: loadState(),
  ui: {
    situation: 'usual',
    pairMode: 'work',
    accOpen: false,
    selectMode: false,
    selected: [],
    groupIds: [],
    pillar: 'day',
    theme: loadTheme(),
    month: null,
    selectedDate: null,
    rel: 'all',
    pairOpen: false,
    formStep: 1,
    /* 홈 두 패널 — 오른쪽(케미)이 기본, 왼쪽은 내 사주 */
    homePanel: 'chemi',
    /* v15 — 케미 탭 두 갈래: today(오늘 우리) | base(기본 궁합) */
    chemiSeg: 'today',
    /* v15 — 접이식 <details> 펼침 상태 (다시 그려도 열린 자리 유지) */
    detailsOpen: {},
    /* 벤토 카드에서 펼쳐 둔 상세 — 탭마다 하나 (다시 그려도 열린 자리를 지킨다) */
    bentoOpen: {},
    /* 홈에서 아직 저장하지 않은 입력 — 두 패널이 같이 쓴다 */
    draft: null,
    draftPartner: null,
  },
  tab: 'today',
  checks: {},
  checkDate: isoOf(new Date()),
  checkMe: null,
  todayDataUrl: null,
  todayDate: new Date(),
  today: computeTodayIljin(new Date()),
  me: null,
  /* 예시(김대리·하은)는 저장하지 않는 미리보기 — 내 사람 목록·함께한 수·최적 파트너에서 빠진다 */
  previewPerson: null,
  self: null,
  flow: null,
  sajuDetail: null,
  todayFortune: null,
  todayHub: null,
  people: [],
  scores: {},
  pair: null,
  /* v14.4.2 — 케미 파생 캐시 묶음: 조합이 바뀌면 resetPairCaches()가 비운다 */
  view: null,
  todayPairView: null,
  chemiDetail: null,
  group: null,
  daily: null,
  invite: null,
  invitePair: null,
  shareDataUrl: null,
  selfDataUrl: null,
  longDataUrl: {},
  calendar: null,
  calendarDay: null,
  yearChips: [],
  wellbeing: null,
  dailyWellbeing: null,
  bestPartner: null,
};

const sajuCache = new Map();
function decorate(p) {
  /* 음력으로 넣은 생일은 여기서 양력으로 바꿔 만세력에 넘긴다 (표시는 원래 입력 유지) */
  const solarBirth = solarOf(p) || p.birth;
  const key = `${solarBirth}|${p.time || ''}|${p.gender || 'F'}`;
  let base = sajuCache.get(key);
  if (!base) {
    const saju = computeSaju({ birth: solarBirth, time: p.time, gender: p.gender });
    const advanced = computeAdvanced({ birth: solarBirth, time: p.time, gender: p.gender });
    base = { ...saju, advanced };
    sajuCache.set(key, base);
  }
  return { ...base, id: p.id, name: p.name, preset: p.preset || null, raw: p };
}

const monthCache = new Map();
const yearChipCache = new Map();

function save() {
  /* v14.4.3 — `상대 · YOU` 선택은 이번 화면(세션)에서만 기억한다.
     저장소에는 lastPair를 비워서 남긴다 (새로고침·재진입하면 늘 빈 상대에서 시작). */
  localStorage.setItem(KEY, JSON.stringify({ ...app.state, lastPair: null }));
}

function uid() {
  return `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/* GA4 핵심 이벤트 — gtag가 없으면 조용히 넘어간다 */
function track(name, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag('event', name, params);
  } catch (e) { /* noop */ }
}

/* ── v14.2.7 — GA4 new_combo_view: 하루에 처음 보는 조합만 센다 ─────────────
 *  KST 오늘 날짜 키(`chemi_ga_combos_YYYY-MM-DD`)로 이미 본 조합을 localStorage에 모아 두고,
 *  오늘 처음 보는 조합일 때만 집합에 넣은 뒤 track('new_combo_view', { tab, daily_seq, rel }).
 *  조합 키 — me|{나} · today|{나}|{날짜} · chemi|{나}|{상대}|{관계} · todaychemi|{나}|{상대}|{관계}|{날짜}
 *  같은 날 같은 조합 재열람 · 팝업 열기 · 다시 그리기는 집합에 이미 있어 조용히 넘어간다.
 */
const COMBO_PREFIX = 'chemi_ga_combos_';
const COMBO_TABS = ['me', 'today', 'chemi', 'todaychemi'];

function kstDateKey(date = new Date()) {
  try {
    const parts = {};
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(date).forEach((pt) => { parts[pt.type] = pt.value; });
    if (parts.year && parts.month && parts.day) return `${parts.year}-${parts.month}-${parts.day}`;
  } catch (e) { /* 아래 로컬 날짜로 */ }
  return isoOf(date);
}

function comboWhoKey(p, fallback) {
  const name = String(p?.name || '').trim() || fallback;
  const birth = String(p?.raw?.birth || p?.birth || '').trim();
  return `${name}:${birth}`.replace(/\|/g, '/');
}

function readComboSet(dateKey) {
  try {
    const raw = JSON.parse(localStorage.getItem(COMBO_PREFIX + dateKey));
    return Array.isArray(raw) ? raw.map(String) : [];
  } catch (e) {
    return [];
  }
}

function writeComboSet(dateKey, list) {
  try { localStorage.setItem(COMBO_PREFIX + dateKey, JSON.stringify(list)); } catch (e) { /* noop */ }
}

function trackNewCombo() {
  if (!app.me || app.invite) return;
  /* v15 — 케미 탭은 두 갈래(오늘 우리·기본 궁합)로 조합을 나눠 센다 */
  const tab = app.tab === 'chemi' ? (app.ui.chemiSeg === 'base' ? 'chemi' : 'todaychemi') : app.tab;
  if (!COMBO_TABS.includes(tab)) return;
  const dateKey = kstDateKey();
  const me = comboWhoKey(app.me, '나');
  let combo = '';
  let rel = '';
  if (tab === 'me') {
    combo = `me|${me}`;
  } else if (tab === 'today') {
    combo = `today|${me}|${dateKey}`;
  } else {
    if (!app.pair) return;
    const partner = app.pair.b;
    rel = relationOf(partner);
    const other = comboWhoKey(partner, '상대');
    combo = tab === 'chemi' ? `chemi|${me}|${other}|${rel}` : `todaychemi|${me}|${other}|${rel}|${dateKey}`;
  }
  const seen = readComboSet(dateKey);
  if (seen.includes(combo)) return;
  const next = seen.concat(combo);
  writeComboSet(dateKey, next);
  track('new_combo_view', { tab, daily_seq: next.length, rel });
}

/* SEO 페이지에서 넘어올 때 주소의 mode · rel을 읽는다 (예: ?mode=chemi&rel=couple) */
function readEntryParams() {
  try {
    const q = new URLSearchParams(location.search);
    const rawMode = String(q.get('mode') || '').toLowerCase();
    const rawRel = String(q.get('rel') || '').trim().toLowerCase();
    const REL_MAP = {
      couple: '연인', love: '연인', 연인: '연인',
      work: '동료', coworker: '동료', colleague: '동료', 동료: '동료',
      friend: '친구', 친구: '친구',
    };
    return {
      mode: rawMode === 'me' ? 'me' : (rawMode === 'chemi' ? 'chemi' : ''),
      rel: REL_MAP[rawRel] || '',
    };
  } catch (e) {
    return { mode: '', rel: '' };
  }
}

/* ---------------- 홈 — 실제 엔진 계산 기반 오늘의 한 줄 미리보기 ---------------- */
function previewMeRaw(prefix) {
  const el = document.getElementById(`${prefix}-birth`);
  if (el) {
    const p = readPerson(prefix);
    if (!p.birth) return null;
    return { ...p, name: p.name || '나' };
  }
  const me = app.state.me;
  if (me?.birth) return { ...me, name: me.name || '나' };
  return null;
}

function previewPartnerRaw() {
  const el = document.getElementById('hp-birth');
  if (el) {
    const p = readPerson('hp');
    if (!p.birth) return null;
    return { ...p, name: p.name || '상대', relation: p.relation || app.ui.draftPartner?.relation || '친구' };
  }
  /* v14.4.3 — 고른 상대가 없으면 남은 사람 중 마지막 사람으로 미리보기를 채우지 않는다 */
  const id = app.state.lastPair?.bId;
  const saved = id ? app.state.people.find((x) => x.id === id) : null;
  if (saved?.birth) return { ...saved, name: saved.name || '상대', relation: app.ui.draftPartner?.relation ?? saved.relation };
  return null;
}

function previewMeInfo(raw) {
  if (!raw || !raw.birth) return null;
  if (raw.cal === 'lunar' && !bridge()) return null;
  try {
    const person = decorate({
      id: 'preview-me', name: raw.name || '나', birth: raw.birth, time: raw.time || '',
      gender: raw.gender || 'F', cal: raw.cal === 'lunar' ? 'lunar' : 'solar', leap: Boolean(raw.leap), raw: { ...raw },
    });
    const self = buildSelfReport(person, app.today);
    const fortune = buildToday(person, app.today, self.balance, app.todayDate);
    const hub = buildTodayHub(person, app.today, self, null, fortune, app.todayDate);
    return { score: hub.score, line: hub.summary.headline || hub.summary.line };
  } catch (e) {
    return null;
  }
}

function previewChemiInfo(meRaw, partnerRaw) {
  if (!meRaw || !partnerRaw || !meRaw.birth || !partnerRaw.birth) return null;
  if ((meRaw.cal === 'lunar' || partnerRaw.cal === 'lunar') && !bridge()) return null;
  try {
    const a = decorate({
      id: 'preview-me', name: meRaw.name || '나', birth: meRaw.birth, time: meRaw.time || '',
      gender: meRaw.gender || 'F', cal: meRaw.cal === 'lunar' ? 'lunar' : 'solar', leap: Boolean(meRaw.leap), raw: { ...meRaw },
    });
    const b = decorate({
      id: 'preview-you', name: partnerRaw.name || '상대', birth: partnerRaw.birth, time: partnerRaw.time || '',
      gender: partnerRaw.gender || 'F', cal: partnerRaw.cal === 'lunar' ? 'lunar' : 'solar', leap: Boolean(partnerRaw.leap), raw: { ...partnerRaw },
    });
    const pair = analyzePair(a, b, app.today);
    const day = todayPairView(pair, app.today, pairGolden(pair, app.today).label);
    return {
      title: `${a.name} × ${b.name}`,
      score: pair.todayScore,
      line: day.between?.head || day.between?.advice || pair.todayBand?.line || '',
    };
  } catch (e) {
    return null;
  }
}

function refreshHomePreview() {
  const meBox = document.getElementById('home-pv-me');
  if (meBox) meBox.innerHTML = homePreviewInner('me', previewMeInfo(previewMeRaw('hm')));
  const chBox = document.getElementById('home-pv-chemi');
  if (chBox) chBox.innerHTML = homePreviewInner('chemi', previewChemiInfo(previewMeRaw('hc'), previewPartnerRaw()));
}

let previewTimer = 0;
function scheduleHomePreview() {
  if (!document.getElementById('pt-v-home')) return;
  clearTimeout(previewTimer);
  previewTimer = setTimeout(refreshHomePreview, 180);
}

function derive() {
  app.todayDate = new Date();
  app.today = computeTodayIljin(app.todayDate);
  app.me = app.state.me?.birth ? decorate({ ...app.state.me, id: 'me', name: app.state.me.name || '나' }) : null;
  app.self = app.me ? buildSelfReport(app.me, app.today) : null;
  app.flow = app.me ? computeFlow(app.me, app.todayDate) : null;
  app.sajuDetail = app.me && app.flow ? buildSajuDetail(app.me, app.flow, app.me.advanced) : null;
  app.wellbeing = app.me ? buildWellbeing(app.me, app.me.advanced, app.today, app.todayDate) : null;
  app.dailyWellbeing = app.wellbeing;
  app.todayFortune = app.me && app.self ? buildToday(app.me, app.today, app.self.balance, app.todayDate) : null;
  app.people = app.state.people.filter((p) => p.birth).map(decorate);
  app.previewPerson = app.ui.preview?.birth ? decorate({ ...app.ui.preview, id: PREVIEW_ID }) : null;
  app.scores = {};
  if (app.me) {
    app.people.forEach((p) => {
      app.scores[p.id] = { score: analyzePair(app.me, p, app.today).todayScore };
    });
    if (app.previewPerson) app.scores[PREVIEW_ID] = { score: analyzePair(app.me, app.previewPerson, app.today).todayScore };
    app.daily = dailyMatches(app.me, app.people, app.today);
    app.bestPartner = bestPartner(app.me, app.people, app.today);
  } else {
    app.daily = null;
    app.bestPartner = null;
  }
  /* v14.4.2 — 날짜가 바뀌거나 `나`가 바뀌면 그 사람·그날 기준 체크만 다시 불러온다 */
  const meKeyNow = meKeyOf(app.state.me);
  if (app.checkDate !== isoOf(app.todayDate) || app.checkMe !== meKeyNow) {
    app.checkDate = isoOf(app.todayDate);
    app.checkMe = meKeyNow;
    app.checks = loadChecks(meKeyNow);
  }
  app.todayHub = app.me && app.self
    ? buildTodayHub(app.me, app.today, app.self, app.daily, app.todayFortune, app.todayDate)
    : null;

  /* 달력 — 보고 있는 달과 선택한 날짜 */
  if (app.me) {
    if (!app.ui.month) app.ui.month = { y: app.todayDate.getFullYear(), m: app.todayDate.getMonth() + 1 };
    if (!app.ui.selectedDate) app.ui.selectedDate = isoOf(app.todayDate);
    const { y, m } = app.ui.month;
    const ck = `${app.me.key}|${y}-${m}`;
    if (!monthCache.has(ck)) monthCache.set(ck, buildMonth(app.me, y, m));
    app.calendar = monthCache.get(ck);
    const dayIso = app.ui.selectedDate;
    const [sy, sm, sd] = dayIso.split('-').map(Number);
    app.calendarDay = dayOf(app.me, new Date(sy, sm - 1, sd));
    const yk = `${app.me.key}|${y}`;
    if (!yearChipCache.has(yk)) yearChipCache.set(yk, buildYearChips(app.me, y));
    app.yearChips = yearChipCache.get(yk);
  } else {
    app.calendar = null;
    app.calendarDay = null;
    app.yearChips = [];
  }

  /* v14.4.3 — 상대는 사용자가 이 화면에서 직접 고른 사람만 쓴다.
     첫 사람을 자동으로 물리지 않는다 — 새로고침·재진입하면 늘 빈 상대에서 시작한다. */
  app.ui.noAutoPair = false;
  const lp = app.state.lastPair;
  const bRaw = lp?.bId === PREVIEW_ID ? app.previewPerson : (lp?.bId ? app.people.find((p) => p.id === lp.bId) : null);
  /* 고른 사람이 목록에서 사라졌으면 선택도 비운다 */
  if (lp?.bId && lp.bId !== PREVIEW_ID && !app.people.some((p) => p.id === lp.bId)) app.state.lastPair = null;
  if (app.me && lp?.bId) {
    const aRaw = lp.aId === 'me' ? app.me : app.people.find((p) => p.id === lp.aId);
    app.pair = aRaw && bRaw ? analyzePair(aRaw, bRaw, app.today) : null;
  } else {
    app.pair = null;
  }
  if (app.me && app.ui.groupIds.length) {
    const members = app.ui.groupIds.map((id) => app.people.find((p) => p.id === id)).filter(Boolean);
    app.group = members.length >= 2 ? analyzeGroup(app.me, members, app.today) : null;
  } else {
    app.group = null;
  }
}

/* ---------------- 화면 경로 — 뒤로가기가 앱을 나가지 않게 ---------------- */
/* v15 — 하단 고정 3탭: 나 · 오늘 · 케미 (예전 주소는 새 탭으로 이어 연다) */
const HASH_TABS = ['me', 'today', 'chemi'];
const TAB_ALIAS = { home: 'today', calendar: 'today', todaychemi: 'chemi', start: 'today', input: 'chemi' };
const PAIR_TABS = ['chemi'];
function normTab(tab) {
  const t = TAB_ALIAS[tab] || tab;
  return HASH_TABS.includes(t) ? t : 'today';
}
let sheetPushed = false;
let sheetOpen = false;
let suppressPop = false;
let pendingAfterPop = null;

function hashFor(tab) {
  if (tab === 'input') return '#chemi';
  return `#${normTab(tab)}`;
}

function readHash() {
  const raw = String(location.hash || '').replace(/^#\/?/, '');
  const [path, query] = raw.split('?');
  const seg = String(path || '').split('/').filter(Boolean);
  const qs = new URLSearchParams(query || '');
  return { tab: seg[0] || '', pairId: seg[1] || qs.get('id') || '' };
}

function writeHash(hash, replace = false) {
  if (location.hash === hash) return;
  try {
    if (replace) history.replaceState({}, '', hash);
    else history.pushState({}, '', hash);
  } catch (e) { /* file:// 에서는 해시만 바뀐다 */ }
}

function applyTabState(tab, pairId) {
  /* 탭을 옮기면 이전 화면의 알림이 남지 않게 지운다 */
  const prevB = app.state.lastPair?.bId || '';
  const toastEl = document.getElementById('toast');
  if (toastEl) {
    toastEl.textContent = '';
    toastEl.classList.remove('on');
  }
  app.tab = normTab(tab);
  /* 홈을 벗어나면 카드 안 수정은 접는다 (저장 안 한 값은 버린다) */
  if (app.tab !== 'home') app.ui.homeEditMe = false;
  app.ui.groupIds = [];
  app.ui.selectMode = false;
  app.ui.selected = [];
  /* 탭을 옮기면 벤토 카드는 접힌 자리에서 시작한다 */
  app.ui.bentoOpen = {};
  if (PAIR_TABS.includes(app.tab)) {
    /* v14.4.2 — 케미 탭에 새로 들어올 때마다 이전 조합의 케미 캐시를 버리고 새로 계산한다 */
    resetPairCaches();
    /* v15 — 주소·시트에서 지목한 사람이 있으면 그 사람으로 바꾼다.
       지목이 없으면 이번 화면에서 고른 상대를 그대로 둔다 (새로고침이면 늘 빈 상대). */
    const pid = pairId === 'people' ? '' : pairId;
    let picked = null;
    if (pid === PREVIEW_ID) picked = app.ui.preview?.birth ? { id: PREVIEW_ID } : null;
    else if (pid) picked = app.state.people.find((p) => p.id === pid) || null;
    if (picked) {
      app.state.lastPair = { aId: 'me', bId: picked.id };
      if (prevB !== picked.id) app.ui.pairModeRel = null;
      save();
    }
    /* 고른 사람이 목록에서 사라졌으면 선택도 비운다 */
    const curId = app.state.lastPair?.bId || '';
    if (curId && curId !== PREVIEW_ID && !app.state.people.some((p) => p.id === curId)) app.state.lastPair = null;
    app.ui.pairOpen = Boolean(app.state.lastPair?.bId);
  } else {
    app.ui.pairOpen = Boolean(app.state.lastPair?.bId);
  }
  /* 목록·다른 탭으로 나오면 예시 미리보기는 접는다 (저장된 사람 목록은 그대로) */
  if (!(app.tab === 'chemi' && pairId === PREVIEW_ID)) app.ui.preview = null;
}

/** 화면 이동 — 주소를 먼저 바꾸고 그린다. 뒤로 가면 이전 화면으로 돌아온다 */
function navigate(tab, pairId = '', opts = {}) {
  const isInput = tab === 'input';
  /* 아직 내 생일이 없으면 결과 화면 대신 온보딩(오늘 자리)을 보여준다 */
  if (!app.state.me?.birth && !app.invite) {
    applyTabState('today');
    writeHash('#today', opts.replace === true);
    render();
    return;
  }
  applyTabState(isInput ? 'chemi' : tab, pairId);
  if (app.tab === 'today') track('view_today', { via: 'navigate' });
  else if (app.tab === 'me') track('view_me_saju', { via: 'navigate' });
  else if (app.tab === 'chemi') {
    if (app.ui.chemiSeg === 'base') track('view_chemi', { via: 'navigate' });
    else track('view_today_chemi', { via: 'navigate' });
  }
  writeHash(hashFor(tab), opts.replace === true);
  render();
  if (isInput && !app.invite) openSheet(sheetAddPersonHtml());
}

/** 주소가 바뀌었을 때(뒤로가기·앞으로가기) 화면도 따라간다 */
function syncFromHash() {
  if (app.invite) return;
  if (!app.state.me?.birth) {
    /* 아직 내 정보가 없으면 어느 주소로 와도 온보딩이 첫 화면이다 */
    applyTabState('today');
    writeHash('#today', true);
    render();
    return;
  }
  const route = readHash();
  const tab = route.tab === 'input' ? 'chemi' : route.tab;
  applyTabState(tab, '');
  render();
  if (route.tab === 'input') openSheet(sheetAddPersonHtml());
}

window.addEventListener('popstate', () => {
  if (suppressPop) {
    suppressPop = false;
    /* 시트를 닫은 그 자리에서 목적 화면으로 주소를 바꾼다(히스토리 기록이 엉키지 않게) */
    const next = pendingAfterPop;
    pendingAfterPop = null;
    if (next) navigate(next.tab, next.pairId, { replace: true });
    return;
  }
  /* 열린 시트가 있으면 뒤로가기는 시트만 닫는다 */
  if (sheetPushed || sheetOpen) {
    sheetPushed = false;
    closeSheetDom();
    return;
  }
  syncFromHash();
});

function currentView() {
  if (app.invite) return renderInvitePaper(app);
  return renderV15(app);
}

/* ---------------- 풀스크린 피드 모션 ---------------- */
const pad2 = (n) => String(n).padStart(2, '0');
let feedObserver = null;

function setIndicator(n, total) {
  const ind = document.getElementById('page-ind');
  if (ind) ind.textContent = `${pad2(n)} / ${pad2(total)}`;
}

/* 제호·탭바는 늘 라이트 — 지면 한 장 때문에 화면 전체가 검게 뒤집히지 않는다 */
function syncTopbar(page) {
  const bar = document.querySelector('.topbar');
  if (bar) bar.classList.remove('invert');
  const tabs = document.querySelector('.tabbar');
  if (tabs) tabs.classList.remove('invert');
}

/* 지면이 열릴 때 숫자가 0에서 올라온다 */
function animatePage(pageEl) {
  if (!pageEl) return;
  const reduce = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  pageEl.querySelectorAll('[data-count]').forEach((el) => {
    if (el.dataset.done === '1') return;
    el.dataset.done = '1';
    const target = Number(el.dataset.count);
    const textNode = el.childNodes[0];
    if (!Number.isFinite(target) || !textNode || textNode.nodeType !== 3) return;
    if (reduce) { textNode.nodeValue = String(target); return; }
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 540);
      const e = 1 - Math.pow(1 - p, 3);
      textNode.nodeValue = String(Math.round(target * e));
      if (p < 1) requestAnimationFrame(tick);
      else textNode.nodeValue = String(target);
    };
    requestAnimationFrame(tick);
  });
}

function activatePage(pageEl, pages) {
  if (!pageEl) return;
  pages.forEach((p) => p.classList.toggle('is-active', p === pageEl));
  setIndicator(Number(pageEl.dataset.idx) || 1, pages.length);
  syncTopbar(pageEl);
  syncToc(pageEl);
  animatePage(pageEl);
}

/* 지면 바로가기 — 작은 점 목록 (오늘 5장 · 내 사주 7장) */
function mountToc(pages) {
  const old = document.getElementById('toc');
  if (old) old.remove();
  if (!pages || pages.length < 2) return;
  const bar = document.createElement('div');
  bar.id = 'toc';
  bar.className = 'toc';
  bar.setAttribute('role', 'tablist');
  bar.setAttribute('aria-label', '지면 바로가기');
  pages.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'toc-dot';
    b.dataset.act = 'page-jump';
    b.dataset.no = p.dataset.idx;
    b.setAttribute('aria-label', `${Number(p.dataset.idx)}쪽 ${p.dataset.label || ''}`);
    bar.appendChild(b);
  });
  document.body.appendChild(bar);
  syncToc(pages[0]);
}

function syncToc(pageEl) {
  const bar = document.getElementById('toc');
  if (!bar || !pageEl) return;
  bar.querySelectorAll('.toc-dot').forEach((b) => {
    b.classList.toggle('on', b.dataset.no === pageEl.dataset.idx);
  });
}

function mountFeed() {
  const feed = document.querySelector('.feed');
  if (!feed) {
    const old = document.getElementById('toc');
    if (old) old.remove();
    return;
  }
  const pages = Array.from(feed.querySelectorAll('.page'));
  if (!pages.length) return;
  mountToc(pages);
  activatePage(pages[0], pages);

  if (feedObserver) feedObserver.disconnect();
  if ('IntersectionObserver' in window) {
    feedObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting || e.intersectionRatio < 0.55) return;
        activatePage(e.target, pages);
      });
    }, { root: feed, threshold: [0.55] });
    pages.forEach((p) => feedObserver.observe(p));
  }
}

/* ---------------- 벤토 그리드 ---------------- */
/* 카드 하나만 표시된다 — 같은 카드를 다시 누르면 맨 위로, 다른 카드를 누르면 그 자리로 내려간다 */
function bentoRoot(el) {
  return el.closest('[data-bento-page]');
}

/** 고정 상단바에 가리지 않는 자리로 스크롤한다 */
function scrollToBento(box, root) {
  if (!box || !root) return;
  const barTop = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar-top')) || 54;
  const top = box.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop;
  root.scrollTo({ top: Math.max(0, top - barTop - 6), behavior: 'smooth' });
}

function bentoApply(root, key) {
  if (!root) return;
  const tab = root.dataset.bentoPage || '';
  root.dataset.open = key || '';
  if (!app.ui.bentoOpen) app.ui.bentoOpen = {};
  if (key) app.ui.bentoOpen[tab] = key;
  else delete app.ui.bentoOpen[tab];
  root.querySelectorAll('[data-bento]').forEach((c) => {
    const on = Boolean(key) && c.dataset.bento === key;
    c.classList.toggle('is-open', on);
  });
  root.querySelectorAll('[data-bento-sec]').forEach((box) => {
    box.classList.toggle('is-open', Boolean(key) && box.dataset.bentoSec === key);
  });
  root.classList.toggle('has-detail', Boolean(key));
}

function toggleBento(el) {
  const root = bentoRoot(el);
  if (!root) return;
  const key = el.dataset.bento || '';
  const next = root.dataset.open === key ? '' : key;
  bentoApply(root, next);
  if (next) {
    const box = root.querySelector(`[data-bento-sec="${next}"]`);
    if (box) requestAnimationFrame(() => scrollToBento(box, root));
  } else {
    root.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/** 그려진 뒤 — 저장해 둔 자리가 표시되어 있으면 그 자리를 다시 표시하고 숫자를 올린다 */
function mountBento() {
  const root = document.querySelector('[data-bento-page]');
  if (!root) return;
  const key = app.ui.bentoOpen?.[root.dataset.bentoPage] || '';
  if (key) bentoApply(root, key);
  animatePage(root);
}

function render(opts = {}) {
  derive();
  trackNewCombo();
  const root = document.getElementById('app');
  /* v15 — 다시 그릴 때 스크롤·펼침 자리를 지킨다 */
  const prevScroll = root.querySelector('.v15-scroll')?.scrollTop || 0;
  document.documentElement.setAttribute('data-v15', app.invite ? '0' : '1');
  root.innerHTML = currentView();
  const sc = root.querySelector('.v15-scroll');
  if (sc) sc.scrollTop = (opts.keep === true || opts.keepScroll === true) ? prevScroll : 0;
  window.scrollTo(0, 0);
  /* 홈에서 '수정'을 눌러 카드가 입력 칸으로 바뀌면 바로 이름 칸에 커서를 둔다 */
  if (app.tab === 'home' && !app.invite && app.ui.homeEditMe) {
    const prefix = app.ui.homePanel === 'me' ? 'hm' : 'hc';
    setTimeout(() => {
      const field = document.getElementById(`${prefix}-name`);
      if (field) field.focus({ preventScroll: true });
    }, 40);
  }
}

/* ---------------- 폼 값 읽기 ---------------- */
/* v15.1.1 — root(제출된 form) 안에서만 찾는다. 문서 전체에서 찾으면 화면에 같이 떠 있는
   다른 폼의 같은 ID(예: 케미 빈 화면 폼과 `상대 추가` 시트)를 읽어 버린다 */
function readPerson(prefix, root = document) {
  const scope = root || document;
  const q = (id) => scope.querySelector(`#${id}`);
  const name = (q(`${prefix}-name`)?.value || '').trim();
  const birthRaw = q(`${prefix}-birth`)?.value || '';
  const timeEl = q(`${prefix}-time`);
  const timeRaw = timeEl && !timeEl.disabled ? timeEl.value : '';
  const ampmEl = q(`${prefix}-ampm`);
  const ampm = ampmEl?.value === 'PM' ? 'PM' : 'AM';
  /* 성별·관계는 화면에서 고른 값 그대로 — 안 골랐으면 비워 두고 검사에서 걸린다 */
  const genderEl = q(`${prefix}-gender`);
  const relationEl = q(`${prefix}-relation`);
  const gender = genderEl ? genderEl.value : 'F';
  const relation = relationEl ? relationEl.value : '친구';
  const cal = q(`${prefix}-cal`)?.value === 'lunar' ? 'lunar' : 'solar';
  const leap = cal === 'lunar' && q(`${prefix}-leap`)?.value === '1';
  return {
    name,
    birth: parseBirth(birthRaw),
    birthRaw,
    time: parseTime(timeRaw, ampm),
    timeRaw,
    ampm,
    hasAmpm: Boolean(ampmEl),
    gender,
    relation,
    cal,
    leap,
  };
}

/** 오전/오후를 골랐는데 숫자가 그 반대인 경우 — 조용히 저장하지 않는다 */
function timeConflict(p) {
  if (!p.hasAmpm || !p.timeRaw) return null;
  const digits = String(p.timeRaw).replace(/\D/g, '');
  let hh = null;
  if (p.timeRaw.includes(':')) hh = Number(p.timeRaw.split(':')[0].replace(/\D/g, ''));
  else if (digits.length >= 3) hh = Number(digits.slice(0, digits.length - 2));
  if (!Number.isFinite(hh)) return null;
  if (p.ampm === 'AM' && hh >= 13) return `오전으로 고르셨는데 ${hh}시는 오후예요 · 오후로 바꾸거나 ${hh - 12}시로 고쳐 주세요`;
  if (p.ampm === 'PM' && hh === 12) return null;
  return null;
}

/** 오늘(이 기기 기준)보다 뒤 날짜인지 — 음력은 양력으로 바꿔서 본다 */
function isFutureBirth(p) {
  const solar = p.cal === 'lunar' ? (solarOf(p) || p.birth) : p.birth;
  if (!solar) return false;
  return solar > isoOf(new Date());
}

/** 첫 빈칸부터 순서대로 — 어느 사람의 어느 칸인지 밝혀서 돌려준다 */
function validatePerson(p, { needName = true, needRelation = false, who = '내' } = {}) {
  if (needName && !p.name) return `${who} 이름(별명)을 넣어주세요`;
  if (!p.birth) {
    if (p.birthRaw) return `${who} 생일을 다시 확인해 주세요 (예: 1992.05.14)`;
    return `${who} 생일을 넣어주세요`;
  }
  const y = Number(p.birth.slice(0, 4));
  if (!(y >= 1900 && y <= 2099)) return `${who} 생일을 다시 확인해 주세요 (1900~2099년)`;
  if (p.cal === 'lunar') {
    const err = lunarError(p);
    if (err) return err;
  }
  if (isFutureBirth(p)) return '미래 날짜는 입력할 수 없어요';
  if (p.timeRaw && !p.time) return `${who} 시간을 다시 확인해 주세요 (예: 09:30)`;
  const conflict = timeConflict(p);
  if (conflict) return conflict;
  if (!p.gender) return `${who} 성별을 골라주세요`;
  if (needRelation && !p.relation) return `${who} 관계를 골라주세요`;
  return null;
}

/* 음력 입력이면 변환 라이브러리를 먼저 받아둔다 */
async function ensureLunar(p) {
  if (p?.cal !== 'lunar' || bridge()) return true;
  try {
    await loadLunar();
    return true;
  } catch (e) {
    d.toast('음력 계산을 불러오지 못했어요 · 연결을 확인하고 다시 눌러 주세요', { ms: 3000 });
    return false;
  }
}

/* 폼 안의 양력 환산 안내를 갱신 — v15.1.1 root 스코프 */
function updateBirthNote(prefix, root = document) {
  const scope = root || document;
  const q = (id) => scope.querySelector(`#${id}`);
  const noteEl = q(`${prefix}-cal-note`);
  if (!noteEl) return;
  const p = {
    birth: parseBirth(q(`${prefix}-birth`)?.value || ''),
    cal: q(`${prefix}-cal`)?.value === 'lunar' ? 'lunar' : 'solar',
    leap: q(`${prefix}-leap`)?.value === '1',
  };
  const txt = p.cal === 'lunar' ? lunarNote(p) : '';
  noteEl.textContent = txt;
  noteEl.classList.toggle('hidden', !txt);
}

function setCalendar(prefix, cal, leap, root = document) {
  const scope = root || document;
  const calEl = scope.querySelector(`#${prefix}-cal`);
  if (calEl) calEl.value = cal;
  const leapEl = scope.querySelector(`#${prefix}-leap`);
  if (leapEl) leapEl.value = leap ? '1' : '0';
  const seg = scope.querySelector(`[data-seg="${prefix}-cal"]`);
  if (seg) seg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.value === cal));
  const leapSeg = scope.querySelector(`[data-leap-seg="${prefix}"]`);
  if (leapSeg) {
    leapSeg.hidden = cal !== 'lunar';
    leapSeg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', (b.dataset.value === '1') === Boolean(leap)));
  }
  const label = scope.querySelector(`[data-birth-field="${prefix}"] [data-cal-label]`);
  if (label) label.textContent = cal === 'lunar' ? '음력 생년월일' : '생년월일';
  updateBirthNote(prefix, scope);
}

/* ---------------- 시트 ---------------- */
/* 닫기 아이콘 — 글꼴에 없는 글자(✕·‹·›)를 쓰면 iOS에서 빈 동그라미가 된다. 선으로 그린다 */
const ICON_X = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 2.5 L11.5 11.5 M11.5 2.5 L2.5 11.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

let sheetOpener = null;

function openSheet(html, opts = {}) {
  const root = document.getElementById('sheet-root');
  /* 시트는 화면 밖 대화 상자 — 스크린리더가 제목부터 읽고, Esc로 닫힌다 */
  /* opts.replace = 이미 열린 시트의 내용만 바꾼다(8칸 미니 탭 전환) — 열었던 버튼 기억 유지 */
  if (!opts.replace) sheetOpener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  root.innerHTML = `<div class="sheet-wrap on"><div class="sheet-back" data-act="close-sheet"></div><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title"><button type="button" class="sheet-x" data-act="close-sheet" aria-label="닫기">${ICON_X}</button><div class="sheet-grip" aria-hidden="true"></div><div class="sh-kicker" aria-hidden="true">케미토크</div>${html}</div></div>`;
  const sheet = root.querySelector('.sheet');
  const title = sheet?.querySelector('h2');
  if (title) {
    if (!title.id) title.id = 'sheet-title';
    title.setAttribute('tabindex', '-1');
  }
  document.body.style.overflow = 'hidden';
  sheetOpen = true;
  /* 시트도 뒤로가기 한 칸 — 뒤로 가면 앱이 아니라 시트가 닫힌다 */
  if (opts.push !== false && !sheetPushed) {
    sheetPushed = true;
    try { history.pushState({ sheet: 1 }, '', location.hash || '#today'); } catch (e) { /* noop */ }
  }
  /* 열 때 제목으로 포커스 (폼이 있으면 첫 칸으로) */
  setTimeout(() => {
    const first = sheet?.querySelector('input:not([type="hidden"]):not([disabled]), textarea, select');
    if (first && opts.focusField !== false) first.focus({ preventScroll: true });
    else if (title) title.focus({ preventScroll: true });
  }, 60);
}

function closeSheetDom() {
  const root = document.getElementById('sheet-root');
  const hadSheet = Boolean(root.querySelector('.sheet-wrap.on'));
  root.innerHTML = '';
  document.body.style.overflow = '';
  sheetOpen = false;
  /* 닫으면 열었던 버튼으로 포커스를 돌려준다 */
  if (hadSheet) {
    const back = sheetOpener;
    sheetOpener = null;
    if (back && document.contains(back)) setTimeout(() => { try { back.focus({ preventScroll: true }); } catch (e) { /* noop */ } }, 20);
  }
}

/* Esc로 시트 닫기 — 대화 상자에서 기대하는 기본 동작 */
document.addEventListener('keydown', (ev) => {
  if (ev.key !== 'Escape') return;
  if (!document.querySelector('#sheet-root .sheet-wrap.on')) return;
  ev.preventDefault();
  closeSheet();
});

function closeSheet() {
  if (sheetPushed) {
    sheetPushed = false;
    suppressPop = true;
    try { history.back(); } catch (e) { /* noop */ }
  }
  closeSheetDom();
}

/** 시트를 닫고 그 화면으로 이동 — 시트를 닫는 뒤로가기가 끝난 뒤 주소를 바꾼다 */
function closeSheetTo(tab, pairId = '') {
  if (!sheetPushed) {
    closeSheetDom();
    navigate(tab, pairId, { replace: true });
    return;
  }
  pendingAfterPop = { tab, pairId };
  closeSheet();
}

/* ── 입력 3단계 — 한 번에 다 보여주지 않고 한 칸씩 ── */
const FORM_PREFIX = { 'form-start': 'me', 'form-add-person': 'np', 'form-edit-person': 'ep', 'form-edit-me': 'em' };

function FormStepEl(form) {
  return form ? form.querySelector('[data-fstep]') : null;
}

/** 폼이 몇 단계짜리인지 — 3단계(기본) · 6단계(내 정보 3 + 상대 정보 3) */
function formStepMax(form) {
  return Math.min(6, Math.max(1, Number(form?.dataset.steps) || 3));
}

/** 지금 단계가 누구 정보인지 — 둘이 케미 폼은 4단계부터 상대 */
function stepPrefix(form, step) {
  if (!form) return '';
  if (form.id === 'form-start-pair') return Number(step) <= 3 ? 'me' : 'np';
  return FORM_PREFIX[form.id] || '';
}

function setFormStep(form, n) {
  if (!form || !FormStepEl(form)) return;
  const max = formStepMax(form);
  const step = Math.min(max, Math.max(1, Number(n) || 1));
  form.dataset.step = String(step);
  form.querySelectorAll('[data-fstep]').forEach((el) => { el.hidden = Number(el.dataset.fstep) !== step; });
  /* 단계 알약은 한 벌(3칸)을 두 사람에게 되풀이해 쓴다 */
  const sub = ((step - 1) % 3) + 1;
  form.querySelectorAll('[data-step-pill]').forEach((el) => {
    const i = Number(el.dataset.stepPill);
    el.classList.toggle('on', i === sub);
    el.classList.toggle('done', i < sub);
  });
  /* 지금 누구 정보인지 — 머리말도 같이 바꿔준다 */
  const parts = Number(form.dataset.parts) || 1;
  const who = form.querySelector('[data-fwho-v]');
  if (who && parts > 1) {
    const per = Math.ceil(max / parts);
    const part = Math.min(parts, Math.ceil(step / per));
    who.textContent = part === 1 ? '내 정보' : '상대 정보';
    const num = form.querySelector('[data-fwho-n]');
    if (num) num.textContent = `${part} / ${parts}`;
  }
  const back = form.querySelector('[data-act="step-back"]');
  const next = form.querySelector('[data-act="step-next"]');
  const subBtn = form.querySelector('[type="submit"]');
  if (back) {
    back.disabled = step === 1 && !form.dataset.entry;
    /* 첫 진입 입력은 1단계에서 '처음으로' — 두 갈래 고르는 화면으로 돌아간다 */
    if (form.dataset.entry) back.textContent = step === 1 ? '처음으로' : '이전';
  }
  if (next) next.hidden = step === max;
  if (subBtn) subBtn.hidden = step !== max;
  app.ui.formStep = step;
  const focusEl = form.querySelector(`[data-fstep="${step}"] input:not([type="hidden"]):not(:disabled)`);
  if (focusEl) setTimeout(() => focusEl.focus({ preventScroll: true }), 40);
}

/* 오류는 화면 위 토스트로만 띄우지 않는다 — 입력 칸 바로 옆에 남긴다 */
function clearFormError(form) {
  if (!form) return;
  form.querySelectorAll('.field-err').forEach((n) => n.remove());
  form.querySelectorAll('.inputwrap.err').forEach((n) => n.classList.remove('err'));
}

function formError(form, step, msg, anchorSel) {
  if (!form) return;
  const host = form.querySelector(`[data-fstep="${step}"]`) || form;
  clearFormError(form);
  const node = document.createElement('p');
  node.className = 'field-err';
  node.setAttribute('role', 'alert');
  node.textContent = msg;
  const anchor = anchorSel ? form.querySelector(anchorSel) : null;
  const field = anchor ? (anchor.closest('.field') || anchor.closest('.v15-field')) : null;
  (field || host).appendChild(node);
  const wrap = anchor ? anchor.closest('.inputwrap') : null;
  if (wrap) wrap.classList.add('err');
  node.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function showFormError(form, prefix, msg) {
  if (!form) { d.toast(msg); return; }
  /* 시간 충돌·범위 초과는 시간 칸, 그 밖의 날짜 문제는 생일 칸에서 짚는다 */
  let sub = 1;
  if (msg.includes('생일') || msg.includes('미래') || msg.includes('음력') || msg.includes('윤달')) sub = 2;
  else if (msg.includes('시간') || msg.includes('오전') || msg.includes('오후')) sub = 3;
  /* 둘이 케미 폼은 상대 정보가 4단계부터라 그만큼 밀어준다 */
  const step = (form.id === 'form-start-pair' && prefix === 'np') ? sub + 3 : sub;
  const anchorSel = msg.includes('성별') ? `#${prefix}-gender`
    : msg.includes('관계') ? `#${prefix}-relation`
      : sub === 2 ? `#${prefix}-birth`
        : sub === 3 ? `#${prefix}-time` : `#${prefix}-name`;
  if (FormStepEl(form)) setFormStep(form, step);
  formError(form, step, msg, anchorSel);
}

function stepNext(form) {
  const step = Number(form.dataset.step) || 1;
  const prefix = stepPrefix(form, step);
  if (!prefix) return;
  const sub = ((step - 1) % 3) + 1;
  const who = prefix === 'me' || prefix === 'em' || prefix === 'hm' || prefix === 'hc' || prefix === 'iv' ? '내' : '상대';
  const q = (id) => form.querySelector(`#${id}`);
  /* v15.1.1 — 상대 이름(별명)은 비워도 된다: 비면 저장 때 '상대'로 채운다. 관계는 상대 쪽이면 필수 */
  const needsName = form.id === 'form-start-pair' && prefix === 'np';
  const needsRelation = form.id === 'form-add-person' || (form.id === 'form-start-pair' && prefix === 'np');
  clearFormError(form);
  if (sub === 1) {
    const name = (q(`${prefix}-name`)?.value || '').trim();
    if (needsName && !name) { formError(form, step, `${who} 이름(별명)을 넣어주세요`, `#${prefix}-name`); return; }
    if (!q(`${prefix}-gender`)?.value) {
      formError(form, step, `${who} 성별을 골라주세요`, `#${prefix}-gender`); return;
    }
    if (needsRelation && !q(`${prefix}-relation`)?.value) {
      formError(form, step, `${who} 관계를 골라주세요`, `#${prefix}-relation`); return;
    }
  }
  if (sub === 2) {
    const p = readPerson(prefix, form);
    const check = validatePerson({ ...p, name: p.name || '이름' }, { needName: false, who });
    if (check) { formError(form, step, check, `#${prefix}-birth`); return; }
  }
  setFormStep(form, step + 1);
}

function sheetAddPersonHtml() {
  const invite = inviteLinkForMe();
  return `
    <h2>상대 추가</h2>
    <p class="sub">이름 → 생년월일 → 시간 순서로 넣으면 돼요.</p>
    ${stepFormHtml({ id: 'form-add-person', prefix: 'np', person: {}, submitLabel: '저장하고 케미 보기', step: 1, withRelation: true, needName: false })}
    <div class="divider"></div>
    <p class="small muted" style="margin:0 0 10px">상대 생일을 모르면? 내 초대 링크를 보내면 상대가 직접 넣어요.</p>
    <button class="btn ghost" data-act="copy-invite" data-url="${d.esc(invite)}">초대 링크 복사</button>`;
}

function sheetAddPerson() {
  openSheet(sheetAddPersonHtml());
}

function sheetEditPerson(person) {
  openSheet(`
    <h2>정보 수정</h2>
    <p class="sub">${d.esc(person.name)}</p>
    ${stepFormHtml({ id: 'form-edit-person', prefix: 'ep', person, submitLabel: '저장', step: 1, withRelation: true, attrs: `data-id="${person.id}"` })}
    <div class="row mt16">
      <button type="button" class="btn ghost" data-act="remove-person" data-id="${person.id}" style="flex:0 0 96px">삭제</button>
      <button type="button" class="btn ghost" data-act="close-sheet">닫기</button>
    </div>
  `);
}

function sheetEditMe(opts = {}) {
  const me = app.state.me || {};
  openSheet(`
    <h2>내 정보 수정</h2>
    <p class="sub">바꾸면 오늘 운세부터 케미까지 다시 계산돼요.</p>
    ${stepFormHtml({ id: 'form-edit-me', prefix: 'em', person: { name: me.name || '', ...me }, submitLabel: '저장', step: 1, needName: false })}
    <button type="button" class="btn ghost mt8" data-act="close-sheet">닫기</button>
  `);
  /* 출생시간을 넣으러 왔을 때 — 시간 칸으로 바로 */
  if (opts.focusTime) {
    const form = document.getElementById('form-edit-me');
    setFormStep(form, 3);
    const input = document.getElementById('em-time');
    if (input) {
      input.disabled = false;
      input.style.color = '';
      const toggle = document.querySelector('[data-act="time-none"][data-target="em"]');
      if (toggle) toggle.textContent = '시간 모름';
      setTimeout(() => { input.scrollIntoView({ block: 'center', behavior: 'smooth' }); input.focus({ preventScroll: true }); }, 140);
    }
  }
}

/* 여러 명 비교 — 고른 사람들과의 케미를 한 장에 */
function sheetCompare(ids) {
  if (!app.me) return;
  const people = (ids || []).map((id) => app.people.find((p) => p.id === id)).filter(Boolean);
  if (people.length < 2) { d.toast('두 명 이상 골라 주세요'); return; }
  const g = analyzeGroup(app.me, people, app.today);
  openSheet(`
    <h2>여러 명 비교</h2>
    <p class="sub">${people.length + 1}명이 모이면 이런 팀이에요 · 평균 ${g.avg}점</p>
    <div class="rank">
      ${g.pairs.map((p, i) => `<div class="rank-row ${i === 0 ? 'first' : ''}">
        <span class="nm">${d.esc(p.a.name)} × ${d.esc(p.b.name)}</span>
        <span class="sc">${p.score}</span>
      </div>`).join('')}
    </div>
    <p class="foot-note">가장 잘 맞는 쌍은 ${d.esc(g.best.a.name)} × ${d.esc(g.best.b.name)} (${g.best.score}점), 가장 부딪히는 쌍은 ${d.esc(g.conflict.a.name)} × ${d.esc(g.conflict.b.name)} (${g.conflict.score}점)이에요.</p>
    <button class="btn ghost mt16" data-act="close-sheet">닫기</button>
  `);
}

/* 초대 링크 — 복사하기 전에 무엇이 열리는지 한 번 보여준다 (v14.0.1) */
function sheetInvite(url) {  openSheet(`
    <h2>케미 초대장</h2>
    <p class="sub">상대가 링크를 열면 생일만 넣고 바로 케미를 봐요.</p>
    <div class="pt-invite-notice">
      <b>보내기 전에 확인해 주세요</b>
      <p>링크를 연 상대 화면에 <b>내가 넣은 이름·생년월일·출생시간·성별</b>이 열려요. 상대는 생일을 다시 넣지 않아도 케미가 보여요.</p>
      <p>계정 정보나 이 기기에 저장해 둔 다른 사람들은 링크에 담기지 않아요.</p>
    </div>
    <div class="link-box" style="margin-top:10px"><span>${d.esc(url)}</span></div>
    <button class="btn primary mt16" data-act="copy-url" data-url="${d.esc(url)}">확인했어요 · 링크 복사</button>
    <p class="colophon" style="margin-top:14px">링크에는 내가 넣은 이름·생일·출생시간·성별만 담겨요. 계정 정보는 없어요.</p>
  `);}

/* 개인정보처리방침 · 이용약관 · 문의처 — 홈·가이드 하단에서 연다 */
function sheetLegal(kind) {
  const doc = LEGAL[kind];
  if (!doc) return;
  openSheet(`
    <h2>${d.esc(doc.title)}</h2>
    <p class="sub">SAJU-CHEMI · chemitalk.kr</p>
    ${legalBodyHtml(kind)}
    <button type="button" class="btn ghost mt16" data-act="close-sheet">닫기</button>
  `);
}

/* 케미 요약 복사 — 초대 링크가 함께 담기니 보내기 전에 내용을 보여준다 */
function sheetCopySummary() {
  const pair = app.pair;
  if (!pair) return;
  const text = `${pair.a.name} × ${pair.b.name} 케미 ${pair.score}점 · ${pair.nickname}\n${pair.band.line}\n오늘 케미 ${pair.todayScore}점. 우리 케미 보기: ${inviteLinkForMe()}`;
  openSheet(`
    <h2>케미 요약 보내기</h2>
    <p class="sub">이 글에 초대 링크가 함께 담겨요.</p>
    <div class="pt-invite-notice">
      <b>보내기 전에 확인해 주세요</b>
      <p>링크를 연 상대 화면에 <b>내가 넣은 이름·생년월일·출생시간·성별</b>이 열려요.</p>
    </div>
    <pre class="pt-copybox">${d.esc(text)}</pre>
    <button class="btn primary mt16" data-act="copy-chemi-now" data-text="${d.esc(text)}">확인했어요 · 요약 복사</button>
    <button class="btn ghost" data-act="close-sheet">닫기</button>
  `);
}

/* ── 롱 이미지 4종 (v14.1) — 탭마다 그 탭 내용 한 장만 만든다 ──
 *   today(오늘) · me(내사주) · todayChemi(오늘케미) · chemi(케미궁합)
 */
const LONG_KINDS = ['today', 'me', 'todayChemi', 'chemi'];
const PAIR_LONG = ['todayChemi', 'chemi'];
const LONG_TITLE = {
  today: '오늘 결과 저장',
  me: '내 사주 저장',
  todayChemi: '오늘 케미 저장',
  chemi: '케미궁합 저장',
};
const LONG_SUB = {
  today: '오늘 탭의 점수·행운 3종·일·돈·사람·컨디션만 한 장의 긴 이미지로 저장해요.',
  me: '내사주 탭의 여덟 글자·기운·성향·큰 운·올해만 한 장의 긴 이미지로 저장해요.',
  todayChemi: '오늘케미 탭의 오늘 지수·대화 주제·추천 행동·바로 보낼 톡만 한 장의 긴 이미지로 저장해요.',
  chemi: '케미궁합 탭의 케미 지수·기운의 결·잘 맞는 점·부딪히는 점·실전 처방만 한 장의 긴 이미지로 저장해요.',
};

function longFileName(kind) {
  const me = app.state.me?.name || 'me';
  const a = app.pair?.a.name || 'me';
  const b = app.pair?.b.name || 'you';
  if (kind === 'today') return `today_${me}.png`;
  if (kind === 'me') return `saju_${me}.png`;
  if (kind === 'todayChemi') return `today_chemi_${a}_${b}.png`;
  return `chemi_${a}_${b}.png`;
}

/** 탭 하나의 롱 이미지 카보스 — 저장·미리보기가 같은 함수를 쓴다 */
function buildLongCanvas(kind = 'chemi', pair = app.pair, target = null) {
  const k = LONG_KINDS.includes(kind) ? kind : 'chemi';
  const canvas = target || document.createElement('canvas');
  if (PAIR_LONG.includes(k)) {
    if (!pair) return null;
    const prevPair = app.pair;
    app.pair = pair;
    let data = null;
    try {
      data = chemiLongData(app);
    } finally {
      app.pair = prevPair;
    }
    if (!data) return null;
    if (k === 'todayChemi') drawTodayChemiLong(canvas, data);
    else drawChemiLong(canvas, data);
    return canvas;
  }
  const data = selfLongData(app);
  if (!data) return null;
  if (k === 'today') drawTodayLong(canvas, data);
  else drawSajuLong(canvas, data);
  return canvas;
}

/** 롱 이미지 미리보기 시트 — 지금 탭의 이미지 한 장만 연다 */
function sheetLongShare(kind = 'chemi', pair = app.pair) {
  const k = LONG_KINDS.includes(kind) ? kind : 'chemi';
  if (PAIR_LONG.includes(k) && !pair) return;
  openSheet(`
    <h2>${d.esc(LONG_TITLE[k])}</h2>
    <p class="sub">${d.esc(LONG_SUB[k])}</p>
    <form id="form-share-long" data-kind="${k}" style="position:relative;margin:0">
      <div class="long-preview"><canvas id="share-long-canvas" style="position:relative"></canvas></div>
      <div class="row">
        <button type="button" class="btn ghost" data-act="close-sheet" style="flex:0 0 88px">닫기</button>
        <button type="submit" class="btn primary">전체 이미지 저장</button>
      </div>
      <button type="button" class="btn ghost sm mt8" data-act="open-image" style="width:100%">저장이 안 되면 길게 눌러 저장</button>
    </form>
    <p class="foot-note">미리보기를 위아래로 넘겨 전체 내용을 확인할 수 있어요.</p>
  `);
  const canvas = document.getElementById('share-long-canvas');
  if (!canvas) return;
  if (!buildLongCanvas(k, pair, canvas)) return;
  const url = canvas.toDataURL('image/png');
  if (PAIR_LONG.includes(k)) app.shareDataUrl = url; else app.selfDataUrl = url;
  app.longDataUrl[k] = url;
  app.shareHeight = canvas.height;
}

/* 목록 카드에서 바로 표지 저장 — 그 사람 케미로 연다 */
function sheetSaveCover(id) {
  const person = app.people.find((p) => p.id === id);
  if (!person || !app.me) return;
  sheetLongShare('chemi', analyzePair(app.me, person, app.today));
}

function sheetShare(pair = app.pair) {
  sheetLongShare('chemi', pair);
}

function sheetSelfShare() {
  sheetLongShare('me');
}

function sheetTodayShare() {
  const h = app.todayHub;
  if (!h) return;
  openSheet(`
    <h2>오늘의 부적</h2>
    <p class="sub">스토리에 그대로 올리는 4:5 이미지로 저장돼요</p>
    <form id="form-share-today" style="position:relative;margin:0">
      <canvas id="today-share-canvas" class="share-preview" style="position:relative"></canvas>
      <div class="row">
        <button type="button" class="btn ghost" data-act="close-sheet" style="flex:0 0 88px">닫기</button>
        <button type="submit" class="btn primary">이미지 저장</button>
      </div>
      <button type="button" class="btn ghost sm mt8" data-act="open-image" style="width:100%">저장이 안 되면 길게 눌러 저장</button>
    </form>
    <p class="foot-note">오늘 하루 지나면 다시 만들어야 하는 카드예요. 지금 저장해두면 돼요.</p>
  `);
  const canvas = document.getElementById('today-share-canvas');
  drawTodayCard(canvas, {
    name: h.share.name,
    dateLabel: h.dateLabel,
    iljinLabel: h.iljinLabel,
    score: h.share.score,
    tierWord: h.share.tierWord,
    headline: h.share.headline,
    amulet: h.share.amulet,
    decision: h.summary.decision,
    mistake: h.summary.mistake,
    move: h.summary.move,
  });
  app.todayDataUrl = canvas.toDataURL('image/png');
}

/* ---------------- 종이 지면의 저장·모달 ---------------- */

/** 내사주 롱 이미지 캔버스 — 내려받기와 '길게 눌러 저장'이 같은 값을 쓴다 */
function buildSelfCardCanvas() {
  return buildLongCanvas('me');
}

/** 오늘 롱 이미지 캔버스 */
function buildTodayLongCanvas() {
  return buildLongCanvas('today');
}

/** 케미궁합 롱 이미지 캔버스 — 지금 고른 두 사람의 실제 계산값으로 그린다 */
function buildChemiPosterCanvas(pair = app.pair) {
  return buildLongCanvas('chemi', pair);
}

/** 오늘케미 롱 이미지 캔버스 — 고른 13종 관계 문구 그대로 */
function buildTodayChemiCanvas(pair = app.pair) {
  return buildLongCanvas('todayChemi', pair);
}

/** 시간대별 운세 모달 — 오늘 챕터의 오전·오후·밤 · 골든타임 · 내일을 한 장에 */
function sheetTimeFlow() {
  const h = app.todayHub;
  if (!h) return;
  const day = (h.chapters || []).find((c) => c.key === 'day') || {};
  const item = (k) => (day.items || []).find((i) => i.key === k) || {};
  const time = item('time');
  const golden = item('golden');
  const tomorrow = item('tomorrow');
  const rows = (time.rows || []).map((r) => `<div class="brow"><span class="br-k">${d.esc(r.k)}</span><span class="br-v">${d.esc(r.v)}</span></div>`).join('');
  openSheet(`
    <h2>시간대별 운세</h2>
    <p class="sub">${d.esc(h.dateLabel)} · ${d.esc(h.iljinLabel)}</p>
    <div class="brows why-rows">${rows}</div>
    <div class="divider"></div>
    <p class="sub" style="font-weight:800">${d.esc(golden.chip || h.golden || '')} — ${d.esc(golden.body || '')}</p>
    <p class="sub" style="margin-top:10px"><b>${d.esc(tomorrow.chip || '')}</b> ${d.esc(tomorrow.body || '')}</p>
    <div class="row mt16">
      <button class="btn ghost" data-act="open-why" data-why="today-3">계산 근거</button>
      <button class="btn ghost" data-act="close-sheet">닫기</button>
    </div>
  `);
}

/* ---------------- 동작 ---------------- */
function go(tab) {
  navigate(tab);
}

/* ---------------- 홈 — 두 패널 입력 ---------------- */
const HOME_TWIN = { hm: 'hc', hc: 'hm' };

/** 홈에서 친 값을 앱에 남겨 둔다 — 패널을 넘기거나 화면을 오가도 안 날아가게 */
function homeRemember(key, value) {
  const [who, field] = String(key || '').split('.');
  if (!who || !field) return;
  if (who === 'me') app.ui.draft = { ...(app.ui.draft || {}), [field]: value };
  else if (who === 'partner') app.ui.draftPartner = { ...(app.ui.draftPartner || {}), [field]: value };
}

/** 내 정보 칸은 두 패널이 같은 값을 쓴다 — 한쪽에 치면 다른 쪽도 따라온다 */
function homeSyncField(el) {
  const key = el.dataset.hs;
  if (!key) return;
  homeRemember(key, el.value);
  if (!key.startsWith('me.')) return;
  document.querySelectorAll(`[data-hs="${key}"]`).forEach((n) => {
    if (n !== el && n.value !== el.value) n.value = el.value;
  });
}

function homeSyncPick(target, field, value) {
  homeRemember(`me.${field}`, value);
  const twin = HOME_TWIN[target];
  if (!twin) return;
  if (field === 'gender') {
    const hidden = document.getElementById(`${twin}-gender`);
    if (hidden) hidden.value = value;
    document.querySelectorAll(`[data-seg="${twin}"] button`).forEach((b) => b.classList.toggle('on', b.dataset.value === value));
  }
  if (field === 'cal') {
    /* 양력/음력을 바꾸면 윤달 표시는 풀린다 */
    homeRemember('me.leap', false);
    setCalendar(twin, value === 'lunar' ? 'lunar' : 'solar', false);
  }
}

/** 홈 패널 전환 — 세그먼트를 누르든 손으로 넘기든 같은 자리로 */
function setHomePanel(next, opts = {}) {
  const panel = next === 'me' ? 'me' : 'chemi';
  app.ui.homePanel = panel;
  const main = document.querySelector('.docpage.home');
  if (!main) return;
  if (opts.blur !== false && document.activeElement && main.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  main.dataset.panel = panel;
  main.querySelectorAll('.home-tab').forEach((b) => {
    const on = b.dataset.panel === panel;
    b.classList.toggle('on', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  main.querySelectorAll('.home-panel').forEach((p) => {
    const on = p.dataset.panel === panel;
    p.toggleAttribute('inert', !on);
    p.setAttribute('aria-hidden', on ? 'false' : 'true');
  });
  const track = main.querySelector('[data-home-track]');
  if (track) {
    track.style.transition = opts.animate === false ? 'none' : 'transform .26s cubic-bezier(.22,.61,.36,1)';
    track.style.transform = `translate3d(${panel === 'me' ? '0%' : '-50%'}, 0, 0)`;
  }
}

/** 홈 손가락 스와이프 — 좌우로 넘겨 두 패널을 오간다 */
function mountHome() {
  const swap = document.querySelector('[data-home-swap]');
  if (!swap) return;
  setHomePanel(app.ui.homePanel, { animate: false, blur: false });
  let startX = 0;
  let startY = 0;
  let dx = 0;
  let touching = false;
  let locked = false;
  const track = swap.querySelector('[data-home-track]');
  const base = () => (app.ui.homePanel === 'me' ? 0 : 1);
  const follow = (px) => {
    if (!track) return;
    track.style.transition = 'none';
    track.style.transform = `translate3d(calc(${base() === 0 ? '0%' : '-50%'} + ${px}px), 0, 0)`;
  };
  swap.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    touching = true;
    locked = false;
    dx = 0;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  swap.addEventListener('touchmove', (e) => {
    if (!touching) return;
    const t = e.touches[0];
    dx = t.clientX - startX;
    const dy = t.clientY - startY;
    if (!locked) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      /* 세로로 끄는 건 스크롤, 가로로 끄는 것만 패널 넘김 */
      if (Math.abs(dx) <= Math.abs(dy) * 1.2) { touching = false; return; }
      locked = true;
    }
    let pull = dx;
    if ((base() === 1 && dx < 0) || (base() === 0 && dx > 0)) pull *= 0.26;
    if (e.cancelable) e.preventDefault();
    follow(pull);
  }, { passive: false });
  const settle = () => {
    if (!touching) return;
    touching = false;
    const width = swap.clientWidth || 390;
    const passed = Math.abs(dx) > Math.min(84, width * 0.18);
    if (passed && dx > 0 && base() === 1) setHomePanel('me');
    else if (passed && dx < 0 && base() === 0) setHomePanel('chemi');
    else follow(0) || setHomePanel(app.ui.homePanel, { blur: false });
    dx = 0;
  };
  swap.addEventListener('touchend', settle);
  swap.addEventListener('touchcancel', settle);
}

/* 홈 — 내 사주만 넣고 '오늘'로 */
async function submitHomeMe(form) {
  const me = readPerson('hm', form || document);
  if (!(await ensureLunar(me))) return;
  const err = validatePerson({ ...me, name: me.name || '나' }, { needName: false, who: '내' });
  if (err) { showFormError(form || document.getElementById('form-home-me'), 'hm', err); return; }

  app.state.me = { name: me.name || '', birth: me.birth, time: me.time, gender: me.gender, cal: me.cal, leap: me.leap };
  resetMeCaches();
  save();
  app.ui.draft = null;
  app.ui.situation = 'usual';
  d.toast(`${app.state.me.name || '나'} 저장됨 — 오늘부터 볼게요`);
  navigate('today', '', { replace: true });
}

/* 홈 — 내 정보 + 상대 정보를 한 번에 받고 '케미'로
   v14.1.2 — 두 열은 독립이다. 저장된 카드는 입력 칸이 없으니 그쪽은 저장값을 그대로 쓴다.
   (`나 ↻` 뒤에는 상대만 입력, `상대 ↻` 뒤에는 나만 입력) */
async function submitHomeChemi(form) {
  /* 내 카드가 이미 저장된 요약이면 입력 칸이 없다 — 그때는 저장값을 그대로 쓴다 */
  const homeRoot = form || document;
  const hasMeInputs = Boolean(homeRoot.querySelector('#hc-birth'));
  const hasPartnerInputs = Boolean(homeRoot.querySelector('#hp-birth'));
  const me = hasMeInputs ? readPerson('hc', homeRoot) : null;
  const p = hasPartnerInputs ? readPerson('hp', homeRoot) : null;
  const savedPartnerId = app.state.lastPair?.bId || '';
  const savedPartner = savedPartnerId ? app.state.people.find((x) => x.id === savedPartnerId) : null;
  if (me && !(await ensureLunar(me))) return;
  if (p && !(await ensureLunar(p))) return;
  if (me) {
    const errMe = validatePerson({ ...me, name: me.name || '나' }, { needName: false, who: '내' });
    if (errMe) { showFormError(form || document.getElementById('form-home-chemi'), 'hc', errMe); return; }
  } else if (!app.state.me?.birth) {
    d.toast('내 생일을 먼저 넣어주세요');
    return;
  }
  /* 내 입력값이 있으면 여기서 먼저 저장한다 — 아래 어느 갈래로 가든 `나`는 반영된다 */
  if (me) app.state.me = { name: me.name || '', birth: me.birth, time: me.time, gender: me.gender, cal: me.cal, leap: me.leap };
  /* v14.4.2 — `나`·`상대`가 바뀌면 이전 조합의 파생 캐시를 비운다 */
  if (me) resetMeCaches(); else resetPairCaches();
  if (!p) {
    /* 상대 카드는 이미 저장된 요약 — 입력값이 아니라 그 사람을 그대로 쓴다 */
    if (!savedPartner?.birth) {
      d.toast('상대 생일을 먼저 넣어주세요');
      return;
    }
    app.state.lastPair = { aId: 'me', bId: savedPartner.id };
    save();
    app.ui.draft = null;
    app.ui.draftPartner = null;
    app.ui.situation = 'usual';
    d.toast(`${app.state.me.name || '나'} × ${savedPartner.name} 케미를 열었어요`);
    navigate('todaychemi', savedPartner.id, { replace: true });
    return;
  }
  const errP = validatePerson(p, { needName: false, needRelation: true, who: '상대' });
  if (errP) { showFormError(form || document.getElementById('form-home-chemi'), 'hp', errP); return; }

  const name = p.name || '상대';
  /* 같은 생일·이름의 사람이 이미 있으면 새로 만들지 않고 그 사람 케미를 연다 */
  let person = app.state.people.find((x) => x.birth === p.birth && x.name === name && !x.preset);
  if (person) {
    Object.assign(person, { time: p.time, gender: p.gender, relation: p.relation, cal: p.cal, leap: p.leap });
  } else {
    person = {
      id: uid(), name, birth: p.birth, time: p.time, gender: p.gender, relation: p.relation, cal: p.cal, leap: p.leap, preset: null,
    };
    app.state.people.push(person);
  }
  app.state.lastPair = { aId: 'me', bId: person.id };
  save();
  app.ui.draft = null;
  app.ui.draftPartner = null;
  app.ui.situation = 'usual';
  d.toast(`${app.state.me.name || '나'} × ${person.name} 케미를 열었어요`);
  navigate('todaychemi', person.id, { replace: true });
}

/* 홈 카드 안에서 고친 내 정보 저장 — 시트 없이 그 자리에서 (v14.0.1) */
async function saveInlineMe(prefix = 'hc') {
  const me = readPerson(prefix);
  if (!(await ensureLunar(me))) return;
  const err = validatePerson({ ...me, name: me.name || '나' }, { needName: false, who: '내' });
  if (err) { inlineFormError(prefix, err); return; }
  const birthChanged = (app.state.me?.birth || '') !== me.birth;
  app.state.me = { name: me.name || '', birth: me.birth, time: me.time, gender: me.gender, cal: me.cal, leap: me.leap };
  resetMeCaches();
  app.ui.draft = null;
  app.ui.homeEditMe = false;
  save();
  d.toast(birthChanged ? '생일을 바꿔서 오늘 운세부터 다시 계산했어요' : '내 정보를 저장했어요');
  render();
}

/** 카드 안 저장에서 걸린 것 — 그 카드 아래에 바로 짚어 준다 */
function inlineFormError(prefix, msg) {
  const el = document.getElementById(`${prefix}-err`);
  if (!el) { d.toast(msg); return; }
  el.textContent = msg;
  el.classList.remove('hidden');
  el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* 커버에서 카톡·인스타로 바로 던지는 2인 케미 한 줄 + 초대 링크 */
async function copyChemiSummary() {
  const pair = app.pair;
  if (!pair) return;
  const text = `${pair.a.name} × ${pair.b.name} 케미 ${pair.score}점 · ${pair.nickname}\n${pair.band.line}\n오늘 케미 ${pair.todayScore}점. 우리 케미 보기: ${inviteLinkForMe()}`;
  const ok = await d.copyText(text);
  track('chemi_summary_copy', { score: pair.score });
  d.toast(ok === false ? '복사가 안 됐어요 · 길게 눌러 복사해 주세요' : '케미 요약을 복사했어요', { ms: 2600 });
}

async function copyUrl(url) {
  const ok = await d.copyText(url);
  if (ok === false) {
    d.toast('복사가 안 됐어요 · 링크를 길게 눌러 복사해 주세요', { ms: 3000 });
    return;
  }
  track('invite_link_copy', { source: 'invite' });
  d.toast('링크를 복사했어요 · 붙여넣기로 보내면 돼요');
}

/* ── v14.2.6 — 카톡으로 공유 · 링크 복사 ─────────────────────
 *  Kakao JS SDK(2.7.9, index.html·SEO 페이지에서 load)로 피드 카드를 띄운다.
 *  SDK가 없거나(오프라인·차단) 실패하면 navigator.share → 링크 복사로 넘어간다.
 *  v14.2.7 — 피드 카드는 1:1 정사각(kakao-cover.png 800×800, ?v=1427 캐시 무효화)으로.
 */
const KAKAO_JS_KEY = 'e1f162781f4f82ecf8a054852d643a63';
const SHARE_LINK = 'https://chemitalk.kr/';
const SHARE_IMAGE = 'https://chemitalk.kr/assets/kakao-cover.png?v=1427';
const SHARE_IMAGE_W = 800;
const SHARE_IMAGE_H = 800;
const SHARE_BUTTON_TITLE = '나도 사주·케미 보기';

function initKakao() {
  try {
    if (window.Kakao && !window.Kakao.isInitialized()) window.Kakao.init(KAKAO_JS_KEY);
  } catch (e) { /* 오프라인·차단 환경에서도 앱은 계속 떠야 한다 */ }
}

function kakaoShareReady() {
  try {
    return Boolean(window.Kakao && window.Kakao.isInitialized()
      && window.Kakao.Share && typeof window.Kakao.Share.sendDefault === 'function');
  } catch (e) {
    return false;
  }
}

/** 탭별 카톡 카드 제목·설명 — 이름은 저장된 값, 비어 있으면 '나'·'상대' */
function shareCardContent(kindRaw, pairArg = null) {
  const kind = LONG_KINDS.includes(kindRaw) ? kindRaw : 'chemi';
  const myName = String(app.state.me?.name || '').trim() || '나';
  const pair = pairArg || app.pair;
  const partnerName = String(pair?.b?.name || '').trim() || '상대';
  let title = '';
  let desc = '';
  if (kind === 'today') {
    const hub = app.todayHub;
    title = `오늘의 사주 — ${myName}의 오늘 한 줄`;
    desc = [hub ? `오늘 ${hub.score}점` : '', hub?.summary?.line || ''].filter(Boolean).join(' · ')
      || '오늘 지수와 한 줄, 행운 3종을 생일 하나로 바로 볼 수 있어요.';
  } else if (kind === 'me') {
    title = `내 사주 한 장 — ${myName} 사주 풀이`;
    desc = '생일 하나로 보는 내 기질, 잘 풀리는 시기, 올해 운세를 한 장에.';
  } else if (kind === 'todayChemi') {
    title = `${myName} × ${partnerName} 오늘 케미`;
    desc = [pair && pair.todayScore != null ? `오늘 둘의 케미 ${pair.todayScore}점` : '', pair?.todayBand?.line || ''].filter(Boolean).join(' · ')
      || '오늘 둘 사이의 케미를 생일 하나로 바로 볼 수 있어요.';
  } else {
    title = `${myName} × ${partnerName} 케미 궁합`;
    desc = [pair && pair.score != null ? `케미 지수 ${pair.score}점` : '', pair?.band?.line || pair?.nickname || ''].filter(Boolean).join(' · ')
      || '두 사람의 생일로 보는 사주 케미 궁합.';
  }
  return {
    kind,
    title,
    description: String(desc).slice(0, 110),
    imageUrl: SHARE_IMAGE,
    imageWidth: SHARE_IMAGE_W,
    imageHeight: SHARE_IMAGE_H,
    url: SHARE_LINK,
  };
}

/** v17 — 케미 탭 버튼이 지목한 사람(data-id)의 오늘 케미 — 없으면 지금 고른 상대(app.pair) */
function pairForAct(el) {
  const id = el?.dataset?.id || '';
  if (!id || !app.me) return app.pair;
  const person = app.people.find((p) => p.id === id);
  return person ? analyzePair(app.me, person, app.today) : app.pair;
}

/** 카톡으로 공유 — Kakao.Share.sendDefault → navigator.share → 링크 복사 순서로 폴백 */
async function shareKakao(kindRaw, pairArg = null) {
  const c = shareCardContent(kindRaw, pairArg);
  track('share_kakao', { tab: c.kind });
  initKakao();
  if (kakaoShareReady()) {
    try {
      window.Kakao.Share.sendDefault({
        objectType: 'feed',
        content: {
          title: c.title,
          description: c.description,
          imageUrl: c.imageUrl,
          imageWidth: c.imageWidth,
          imageHeight: c.imageHeight,
          link: { mobileWebUrl: c.url, webUrl: c.url },
        },
        buttons: [{ title: SHARE_BUTTON_TITLE, link: { mobileWebUrl: c.url, webUrl: c.url } }],
      });
      d.toast('카톡으로 보낼 카드를 열었어요', { ms: 2400 });
      return;
    } catch (e) { /* SDK 호출 실패 → 아래 폴백으로 */ }
  }
  try {
    if (navigator.share) {
      await navigator.share({ title: c.title, text: c.description, url: c.url });
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  await copyShareLink(c.kind);
}

/** 링크 복사 — https://chemitalk.kr/ 를 클립보드에 넣고 토스트로 안내 */
async function copyShareLink(kindRaw) {
  const kind = LONG_KINDS.includes(kindRaw) ? kindRaw : 'chemi';
  track('copy_link', { tab: kind });
  const ok = await d.copyText(SHARE_LINK);
  d.toast(ok === false ? '복사가 안 됐어요 · 링크를 길게 눌러 복사해 주세요' : '링크를 복사했어요 · 카톡에 바로 붙여넣으세요', { ms: 2800 });
  return ok;
}

/* 저장이 안 되는 기기(iOS 사파리 등)를 위해 — 화면에서 길게 눌러 저장하는 길을 열어준다 */
function showImageOverlay(url) {
  openSheet(`
    <h2>이미지 저장</h2>
    <p class="sub">아래 이미지를 길게 누르면 '사진에 저장'이 나와요</p>
    <img class="share-preview" src="${url}" alt="저장할 카드 이미지"/>
    <button class="btn ghost" data-act="close-sheet">닫기</button>
  `);
}

function inviteLinkForMe() {
  const me = app.state.me || {};
  /* 이름을 비워 뒀으면 '나'를 억지로 넣지 않는다 — 받는 사람 화면에서는 '친구가 보냈어요'로 읽힌다 */
  return d.inviteUrl({ n: me.name || '', b: me.birth, t: me.time || '', g: me.gender || 'F', c: me.cal || 'solar', l: me.leap ? 1 : 0 });
}

function shiftMonth(delta) {
  const base = app.ui.month || { y: app.todayDate.getFullYear(), m: app.todayDate.getMonth() + 1 };
  const dt = new Date(base.y, base.m - 1 + delta, 1);
  app.ui.month = { y: dt.getFullYear(), m: dt.getMonth() + 1 };
  const [sy, sm] = String(app.ui.selectedDate || '').split('-').map(Number);
  if (sy !== dt.getFullYear() || sm !== dt.getMonth() + 1) {
    app.ui.selectedDate = isoOf(new Date(dt.getFullYear(), dt.getMonth(), 1));
  }
  render();
}

/* 카드(div)도 키보드로 열린다 — Enter·Space는 클릭과 같게 */
document.addEventListener('keydown', (ev) => {
  if (ev.key !== 'Enter' && ev.key !== ' ') return;
  const el = ev.target.closest('[data-act][role="button"]');
  if (!el) return;
  ev.preventDefault();
  el.click();
});

document.addEventListener('click', async (ev) => {
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  if (el.closest('.pt-home')) scheduleHomePreview();
  if (act === 'tab') {
    /* 탭은 늘 그 탭의 첫 화면으로 */
    navigate(el.dataset.tab);
    return;
  }
  /* ── v15 3탭(나·오늘·케미) 동작 ───────────────────────────── */
  if (act === 'v15-seg') {
    const next = el.dataset.seg === 'base' ? 'base' : 'today';
    if (app.ui.chemiSeg === next) return;
    app.ui.chemiSeg = next;
    track(next === 'base' ? 'view_chemi' : 'view_today_chemi', { via: 'segment' });
    render();
    return;
  }
  if (act === 'v15-pair-sheet') { openSheet(sheetPairManagerHtml(app)); return; }
  if (act === 'v15-pick') {
    const id = el.dataset.id || '';
    if (!app.state.people.some((p) => p.id === id)) return;
    app.state.lastPair = { aId: 'me', bId: id };
    app.ui.pairModeRel = null;
    resetPairCaches();
    save();
    navigate('chemi', id);
    return;
  }
  if (act === 'v15-pick-person') { closeSheetTo('chemi', el.dataset.id || ''); return; }
  if (act === 'v15-remove-person') {
    const id = el.dataset.id || '';
    if (!id) return;
    const wasOpen = app.state.lastPair?.bId === id;
    app.state.people = app.state.people.filter((p) => p.id !== id);
    if (wasOpen) app.state.lastPair = null;
    resetPairCaches();
    save();
    if (document.querySelector('#sheet-root .sheet-wrap.on')) openSheet(sheetPairManagerHtml(app));
    render({ keep: true });
    d.toast('목록에서 뺐어요');
    return;
  }
  if (act === 'v15-reset-me') {
    if (window.confirm('내 정보를 지우고 처음부터 다시 넣을까요?')) {
      app.state.me = null;
      app.state.lastPair = null;
      app.ui.detailsOpen = {};
      resetMeCaches();
      app.checks = {};
      app.checkMe = '';
      save();
      navigate('today', '', { replace: true });
      d.toast('내 정보를 지웠어요 · 생일을 다시 넣어 주세요');
    }
    return;
  }
  if (act === 'v15-day') {
    const iso = el.dataset.date || '';
    if (!iso || !app.me) return;
    const [sy, sm, sd] = iso.split('-').map(Number);
    app.calendarDay = dayOf(app.me, new Date(sy, sm - 1, sd));
    const html = paperDetailHtml(app, 'cal-day');
    if (html) openSheet(html);
    return;
  }
  /* v18.6.0 — 오늘 탭 `내 사주 속사정 6가지` 타일 → 상세 시트 (전체 내용 · 닫기 단독) */
  if (act === 'v17-tip') {
    const no = Number(el.dataset.no || 0);
    if (!app.me || !no) return;
    const html = tipSheetHtml(app, no);
    if (html) openSheet(html);
    track('v17_tip_sheet', { no });
    return;
  }
  /* v17.3.0 — 오늘 탭 테마 운세 카드 → 상세 시트 · 케미 탭 상황별 카드 → 상세 시트 (하단은 닫기 단독) */
  if (act === 'v17-theme') {
    const key = el.dataset.theme || '';
    if (!app.me || !key) return;
    const html = themeSheetHtml(app, key);
    if (html) openSheet(html);
    track('theme_sheet', { theme: key });
    return;
  }
  if (act === 'v17-sit') {
    const sit = el.dataset.sit || '';
    const pid = el.dataset.pid || '';
    const person = app.people.find((p) => p.id === pid) || app.pair?.b || null;
    if (!app.me || !person || !sit) return;
    const pair = analyzePair(app.me, person, app.today);
    const html = sitSheetHtml(app, person, pair, sit);
    if (html) openSheet(html);
    track('sit_sheet', { sit });
    return;
  }
  if (act === 'bento') { toggleBento(el); return; }
  if (act === 'bento-top') {
    const box = el.closest('[data-bento-page]');
    if (box) box.scrollTo({ top: 0, behavior: 'smooth' });
    bentoApply(box, '');
    return;
  }
  if (act === 'bento-close') { bentoApply(bentoRoot(el), ''); return; }
  if (act === 'start') { navigate(app.me ? 'today' : 'today'); return; }
  if (act === 'go-home') { navigate('today'); return; }
  if (act === 'open-flow-sheet') { sheetTimeFlow(); return; }
  /* 지면 카드를 누르면 종이 상세 시트 — 한 줄짜리 카드의 풀이를 여기서 펼친다 */
  if (act === 'detail') {
    const html = paperDetailHtml(app, el.dataset.key || '', el.dataset.arg || '');
    if (html) openSheet(html);
    return;
  }
  if (act === 'topic-shuffle') {
    const list = paperTopics(app);
    if (!list.length) return;
    app.ui.topicIdx = ((app.ui.topicIdx || 0) + 1) % list.length;
    const box = document.getElementById('pt-topic');
    if (box) box.textContent = `“${list[app.ui.topicIdx]}”`;
    return;
  }
  if (act === 'dl-me') {
    await warmShareFonts();
    const canvas = buildSelfCardCanvas();
    if (!canvas) return;
    app.selfDataUrl = canvas.toDataURL('image/png');
    app.longDataUrl.me = app.selfDataUrl;
    track('share_image_click', { kind: 'me' });
    await downloadCanvas(canvas, longFileName('me'));
    d.toast('내 사주 이미지를 저장했어요 · 안 보이면 길게 눌러 저장', { ms: 3000 });
    return;
  }
  if (act === 'dl-chemi') {
    await warmShareFonts();
    const canvas = buildChemiPosterCanvas();
    if (!canvas) return;
    app.shareDataUrl = canvas.toDataURL('image/png');
    app.longDataUrl.chemi = app.shareDataUrl;
    track('share_image_click', { kind: 'chemi' });
    await downloadCanvas(canvas, longFileName('chemi'));
    d.toast('케미궁합 이미지를 저장했어요 · 안 보이면 길게 눌러 저장', { ms: 3000 });
    return;
  }
  if (act === 'share-image') {
    /* v14.1 — 탭마다 그 탭 내용한 이미지 하나 */
    const kind = LONG_KINDS.includes(el.dataset.kind) ? el.dataset.kind : 'chemi';
    await warmShareFonts();
    const canvas = buildLongCanvas(kind, pairForAct(el));
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    if (PAIR_LONG.includes(kind)) app.shareDataUrl = url; else app.selfDataUrl = url;
    app.longDataUrl[kind] = url;
    track('share_image_click', { kind });
    const filename = longFileName(kind);
    const shareTitle = kind === 'today' ? '오늘 결과' : kind === 'me' ? '내 사주' : kind === 'todayChemi' ? '오늘 케미' : '케미궁합';
    /* 휴대폰에서는 공유 창으로 바로 보내고, 안 되면 파일로 저장한다 */
    let shared = false;
    try {
      if (navigator.canShare && typeof window.File === 'function') {
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
        const file = blob ? new File([blob], filename, { type: 'image/png' }) : null;
        if (file && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: shareTitle });
          shared = true;
        }
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
    if (!shared) await downloadCanvas(canvas, filename);
    d.toast(shared ? '공유 창을 열었어요' : '결과 이미지를 저장했어요 · 안 보이면 길게 눌러 저장', { ms: 3000 });
    return;
  }
  if (act === 'share-preview') {
    /* `/전체 이미지 미리보기` — 그 탭의 이미지 한 장만 연다 */
    const kind = LONG_KINDS.includes(el.dataset.kind) ? el.dataset.kind : 'chemi';
    await warmShareFonts();
    sheetLongShare(kind, pairForAct(el));
    return;
  }
  if (act === 'show-today-image') {
    await warmShareFonts();
    const canvas = buildTodayLongCanvas();
    if (canvas) showImageOverlay(canvas.toDataURL('image/png'));
    return;
  }
  if (act === 'show-todaychemi-image') {
    await warmShareFonts();
    const canvas = buildTodayChemiCanvas();
    if (canvas) showImageOverlay(canvas.toDataURL('image/png'));
    return;
  }
  if (act === 'show-self-image') {
    await warmShareFonts();
    const canvas = buildSelfCardCanvas();
    if (canvas) showImageOverlay(canvas.toDataURL('image/png'));
    return;
  }
  if (act === 'show-chemi-image') {
    await warmShareFonts();
    const canvas = buildChemiPosterCanvas();
    if (canvas) showImageOverlay(canvas.toDataURL('image/png'));
    return;
  }
  if (act === 'arc-page') { scrollPaperTo(Number(el.dataset.no) || 0); return; }
  /* v14.2.9 — 반원 큐브(data-act="jump-page", data-page="i")를 누르면 그 장으로 부드럽게 스크롤 */
  if (act === 'jump-page') { scrollPaperTo(Number(el.dataset.page) || 0, true); return; }
  /* v14.2.9 — 아치 아래 캡슐: 다음 장으로, 마지막 장에서는 1장으로 올라간다 */
  if (act === 'arc-capsule') {
    const sc = document.querySelector('.pt-sc.on') || document.querySelector('.pt-sc');
    if (!sc) return;
    const total = sc.querySelectorAll('.pt-pg').length;
    if (!total) return;
    /* v14.4.0 — 장 높이가 달라도 지금 장을 위쪽 위치로 찾고, 다음 장의 위쪽으로 스크롤한다 */
    const at = Math.min(total - 1, paperPageIndex(app));
    const target = at >= total - 1 ? 0 : at + 1;
    scrollPaperTo(target, true);
    return;
  }
  if (act === 'rel-save') {
    const person = app.state.people.find((x) => x.id === el.dataset.id);
    if (!person) return;
    person.relation = el.dataset.rel;
    app.ui.draftPartner = { ...(app.ui.draftPartner || {}), relation: person.relation };
    /* 관계를 바꿨으면 보기 방식도 그 관계의 기본값부터 (동료=일할 때, 친구·연인=사석에서) */
    app.ui.pairModeRel = null;
    /* v14.4.2 — 관계가 바뀌면 관계별 케미 문구·캐시를 새로 계산한다 */
    resetPairCaches();
    save();
    render();
    d.toast(`${person.name} · ${person.relation}으로 저장했어요`);
    return;
  }
  if (act === 'home-panel') {
    const prevPanel = app.ui.homePanel === 'me' ? 'me' : 'chemi';
    const nextPanel = el.dataset.panel === 'me' ? 'me' : 'chemi';
    app.ui.homePanel = nextPanel;
    if (prevPanel !== nextPanel) track('mode_switch', { from: prevPanel, to: nextPanel });
    render();
    return;
  }
  if (act === 'go-me') { navigate('me'); return; }
  if (act === 'go-today') { navigate('today'); return; }
  if (act === 'go-chemi') {
    /* SEO 링크·홈에서 고른 관계가 있으면 그 관계로 열어 준다 */
    const rel = app.ui.draftPartner?.relation;
    const pid = app.state.lastPair?.bId;
    const person = pid && pid !== PREVIEW_ID ? app.state.people.find((p) => p.id === pid) : null;
    if (rel && person && person.relation !== rel) { person.relation = rel; app.ui.pairModeRel = null; resetPairCaches(); save(); }
    navigate('chemi');
    return;
  }
  if (act === 'go-chemi-fit') { app.ui.chemiSeg = 'base'; navigate('chemi'); return; }
  if (act === 'go-calendar') { navigate('today'); return; }
  if (act === 'close-pair') { navigate('chemi'); return; }
  if (act === 'who-me') { sheetEditMe(); return; }
  if (act === 'page-jump') {
    const feed = document.querySelector('.feed');
    const target = document.querySelector(`.page[data-idx="${el.dataset.no}"]`);
    if (feed && target) feed.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
    return;
  }
  if (act === 'step-next') { stepNext(el.closest('form')); return; }
  if (act === 'step-back') {
    const form = el.closest('form');
    const step = Number(form?.dataset.step) || 1;
    clearFormError(form);
    setFormStep(form, step - 1);
    return;
  }
  if (act === 'save-cover') { sheetSaveCover(el.dataset.id); return; }
  if (act === 'next-person') {
    const cur = app.state.lastPair?.bId;
    const idx = app.people.findIndex((p) => p.id === cur);
    if (app.people.length < 2) { d.toast('다른 사람을 먼저 등록해 주세요'); return; }
    const next = app.people[(idx + 1 + app.people.length) % app.people.length];
    navigate('todaychemi', next.id);
    return;
  }
  if (act === 'compare-others') {
    const cur = app.state.lastPair?.bId;
    const others = app.people.filter((p) => p.id !== cur).slice(0, 2).map((p) => p.id);
    if (!others.length) { navigate('input'); return; }
    sheetCompare([cur, ...others]);
    return;
  }
  if (act === 'back') { app.ui.selectMode = false; navigate('home'); return; }

  if (act === 'rel') {
    app.ui.rel = el.dataset.rel || 'all';
    render();
    return;
  }

  if (act === 'pillar-sheet') {
    const key = el.dataset.key;
    const sd = app.sajuDetail;
    if (!sd) return;
    app.ui.pillar = key;
    const p = sd.panels?.[key];
    const salGroup = sd.sinsalStory?.groups?.find((g) => g.key === key);
    /* v15.1.0 — 같은 고유명사가 두 이름(예: 화개·화개살)으로 겹치지 않게 이름표 기준으로 한 번만 */
    const salSeen = new Set();
    const salList = (salGroup ? [...salGroup.core, ...salGroup.secondary] : []).filter((s) => {
      const lab = salLabel(s.name);
      if (!lab || salSeen.has(lab)) return false;
      salSeen.add(lab);
      return true;
    });
    const salBlock = salList.length ? `<div class="divider"></div>
      <div class="tgbox">
        <div class="tgbox-t">이 자리의 타고난 특징</div>
        ${salList.map((s) => `<div class="tgh">
          <div class="tghk">${s.good ? '도움' : '조심'}</div>
          <div class="tghm"><b>${d.esc(salLabel(s.name))}</b></div>
          <p class="tgdesc">${d.esc(s.at || s.desc || '')}</p>
        </div>`).join('')}
      </div>` : '';
    openSheet(`
      <h2>${d.esc(p ? p.label : '기둥')} 풀이</h2>
      <p class="sub">${d.esc(p?.stageText || '')}</p>
      ${tenGodPanelHtml(sd, key)}
      ${salBlock}
      <button class="btn ghost mt16" data-act="close-sheet">닫기</button>
    `);
    return;
  }

  /* v18.4.0 — 8글자(4기둥 × 천간·지지) 「명리 1장 해독 시트」 · 시트 안 8칸 미니 탭도 같은 act로 연달아 전환 */
  if (act === 'v184-cell') {
    const key = el.dataset.key || '';
    const kind = el.dataset.kind === 'branch' ? 'branch' : 'stem';
    if (!app.sajuDetail || !['hour', 'day', 'month', 'year'].includes(key)) return;
    const html = pillarDecodeSheetHtml(app, key, kind);
    if (!html) return;
    app.ui.pillar = key;
    const inSheet = Boolean(document.querySelector('#sheet-root .sheet-wrap.on'));
    openSheet(html, { replace: inSheet });
    track(inSheet ? 'v184_tab' : 'v184_cell', { key, kind });
    return;
  }

  /* v18.5.0 — 상대 기둥 4칸(케미 기둥 보드 · 기본 궁합 사주 풀이) → 상대 명리 1장 해독 시트(나 기준 십성) */
  if (act === 'v185-pcell') {
    const pid = el.dataset.pid || '';
    const key = el.dataset.key || '';
    const kind = el.dataset.kind === 'branch' ? 'branch' : 'stem';
    const person = app.people.find((p) => p.id === pid) || (app.pair?.b?.id === pid ? app.pair.b : null);
    if (!app.me || !person || !['hour', 'day', 'month', 'year'].includes(key)) return;
    const html = partnerPillarSheetHtml(app, person, key, kind);
    if (!html) return;
    app.ui.pillar = key;
    const inSheet = Boolean(document.querySelector('#sheet-root .sheet-wrap.on'));
    openSheet(html, { replace: inSheet });
    track(inSheet ? 'v185_pcell_tab' : 'v185_pcell', { key, kind });
    return;
  }
  /* v18.5.0 — 오늘의 삼각 역학 카드 → 해독 시트 (기본 궁합 + 오늘 일진 온도 = 오늘 케미) */
  if (act === 'v185-tri') {
    const pid = el.dataset.pid || '';
    const person = app.people.find((p) => p.id === pid) || app.pair?.b || null;
    if (!app.me || !person) return;
    const pair = analyzePair(app.me, person, app.today);
    const html = triangleSheetHtml(app, person, pair);
    if (html) openSheet(html);
    track('v185_tri_sheet', {});
    return;
  }

  if (act === 'ilju-detail') {
    const sd = app.sajuDetail;
    if (!sd) return;
    const day = sd.pillars.find((x) => x.isDay);
    openSheet(`
      <h2>${day ? `${day.stemHanja}${day.branchHanja}` : '날 기둥'}${day ? ` (${d.esc(day.stem)}${d.esc(day.branch)})` : ''} · 네 기둥</h2>
      <p class="sub">${d.esc(sd.geukguk.plain)} · ${d.esc(sd.strength.plain)}</p>
      ${tenGodPanelHtml(sd, 'day')}
      ${sd.story ? `<div class="divider"></div><p class="tgfoot">${d.esc(sd.story.summary.headline)}</p>${sd.story.summary.paragraphs.map((t) => `<p class="card-body">${d.esc(t)}</p>`).join('')}` : ''}
      <button class="btn ghost mt16" data-act="close-sheet">닫기</button>
    `);
    return;
  }

  if (act === 'relation') {
    const target = el.dataset.target;
    const hidden = document.getElementById(`${target}-relation`);
    if (hidden) hidden.value = el.dataset.value;
    el.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === el));
    if (target === 'hp') homeRemember('partner.relation', el.dataset.value);
    return;
  }

  if (act === 'gender') {
    const target = el.dataset.target;
    const scope = el.closest('form') || document;
    const hidden = scope.querySelector(`#${target}-gender`);
    if (hidden) hidden.value = el.dataset.value;
    el.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === el));
    if (target === 'hp') homeRemember('partner.gender', el.dataset.value);
    else homeSyncPick(target, 'gender', el.dataset.value);
    return;
  }

  if (act === 'cal') {
    const target = el.dataset.target;
    const cal = el.dataset.value === 'lunar' ? 'lunar' : 'solar';
    const scope = el.closest('form') || document;
    setCalendar(target, cal, false, scope);
    if (HOME_TWIN[target]) homeSyncPick(target, 'cal', cal);
    else if (target === 'hp') { homeRemember('partner.cal', cal); homeRemember('partner.leap', false); }
    if (cal === 'lunar') {
      loadLunar().then(() => updateBirthNote(target, scope)).catch(() => {
        d.toast('음력 계산을 불러오지 못했어요 · 연결을 확인해 주세요', { ms: 2800 });
      });
    }
    return;
  }

  if (act === 'leap') {
    const target = el.dataset.target;
    const leap = el.dataset.value === '1';
    const scope = el.closest('form') || document;
    setCalendar(target, 'lunar', leap, scope);
    if (HOME_TWIN[target]) setCalendar(HOME_TWIN[target], 'lunar', leap);
    if (HOME_TWIN[target]) homeRemember('me.leap', leap);
    else if (target === 'hp') homeRemember('partner.leap', leap);
    return;
  }

  if (act === 'edit-me-time') { sheetEditMe({ focusTime: true }); return; }

  if (act === 'add-sample') {
    const s = sampleByKey(el.dataset.key);
    if (!s) return;
    /* 예시는 저장하지 않는다 — 이 화면에서만 보는 미리보기 */
    const relation = s.role && s.role.includes('동료') ? '동료' : '친구';
    app.ui.preview = { name: s.name, birth: s.birth, time: '', gender: s.gender, relation, cal: 'solar', leap: false, preset: s.key };
    app.state.lastPair = { aId: 'me', bId: PREVIEW_ID };
    navigate('chemi', PREVIEW_ID);
    d.toast(`${s.name} 예시예요 · 저장되지 않아요`, { ms: 2800 });
    return;
  }

  if (act === 'today-jump') {
    const now = app.todayDate || new Date();
    app.ui.month = { y: now.getFullYear(), m: now.getMonth() + 1 };
    app.ui.selectedDate = isoOf(now);
    render();
    d.toast('오늘로 돌아왔어요');
    return;
  }

  if (act === 'open-image') {
    const canvas = document.querySelector('#sheet-root canvas');
    if (!canvas) return;
    showImageOverlay(canvas.toDataURL('image/png'));
    return;
  }

  if (act === 'ampm') {
    const target = el.dataset.target;
    const scope = el.closest('form') || document;
    const seg = scope.querySelector(`[data-seg="${target}-ampm"]`);
    if (seg) seg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === el));
    const hidden = scope.querySelector(`#${target}-ampm`);
    if (hidden) hidden.value = el.dataset.value === 'PM' ? 'PM' : 'AM';
    return;
  }

  if (act === 'time-none') {
    const target = el.dataset.target;
    const scope = el.closest('form') || document;
    const input = scope.querySelector(`#${target}-time`);
    if (!input) return;
    input.disabled = !input.disabled;
    if (input.disabled) input.value = '';
    el.textContent = input.disabled ? '시간 입력' : '시간 모름';
    input.style.color = input.disabled ? 'var(--ink-4)' : '';
    if (!input.disabled) input.focus();
    return;
  }

  if (act === 'month-prev') { shiftMonth(-1); return; }
  if (act === 'month-next') { shiftMonth(1); return; }
  if (act === 'year-sheet') { openSheet(yearSheetHtml(app)); return; }
  if (act === 'jump-month') {
    const m = Number(el.dataset.month);
    app.ui.month = { y: (app.ui.month?.y ?? app.todayDate.getFullYear()), m };
    const first = new Date(app.ui.month.y, m - 1, 1);
    app.ui.selectedDate = isoOf(first);
    closeSheet();
    render();
    return;
  }
  if (act === 'day') {
    /* 날짜를 누르면 그 자리에서 바로 강조 + 하단 상세를 갈아끼운다 */
    const iso = el.dataset.date;
    if (!iso || !app.me) return;
    app.ui.selectedDate = iso;
    const [sy, sm, sd] = iso.split('-').map(Number);
    app.calendarDay = dayOf(app.me, new Date(sy, sm - 1, sd));
    document.querySelectorAll('.vcal-cell[data-date]').forEach((c) => {
      const on = c.dataset.date === iso;
      c.classList.toggle('sel', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const box = document.getElementById('cal-day');
    if (box && box.dataset.paper === '1') {
      /* 종이 달력 — 고른 날 카드만 갈아끼운다 */
      box.innerHTML = paperDayInner(app.calendarDay);
      box.classList.remove('pop');
      void box.offsetWidth;
      box.classList.add('pop');
      animatePage(box);
      return;
    }
    if (box && box.classList.contains('bn-day')) {
      /* 벤토 달력 — 카드 안쪽과 아래 '고른 날' 섹션을 같이 갈아끼운다 */
      box.innerHTML = `${dayCardInner(app.calendarDay)}<span class="bn-tap" aria-hidden="true">＋</span>`;
      box.classList.remove('pop');
      void box.offsetWidth;
      box.classList.add('pop');
      animatePage(box);
      const dbox = document.querySelector('[data-bento-sec="day"] .bn-fg');
      if (dbox) dbox.innerHTML = calDayCards(app, app.calendarDay);
      const dAside = document.querySelector('[data-bento-sec="day"] [data-fh-aside]');
      if (dAside && app.calendarDay) {
        dAside.textContent = `${app.calendarDay.month}월 ${app.calendarDay.day}일 · ${app.calendarDay.levelWord}`;
      }
    } else if (box) {
      box.innerHTML = dayCardHtml(app, app.calendarDay);
      box.classList.remove('pop');
      void box.offsetWidth;
      box.classList.add('pop');
    }
    return;
  }

  if (act === 'open-person') {
    /* v15 — 어느 화면에서 누르든 케미 탭에서 그 사람을 연다 */
    navigate('chemi', el.dataset.id);
    return;
  }

  if (act === 'open-pair') {
    const [first, second] = app.ui.selected;
    if (!first || !second) { d.toast('두 명 이상 골라 주세요'); return; }
    navigate('chemi', second);
    return;
  }

  if (act === 'toggle-select') {
    app.ui.selectMode = !app.ui.selectMode;
    app.ui.selected = [];
    render({ keep: true });
    return;
  }

  if (act === 'select') {
    const id = el.dataset.id;
    const i = app.ui.selected.indexOf(id);
    if (i >= 0) app.ui.selected.splice(i, 1);
    else app.ui.selected.push(id);
    render({ keep: true });
    return;
  }

  if (act === 'open-group') {
    const ids = [...app.ui.selected];
    if (ids.length === 1) { d.toast('두 명 이상 골라 주세요'); return; }
    if (!ids.length) return;
    app.ui.groupIds = ids;
    app.ui.selectMode = false;
    if (ids.length === 2) {
      navigate('chemi', ids[1]);
      return;
    }
    sheetCompare(ids);
    return;
  }

  if (act === 'situation') {
    app.ui.situation = el.dataset.key;
    render({ keep: true });
    return;
  }

  if (act === 'pair-mode') {
    app.ui.pairMode = el.dataset.key === 'life' ? 'life' : 'work';
    /* 고른 방식은 지금 보고 있는 관계에만 기억한다 */
    app.ui.pairModeRel = relationOf(app.pair?.b);
    render({ keep: true });
    return;
  }

  if (act === 'copy-chemi') { sheetCopySummary(); return; }

  if (act === 'copy-first') {
    const text = el.dataset.text || '';
    if (!text) return;
    const ok = await d.copyText(text);
    d.toast(ok === false ? '복사가 안 됐어요 · 길게 눌러 복사해 주세요' : '건넬 말을 복사했어요');
    return;
  }

  /* v16.0.0 — 오늘 우리 말풍선 `톡 문장 복사`: 클립보드 복사 + 버튼 라벨·토스트 피드백 */
  if (act === 'copy-opener') {
    const text = el.dataset.text || '';
    if (!text) return;
    const ok = await d.copyText(text);
    if (ok === false) { d.toast('복사가 안 됐어요 · 길게 눌러 복사해 주세요', { ms: 2800 }); return; }
    if (!el.dataset.label) el.dataset.label = (el.textContent || '').trim() || '톡 문장 복사';
    el.classList.add('done');
    el.textContent = '복사됐어요 ✓';
    d.toast('톡 문장을 복사했어요 · 붙여넣기로 보내면 돼요', { ms: 2400 });
    track('copy_opener', { kind: el.dataset.kind || 'today_us' });
    clearTimeout(el._v16CopyTimer);
    el._v16CopyTimer = setTimeout(() => {
      if (el.isConnected) { el.classList.remove('done'); el.textContent = el.dataset.label; }
    }, 1800);
    return;
  }

  if (act === 'pillar') {
    const key = el.dataset.key;
    const sd = app.sajuDetail;
    if (!sd || !sd.panels || !sd.panels[key]) return;
    app.ui.pillar = key;
    const section = el.closest('[data-saju-wonguk]');
    if (section) {
      section.querySelectorAll('[data-act="pillar"]').forEach((b) => {
        const on = b.dataset.key === key;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      const panel = section.querySelector('[data-tengod-panel]');
      if (panel) panel.outerHTML = tenGodPanelHtml(sd, key);
      const hourCta = section.querySelector('[data-hour-cta]');
      if (hourCta) hourCta.style.display = key === 'hour' ? 'none' : '';
    }
    return;
  }

  if (act === 'toggle-sal') {
    const name = el.dataset.sal;
    const card = el.closest('[data-saju-sinsal]');
    if (!card) return;
    const already = el.classList.contains('on');
    card.querySelectorAll('[data-act="toggle-sal"]').forEach((b) => {
      b.classList.remove('on');
      b.setAttribute('aria-expanded', 'false');
    });
    card.querySelectorAll('[data-sal-detail-item]').forEach((n) => { n.hidden = true; });
    if (!already) {
      el.classList.add('on');
      el.setAttribute('aria-expanded', 'true');
      const box = card.querySelector(`[data-sal-detail-item="${CSS.escape(name)}"]`);
      if (box) box.hidden = false;
    }
    return;
  }

  if (act === 'toggle-acc') {
    app.ui.accOpen = !app.ui.accOpen;
    document.querySelector('.acc')?.classList.toggle('open', app.ui.accOpen);
    return;
  }

  if (act === 'open-today-share') { sheetTodayShare(); return; }

  if (act === 'check-item') {
    const key = el.dataset.check;
    app.checks = { ...app.checks, [key]: !app.checks[key] };
    saveChecks(app.checks);
    const on = Boolean(app.checks[key]);
    el.classList.toggle('on', on);
    el.setAttribute('aria-pressed', on ? 'true' : 'false');
    const wrap = el.closest('[data-hub-checklist], [data-hub-item]');
    const count = wrap?.querySelector('[data-check-count]');
    if (count) {
      const total = wrap.querySelectorAll('[data-act="check-item"]').length;
      const now = wrap.querySelectorAll('[data-act="check-item"].on').length;
      count.textContent = `${now}/${total}`;
      const chapTag = el.closest('[data-hub-chapter]')?.querySelector('[data-chap-check]');
      if (chapTag) chapTag.textContent = ` · 체크 ${now}/${total}`;
    }
    return;
  }

  if (act === 'open-add') { openSheet(sheetAddPersonHtml()); return; }
  if (act === 'open-why') { openSheet(evidenceSheetHtml(app, el.dataset.why || 'today-1')); return; }
  if (act === 'open-prescription') { openSheet(prescriptionSheetHtml(app)); return; }
  if (act === 'open-self-share') { sheetSelfShare(); return; }
  if (act === 'open-edit-me') { sheetEditMe(); return; }
  if (act === 'open-edit-person') {
    if (el.dataset.id === PREVIEW_ID) {
      d.toast('예시는 저장되지 않아요 · 사람 추가로 직접 등록해 주세요', { ms: 2800 });
      return;
    }
    const person = app.people.find((p) => p.id === el.dataset.id);
    if (person) sheetEditPerson(person.raw);
    return;
  }
  if (act === 'open-share') { sheetShare(); return; }
  if (act === 'open-invite') { sheetInvite(inviteLinkForMe()); return; }
  if (act === 'share-kakao') { shareKakao(el.dataset.kind || 'chemi', pairForAct(el)); return; }
  if (act === 'copy-link') { copyShareLink(el.dataset.kind || 'chemi'); return; }
  if (act === 'close-sheet') { closeSheet(); return; }
  if (act === 'copy-url') { copyUrl(el.dataset.url); return; }
  /* 초대 링크는 바로 복사하지 않고, 무엇이 열리는지 확인한 뒤 복사한다 */
  if (act === 'copy-invite') { sheetInvite(el.dataset.url || inviteLinkForMe()); return; }
  if (act === 'legal') { sheetLegal(el.dataset.kind || 'privacy'); return; }
  if (act === 'home-me-edit') {
    app.ui.homeEditMe = true;
    app.ui.draft = null;
    render();
    return;
  }
  /* v14.1.2 — 홈 `나 · ME` ↻: 내 정보·캐시·미리보기만 지운다.
     사람 목록과 `lastPair.bId`(오른쪽 `상대 · YOU` 저장 상태)는 건드리지 않는다. */
  if (act === 'home-me-reset') {
    app.state.me = null;
    app.ui.draft = null;
    app.ui.homeEditMe = false;
    resetMeCaches();
    app.checks = {};
    app.checkMe = '';
    save();
    d.toast('내 정보를 비웠어요 · 새로 입력해 주세요');
    render();
    return;
  }
  /* v14.2.8 — 홈 `상대 · YOU` ↻: 오른쪽 `상대` 칸과 현재 케미·캐시만 비워 새로 입력하게 한다.
     왼쪽 `나 · ME`와 아래 `내 사람들` 목록(app.state.people)은 그대로 유지한다(목록에서 빼지 않는다). */
  if (act === 'home-you-reset') {
    app.state.lastPair = null;
    app.ui.draftPartner = null;
    app.ui.noAutoPair = true;
    resetPairCaches();
    save();
    d.toast('상대 칸을 비웠어요 · 새로 입력해 주세요');
    render();
    return;
  }
  /* v14.2.8 — 홈 `내 사람들` 카드 오른쪽 `-`: 목록에서 그 사람을 뺀다.
     그 사람이 `상대 · YOU`로 열려 있었으면 오른쪽 `상대` 칸도 함께 비운다. */
  if (act === 'home-remove-person') {
    const id = el.dataset.id || '';
    if (!id) return;
    const wasOpen = app.state.lastPair?.bId === id;
    app.state.people = app.state.people.filter((p) => p.id !== id);
    if (app.scores && id) delete app.scores[id];
    if (wasOpen) {
      app.state.lastPair = null;
      app.ui.draftPartner = null;
      app.ui.noAutoPair = true;
      resetPairCaches();
    }
    save();
    d.toast('목록에서 뺐어요');
    render();
    return;
  }
  if (act === 'home-me-cancel') {
    app.ui.homeEditMe = false;
    app.ui.draft = null;
    render();
    d.toast('고친 내용은 저장하지 않았어요');
    return;
  }
  if (act === 'home-me-save') { saveInlineMe(el.dataset.target === 'hm' ? 'hm' : 'hc'); return; }
  if (act === 'home-me-time-none') {
    const prefix = el.dataset.target || 'hc';
    homeRemember('me.time', '');
    document.querySelectorAll('[data-hs="me.time"]').forEach((n) => { n.value = ''; });
    const input = document.getElementById(`${prefix}-time`);
    if (input) { input.value = ''; input.focus({ preventScroll: true }); }
    el.setAttribute('aria-pressed', 'true');
    d.toast('출생시간은 비워 둘게요');
    return;
  }
  if (act === 'copy-chemi-now') {
    const text = el.dataset.text || '';
    closeSheet();
    d.copyText(text).then((ok) => {
      track('chemi_summary_copy', { score: app.pair?.score || 0 });
      d.toast(ok === false ? '복사가 안 됐어요 · 길게 눌러 복사해 주세요' : '케미 요약을 복사했어요', { ms: 2600 });
    });
    return;
  }

  if (act === 'remove-person') {
    const id = el.dataset.id;
    app.state.people = app.state.people.filter((p) => p.id !== id);
    const wasOpen = app.state.lastPair?.bId === id;
    if (wasOpen) {
      app.state.lastPair = app.state.people[0] ? { aId: 'me', bId: app.state.people[0].id } : null;
    }
    resetPairCaches();
    save();
    d.toast('삭제했어요');
    if (PAIR_TABS.includes(app.tab) && app.ui.pairOpen) {
      const nextId = wasOpen ? (app.state.lastPair?.bId || '') : (app.state.lastPair?.bId || '');
      closeSheetTo(app.tab, nextId);
      return;
    }
    closeSheet();
    render();
    return;
  }

  if (act === 'reset') {
    if (window.confirm('저장된 내 정보와 사람들을 모두 지울까요? 되돌릴 수 없어요.')) {
      localStorage.removeItem(KEY);
      app.state = { ...EMPTY, people: [] };
      app.ui.selectedDate = null;
      app.ui.month = null;
      app.ui.rel = 'all';
      app.ui.pairOpen = false;
      resetMeCaches();
      app.checks = {};
      app.checkMe = '';
      render();
      d.toast('초기화했어요');
    }
    return;
  }

  if (act === 'open-compare') { sheetCompare(app.ui.selected); return; }

  if (act === 'invite-save') {
    if (!app.state.me && app.inviteSaved?.me) app.state.me = app.inviteSaved.me;
    const inv = app.invite;
    const invName = String(inv?.n || '').trim() || '친구';
    if (inv && !app.state.people.some((p) => p.birth === inv.b && p.name === invName)) {
      const person = {
        id: uid(), name: invName, birth: inv.b, time: inv.t || '', gender: inv.g || 'F', preset: null, relation: '친구',
        cal: inv.c === 'lunar' ? 'lunar' : 'solar', leap: inv.l === 1 || inv.l === true,
      };
      app.state.people.push(person);
      app.state.lastPair = { aId: 'me', bId: person.id };
    }
    save();
    app.invite = null;
    app.inviteSaved = null;
    app.ui.pairOpen = true;
    app.ui.chemiSeg = 'today';
    resetPairCaches();
    navigate('chemi', app.state.lastPair?.bId || '', { replace: true });
    return;
  }

  if (act === 'invite-restart') {
    app.invite = app.inviteSnapshot || d.readInvite();
    app.invitePair = null;
    render();
    return;
  }
});

/* 카드를 누르는 순간 살짝 줄어드는 손맛 — scale(0.97) */
document.addEventListener('pointerdown', (ev) => {
  const c = ev.target.closest('.bn-card, .bn-chip, .bn-mini');
  if (!c) return;
  c.classList.add('is-press');
  setTimeout(() => c.classList.remove('is-press'), 170);
}, true);

/* 검색(내 사람들) — 포커스를 잃지 않도록 DOM만 필터 */
document.addEventListener('input', (ev) => {
  if (ev.target.id !== 'people-search') return;
  const q = ev.target.value.trim().toLowerCase();
  document.querySelectorAll('.person').forEach((row) => {
    const name = (row.dataset.name || '').toLowerCase();
    row.style.display = !q || name.includes(q) ? '' : 'none';
  });
});

/* 접이식 <details> 펼침 자리 기억 (v15) */
document.addEventListener('toggle', (ev) => {
  const el = ev.target;
  if (!el || el.tagName !== 'DETAILS') return;
  const key = el.dataset?.dkey;
  if (!key) return;
  if (!app.ui.detailsOpen) app.ui.detailsOpen = {};
  if (el.open) app.ui.detailsOpen[key] = true;
  else delete app.ui.detailsOpen[key];
}, true);

/* 폼 제출 */
document.addEventListener('submit', async (ev) => {
  const form = ev.target;
  ev.preventDefault();

  if (form.id === 'form-v15-onboard') {
    const me = readPerson('me', form);
    if (!(await ensureLunar(me))) return;
    const err = validatePerson({ ...me, name: me.name || '나' }, { needName: false, who: '내' });
    if (err) { showFormError(form, 'me', err); return; }
    app.state.me = { name: me.name || '', birth: me.birth, time: me.time, gender: me.gender, cal: me.cal, leap: me.leap };
    resetMeCaches();
    app.ui.draft = null;
    app.ui.situation = 'usual';
    save();
    track('onboarding_complete', { via: 'form' });
    d.toast(`${app.state.me.name || '나'} 저장됨 — 오늘부터 볼게요`);
    navigate('today', '', { replace: true });
    return;
  }

  if (form.id === 'form-v15-add-partner') {
    const p = readPerson('v15np', form);
    if (!(await ensureLunar(p))) return;
    const err = validatePerson({ ...p, name: p.name || '상대' }, { needName: false, needRelation: true, who: '상대' });
    if (err) { showFormError(form, 'v15np', err); return; }
    const name = p.name || '상대';
    let person = app.state.people.find((x) => x.birth === p.birth && x.name === name && !x.preset);
    if (person) Object.assign(person, { time: p.time, gender: p.gender, relation: p.relation, cal: p.cal, leap: p.leap });
    else {
      person = { id: uid(), name, birth: p.birth, time: p.time, gender: p.gender, relation: p.relation, cal: p.cal, leap: p.leap, preset: null };
      app.state.people.push(person);
    }
    app.state.lastPair = { aId: 'me', bId: person.id };
    app.ui.draftPartner = null;
    app.ui.pairModeRel = null;
    app.ui.chemiSeg = 'today';
    resetPairCaches();
    save();
    d.toast(`${person.name} · ${person.relation} 케미를 열었어요`);
    navigate('chemi', person.id, { replace: true });
    return;
  }

  if (form.id === 'form-home-me') { await submitHomeMe(form); return; }

  if (form.id === 'form-home-chemi') { await submitHomeChemi(form); return; }

  if (form.id === 'form-add-person') {
    const p = readPerson('np', form);
    if (!(await ensureLunar(p))) return;
    const err = validatePerson({ ...p, name: p.name || '상대' }, { needName: false, needRelation: true, who: '상대' });
    if (err) { showFormError(form, 'np', err); return; }
    const name = p.name || '상대';
    const person = { id: uid(), ...p, name, preset: null };
    app.state.people.push(person);
    app.state.lastPair = { aId: 'me', bId: person.id };
    app.ui.chemiSeg = 'today';
    resetPairCaches();
    save();
    closeSheetTo('chemi', person.id);
    d.toast(`${name} 추가됨`);
    return;
  }

  if (form.id === 'form-edit-person') {
    const id = form.dataset.id;
    const p = readPerson('ep', form);
    if (!(await ensureLunar(p))) return;
    const err = validatePerson(p, { needRelation: true, who: '상대' });
    if (err) { showFormError(form, 'ep', err); return; }
    const idx = app.state.people.findIndex((x) => x.id === id);
    if (idx >= 0) app.state.people[idx] = { ...app.state.people[idx], ...p };
    resetPairCaches();
    save();
    closeSheet();
    render();
    d.toast('수정했어요');
    return;
  }

  if (form.id === 'form-edit-me') {
    const p = readPerson('em', form);
    if (!(await ensureLunar(p))) return;
    const err = validatePerson({ ...p, name: p.name || '나' }, { needName: false, who: '내' });
    if (err) { showFormError(form, 'em', err); return; }
    app.state.me = { name: p.name || '', birth: p.birth, time: p.time, gender: p.gender, cal: p.cal, leap: p.leap };
    resetMeCaches();
    save();
    closeSheet();
    render();
    d.toast('수정했어요');
    return;
  }

  if (form.id === 'form-share-long') {
    const kind = LONG_KINDS.includes(form.dataset.kind) ? form.dataset.kind : 'chemi';
    const canvas = document.getElementById('share-long-canvas');
    if (!canvas) return;
    await downloadCanvas(canvas, longFileName(kind));
    track('share_image_click', { kind });
    d.toast('이미지 저장을 시작했어요 · 안 보이면 아래 버튼으로 길게 눌러 저장해 주세요', { ms: 3200 });
    return;
  }

  if (form.id === 'form-share' || form.id === 'form-share-today' || form.id === 'form-share-self') {
    const canvasId = form.id === 'form-share' ? 'share-canvas' : form.id === 'form-share-today' ? 'today-share-canvas' : 'self-share-canvas';
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const fname = form.id === 'form-share'
      ? longFileName('chemi')
      : form.id === 'form-share-today' ? longFileName('today') : longFileName('me');
    await downloadCanvas(canvas, fname);
    track('share_image_click', { kind: form.id === 'form-share' ? 'chemi' : 'me' });
    d.toast('이미지 저장을 시작했어요 · 안 보이면 아래 버튼으로 길게 눌러 저장해 주세요', { ms: 3200 });
    return;
  }

  if (form.id === 'form-invite') {
    const p = readPerson('iv', form);
    if (!(await ensureLunar(p))) return;
    const err = validatePerson({ ...p, name: p.name || '나' }, { needName: false, who: '내' });
    if (err) { showFormError(form, 'iv', err); return; }
    const inv = app.invite;
    const inviter = decorate({
      id: 'inviter', name: inv.n, birth: inv.b, time: inv.t || '', gender: inv.g || 'F',
      cal: inv.c === 'lunar' ? 'lunar' : 'solar', leap: inv.l === 1 || inv.l === true,
    });
    const invitee = decorate({ id: 'invitee', name: p.name || '나', birth: p.birth, time: p.time, gender: p.gender, cal: p.cal, leap: p.leap });
    app.invitePair = { pair: analyzePair(inviter, invitee, app.today) };
    app.inviteSaved = { me: { name: p.name || '', birth: p.birth, time: p.time, gender: p.gender, cal: p.cal, leap: p.leap } };
    render();
    return;
  }
});

/* 관계 드롭다운(13종) — 고르면 숨은 값·저장된 사람 관계에 바로 반영한다 */
document.addEventListener('change', (ev) => {
  const el = ev.target;
  if (!el || !el.dataset) return;
  if (el.dataset.act === 'relation-select') {
    const target = el.dataset.target || '';
    const hidden = (el.closest('form') || document).querySelector(`#${target}-relation`) || document.getElementById(`${target}-relation`);
    if (hidden) hidden.value = el.value;
    if (target === 'hp') homeRemember('partner.relation', el.value);
    if (el.closest('.pt-home')) scheduleHomePreview();
    return;
  }
  if (el.dataset.act === 'rel-change') {
    const person = app.state.people.find((x) => x.id === el.dataset.id);
    if (!person || !el.value) return;
    person.relation = el.value;
    app.ui.draftPartner = { ...(app.ui.draftPartner || {}), relation: person.relation };
    /* 관계를 바꿨으면 보기 방식도 그 관계의 기본값부터 (직장=일할 때, 나머지=사석에서) */
    app.ui.pairModeRel = null;
    resetPairCaches();
    save();
    render();
    d.toast(`${person.name} · ${person.relation}으로 저장했어요`);
    return;
  }
});

/* 생년월일이 바뀌면 양력 환산 안내를 바로 갱신 */
document.addEventListener('change', (ev) => {
  const id = ev.target.id || '';
  const m = id.match(/^(me|np|ep|em|iv|hm|hc|hp|v15np)-birth$/);
  if (!m) return;
  updateBirthNote(m[1], ev.target.closest('form') || document);
});
document.addEventListener('input', (ev) => {
  const id = ev.target.id || '';
  const m = id.match(/^(me|np|ep|em|iv|hm|hc|hp|v15np)-birth$/);
  if (!m) return;
  /* 숫자만 받아서 1992.05.14 모양으로 바로 정리한다 */
  const formatted = formatBirthTyping(ev.target.value);
  if (ev.target.value !== formatted) ev.target.value = formatted;
  updateBirthNote(m[1], ev.target.closest('form') || document);
});

/* 홈에서 친 값은 두 패널이 같이 쓴다 */
document.addEventListener('input', (ev) => {
  const el = ev.target;
  if (el && el.dataset && el.dataset.hs) homeSyncField(el);
  if (el && el.closest && el.closest('.pt-home')) scheduleHomePreview();
});
document.addEventListener('change', (ev) => {
  const el = ev.target;
  if (el && el.closest && el.closest('.pt-home')) scheduleHomePreview();
});

/* 다시 입력하기 시작하면 칸 옆에 붙은 오류는 지운다 */
document.addEventListener('input', (ev) => {
  const form = ev.target.closest('form');
  if (form) clearFormError(form);
});

/* 초기 실행 — 저장된 음력 생일이 있으면 변환 라이브러리를 먼저 받아둔다 */
(async function boot() {
  initKakao();
  if (typeof window !== 'undefined') window.addEventListener('load', initKakao);
  applyTheme(app.ui.theme);
  const inv = d.readInvite();
  /* 잘못된 초대 링크 — 안내하고 주소에서 쿼리를 지운다 */
  if (!(inv && inv.b) && d.hasInviteParam()) {
    d.toast('잘못된 초대 링크예요 · 링크를 다시 받아 주세요', { ms: 3400 });
    try { history.replaceState({}, '', `${location.pathname}${location.hash || ''}`); } catch (e) { /* noop */ }
  }
  if (needsLunarBridge({ me: app.state.me, people: app.state.people, invite: inv })) {
    try { await loadLunar(); } catch (e) { /* 아래에서 양력으로 열화 */ }
  }
  const route = readHash();
  const entry = readEntryParams();
  let badRoute = false;
  if (inv && inv.b) {
    app.invite = inv;
    app.inviteSnapshot = inv;
    app.tab = 'chemi';
  } else {
    derive();
    /* v15 — 앱을 열면 `오늘` 탭부터 (저장된 탭 주소로 들어온 때만 그 탭을 연다) */
    const routeTab = TAB_ALIAS[route.tab] || route.tab;
    const tabOk = route.tab !== 'start' && HASH_TABS.includes(routeTab);
    app.tab = app.me && tabOk ? routeTab : 'today';
    app.ui.pairOpen = Boolean(app.state.lastPair?.bId);
  }
  /* v14.4.3 — 초기 로드에서는 상대를 자동으로 고르지 않는다 (people[0] 자동 선택 제거) */
  /* SEO 개별 페이지에서 온 링크 — 오늘 탭 · 케미 탭과 관계를 바로 잡아 둔다
     (/today/ → 오늘, /couple/·/work/·/friend/ → 케미 + 그 관계) */
  if (!app.invite) {
    if (entry.mode || entry.rel) app.ui.chemiSeg = 'today';
    if (entry.rel) {
      app.ui.draftPartner = { ...(app.ui.draftPartner || {}), relation: entry.rel };
      /* 이미 저장된 사람 중 그 관계가 있으면 그 사람으로 바로 연다 */
      if (app.me && !route.tab) {
        const same = app.state.people.find((p) => (p.relation || '친구') === entry.rel);
        if (same) app.state.lastPair = { aId: 'me', bId: same.id };
      }
      if (app.me && !route.tab && !app.state.lastPair?.bId) app.tab = 'chemi';
    }
    if (entry.mode && app.me && !route.tab) app.tab = entry.mode === 'me' ? 'today' : 'chemi';
    if (entry.mode || entry.rel) {
      track('seo_page_view', { surface: 'app_landing', mode: entry.mode || 'chemi', rel: entry.rel || '', tab: app.tab });
    }
  }
  /* v15 — 주소에 남은 상대 id로 선택을 되살리지 않는다 (새로고침이면 상대 미선택부터) */
  if (PAIR_TABS.includes(app.tab)) app.ui.pairOpen = Boolean(app.state.lastPair?.bId);
  if (badRoute) d.toast('없는 케미 주소예요 · 상대를 다시 골라 주세요', { ms: 3000 });
  const startHash = inv && inv.b ? location.hash : (app.me ? hashFor(app.tab) : '#today');
  try { history.replaceState({}, '', startHash); } catch (e) { /* noop */ }
  render();
})();

window.__chemi = {
  app,
  render,
  dataUrl: () => app.shareDataUrl,
  openShare: () => { sheetShare(); return app.shareDataUrl; },
  self: () => app.self,
  selfDataUrl: () => app.selfDataUrl,
  hub: () => app.todayHub,
  checks: () => app.checks,
  todayDataUrl: () => app.todayDataUrl,
  openTodayShare: () => { sheetTodayShare(); return app.todayDataUrl; },
  openSelfShare: () => { sheetSelfShare(); return app.selfDataUrl; },
  setSituation: (k) => { app.ui.situation = k; render(); },
  setTheme: (t) => { app.ui.theme = t === 'dark' ? 'dark' : 'light'; applyTheme(app.ui.theme); render(); },
  detail: () => app.sajuDetail,
  wellbeingData: () => app.wellbeing,
  dailyWellbeing: () => app.dailyWellbeing,
  wellbeingAt: (iso) => {
    if (!app.me) return null;
    const [y, m, day] = String(iso).split('-').map(Number);
    const dt = new Date(y, m - 1, day, 12, 0, 0);
    return buildWellbeing(app.me, app.me.advanced, computeTodayIljin(dt), dt);
  },
  calendarData: () => app.calendar,
  calendarDay: () => app.calendarDay,
  /* v17.1.0 검증용 — 날짜(YYYY-MM-DD) 하나의 하루치(점수·등급·한 줄) */
  dayInfo: (iso) => {
    if (!app.me || !iso) return null;
    const [y, m, dd] = String(iso).split('-').map(Number);
    return dayOf(app.me, new Date(y, m - 1, dd));
  },
  pages: () => Array.from(document.querySelectorAll('.page')).map((p) => ({
    no: p.dataset.idx,
    active: p.classList.contains('is-active'),
    label: p.dataset.label || '',
    head: p.querySelector('.p-h')?.textContent || '',
    desc: p.querySelector('.p-d')?.textContent || '',
  })),
  /* 벤토 검증용 — 지금 화면의 카드와 열린 상세 */
  bento: () => {
    const root = document.querySelector('[data-bento-page]');
    if (!root) return null;
    return {
      tab: root.dataset.bentoPage,
      open: root.dataset.open || '',
      scroll: { top: root.scrollTop, height: root.scrollHeight, client: root.clientHeight },
      cards: Array.from(root.querySelectorAll('.bn-card')).map((c) => ({
        key: c.dataset.bento || '',
        label: c.querySelector('.bn-k')?.textContent || '',
        text: c.textContent.replace(/\s+/g, ' ').trim(),
        open: c.classList.contains('is-open'),
        area: c.getAttribute('style')?.match(/grid-area:([\w-]+)/)?.[1] || '',
        radius: getComputedStyle(c).borderTopLeftRadius,
        bg: getComputedStyle(c).backgroundColor,
      })),
    };
  },
  feedTab: () => app.tab,
  bestPartner: () => app.bestPartner,
  goto: (t) => go(t),
  openPerson: (id) => { navigate('chemi', id); },
  shareFor: (id) => { sheetSaveCover(id); return app.shareDataUrl; },
  sharePreview: (kind) => { sheetLongShare(kind); return app.longDataUrl[kind] || null; },
  longFile: (kind) => longFileName(LONG_KINDS.includes(kind) ? kind : 'chemi'),
  /* v14.1 검증용 — `다른 주제 ↻`가 도는 주제 풀 그대로 */
  topics: () => paperTopics(app),
  /* v12.5 롱 이미지 검증용 — 저장 버튼이 만드는 바로 그 캔버스
     v14.1: 탭마다 따로 — longToday(오늘) · longMe(내사주) · longTodayChemi(오늘케미) · longChemi(케미궁합) */
  longToday: () => {
    const c = buildTodayLongCanvas();
    return c ? { url: c.toDataURL('image/png'), w: c.width, h: c.height } : null;
  },
  longMe: () => {
    const c = buildSelfCardCanvas();
    return c ? { url: c.toDataURL('image/png'), w: c.width, h: c.height } : null;
  },
  longTodayChemi: (id) => {
    const person = id ? app.people.find((p) => p.id === id) : null;
    const pair = person && app.me ? analyzePair(app.me, person, app.today) : app.pair;
    const c = buildTodayChemiCanvas(pair);
    return c ? { url: c.toDataURL('image/png'), w: c.width, h: c.height } : null;
  },
  longChemi: (id) => {
    const person = id ? app.people.find((p) => p.id === id) : null;
    const pair = person && app.me ? analyzePair(app.me, person, app.today) : app.pair;
    const c = buildChemiPosterCanvas(pair);
    return c ? { url: c.toDataURL('image/png'), w: c.width, h: c.height } : null;
  },
  /* v12.5.1 검증용 — 롱 이미지에 넘기는 값 묶음 그대로 */
  longMeData: () => selfLongData(app),
  longChemiData: (id) => {
    const person = id ? app.people.find((p) => p.id === id) : null;
    const prev = app.pair;
    if (person && app.me) app.pair = analyzePair(app.me, person, app.today);
    try {
      return chemiLongData(app);
    } finally {
      app.pair = prev;
    }
  },
  relate: (id, relation) => {
    const p = app.state.people.find((x) => x.id === id);
    if (!p) return null;
    p.relation = relation;
    app.ui.pairModeRel = null;
    resetPairCaches();
    save();
    render();
    return p.relation;
  },
  /* 검증용 — 음력 입력이 양력으로 어떻게 바뀌는지 */
  solarOf: (p) => solarOf(p),
  lunarNote: (p) => lunarNote(p),
  openEditMeTime: () => { sheetEditMe({ focusTime: true }); },
  /* v14.2.7 검증용 — 오늘 처음 본 조합 집합(new_combo_view) · KST 날짜 키 */
  comboSeen: () => readComboSet(kstDateKey()),
  kstToday: () => kstDateKey(),
  /* v14.2.6·v14.2.7 검증용 — 카톡 카드에 실리는 값 그대로 · Kakao SDK 상태 */
  shareCard: (kind) => shareCardContent(kind),
  kakao: () => {
    let initialized = false;
    try { initialized = Boolean(window.Kakao && window.Kakao.isInitialized()); } catch (e) { initialized = false; }
    return { loaded: Boolean(window.Kakao), initialized };
  },
  version: '18.6.0',
  /* v15 검증용 — 3탭(나·오늘·케미) 상태 */
  v15: () => ({
    tab: app.tab,
    seg: app.ui.chemiSeg,
    onboarding: Boolean(document.querySelector('.v15-onboard')),
    hasPair: Boolean(app.pair),
    tabs: Array.from(document.querySelectorAll('.v15-tabbar button')).map((b) => ({ k: b.dataset.tab, on: b.classList.contains('on'), label: (b.textContent || '').trim() })),
    scroll: (() => {
      const el = document.getElementById('v15-scroll');
      return el ? { top: el.scrollTop, h: el.scrollHeight, client: el.clientHeight } : null;
    })(),
  }),
  setSeg: (s) => { app.ui.chemiSeg = s === 'base' ? 'base' : 'today'; render(); return app.ui.chemiSeg; },
  openPairSheet: () => { openSheet(sheetPairManagerHtml(app)); return true; },
  /* v12 종이 지면 검증용 — 지금 화면의 장·반원 큐브 네비·탭 */
  paper: () => {
    const sc = document.querySelector('.pt-sc.on') || document.querySelector('.pt-sc');
    const arc = document.getElementById('pt-arcbar');
    const cap = document.getElementById('pt-arccap');
    return {
      tab: app.tab,
      homePanel: app.ui.homePanel,
      arcOn: Boolean(arc && arc.classList.contains('on')),
      remain: (cap || {}).textContent || '',
      capsule: cap ? {
        text: (cap.textContent || '').trim(),
        last: cap.classList.contains('is-last'),
        aria: cap.getAttribute('aria-label') || '',
      } : null,
      cubes: Array.from(document.querySelectorAll('#pt-cubedeck .pt-cube')).map((b) => ({
        page: Number(b.dataset.page) || 0,
        label: (b.textContent || '').trim(),
        act: b.dataset.act || '',
        on: b.classList.contains('is-on'),
        far: b.classList.contains('is-far'),
        transform: b.style.transform || '',
        opacity: b.style.opacity || '',
        aria: b.getAttribute('aria-label') || '',
      })),
      page: sc ? paperPageIndex(app) : 0,
      pages: sc ? Array.from(sc.querySelectorAll('.pt-pg')).map((pg) => ({
        no: Number(pg.dataset.page) || 0,
        label: pg.dataset.label || '',
        cube: pg.dataset.cube || '',
        hasShare: Boolean(pg.querySelector('.pt-share')),
        h: pg.clientHeight,
        scrollH: pg.scrollHeight,
        over: pg.scrollHeight > pg.clientHeight + 1,
        top: Math.round(pg.getBoundingClientRect().top),
      })) : [],
      tabs: Array.from(document.querySelectorAll('#pt-tabbar button')).map((b) => ({ k: b.dataset.tab, on: b.classList.contains('on') })),
      tiles: [],
    };
  },
  paperScroll: (n, smooth) => { scrollPaperTo(n, Boolean(smooth)); return true; },
  pageIndex: () => paperPageIndex(app),
  homePanel: () => app.ui.homePanel,
  setHomePanel: (next) => { setHomePanel(next); return app.ui.homePanel; },
  draft: () => ({ me: app.ui.draft, partner: app.ui.draftPartner }),
  pairOpen: () => app.ui.pairOpen,
  route: () => ({ hash: location.hash, tab: app.tab, pairOpen: app.ui.pairOpen }),
  navigate: (tab, id) => navigate(tab, id),
  openPrescription: () => { openSheet(prescriptionSheetHtml(app)); return true; },
  sheetOpen: () => Boolean(document.querySelector('#sheet-root .sheet-wrap.on')),
};
