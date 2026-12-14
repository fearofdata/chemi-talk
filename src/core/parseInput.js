/**
 * 입력값 해석 — 날짜·시간을 네이티브 피커 없이 직접 타이핑해서 넣는다.
 * 화면 입력은 사람이 쓰는 그대로 받고, 앱 안에서는 늘 같은 형식으로 맞춘다.
 *   생년월일: '19920514' · '1992.05.14' · '1992-05-14' → '1992-05-14'
 *   시간:     '오전 0930' · '오후 9:30' · '21:30' → '09:30' · '21:30'
 */

const pad2 = (n) => String(n).padStart(2, '0');

/** '1992-05-14' → '1992.05.14' (화면 표시용) */
export function birthText(birth = '') {
  const digits = String(birth).replace(/\D/g, '');
  if (digits.length !== 8) return '';
  return `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6, 8)}`;
}

/** 타이핑 중 자동 포맷 — 숫자만 남기고 4·6자리에서 점을 찍는다 */
export function formatBirthTyping(raw = '') {
  const digits = String(raw).replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 4) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 4)}.${digits.slice(4)}`;
  return `${digits.slice(0, 4)}.${digits.slice(4, 6)}.${digits.slice(6)}`;
}

/** 입력값 → 'YYYY-MM-DD' (없는 날짜·범위 밖이면 '') */
export function parseBirth(raw = '') {
  const digits = String(raw).replace(/\D/g, '');
  if (digits.length !== 8) return '';
  const y = Number(digits.slice(0, 4));
  const m = Number(digits.slice(4, 6));
  const d = Number(digits.slice(6, 8));
  if (!(y >= 1900 && y <= 2099)) return '';
  if (!(m >= 1 && m <= 12)) return '';
  if (!(d >= 1 && d <= 31)) return '';
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return '';
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

/** '02:00' 처럼 두 자리 시:분으로 */
export function timeText(time = '') {
  return /^\d{2}:\d{2}$/.test(String(time)) ? String(time) : '';
}

/** 화면 표시용 — '19:30' → { ampm: 'PM', text: '07:30' } */
export function timeParts(time = '') {
  const t = timeText(time);
  if (!t) return { ampm: 'AM', text: '' };
  const h = Number(t.slice(0, 2));
  const m = t.slice(3, 5);
  if (h === 0) return { ampm: 'AM', text: `12:${m}` };
  if (h < 12) return { ampm: 'AM', text: `${pad2(h)}:${m}` };
  if (h === 12) return { ampm: 'PM', text: `12:${m}` };
  return { ampm: 'PM', text: `${pad2(h - 12)}:${m}` };
}

/**
 * 입력값 → 'HH:MM'
 * @param {string} raw 사용자가 친 값 ('0930', '9:30', '2130', '12')
 * @param {'AM'|'PM'} ampm 화면에서 고른 오전/오후
 */
export function parseTime(raw = '', ampm = 'AM') {
  const text = String(raw).trim();
  if (!text) return '';
  const digits = text.replace(/\D/g, '');
  if (!digits) return '';
  let hh;
  let mm;
  if (text.includes(':')) {
    const [h, m = '0'] = text.split(':');
    hh = Number(h.replace(/\D/g, ''));
    mm = Number(String(m).replace(/\D/g, '') || 0);
  } else if (digits.length <= 2) {
    hh = Number(digits);
    mm = 0;
  } else {
    hh = Number(digits.slice(0, digits.length - 2));
    mm = Number(digits.slice(-2));
  }
  if (!Number.isFinite(hh) || !Number.isFinite(mm)) return '';
  if (mm < 0 || mm > 59) return '';
  if (hh < 0 || hh > 24) return '';
  /* 13시 이상이면 24시간제로 친 것으로 보고 그대로 둔다 */
  if (hh <= 12) {
    if (hh === 12) hh = ampm === 'PM' ? 12 : 0;
    else if (ampm === 'PM') hh += 12;
  }
  if (hh === 24 && mm > 0) return '';
  if (hh === 24) hh = 0;
  return `${pad2(hh)}:${pad2(mm)}`;
}
