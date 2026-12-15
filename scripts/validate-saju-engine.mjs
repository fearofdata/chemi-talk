/**
 * 계산 엔진 교차 검증
 * 1) 원국(사주 8글자): manseryeok(앱 계산) vs @magiof/saju-calendar(심화 엔진) — 같은 날짜면 같은 글자여야 한다
 * 2) 심화 값(격국·용신·신강·12운성·지장간·신살·대운·공망)이 비지 않고 나오는지
 * 결과는 docs/검증-사주엔진-교차검증.md 로 저장
 * 실행: npm run validate:engine
 */
import { calculateFourPillars } from 'manseryeok';
import { writeFileSync } from 'node:fs';
import { computeAdvanced } from '../src/core/sajuEngine.js';

const DATES = [
  [1992, 10, 24, 5, 30], [1987, 6, 17, 9, 0], [1990, 1, 1, 0, 30], [2000, 2, 4, 12, 0], [2000, 2, 5, 12, 0],
  [2026, 12, 13, 12, 0], [1996, 1, 16, 3, 0], [1997, 3, 30, 20, 0], [1993, 5, 16, 14, 0], [1991, 10, 31, 8, 0],
  [2000, 4, 11, 22, 0], [1992, 7, 8, 6, 0], [2024, 2, 10, 0, 10], [2024, 3, 5, 23, 50], [1900, 1, 1, 0, 0],
  [2099, 12, 31, 23, 0], [1975, 8, 15, 15, 15], [2010, 6, 6, 6, 6], [1955, 11, 11, 11, 11], [1970, 7, 7, 7, 7],
  [1984, 2, 4, 23, 59],
];

const rows = [];
let match = 0;
for (const [y, m, d, h, mi] of DATES) {
  const o = calculateFourPillars({ year: y, month: m, day: d, hour: h, minute: mi }).toObject();
  const adv = computeAdvanced({
    birth: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
    time: `${String(h).padStart(2, '0')}:${String(mi).padStart(2, '0')}`,
    gender: 'M',
  });
  const p = adv.ok ? adv.enginePillars : null;
  const same = Boolean(p) && p.year === o.year && p.month === o.month && p.day === o.day && p.hour === o.hour;
  if (same) match += 1;
  rows.push({
    date: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')} ${String(h).padStart(2, '0')}:${String(mi).padStart(2, '0')}`,
    app: `${o.year} ${o.month} ${o.day} ${o.hour}`,
    engine: p ? `${p.year} ${p.month} ${p.day} ${p.hour}` : '계산 불가',
    same,
  });
}

/* 심화 값이 실제로 채워지는지 — 사람 6명 샘플 */
const SAMPLE = [
  { birth: '1987-06-17', time: '09:00', gender: 'M' },
  { birth: '1992-10-24', time: '05:30', gender: 'F' },
  { birth: '1961-03-08', time: '', gender: 'F' },
  { birth: '1990-07-02', time: '14:00', gender: 'M' },
  { birth: '2000-02-04', time: '12:00', gender: 'F' },
  { birth: '1975-08-15', time: '15:15', gender: 'M' },
];

const fields = [];
SAMPLE.forEach((s) => {
  const a = computeAdvanced(s);
  fields.push({
    who: `${s.birth} ${s.time || '(시간 모름)'}`,
    ok: a.ok,
    strength: a.strength,
    geukguk: a.geukguk,
    yongsin: a.yongsin?.element || '',
    stages: Object.keys(a.stages || {}).length,
    hidden: Object.keys(a.hidden || {}).length,
    core: (a.sinsal?.core || []).length,
    second: (a.sinsal?.secondary || []).length,
    daeun: (a.daeun?.list || []).length,
    gongmang: (a.gongmang || []).length,
  });
});

const allFilled = fields.every((f) => f.ok && f.strength && f.geukguk && f.yongsin && f.daeun >= 5 && f.gongmang >= 1);

const lines = [];
lines.push('# 사주 엔진 교차 검증 (manseryeok × @magiof/saju-calendar)');
lines.push('');
lines.push(`- 원국 일치: **${match}/${DATES.length}**`);
lines.push(`- 심화 값(격국·용신·신강·12운성·지장간·신살·대운·공망) 채움: **${allFilled ? '전원 OK' : '일부 비어 있음'}**`);
lines.push('');
lines.push('## 1) 원국(사주 8글자) 대조');
lines.push('');
lines.push('| 날짜 | 앱(manseryeok) | 심화 엔진 | 일치 |');
lines.push('|:--|:--|:--|:--:|');
rows.forEach((r) => lines.push(`| ${r.date} | ${r.app} | ${r.engine} | ${r.same ? 'O' : 'X'} |`));
lines.push('');
lines.push('## 2) 심화 값 샘플');
lines.push('');
lines.push('| 생일 | 신강/신약 | 격국 | 용신 | 12운성 | 지장간 | 핵심 신살 | 보조 신살 | 대운 수 | 공망 수 |');
lines.push('|:--|:--|:--|:--|:--:|:--:|:--:|:--:|:--:|:--:|');
fields.forEach((f) => lines.push(`| ${f.who} | ${f.strength} | ${f.geukguk} | ${f.yongsin} | ${f.stages} | ${f.hidden} | ${f.core} | ${f.second} | ${f.daeun} | ${f.gongmang} |`));
lines.push('');
lines.push('> 심화 엔진은 1900~2099년만 계산합니다(앱 입력 범위와 같음).');
writeFileSync('docs/검증-사주엔진-교차검증.md', `${lines.join('\n')}\n`);

console.log(`원국 일치 ${match}/${DATES.length}`);
console.log(`심화 값 ${allFilled ? '전원 OK' : '일부 비어 있음'}`);
rows.filter((r) => !r.same).forEach((r) => console.log(`  X ${r.date} · 앱 ${r.app} · 엔진 ${r.engine}`));
fields.forEach((f) => console.log(`  - ${f.who} → ${f.strength}/${f.geukguk}/${f.yongsin} stages${f.stages} hidden${f.hidden} sal${f.core}+${f.second} daeun${f.daeun} gongmang${f.gongmang}`));

if (match !== DATES.length) process.exitCode = 1;
