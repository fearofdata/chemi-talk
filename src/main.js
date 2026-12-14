import { computeSaju, computeTodayIljin, computeFlow } from './core/saju.js';
import { computeAdvanced } from './core/sajuEngine.js';
import { analyzePair, dailyMatches, analyzeGroup, bestPartner, talkOf } from './core/scoring.js';
import { buildSelfReport } from './core/selfReport.js';
import { buildSajuDetail } from './core/sajuDetail.js';
import { buildToday } from './core/todayFortune.js';
import { buildTodayHub } from './core/todayHub.js';
import { buildWellbeing } from './core/wellbeing.js';
import { buildMonth, buildYearChips, dayOf } from './core/calendarMonth.js';
import {
  renderOnboarding, renderChemi, renderMe, renderToday, renderCalendar,
  renderInvite, yearSheetHtml, tenGodPanelHtml, birthField, timeField, renderLanding,
} from './ui/views.js';
import { parseBirth, formatBirthTyping, parseTime } from './core/parseInput.js';
import { loadLunar, bridge, solarOf, lunarError, lunarNote, needsLunarBridge } from './core/lunar.js';
import { sampleByKey } from './content/samples.js';
import { drawShareCard, drawSelfCard, drawTodayCard, downloadCanvas } from './ui/share.js';
import { SITUATIONS } from './content/archetype.js';
import * as d from './ui/dom.js';

const KEY = 'chemitalk.v1';
const CHECK_KEY = 'chemitalk.checks.v1';
const THEME_KEY = 'chemitalk.theme';
const EMPTY = { me: null, people: [], lastPair: null };

function isoOf(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

/* 오늘 해치울 것 체크 상태 — 날짜가 바뀌면 자동으로 새로 시작 */
function loadChecks() {
  try {
    const saved = JSON.parse(localStorage.getItem(CHECK_KEY));
    if (saved && saved.date === isoOf(new Date()) && saved.done) return saved.done;
  } catch (e) { /* noop */ }
  return {};
}

function saveChecks(done) {
  try {
    localStorage.setItem(CHECK_KEY, JSON.stringify({ date: isoOf(new Date()), done }));
  } catch (e) { /* noop */ }
}

function loadTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === 'dark' || t === 'light') return t;
  } catch (e) { /* noop */ }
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
    if (!st.lastPair && raw.lastPersonId) st.lastPair = { aId: 'me', bId: raw.lastPersonId };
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
    chapOpen: 'day',
  },
  tab: 'today',
  checks: loadChecks(),
  checkDate: isoOf(new Date()),
  todayDataUrl: null,
  todayDate: new Date(),
  today: computeTodayIljin(new Date()),
  me: null,
  self: null,
  flow: null,
  sajuDetail: null,
  todayFortune: null,
  todayHub: null,
  people: [],
  scores: {},
  pair: null,
  group: null,
  daily: null,
  invite: null,
  invitePair: null,
  shareDataUrl: null,
  selfDataUrl: null,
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
  localStorage.setItem(KEY, JSON.stringify(app.state));
}

