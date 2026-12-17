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
  /* 장 진행 표시(아치 타일·n/5)가 켜져 있으면 그 위로 띄워 숫자를 가리지 않는다 */
  const arcOn = Boolean(document.querySelector('#pt-arcbar.on'));
  node.classList.toggle('toast-arc', !inSheet && arcOn);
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

/* 앱 버전 — 초대 링크에도 같은 값을 붙여 예전 캐시본이 열리지 않게 한다 */
export const APP_VERSION = '14.0.2';

/* ── 초대 링크 토큰 (v14.0.1) ────────────────────────────────
 * 주소창에 이름·생년월일이 평문으로 읽히지 않게 UTF-8 바이트를 섞어서(xor) Base64URL로 담는다.
 * 진짜 암호는 아니에요(서버 없이 기기끼리 주고받는 링크라 열쇠를 같이 실어야 함).
 * 그래서 ① 평문으로 그대로 보이지 않게, ② 보내기 전 안내를 한 번 거치게 하는 두 가지로 막는다.
 */
const INVITE_TAG = 'ic1.';
const INVITE_KEY = 'chemi-talk/invite/v1';

function xorBytes(bytes, key) {
  const k = new TextEncoder().encode(key);
  const out = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i += 1) out[i] = bytes[i] ^ k[i % k.length];
  return out;
}

function bytesToB64Url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64UrlToBytes(str) {
  const b64 = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
  const bin = atob(b64 + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}

/** 초대 값 → 링크에 실을 토큰 (ic1. + 섞은 바이트) */
export function encodeInvite(payload = {}) {
  const slim = {
    n: payload.n || '',
    b: payload.b || '',
    t: payload.t || '',
    g: payload.g || 'F',
    c: payload.c === 'lunar' ? 'lunar' : 'solar',
    l: payload.l ? 1 : 0,
  };
  const bytes = new TextEncoder().encode(JSON.stringify(slim));
  return INVITE_TAG + bytesToB64Url(xorBytes(bytes, INVITE_KEY));
}

/** 들어온 값을 초대 값으로 다듬는다 — 생일이 없으면 초대장이 아니다 */
function cleanInvite(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const digits = String(raw.b || '').replace(/\D/g, '');
  if (digits.length !== 8) return null;
  const birth = `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`;
  return {
    n: String(raw.n || '').slice(0, 16),
    b: birth,
    t: String(raw.t || '').slice(0, 5),
    g: raw.g === 'M' ? 'M' : raw.g === 'F' ? 'F' : '',
    c: raw.c === 'lunar' ? 'lunar' : 'solar',
    l: raw.l === 1 || raw.l === '1' || raw.l === true ? 1 : 0,
  };
}

/** 토큰 → 초대 값. ic1(새 방식) → 예전 Base64URL JSON → 예전 평문 JSON 순서로 읽는다 */
export function decodeInvite(token) {
  if (!token) return null;
  const str = String(token).trim();
  if (str.startsWith(INVITE_TAG)) {
    try {
      const json = new TextDecoder().decode(xorBytes(b64UrlToBytes(str.slice(INVITE_TAG.length)), INVITE_KEY));
      return cleanInvite(JSON.parse(json));
    } catch (e) { return null; }
  }
  /* 예전 링크(하위 호환) — Base64URL에 담은 JSON */
  const legacy = base64UrlDecode(str);
  const fromLegacy = cleanInvite(legacy);
  if (fromLegacy) return fromLegacy;
  /* 예전 링크(하위 호환) — 주소에 그대로 실린 JSON */
  if (str.startsWith('{')) {
    try { return cleanInvite(JSON.parse(decodeURIComponent(str))); } catch (e) { return null; }
  }
  return null;
}

export function inviteUrl(payload) {
  const base = location.protocol === 'file:' ? location.href.split(/[?#]/)[0] : `${location.origin}${location.pathname}`;
  return `${base}?invite=${encodeInvite(payload)}&v=${APP_VERSION}`;
}

export function hasInviteParam() {
  try {
    if (new URLSearchParams(location.search).has('invite')) return true;
  } catch (e) { /* noop */ }
  return /[?&#]invite=/.test(`${location.search}${location.hash}`);
}

/** 주소에서 초대 값 읽기 — 새 토큰 / 예전 Base64URL / 예전 평문(n·b·t·g 쿼리) 모두 */
export function readInvite() {
  let params = null;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }
  const q = params ? params.get('invite') : null;
  const hash = location.hash.match(/invite=([^&]+)/);
  const token = q || (hash ? decodeURIComponent(hash[1]) : '');
  const fromToken = decodeInvite(token);
  if (fromToken) return fromToken;
  /* 예전 평문 쿼리 — ?invite=1&n=이름&b=1992-05-14 처럼 들어오던 링크 */
  if (params && params.get('b')) {
    const plain = cleanInvite({ n: params.get('n'), b: params.get('b'), t: params.get('t'), g: params.get('g'), c: params.get('c'), l: params.get('l') });
    if (plain) return plain;
  }
  return null;
}
