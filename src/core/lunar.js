/**
 * 양력 ↔ 음력 변환
 * - 만세력 엔진(manseryeok)은 양력 기준이라, 음력으로 넣은 생일은 여기서 양력으로 바꿔 넘긴다.
 * - 변환표는 lunar-javascript(음양력 정밀 계산)를 쓴다. 기본(양력) 사용자는 내려받지 않도록
 *   assets/lunar.js로 따로 빌드해 두고, 음력 생일이 하나라도 있을 때만 한 번 불러온다.
 */

/* 버전을 붙여 모바일 브라우저가 옛 파일을 쓰지 않게 한다 */
const LUNAR_SRC = 'assets/lunar.js?v=12.5.1';
let loading = null;

export function bridge() {
  return (typeof window !== 'undefined' && window.__lunarBridge) || null;
}

/** 변환 라이브러리를 한 번만 내려받는다 */
export function loadLunar() {
  if (bridge()) return Promise.resolve(bridge());
  if (loading) return loading;
  if (typeof document === 'undefined') return Promise.resolve(null);
  loading = new Promise((resolve, reject) => {
    const el = document.createElement('script');
    el.src = LUNAR_SRC;
    el.async = true;
    el.onload = () => (bridge() ? resolve(bridge()) : reject(new Error('lunar-empty')));
    el.onerror = () => { loading = null; reject(new Error('lunar-load')); };
    document.head.appendChild(el);
  });
  return loading;
}

const pad2 = (n) => String(n).padStart(2, '0');

/** 그 해에 윤달이 있으면 그 달(1~12), 없으면 0 */
export function leapMonthOf(year, tools = bridge()) {
  if (!tools) return 0;
  try {
    return tools.LunarYear.fromYear(Number(year)).getLeapMonth() || 0;
  } catch (e) {
    return 0;
  }
}

/** 음력 날짜 → 양력 날짜. leap=true면 그 달의 윤달 */
export function lunarToSolar({ y, m, d, leap }, tools = bridge()) {
  if (!tools) throw new Error('lunar-not-ready');
  const lunar = tools.Lunar.fromYmd(Number(y), leap ? -Number(m) : Number(m), Number(d));
  const solar = lunar.getSolar();
  const out = { y: solar.getYear(), m: solar.getMonth(), d: solar.getDay() };
  out.iso = `${out.y}-${pad2(out.m)}-${pad2(out.d)}`;
  return out;
}

/**
 * 사람 정보({birth, cal, leap})에서 만세력에 넘길 양력 날짜(YYYY-MM-DD)를 만든다.
 * 양력이면 넣은 날짜 그대로, 음력이면 변환한 날짜.
 */
export function solarOf(person, tools = bridge()) {
  const iso = String(person?.birth || '');
  if (!iso || person.cal !== 'lunar') return iso;
  const [y, m, d] = iso.split('-').map(Number);
  if (!(y && m && d)) return iso;
  try {
    return lunarToSolar({ y, m, d, leap: Boolean(person.leap) }, tools).iso;
  } catch (e) {
    return iso;
  }
}

/** 음력 입력이 달력에 있는 날짜인지 확인 — 문제가 있으면 안내 문구를 돌려준다 */
export function lunarError(person, tools = bridge()) {
  const iso = String(person?.birth || '');
  if (!iso) return null;
  const [y, m, d] = iso.split('-').map(Number);
  if (!tools) return '음력 계산을 준비하고 있어요. 잠시 뒤 다시 눌러 주세요.';
  if (person.leap) {
    const lm = leapMonthOf(y, tools);
    if (lm !== m) return `${y}년에는 ${m}월 윤달이 없어요. 평달로 바꿔서 저장해 주세요.`;
  }
  const lm = tools.LunarMonth ? tools.LunarMonth.fromYm(y, person.leap ? -m : m) : null;
  const dayCount = lm ? lm.getDayCount() : 30;
  if (d > dayCount) {
    return `${y}년 음력 ${m}월은 ${dayCount}일까지예요. 날짜를 한 번 더 확인해 주세요.`;
  }
  try {
    lunarToSolar({ y, m, d, leap: Boolean(person.leap) }, tools);
  } catch (e) {
    return `${y}년 음력 ${m}월 ${d}일은 달력에 없어요. 날짜를 한 번 더 확인해 주세요.`;
  }
  return null;
}

/** 화면용 — "음 1992.10.24 (윤달) · 양력 1992.11.18" 같은 안내 한 줄 */
export function lunarNote(person, tools = bridge()) {
  const iso = String(person?.birth || '');
  if (!iso || person.cal !== 'lunar') return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!tools) return '음력으로 넣은 날짜를 양력으로 바꿔서 계산해요.';
  const leap = person.leap ? '윤달 ' : '';
  const err = lunarError(person, tools);
  if (err) return err;
  const s = lunarToSolar({ y, m, d, leap: Boolean(person.leap) }, tools);
  return `음력 ${leap}${y}.${pad2(m)}.${pad2(d)} → 양력 ${s.y}.${pad2(s.m)}.${pad2(s.d)}로 계산해요`;
}

/** 저장된 정보·초대 링크 어딘가에 음력 생일이 있는지 */
export function needsLunarBridge({ me, people, invite } = {}) {
  const lunar = (p) => p && p.cal === 'lunar' && p.birth;
  return Boolean(lunar(me) || (Array.isArray(people) && people.some(lunar)) || (invite && invite.c === 'lunar'));
}