function uid() {
  return `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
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
  app.scores = {};
  if (app.me) {
    app.people.forEach((p) => {
      app.scores[p.id] = { score: analyzePair(app.me, p, app.today).todayScore };
    });
    app.daily = dailyMatches(app.me, app.people, app.today);
    app.bestPartner = bestPartner(app.me, app.people);
  } else {
    app.daily = null;
    app.bestPartner = null;
  }
  if (app.checkDate !== isoOf(app.todayDate)) {
    app.checkDate = isoOf(app.todayDate);
    app.checks = loadChecks();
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

  let lp = app.state.lastPair;
  if (!lp && app.me && app.people[0]) {
    lp = { aId: 'me', bId: app.people[0].id };
    app.state.lastPair = lp;
  }
  if (app.me && lp?.bId) {
    const aRaw = lp.aId === 'me' ? app.me : app.people.find((p) => p.id === lp.aId);
    const bRaw = app.people.find((p) => p.id === lp.bId);
    app.pair = aRaw && bRaw ? analyzePair(aRaw, bRaw, app.today) : null;
  } else {
    app.pair = null;
  }
  /* 마지막으로 보던 사람이 지워졌으면 첫 사람으로 */
  if (!app.pair && app.me && app.people[0]) {
    app.state.lastPair = { aId: 'me', bId: app.people[0].id };
    app.pair = analyzePair(app.me, app.people[0], app.today);
  }
  if (app.me && app.ui.groupIds.length) {
    const members = app.ui.groupIds.map((id) => app.people.find((p) => p.id === id)).filter(Boolean);
    app.group = members.length >= 2 ? analyzeGroup(app.me, members, app.today) : null;
  } else {
    app.group = null;
  }
}

function currentView() {
  if (app.invite) return renderInvite(app);
  if (!app.me) {
    if (app.tab === 'home') return renderLanding(app);
    return renderOnboarding(app);
  }
  if (app.tab === 'home') return renderLanding(app);
  if (app.tab === 'onboard') return renderOnboarding(app);
  if (app.tab === 'me') return renderMe(app);
  if (app.tab === 'calendar') return renderCalendar(app);
  if (app.tab === 'chemi') return renderChemi(app);
  return renderToday(app);
}

/* ---------------- 풀스크린 피드 모션 ---------------- */
const pad2 = (n) => String(n).padStart(2, '0');
let feedObserver = null;

function setIndicator(n, total) {
  const ind = document.getElementById('page-ind');
  if (ind) ind.textContent = `${pad2(n)} / ${pad2(total)}`;
}

/* 검은 지면이 올라오면 상단 제호도 같이 반전한다 */
function syncTopbar(page) {
  const on = Boolean(page && page.classList.contains('invert'));
  const bar = document.querySelector('.topbar');
  if (bar) bar.classList.toggle('invert', on);
  const tabs = document.querySelector('.tabbar');
  if (tabs) tabs.classList.toggle('invert', on);
}

/* 리치 지면 본문 — 더 읽을 게 남았을 때만 지면 아래에 얇은 빨간 선 */
function markRichBody(box) {
  box.classList.toggle('has-more', box.scrollHeight - box.scrollTop - box.clientHeight > 4);
}

function mountRichBodies() {
  document.querySelectorAll('.rbody').forEach((box) => {
    markRichBody(box);
    if (box.dataset.bound === '1') return;
    box.dataset.bound = '1';
    box.addEventListener('scroll', () => markRichBody(box), { passive: true });
  });
}

function parallax(feed, pages) {
  const h = feed.clientHeight || 1;
  pages.forEach((p) => {
    const inner = p.querySelector('.visual-inner');
    if (!inner) return;
    const r = p.getBoundingClientRect();
    const progress = (r.top + r.height / 2 - h / 2) / h;
    const amp = (inner.parentElement?.clientHeight || 0) * 0.12;
    inner.style.transform = `translate3d(0, ${(-progress * amp).toFixed(1)}px, 0)`;
  });
}

function mountFeed() {
  const feed = document.querySelector('.feed');
  if (!feed) return;
  const pages = Array.from(feed.querySelectorAll('.page'));
  if (!pages.length) return;
  pages[0].classList.add('is-active');
  setIndicator(1, pages.length);
  syncTopbar(pages[0]);
  mountRichBodies();

  const reduce = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  if (feedObserver) feedObserver.disconnect();
  if ('IntersectionObserver' in window) {
    feedObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting || e.intersectionRatio < 0.6) return;
        pages.forEach((p) => p.classList.toggle('is-active', p === e.target));
        setIndicator(Number(e.target.dataset.idx) || 1, pages.length);
        syncTopbar(e.target);
      });
    }, { root: feed, threshold: [0.6] });
    pages.forEach((p) => feedObserver.observe(p));
  }

  if (!reduce) {
    let ticking = false;
    feed.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        parallax(feed, pages);
      });
    }, { passive: true });
    parallax(feed, pages);
  }
}

function render(opts = {}) {
  derive();
  const root = document.getElementById('app');
  const prev = root.querySelector('.feed');
  const keep = opts.keep === true && prev;
  const active = keep ? prev.querySelector('.page.is-active') : null;
  const keepIdx = active ? Number(active.dataset.idx) : 0;

  root.innerHTML = currentView();
  mountFeed();

  const next = root.querySelector('.feed');
  if (next) {
    const target = keep && keepIdx ? next.querySelector(`[data-idx="${keepIdx}"]`) : null;
    next.scrollTop = target ? target.offsetTop : 0;
  }
  window.scrollTo(0, 0);
}

/* ---------------- 폼 값 읽기 ---------------- */
function readPerson(prefix) {
  const name = (document.getElementById(`${prefix}-name`)?.value || '').trim();
  const birthRaw = document.getElementById(`${prefix}-birth`)?.value || '';
  const timeEl = document.getElementById(`${prefix}-time`);
  const timeRaw = timeEl && !timeEl.disabled ? timeEl.value : '';
  const ampm = document.getElementById(`${prefix}-ampm`)?.value === 'PM' ? 'PM' : 'AM';
  const gender = document.getElementById(`${prefix}-gender`)?.value || 'F';
  const relation = document.getElementById(`${prefix}-relation`)?.value || '친구';
  const cal = document.getElementById(`${prefix}-cal`)?.value === 'lunar' ? 'lunar' : 'solar';
  const leap = cal === 'lunar' && document.getElementById(`${prefix}-leap`)?.value === '1';
  return {
    name,
    birth: parseBirth(birthRaw),
    birthRaw,
    time: parseTime(timeRaw, ampm),
    timeRaw,
    gender,
    relation,
    cal,
    leap,
  };
}

function validatePerson(p, { needName = true } = {}) {
  if (needName && !p.name) return '이름(별명)을 넣어주세요';
  if (!p.birth) {
    if (p.birthRaw) return '생년월일을 다시 확인해 주세요 (예: 19920514)';
    return '생년월일을 넣어주세요';
  }
  const y = Number(p.birth.slice(0, 4));
  if (!(y >= 1900 && y <= 2099)) return '생년월일을 다시 확인해 주세요 (1900~2099년)';
  if (p.timeRaw && !p.time) return '시간을 다시 확인해 주세요 (예: 0930 또는 09:30)';
  if (p.cal === 'lunar') {
    const err = lunarError(p);
    if (err) return err;
  }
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

/* 폼 안의 양력 환산 안내를 갱신 */
function updateBirthNote(prefix) {
  const noteEl = document.getElementById(`${prefix}-cal-note`);
  if (!noteEl) return;
  const p = {
    birth: parseBirth(document.getElementById(`${prefix}-birth`)?.value || ''),
    cal: document.getElementById(`${prefix}-cal`)?.value === 'lunar' ? 'lunar' : 'solar',
    leap: document.getElementById(`${prefix}-leap`)?.value === '1',
  };
  const txt = p.cal === 'lunar' ? lunarNote(p) : '';
  noteEl.textContent = txt;
  noteEl.classList.toggle('hidden', !txt);
}

function setCalendar(prefix, cal, leap) {
  const calEl = document.getElementById(`${prefix}-cal`);
  if (calEl) calEl.value = cal;
  const leapEl = document.getElementById(`${prefix}-leap`);
  if (leapEl) leapEl.value = leap ? '1' : '0';
  const seg = document.querySelector(`[data-seg="${prefix}-cal"]`);
  if (seg) seg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.value === cal));
  const leapSeg = document.querySelector(`[data-leap-seg="${prefix}"]`);
  if (leapSeg) {
    leapSeg.hidden = cal !== 'lunar';
    leapSeg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', (b.dataset.value === '1') === Boolean(leap)));
  }
  const label = document.querySelector(`[data-birth-field="${prefix}"] [data-cal-label]`);
  if (label) label.textContent = cal === 'lunar' ? '음력 생년월일' : '생년월일';
  updateBirthNote(prefix);
}

/* ---------------- 시트 ---------------- */
function openSheet(html) {
  const root = document.getElementById('sheet-root');
  root.innerHTML = `<div class="sheet-wrap on"><div class="sheet-back" data-act="close-sheet"></div><div class="sheet"><div class="sheet-grip"></div>${html}</div></div>`;
  document.body.style.overflow = 'hidden';
}

function closeSheet() {
  document.getElementById('sheet-root').innerHTML = '';
  document.body.style.overflow = '';
}

function personFormHtml(prefix, p = {}) {
  return `
    <div class="field" data-input-field>
      <div class="label">이름 / 별명</div>
      <div class="inputwrap">
        <input class="input" id="${prefix}-name" placeholder="예: 김대리, 엄마, 민지" value="${d.esc(p.name || '')}" maxlength="16"/>
        <span class="input-hint">여기에 입력</span>
      </div>
    </div>
    ${birthField(prefix, p)}
    <div class="field">${timeField(prefix, p.time || '')}</div>
    <div class="field">
      <div class="label">성별</div>
      <div class="seg" data-seg="${prefix}">
        <button type="button" data-act="gender" data-target="${prefix}" data-value="F" class="${(p.gender || 'F') === 'F' ? 'on' : ''}">여성</button>
        <button type="button" data-act="gender" data-target="${prefix}" data-value="M" class="${(p.gender || 'F') === 'M' ? 'on' : ''}">남성</button>
      </div>
      <input type="hidden" id="${prefix}-gender" value="${p.gender || 'F'}"/>
    </div>
    <div class="field">
      <div class="label">관계 <span class="opt">카탈로그 분류</span></div>
      <div class="seg" data-rel-seg="${prefix}">
        <button type="button" data-act="relation" data-target="${prefix}" data-value="친구" class="${(p.relation || '친구') === '친구' ? 'on' : ''}">친구</button>
        <button type="button" data-act="relation" data-target="${prefix}" data-value="동료" class="${p.relation === '동료' ? 'on' : ''}">동료</button>
      </div>
      <input type="hidden" id="${prefix}-relation" value="${p.relation || '친구'}"/>
    </div>`;
}

function sheetAddPerson() {
  const invite = inviteLinkForMe();
  openSheet(`
    <h2>상대 추가</h2>
    <p class="sub">생일만 넣어도 돼요. 시간은 몰라도 돼요.</p>
    <form id="form-add-person" autocomplete="off">
      ${personFormHtml('np')}
      <button type="submit" class="btn primary mt16">저장하고 케미 보기</button>
    </form>
    <div class="divider"></div>
    <p class="small muted" style="margin:0 0 10px">상대 생일을 모르면? 내 초대 링크를 보내면 상대가 직접 넣어요.</p>
    <button class="btn ghost" data-act="copy-invite" data-url="${d.esc(invite)}">초대 링크 복사</button>
  `);
}

function sheetEditPerson(person) {
  openSheet(`
    <h2>정보 수정</h2>
    <p class="sub">${d.esc(person.name)}</p>
    <form id="form-edit-person" data-id="${person.id}" autocomplete="off">
      ${personFormHtml('ep', person)}
      <div class="row mt16">
        <button type="button" class="btn ghost" data-act="remove-person" data-id="${person.id}" style="flex:0 0 96px">삭제</button>
        <button type="submit" class="btn primary">저장</button>
      </div>
    </form>
  `);
}

function sheetEditMe(opts = {}) {
  const me = app.state.me || {};
  openSheet(`
    <h2>내 정보 수정</h2>
    <p class="sub">바꾸면 오늘 운세부터 케미까지 다시 계산돼요.</p>
    <form id="form-edit-me" autocomplete="off">
      ${personFormHtml('em', { name: me.name || '나', ...me })}
      <div class="row mt16">
        <button type="button" class="btn ghost" data-act="close-sheet" style="flex:0 0 96px">닫기</button>
        <button type="submit" class="btn primary">저장</button>
      </div>
    </form>
  `);
  /* 출생시간을 넣으러 왔을 때 — 그 칸으로 바로 이동하고 커서를 둔다 */
  if (opts.focusTime) {
    const input = document.getElementById('em-time');
    const toggle = document.querySelector('[data-act="time-none"][data-target="em"]');
    if (input) {
      input.disabled = false;
      input.style.color = '';
      if (toggle) toggle.textContent = '시간 모름';
      setTimeout(() => {
        input.scrollIntoView({ block: 'center', behavior: 'smooth' });
        input.focus({ preventScroll: true });
      }, 120);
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
    <p class="sub">${people.length + 1}명이 모이면 이런 판이에요 · 평균 ${g.avg}점</p>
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

function sheetInvite(url, title = '케미 초대장') {  openSheet(`
    <h2>케미 초대장</h2>
    <p class="sub">상대가 링크를 열면 생일만 넣고 바로 케미를 봐요.</p>
    <div class="link-box" style="margin-top:12px"><span>${d.esc(url)}</span></div>
    <button class="btn primary mt16" data-act="copy-url" data-url="${d.esc(url)}">링크 복사</button>
    <p class="colophon" style="margin-top:14px">링크에는 내가 넣은 이름·생일·출생시간·성별만 담겨요. 계정 정보는 없어요.</p>
  `);
}

function sheetShare() {
  const pair = app.pair;
  if (!pair) return;
  const sit = app.ui.situation;
  const talk = talkOf(pair, sit);
  openSheet(`
    <h2>케미 표지</h2>
    <p class="sub">커버 한 장이 그대로 카톡·인스타에 올라가는 4:5 이미지로 저장돼요</p>
    <form id="form-share" style="position:relative;margin:0">
      <canvas id="share-canvas" class="share-preview" style="position:relative"></canvas>
      <div class="row">
        <button type="button" class="btn ghost" data-act="close-sheet" style="flex:0 0 88px">닫기</button>
        <button type="submit" class="btn primary">표지로 저장</button>
      </div>
      <button type="button" class="btn ghost sm mt8" data-act="open-image" style="width:100%">저장이 안 되면 길게 눌러 저장</button>
    </form>
    <p class="foot-note">지금 고른 상황(${SITUATIONS.find((s) => s.key === sit)?.label})의 한마디가 함께 들어가요.</p>
  `);
  const canvas = document.getElementById('share-canvas');
  drawShareCard(canvas, {
    nameA: pair.a.name,
    nameB: pair.b.name,
    nickname: pair.nickname,
    tag: pair.tag,
    score: pair.score,
    bandLabel: pair.band.label,
    bandLine: pair.band.line,
    fact: pair.factBomb,
    ban: talk.bans[0] || '',
    label: pair.how.badge,
    dateLabel: d.todayLabel(app.todayDate),
  });
  app.shareDataUrl = canvas.toDataURL('image/png');
}

function sheetSelfShare() {
  const sd = app.sajuDetail;
  const r = app.self;
  if (!sd || !r) return;
  openSheet(`
    <h2>내 사주 카드</h2>
    <p class="sub">카톡 프로필·스토리에 그대로 올리는 4:5 이미지로 저장돼요</p>
    <form id="form-share-self" style="position:relative;margin:0">
      <canvas id="self-share-canvas" class="share-preview" style="position:relative"></canvas>
      <div class="row">
        <button type="button" class="btn ghost" data-act="close-sheet" style="flex:0 0 88px">닫기</button>
        <button type="submit" class="btn primary">이미지 저장</button>
      </div>
      <button type="button" class="btn ghost sm mt8" data-act="open-image" style="width:100%">저장이 안 되면 길게 눌러 저장</button>
    </form>
    <p class="foot-note">내 별명·핵심 결·오늘 컨디션까지 한 장에 담았어요.</p>
  `);
  const canvas = document.getElementById('self-share-canvas');
  drawSelfCard(canvas, {
    stage: r.balance.label,
    name: r.name,
    nickname: r.character.nickname,
    tag: r.character.tag,
    fact: r.character.fact,
    reportLabel: '내 사주',
    label: `${sd.geukguk.name} · ${sd.strength.plain}`,
    innate: r.innate,
    cards: [
      { title: '나를 살리는 기운', body: `${sd.yongsin.label} — ${sd.yongsin.how.join(', ')}` },
      { title: '가장 강한 기운', body: sd.strong.text },
      { title: '부족한 기운', body: sd.weak.text },
    ],
    balanceLabel: r.balance.label,
    balanceTip: r.balance.tip,
    modeLabel: sd.hasHour ? '출생시간까지 본 사주' : '생년월일로 본 사주',
    caption: '내 사주 전체 결과는 SAJU-CHEMI에서',
    extra: null,
    dateLabel: d.todayLabel(app.todayDate),
  });
  app.selfDataUrl = canvas.toDataURL('image/png');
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

/* ---------------- 동작 ---------------- */
function go(tab) {
  app.tab = tab;
  app.ui.groupIds = [];
  app.ui.selectMode = false;
  app.ui.selected = [];
  render();
}

function toggleTheme() {
  app.ui.theme = app.ui.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(THEME_KEY, app.ui.theme); } catch (e) { /* noop */ }
  applyTheme(app.ui.theme);
  render({ keep: true });
}

async function startFromOnboarding() {
  const me = readPerson('me');
  if (!(await ensureLunar(me))) return;
  const errMe = validatePerson({ ...me, name: me.name || '나' });
  if (errMe) { d.toast(errMe); return; }

  app.state.me = { name: me.name || '나', birth: me.birth, time: me.time, gender: me.gender, cal: me.cal, leap: me.leap };
  save();
  app.ui.situation = 'usual';
  d.toast(`${app.state.me.name} 저장됨 — 오늘 한 줄부터 볼게요`);
  go('today');
}

/* 커버에서 카톡·인스타로 바로 던지는 2인 케미 한 줄 + 초대 링크 */
async function copyChemiSummary() {
  const pair = app.pair;
  if (!pair) return;
  const text = `${pair.a.name} × ${pair.b.name} 케미 ${pair.score}점 · ${pair.nickname}\n${pair.band.line}\n오늘 케미 ${pair.todayScore}점. 우리 케미 보기: ${inviteLinkForMe()}`;
  const ok = await d.copyText(text);
  d.toast(ok === false ? '복사가 안 됐어요 · 길게 눌러 복사해 주세요' : '케미 요약을 복사했어요', { ms: 2600 });
}

async function copyUrl(url) {
  const ok = await d.copyText(url);
  if (ok === false) {
    d.toast('복사가 안 됐어요 · 링크를 길게 눌러 복사해 주세요', { ms: 3000 });
    return;
  }
  d.toast('링크를 복사했어요 · 붙여넣기로 보내면 돼요');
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
  return d.inviteUrl({ n: me.name || '나', b: me.birth, t: me.time || '', g: me.gender || 'F', c: me.cal || 'solar', l: me.leap ? 1 : 0 });
}

function shiftMonth(delta) {
  const base = app.ui.month || { y: app.todayDate.getFullYear(), m: app.todayDate.getMonth() + 1 };
  const dt = new Date(base.y, base.m - 1 + delta, 1);
  app.ui.month = { y: dt.getFullYear(), m: dt.getMonth() + 1 };
  render();
}

document.addEventListener('click', async (ev) => {
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;

  if (act === 'tab') {
    /* 케미 탭을 다시 누르면 케미 피드에서 목록으로 돌아간다 */
    if (el.dataset.tab === 'chemi') app.ui.pairOpen = false;
    go(el.dataset.tab);
    return;
  }
  if (act === 'home') { app.ui.pairOpen = false; go('home'); return; }
  if (act === 'start') { go(app.me ? 'today' : 'onboard'); return; }
  if (act === 'go-me') { go('me'); return; }
  if (act === 'go-chemi') { go('chemi'); return; }
  if (act === 'close-pair') { app.ui.pairOpen = false; render(); return; }
  if (act === 'theme') { toggleTheme(); return; }
  if (act === 'back') { app.ui.selectMode = false; go('chemi'); return; }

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
    const salList = salGroup ? [...salGroup.core, ...salGroup.secondary] : [];
    const salBlock = salList.length ? `<div class="divider"></div>
      <div class="tgbox">
        <div class="tgbox-t">이 자리의 신살</div>
        ${salList.map((s) => `<div class="tgh">
          <div class="tghk">${s.good ? '도움' : '조심'}</div>
          <div class="tghm"><b>${d.esc(s.name)}</b><span>${d.esc(s.plain || '')}</span></div>
          <p class="tgdesc">${d.esc(s.at || s.desc || '')}</p>
        </div>`).join('')}
      </div>` : '';
    openSheet(`
      <h2>${d.esc(p ? p.label : '자리')} 풀이</h2>
      <p class="sub">${d.esc(p?.stageText || '')}</p>
      ${tenGodPanelHtml(sd, key)}
      ${salBlock}
      <button class="btn ghost mt16" data-act="close-sheet">닫기</button>
    `);
    return;
  }

  if (act === 'ilju-detail') {
    const sd = app.sajuDetail;
    if (!sd) return;
    const day = sd.pillars.find((x) => x.isDay);
    openSheet(`
      <h2>${day ? `${day.stemHanja}${day.branchHanja}` : '일주'}${day ? ` (${d.esc(day.stem)}${d.esc(day.branch)})` : ''} · 네 기둥</h2>
      <p class="sub">${d.esc(sd.geukguk.name)} · ${d.esc(sd.strength.plain)}</p>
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
    return;
  }

  if (act === 'gender') {
    const target = el.dataset.target;
    document.getElementById(`${target}-gender`).value = el.dataset.value;
    el.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === el));
    return;
  }

  if (act === 'cal') {
    const target = el.dataset.target;
    const cal = el.dataset.value === 'lunar' ? 'lunar' : 'solar';
    setCalendar(target, cal, false);
    if (cal === 'lunar') {
      loadLunar().then(() => updateBirthNote(target)).catch(() => {
        d.toast('음력 계산을 불러오지 못했어요 · 연결을 확인해 주세요', { ms: 2800 });
      });
    }
    return;
  }

  if (act === 'leap') {
    const target = el.dataset.target;
    setCalendar(target, 'lunar', el.dataset.value === '1');
    return;
  }

  if (act === 'edit-me-time') { sheetEditMe({ focusTime: true }); return; }

  if (act === 'add-sample') {
    const s = sampleByKey(el.dataset.key);
    if (!s) return;
    const already = app.state.people.find((p) => p.preset === s.key);
    if (already) {
      app.state.lastPair = { aId: 'me', bId: already.id };
      app.ui.pairOpen = true;
      save();
      go('chemi');
      return;
    }
    const relation = s.role && s.role.includes('동료') ? '동료' : '친구';
    const person = { id: uid(), name: s.name, birth: s.birth, time: '', gender: s.gender, relation, cal: 'solar', leap: false, preset: s.key };
    app.state.people.push(person);
    app.state.lastPair = { aId: 'me', bId: person.id };
    app.ui.pairOpen = true;
    save();
    go('chemi');
    d.toast(`${s.name} 예시로 케미를 열었어요 · 정보 수정에서 지울 수 있어요`, { ms: 3000 });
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
    const seg = document.querySelector(`[data-seg="${target}-ampm"]`);
    if (seg) seg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === el));
    const hidden = document.getElementById(`${target}-ampm`);
    if (hidden) hidden.value = el.dataset.value === 'PM' ? 'PM' : 'AM';
    return;
  }

  if (act === 'time-none') {
    const target = el.dataset.target;
    const input = document.getElementById(`${target}-time`);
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
    app.ui.selectedDate = el.dataset.date;
    render({ keep: true });
    return;
  }

  if (act === 'open-person') {
    app.state.lastPair = { aId: 'me', bId: el.dataset.id };
    app.ui.pairOpen = true;
    save();
    go('chemi');
    return;
  }

  if (act === 'open-pair') {
    const [first, second] = app.ui.selected;
    app.state.lastPair = { aId: first, bId: second };
    app.ui.selectMode = false;
    app.ui.pairOpen = true;
    save();
    go('chemi');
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
      app.state.lastPair = { aId: ids[0], bId: ids[1] };
      app.ui.pairOpen = true;
      save();
      go('chemi');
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
    render({ keep: true });
    return;
  }

  if (act === 'copy-chemi') { copyChemiSummary(); return; }

  if (act === 'copy-first') {
    const text = el.dataset.text || '';
    if (!text) return;
    const ok = await d.copyText(text);
    d.toast(ok === false ? '복사가 안 됐어요 · 길게 눌러 복사해 주세요' : '첫 마디를 복사했어요');
    return;
  }

  if (act === 'chapter') {
    const key = el.dataset.key;
    app.ui.chapOpen = app.ui.chapOpen === key ? null : key;
    const list = el.closest('.acc');
    if (!list) return;
    list.querySelectorAll('[data-chap]').forEach((node) => {
      const on = node.dataset.chap === app.ui.chapOpen;
      node.classList.toggle('open', on);
      const head = node.querySelector('.acc-head');
      if (head) head.setAttribute('aria-expanded', on ? 'true' : 'false');
      const pm = node.querySelector('.pm');
      if (pm) pm.textContent = on ? '–' : '+';
      const body = node.querySelector('.acc-body');
      if (body) body.hidden = !on;
    });
    const rich = el.closest('.rbody');
    if (rich) markRichBody(rich);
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

  if (act === 'open-add') { sheetAddPerson(); return; }
  if (act === 'open-self-share') { sheetSelfShare(); return; }
  if (act === 'open-edit-me') { sheetEditMe(); return; }
  if (act === 'open-edit-person') {
    const person = app.people.find((p) => p.id === el.dataset.id);
    if (person) sheetEditPerson(person.raw);
    return;
  }
  if (act === 'open-share') { sheetShare(); return; }
  if (act === 'open-invite') { sheetInvite(inviteLinkForMe()); return; }
  if (act === 'close-sheet') { closeSheet(); return; }
  if (act === 'copy-url') { copyUrl(el.dataset.url); return; }
  if (act === 'copy-invite') { copyUrl(el.dataset.url || inviteLinkForMe()); return; }

  if (act === 'remove-person') {
    const id = el.dataset.id;
    app.state.people = app.state.people.filter((p) => p.id !== id);
    if (app.state.lastPair?.bId === id) {
      app.state.lastPair = app.state.people[0] ? { aId: 'me', bId: app.state.people[0].id } : null;
    }
    save();
    closeSheet();
    d.toast('삭제했어요');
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
      render();
      d.toast('초기화했어요');
    }
    return;
  }

  if (act === 'open-compare') { sheetCompare(app.ui.selected); return; }

  if (act === 'invite-save') {
    if (!app.state.me && app.inviteSaved?.me) app.state.me = app.inviteSaved.me;
    const inv = app.invite;
    if (inv && !app.state.people.some((p) => p.birth === inv.b && p.name === inv.n)) {
      const person = {
        id: uid(), name: inv.n, birth: inv.b, time: inv.t || '', gender: inv.g || 'F', preset: null, relation: '친구',
        cal: inv.c === 'lunar' ? 'lunar' : 'solar', leap: inv.l === 1 || inv.l === true,
      };
      app.state.people.push(person);
      app.state.lastPair = { aId: 'me', bId: person.id };
    }
    save();
    app.invite = null;
    app.inviteSaved = null;
    app.ui.pairOpen = true;
    try { history.replaceState({}, '', location.pathname); } catch (e) { /* noop */ }
    go('chemi');
    return;
  }

  if (act === 'invite-restart') {
    app.invite = app.inviteSnapshot || d.readInvite();
    app.invitePair = null;
    render();
    return;
  }
});

