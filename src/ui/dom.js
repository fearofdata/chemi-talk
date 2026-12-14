/** DOM · 표시 유틸 — 매거진 지면용 텍스트 장치 */
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function birthLabel(p) {
  if (!p?.birth) return '';
  const [y, m, d] = p.birth.split('-');
  const t = p.time ? ` ${p.time}` : '';
  const lunar = p.cal === 'lunar' ? `음력 ${p.leap ? '윤달 ' : ''}` : '';
  return `${lunar}${y}.${m}.${d}${t}`;
}

export function ageLabel(p) {
  if (!p?.birth) return '';
  const [y, m, d] = p.birth.split('-').map(Number);
  const now = new Date();
  let age = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age -= 1;
  return `${age}세`;
}

export function initials(name = '') {
  const s = String(name).trim();
  return Array.from(s)[0] || '·';
}

/* 사진 대신 쓰는 세리프 이니셜 한 글자 */
export function initial(name = '', cls = '') {
  return `<span class="ini ${cls}" aria-hidden="true">${esc(initials(name))}</span>`;
}

const DOW = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const pad2 = (n) => String(n).padStart(2, '0');

/* 2026.12.14 MON — 잡지 날짜 장치 */
export function dateStamp(date = new Date()) {
  return `${date.getFullYear()}.${pad2(date.getMonth() + 1)}.${pad2(date.getDate())} ${DOW[date.getDay()]}`;
}

/* VOL.12 — 호수 */
export function volume(date = new Date()) {
  return `VOL.${pad2(date.getMonth() + 1)}`;
}

export function pageNo(n) {
  return `NO.${pad2(n)}`;
}

let toastTimer = null;
export function toast(msg, opts = {}) {
  let node = $('#toast');
  if (!node) {
    node = document.createElement('div');
    node.id = 'toast';
    node.className = 'toast';
    node.setAttribute('role', 'status');
    node.setAttribute('aria-live', 'polite');
    document.body.appendChild(node);
  }
  /* 시트가 열려 있으면 버튼·안내문에 가리지 않도록 위쪽에 띄운다 */
  const inSheet = Boolean(document.querySelector('#sheet-root .sheet-wrap.on'));
  node.classList.toggle('toast-sheet', inSheet);
  node.textContent = msg;
  node.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('on'), opts.ms || (inSheet ? 2800 : 2200));
  return node;
}

export function todayLabel(date = new Date()) {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${days[date.getDay()]}요일`;
}

export function copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  document.body.removeChild(ta);
  return ok;
}

export function base64UrlEncode(obj) {
  const json = JSON.stringify(obj);
  const b64 = btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function base64UrlDecode(str) {
  try {
    const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
    return JSON.parse(decodeURIComponent(escape(atob(b64 + pad))));
  } catch (e) {
    return null;
  }
}

export function inviteUrl(payload) {
  const base = location.protocol === 'file:' ? location.href.split(/[?#]/)[0] : `${location.origin}${location.pathname}`;
  return `${base}?invite=${base64UrlEncode(payload)}`;
}

export function readInvite() {
  const q = new URLSearchParams(location.search).get('invite');
  if (q) return base64UrlDecode(q);
  const hash = location.hash.match(/invite=([^&]+)/);
  if (hash) return base64UrlDecode(hash[1]);
  return null;
}
