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
  return `${y}.${m}.${d}${t}`;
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
  'linear-gradient(135deg,#9AA6FF,#7C5CFF)',
  'linear-gradient(135deg,#FFB1B3,#FF5A5E)',
  'linear-gradient(135deg,#7FE0D2,#00C2A8)',
  'linear-gradient(135deg,#FFD08A,#FF9500)',
  'linear-gradient(135deg,#9FD2FF,#3182F6)',
  'linear-gradient(135deg,#D6B8FF,#A855F7)',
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
export function toast(msg) {
  let node = $('#toast');
  if (!node) {
    node = document.createElement('div');
    node.id = 'toast';
    node.className = 'toast';
    document.body.appendChild(node);
  }
  node.textContent = msg;
  node.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => node.classList.remove('on'), 1900);
}

export function todayLabel(date = new Date()) {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${days[date.getDay()]}요일`;
}

export function copyText(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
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
  try { document.execCommand('copy'); } catch (e) { /* noop */ }
  document.body.removeChild(ta);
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