/* 검색(내 사람들) — 포커스를 잃지 않도록 DOM만 필터 */
document.addEventListener('input', (ev) => {
  if (ev.target.id !== 'people-search') return;
  const q = ev.target.value.trim().toLowerCase();
  document.querySelectorAll('.person').forEach((row) => {
    const name = (row.dataset.name || '').toLowerCase();
    row.style.display = !q || name.includes(q) ? '' : 'none';
  });
});

/* 폼 제출 */
document.addEventListener('submit', async (ev) => {
  const form = ev.target;
  ev.preventDefault();

  if (form.id === 'form-start') { await startFromOnboarding(); return; }

  if (form.id === 'form-add-person') {
    const p = readPerson('np');
    if (!(await ensureLunar(p))) return;
    const err = validatePerson(p);
    if (err) { d.toast(err); return; }
    const person = { id: uid(), ...p, preset: null };
    app.state.people.push(person);
    app.state.lastPair = { aId: 'me', bId: person.id };
    app.ui.pairOpen = true;
    save();
    closeSheet();
    go('chemi');
    d.toast(`${p.name} 추가됨`);
    return;
  }

  if (form.id === 'form-edit-person') {
    const id = form.dataset.id;
    const p = readPerson('ep');
    if (!(await ensureLunar(p))) return;
    const err = validatePerson(p);
    if (err) { d.toast(err); return; }
    const idx = app.state.people.findIndex((x) => x.id === id);
    if (idx >= 0) app.state.people[idx] = { ...app.state.people[idx], ...p };
    save();
    closeSheet();
    render();
    d.toast('수정했어요');
    return;
  }

  if (form.id === 'form-edit-me') {
    const p = readPerson('em');
    if (!(await ensureLunar(p))) return;
    const err = validatePerson({ ...p, name: p.name || '나' });
    if (err) { d.toast(err); return; }
    app.state.me = { name: p.name || '나', birth: p.birth, time: p.time, gender: p.gender, cal: p.cal, leap: p.leap };
    save();
    closeSheet();
    render();
    d.toast('수정했어요');
    return;
  }

  if (form.id === 'form-share' || form.id === 'form-share-today' || form.id === 'form-share-self') {
    const canvasId = form.id === 'form-share' ? 'share-canvas' : form.id === 'form-share-today' ? 'today-share-canvas' : 'self-share-canvas';
    const canvas = document.getElementById(canvasId);
    const fname = form.id === 'form-share'
      ? `chemi_${app.pair?.a.name}_${app.pair?.b.name}.png`
      : form.id === 'form-share-today' ? `today_${app.state.me?.name || 'me'}.png` : `saju_${app.state.me?.name || 'me'}.png`;
    await downloadCanvas(canvas, fname);
    d.toast('이미지 저장을 시작했어요 · 안 보이면 아래 버튼으로 길게 눌러 저장해 주세요', { ms: 3200 });
    return;
  }

  if (form.id === 'form-invite') {
    const p = readPerson('iv');
    if (!(await ensureLunar(p))) return;
    const err = validatePerson({ ...p, name: p.name || '나' });
    if (err) { d.toast(err); return; }
    const inv = app.invite;
    const inviter = decorate({
      id: 'inviter', name: inv.n, birth: inv.b, time: inv.t || '', gender: inv.g || 'F',
      cal: inv.c === 'lunar' ? 'lunar' : 'solar', leap: inv.l === 1 || inv.l === true,
    });
    const invitee = decorate({ id: 'invitee', name: p.name || '나', birth: p.birth, time: p.time, gender: p.gender, cal: p.cal, leap: p.leap });
    app.invitePair = { pair: analyzePair(inviter, invitee, app.today) };
    app.inviteSaved = { me: { name: p.name || '나', birth: p.birth, time: p.time, gender: p.gender, cal: p.cal, leap: p.leap } };
    render();
    return;
  }
});

