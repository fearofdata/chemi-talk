/** DOM · 표시 유틸 */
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
  return String(name).trim().slice(0, 1) || '?';
}

const AVATAR_COLORS = [
  'linear-gradient(135deg,#8a6a33,#5f4720)',
  'linear-gradient(135deg,#7f6f63,#564a41)',
  'linear-gradient(135deg,#63856f,#43604c)',
  'linear-gradient(135deg,#9c6a60,#6e453e)',
  'linear-gradient(135deg,#767c66,#515644)',
  'linear-gradient(135deg,#82729b,#584b70)',
];
export function avatarStyle(name = '') {
  let h = 0;
  for (let i = 0; i < name.length; i += 1) h = (h * 31 + name.charCodeAt(i)) % 997;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

export function avatar(name, cls = '') {
  return `<div class="avatar ${cls}" style="background:${avatarStyle(name)}">${esc(initials(name))}</div>`;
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
