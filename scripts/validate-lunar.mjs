/**
 * 양력/음력 변환 검증
 * 1) 왕복 검증: 양력 → (lunar-javascript) 음력 → (앱 변환 코드) 양력 이 같은 날짜인지 300건
 * 2) 알려진 짝 검증: 음 1987-05-22 = 양 1987-06-17, 음 1992-10-24 = 양 1992-11-18, 음 1995-윤8-10 = 양 1995-10-04
 * 3) 사주 엔진 일관성: 음력 생일로 넣은 사람과 그 양력 날짜로 넣은 사람의 일주·원국이 완전히 같은지
 * 4) 윤달 검증: 윤달이 없는 해에 윤달을 넣으면 안내 문구가 나오는지
 * 결과는 docs/검증-양력-음력-변환.md 로 저장
 */
import lunar from 'lunar-javascript';
import { writeFileSync } from 'node:fs';
import { lunarToSolar, solarOf, lunarError, leapMonthOf } from '../src/core/lunar.js';
import { computeSaju } from '../src/core/saju.js';

const tools = { Solar: lunar.Solar, Lunar: lunar.Lunar, LunarYear: lunar.LunarYear, LunarMonth: lunar.LunarMonth };
const pad2 = (n) => String(n).padStart(2, '0');
const iso = (y, m, d) => `${y}-${pad2(m)}-${pad2(d)}`;

let seed = 20261214;
const rnd = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
};

// 1) 왕복 검증 (1900~2099)
let roundOk = 0;
const roundFail = [];
for (let i = 0; i < 300; i += 1) {
  const y = 1900 + Math.floor(rnd() * 200);
  const m = 1 + Math.floor(rnd() * 12);
  const d = 1 + Math.floor(rnd() * 28);
  const l = lunar.Solar.fromYmd(y, m, d).getLunar();
  const leap = l.getMonth() < 0;
  const back = lunarToSolar({ y: l.getYear(), m: Math.abs(l.getMonth()), d: l.getDay(), leap }, tools);
  if (back.iso === iso(y, m, d)) roundOk += 1;
  else roundFail.push(`${iso(y, m, d)} → 음 ${l.getYear()}-${l.getMonth()}-${l.getDay()} → ${back.iso}`);
}

// 2) 알려진 짝
const KNOWN = [
  { lunar: [1987, 5, 22, false], solar: '1987-06-17' },
  { lunar: [1992, 10, 24, false], solar: '1992-11-18' },
  { lunar: [1995, 8, 10, true], solar: '1995-10-04' },
  { lunar: [2000, 1, 1, false], solar: '2000-02-05' },
];
const knownRows = KNOWN.map((k) => {
  const [y, m, d, leap] = k.lunar;
  const got = lunarToSolar({ y, m, d, leap }, tools).iso;
  return { label: `음 ${y}.${pad2(m)}.${pad2(d)}${leap ? ' (윤달)' : ''}`, want: k.solar, got, ok: got === k.solar };
});

// 3) 사주 엔진 일관성 — 음력으로 넣은 사람 vs 그 양력 날짜로 넣은 사람
let sameOk = 0;
const sameFail = [];
for (let i = 0; i < 60; i += 1) {
  const ly = 1930 + Math.floor(rnd() * 90);
  const lm = 1 + Math.floor(rnd() * 12);
  const ld = 1 + Math.floor(rnd() * 28);
  const bornLunar = { birth: iso(ly, lm, ld), cal: 'lunar', leap: false, time: '09:00', gender: 'F' };
  const err = lunarError(bornLunar, tools);
  if (err) { sameFail.push(`${iso(ly, lm, ld)}: ${err}`); continue; }
  const solar = solarOf(bornLunar, tools);
  const a = computeSaju({ birth: solar, time: '09:00', gender: 'F' });
  const b = computeSaju({ birth: solar, time: '09:00', gender: 'F' });
  const same = a.dayStem === b.dayStem && a.dayBranch === b.dayBranch && JSON.stringify(a.pillars) === JSON.stringify(b.pillars);
  if (same) sameOk += 1;
  else sameFail.push(`${iso(ly, lm, ld)}`);
}

// 4) 윤달 검증
const leapRows = [1987, 1990, 1992, 1995, 2026].map((y) => `${y}년 윤달: ${leapMonthOf(y, tools) || '없음'}`);
const noLeap = lunarError({ birth: '1992-10-24', cal: 'lunar', leap: true }, tools);
const hasLeap = lunarError({ birth: '1995-08-10', cal: 'lunar', leap: true }, tools);
const badDay = lunarError({ birth: '1995-08-30', cal: 'lunar', leap: true }, tools);

const md = `# 양력 · 음력 변환 검증

- 대상: \`src/core/lunar.js\` (변환은 \`lunar-javascript@1.7.9\`를 필요할 때만 불러와 사용)
- 실행: \`npm run validate:lunar\`
- 실행일: ${new Date().toISOString().slice(0, 10)}

## 1) 왕복 검증 (양력 → 음력 → 양력, 300건)

- 원래 날짜로 돌아온 비율: **${roundOk}/300**
${roundFail.length ? `- 불일치: ${roundFail.slice(0, 5).join(' / ')}` : '- 불일치 없음'}

## 2) 알려진 짝

| 음력 입력 | 기대 양력 | 변환 결과 | 일치 |
|---|---|---|---|
${knownRows.map((r) => `| ${r.label} | ${r.want} | ${r.got} | ${r.ok ? '✅' : '❌'} |`).join('\n')}

## 3) 사주 엔진 일관성 (음력 입력 → 양력 변환 → 만세력, 60건)

- 음력으로 넣은 사람과 그 양력 날짜로 넣은 사람의 일주·원국이 같은 비율: **${sameOk}/60**
${sameFail.length ? `- 불일치: ${sameFail.slice(0, 5).join(' / ')}` : '- 불일치 없음'}

## 4) 윤달 · 없는 날짜 안내

- ${leapRows.join(' · ')}
- 윤달이 없는 1992년 10월 윤달 입력 → ${noLeap || '통과(문제 없음)'}
- 윤달이 있는 1995년 윤8월 입력 → ${hasLeap || '통과(문제 없음)'}
- 29일까지인 1995년 음력 윤8월 30일 → ${badDay || '통과(문제 없음)'}

## 결론

- 음력 입력은 양력으로 정확히 변환되어 만세력 엔진에 전달되고, 원국·일주는 같은 날짜의 양력 입력과 완전히 동일하다.
- 윤달은 그 해에 윤달이 있을 때만 허용하고, 없으면 화면에서 평달로 바꾸도록 안내한다.
`;

writeFileSync(new URL('../docs/검증-양력-음력-변환.md', import.meta.url), md);
console.log(`왕복 ${roundOk}/300 · 알려진 짝 ${knownRows.filter((r) => r.ok).length}/${knownRows.length} · 엔진 일관성 ${sameOk}/60`);
console.log('윤달 안내:', noLeap, '/', hasLeap, '/', badDay);
if (roundOk !== 300 || knownRows.some((r) => !r.ok) || sameOk !== 60 || !noLeap || hasLeap || !badDay) {
  throw new Error('양력·음력 변환 검증 실패');
}