/* 생년월일이 바뀌면 양력 환산 안내를 바로 갱신 */
document.addEventListener('change', (ev) => {
  const id = ev.target.id || '';
  const m = id.match(/^(me|np|ep|em|iv)-birth$/);
  if (!m) return;
  updateBirthNote(m[1]);
});
document.addEventListener('input', (ev) => {
  const id = ev.target.id || '';
  const m = id.match(/^(me|np|ep|em|iv)-birth$/);
  if (!m) return;
  /* 숫자만 받아서 1992.05.14 모양으로 바로 정리한다 */
  const formatted = formatBirthTyping(ev.target.value);
  if (ev.target.value !== formatted) ev.target.value = formatted;
  updateBirthNote(m[1]);
});

/* 초기 실행 — 저장된 음력 생일이 있으면 변환 라이브러리를 먼저 받아둔다 */
(async function boot() {
  applyTheme(app.ui.theme);
  const inv = d.readInvite();
  if (needsLunarBridge({ me: app.state.me, people: app.state.people, invite: inv })) {
    try { await loadLunar(); } catch (e) { /* 아래에서 양력으로 열화 */ }
  }
  if (inv && inv.b) {
    app.invite = inv;
    app.inviteSnapshot = inv;
    app.tab = 'invite';
  } else {
    derive();
    /* 앱을 열면 늘 메인(사주케미) 표지부터 — 여기서 오늘·내 사주·케미로 들어간다 */
    app.tab = 'home';
  }
  if (!app.state.lastPair && app.state.people[0]) app.state.lastPair = { aId: 'me', bId: app.state.people[0].id };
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
  pages: () => Array.from(document.querySelectorAll('.page')).map((p) => ({ no: p.dataset.idx, active: p.classList.contains('is-active'), head: p.querySelector('.hl')?.textContent || '', desc: p.querySelector('.desc')?.textContent || '' })),
  feedTab: () => app.tab,
  bestPartner: () => app.bestPartner,
  goto: (t) => go(t),
  /* 검증용 — 음력 입력이 양력으로 어떻게 바뀌는지 */
  solarOf: (p) => solarOf(p),
  lunarNote: (p) => lunarNote(p),
  openEditMeTime: () => { sheetEditMe({ focusTime: true }); },
  version: '9.0.0',
  pairOpen: () => app.ui.pairOpen,
};
