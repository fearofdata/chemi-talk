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
  renderOnboarding, renderChemi, renderMe, renderGroup, renderInvite, renderToday,
  renderCalendar, ICONS, tenGodPanelHtml,
} from './ui/views.js';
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
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0c10' : '#f5f2eb');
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
    accOpen: false,
    selectMode: false,
    selected: [],
    groupIds: [],
    pillar: 'day',
    theme: loadTheme(),
    month: null,
    selectedDate: null,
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
  const key = `${p.birth}|${p.time || ''}|${p.gender || 'F'}`;
  let base = sajuCache.get(key);
  if (!base) {
    const saju = computeSaju({ birth: p.birth, time: p.time, gender: p.gender });
    const advanced = computeAdvanced({ birth: p.birth, time: p.time, gender: p.gender });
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

  const lp = app.state.lastPair;
  if (app.me && lp?.bId) {
    const aRaw = lp.aId === 'me' ? app.me : app.people.find((p) => p.id === lp.aId);
    const bRaw = app.people.find((p) => p.id === lp.bId);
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

function currentView() {
  if (!app.me) return app.invite ? renderInvite(app) : renderOnboarding(app);
  if (app.invite) return renderInvite(app);
  if (app.tab === 'group') return renderGroup(app);
  if (app.tab === 'me') return renderMe(app);
  if (app.tab === 'calendar') return renderCalendar(app);
  if (app.tab === 'today') return renderToday(app);
  return renderChemi(app);
}

function render() {
  derive();
  const root = document.getElementById('app');
  root.innerHTML = currentView();
  if (app.tab !== 'group') window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

/* ---------------- 폼 값 읽기 ---------------- */
function readPerson(prefix) {
  const name = (document.getElementById(`${prefix}-name`)?.value || '').trim();
  const birth = document.getElementById(`${prefix}-birth`)?.value || '';
  const timeEl = document.getElementById(`${prefix}-time`);
  const time = timeEl && !timeEl.disabled ? timeEl.value : '';
  const gender = document.getElementById(`${prefix}-gender`)?.value || 'F';
  return { name, birth, time, gender };
}

function validatePerson(p, { needName = true } = {}) {
  if (needName && !p.name) return '이름(별명)을 넣어줘';
  if (!p.birth) return '생년월일을 넣어줘';
  const y = Number(p.birth.slice(0, 4));
  if (!(y >= 1900 && y <= 2099)) return '생년월일을 다시 확인해줘 (1900~2099년)';
  return null;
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
    <div class="field">
      <div class="label">이름 / 별명</div>
      <input class="input" id="${prefix}-name" placeholder="예: 김대리, 엄마, 민지" value="${d.esc(p.name || '')}" maxlength="16"/>
    </div>
    <div class="field">
      <div class="label">생년월일 <span class="opt">이거 하나로 사주가 나옴</span></div>
      <input class="input" type="date" id="${prefix}-birth" value="${p.birth || ''}" min="1900-01-01" max="2026-12-31"/>
    </div>
    <div class="field">
      <div class="label">출생시간 <span class="opt">모르면 비워도 됨</span></div>
      <div class="row">
        <input class="input" type="time" id="${prefix}-time" value="${p.time || ''}"/>
        <button type="button" class="btn ghost" style="flex:0 0 96px;height:46px" data-act="time-none" data-target="${prefix}">시간 모름</button>
      </div>
    </div>
    <div class="field">
      <div class="label">성별</div>
      <div class="seg" data-seg="${prefix}">
        <button type="button" data-act="gender" data-target="${prefix}" data-value="F" class="${(p.gender || 'F') === 'F' ? 'on' : ''}">여성</button>
        <button type="button" data-act="gender" data-target="${prefix}" data-value="M" class="${(p.gender || 'F') === 'M' ? 'on' : ''}">남성</button>
      </div>
      <input type="hidden" id="${prefix}-gender" value="${p.gender || 'F'}"/>
    </div>`;
}

function sheetAddPerson() {
  const invite = inviteLinkForMe();
  openSheet(`
    <h2>상대 추가</h2>
    <p class="sub">생일만 넣어도 돼요. 시간은 몰라도 됩니다.</p>
    <form id="form-add-person" autocomplete="off">
      ${personFormHtml('np')}
      <button type="submit" class="btn primary mt16">저장하고 케미 보기</button>
    </form>
    <div class="divider"></div>
    <p class="small muted" style="margin:0 0 10px">상대 생일을 모르면? 내 초대 링크를 보내면 상대가 직접 넣어요.</p>
    <button class="btn ghost" data-act="copy-invite" data-url="${d.esc(invite)}">${ICONS.copy} 초대 링크 복사</button>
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

function sheetEditMe() {
  const me = app.state.me || {};
  openSheet(`
    <h2>내 정보 수정</h2>
    <p class="sub">바꾸면 오늘 운세부터 케미까지 다시 계산돼요.</p>
    <form id="form-edit-me" autocomplete="off">
      ${personFormHtml('em', { name: me.name || '나', ...me })}
      <button type="submit" class="btn primary mt16">저장</button>
    </form>
  `);
}

function sheetInvite(url, title = '케미 초대장') {
  openSheet(`
    <h2>${title}</h2>
    <p class="sub">상대가 링크를 열면 생일만 넣고 바로 케미를 봐요.</p>
    <div class="link-box" style="margin-top:10px"><span>${d.esc(url)}</span></div>
    <button class="btn primary mt16" data-act="copy-url" data-url="${d.esc(url)}">${ICONS.copy} 링크 복사</button>
    <p class="foot-note">링크에는 내가 넣은 이름·생일·출생시간·성별만 담겨요. 계정 정보는 없어요.</p>
  `);
}

function sheetShare() {
  const pair = app.pair;
  if (!pair) return;
  const sit = app.ui.situation;
  const talk = talkOf(pair, sit);
  openSheet(`
    <h2>케미 카드</h2>
    <p class="sub">카톡·인스타에 그대로 올리는 4:5 이미지로 저장돼요</p>
    <form id="form-share" style="position:relative;margin:0">
      <canvas id="share-canvas" class="share-preview" style="position:relative"></canvas>
      <div class="row">
        <button type="button" class="btn ghost" data-act="close-sheet" style="flex:0 0 96px">닫기</button>
        <button type="submit" class="btn primary">${ICONS.share} 이미지 저장</button>
      </div>
    </form>
    <p class="foot-note">단톡방에 올리면 되는 1장이에요. 지금 고른 상황(${SITUATIONS.find((s) => s.key === sit)?.label})의 한마디가 함께 들어가요.</p>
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
        <button type="button" class="btn ghost" data-act="close-sheet" style="flex:0 0 96px">닫기</button>
        <button type="submit" class="btn primary">${ICONS.share} 이미지 저장</button>
      </div>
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
    caption: '내 사주 전체 결과는 오늘의 사주에서',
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
        <button type="button" class="btn ghost" data-act="close-sheet" style="flex:0 0 96px">닫기</button>
        <button type="submit" class="btn primary">${ICONS.share} 이미지 저장</button>
      </div>
    </form>
    <p class="foot-note">오늘 하루 지나면 다시 만들어야 하는 카드예요. 지금 저장해두면 됩니다.</p>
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
  if (tab !== 'group') app.ui.groupIds = [];
  render();
}

function toggleTheme() {
  app.ui.theme = app.ui.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(THEME_KEY, app.ui.theme); } catch (e) { /* noop */ }
  applyTheme(app.ui.theme);
  render();
}

function startFromOnboarding() {
  const me = readPerson('me');
  const errMe = validatePerson({ ...me, name: me.name || '나' });
  if (errMe) { d.toast(errMe); return; }

  app.state.me = { name: me.name || '나', birth: me.birth, time: me.time, gender: me.gender };
  save();
  app.ui.situation = 'usual';
  d.toast(`${app.state.me.name} 저장됨 — 오늘 운세부터 볼게요`);
  go('today');
}

async function copyUrl(url) {
  await d.copyText(url);
  d.toast('링크 복사됨');
}

function inviteLinkForMe() {
  const me = app.state.me || {};
  return d.inviteUrl({ n: me.name || '나', b: me.birth, t: me.time || '', g: me.gender || 'F' });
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

  if (act === 'tab') { go(el.dataset.tab); return; }
  if (act === 'theme') { toggleTheme(); return; }
  if (act === 'back') { go('chemi'); return; }

  if (act === 'gender') {
    const target = el.dataset.target;
    document.getElementById(`${target}-gender`).value = el.dataset.value;
    el.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === el));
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
  if (act === 'jump-month') {
    const m = Number(el.dataset.month);
    app.ui.month = { y: (app.ui.month?.y ?? app.todayDate.getFullYear()), m };
    const first = new Date(app.ui.month.y, m - 1, 1);
    app.ui.selectedDate = isoOf(first);
    render();
    return;
  }
  if (act === 'day') {
    app.ui.selectedDate = el.dataset.date;
    document.querySelectorAll('.dcell.sel').forEach((n) => n.classList.remove('sel'));
    el.classList.add('sel');
    render();
    return;
  }

  if (act === 'open-person') {
    app.state.lastPair = { aId: 'me', bId: el.dataset.id };
    save();
    go('chemi');
    return;
  }

  if (act === 'toggle-select') {
    app.ui.selectMode = !app.ui.selectMode;
    app.ui.selected = [];
    render();
    return;
  }

  if (act === 'select') {
    const id = el.dataset.id;
    const i = app.ui.selected.indexOf(id);
    if (i >= 0) app.ui.selected.splice(i, 1);
    else app.ui.selected.push(id);
    document.querySelectorAll('.person').forEach((row) => {
      const on = app.ui.selected.includes(row.dataset.id);
      row.classList.toggle('sel', on);
      const chk = row.querySelector('.check');
      if (chk) { chk.classList.toggle('on', on); chk.innerHTML = on ? ICONS.check : ''; }
    });
    const hint = document.querySelector('[data-people] .section-title .hint');
    if (hint) hint.textContent = `두 명이면 둘 사이, 세 명 이상이면 모임 · ${app.ui.selected.length}명 선택`;
    const b1 = document.querySelector('[data-act="open-pair"]');
    const b2 = document.querySelector('[data-act="open-group"]');
    if (b1) b1.disabled = app.ui.selected.length !== 2;
    if (b2) {
      b2.disabled = app.ui.selected.length < 3;
      b2.textContent = app.ui.selected.length >= 3 ? `모임 케미 (${app.ui.selected.length + 1}명)` : '모임 케미';
    }
    return;
  }

  if (act === 'open-pair') {
    const [first, second] = app.ui.selected;
    app.state.lastPair = { aId: first, bId: second };
    app.ui.selectMode = false;
    save();
    go('chemi');
    return;
  }

  if (act === 'open-group') {
    app.ui.groupIds = [...app.ui.selected];
    app.ui.selectMode = false;
    go('group');
    return;
  }

  if (act === 'situation') {
    app.ui.situation = el.dataset.key;
    render();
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
    const box = el.querySelector('.hbox');
    if (box) box.innerHTML = on ? ICONS.check : '';
    const wrap = el.closest('[data-hub-checklist], [data-hub-item]');
    const count = wrap?.querySelector('[data-check-count]');
    if (count) {
      const total = wrap.querySelectorAll('[data-act="check-item"]').length;
      const now = wrap.querySelectorAll('[data-act="check-item"].on').length;
      count.textContent = `${now}/${total}`;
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
      render();
      d.toast('초기화했어요');
    }
    return;
  }

  if (act === 'invite-save') {
    if (!app.state.me && app.inviteSaved?.me) app.state.me = app.inviteSaved.me;
    const inv = app.invite;
    if (inv && !app.state.people.some((p) => p.birth === inv.b && p.name === inv.n)) {
      const person = { id: uid(), name: inv.n, birth: inv.b, time: inv.t || '', gender: inv.g || 'F', preset: null };
      app.state.people.push(person);
      app.state.lastPair = { aId: 'me', bId: person.id };
    }
    save();
    app.invite = null;
    app.inviteSaved = null;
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

  if (form.id === 'form-start') { startFromOnboarding(); return; }

  if (form.id === 'form-add-person') {
    const p = readPerson('np');
    const err = validatePerson(p);
    if (err) { d.toast(err); return; }
    const person = { id: uid(), ...p, preset: null };
    app.state.people.push(person);
    app.state.lastPair = { aId: 'me', bId: person.id };
    save();
    closeSheet();
    go('chemi');
    d.toast(`${p.name} 추가됨`);
    return;
  }

  if (form.id === 'form-edit-person') {
    const id = form.dataset.id;
    const p = readPerson('ep');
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
    const err = validatePerson({ ...p, name: p.name || '나' });
    if (err) { d.toast(err); return; }
    app.state.me = { name: p.name || '나', birth: p.birth, time: p.time, gender: p.gender };
    save();
    closeSheet();
    render();
    d.toast('수정했어요');
    return;
  }

  if (form.id === 'form-share') {
    const canvas = document.getElementById('share-canvas');
    await downloadCanvas(canvas, `chemi_${app.pair?.a.name}_${app.pair?.b.name}.png`);
    d.toast('이미지 저장 완료');
    return;
  }

  if (form.id === 'form-share-today') {
    const canvas = document.getElementById('today-share-canvas');
    await downloadCanvas(canvas, `today_${app.state.me?.name || 'me'}.png`);
    d.toast('이미지 저장 완료');
    return;
  }

  if (form.id === 'form-share-self') {
    const canvas = document.getElementById('self-share-canvas');
    await downloadCanvas(canvas, `saju_${app.state.me?.name || 'me'}.png`);
    d.toast('이미지 저장 완료');
    return;
  }

  if (form.id === 'form-invite') {
    const p = readPerson('iv');
    const err = validatePerson({ ...p, name: p.name || '나' });
    if (err) { d.toast(err); return; }
    const inv = app.invite;
    const inviter = decorate({ id: 'inviter', name: inv.n, birth: inv.b, time: inv.t || '', gender: inv.g || 'F' });
    const invitee = decorate({ id: 'invitee', name: p.name || '나', birth: p.birth, time: p.time, gender: p.gender });
    app.invitePair = { pair: analyzePair(inviter, invitee, app.today) };
    app.inviteSaved = { me: { name: p.name || '나', birth: p.birth, time: p.time, gender: p.gender } };
    render();
    return;
  }
});

/* 초기 실행 */
(function boot() {
  applyTheme(app.ui.theme);
  const inv = d.readInvite();
  if (inv && inv.b) {
    app.invite = inv;
    app.inviteSnapshot = inv;
    app.tab = 'invite';
  } else {
    derive();
    app.tab = app.me ? 'today' : 'chemi';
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
  bestPartner: () => app.bestPartner,
  goto: (t) => go(t),
  version: '4.0.0',
};
