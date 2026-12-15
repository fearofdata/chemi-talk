/** 케미 점수·결 분포 점검 (임의 페어 300쌍) — npm run check:dist */
import { computeSaju, computeTodayIljin } from '../src/core/saju.js';
import { analyzePair, talkOf, bestPartner } from '../src/core/scoring.js';
import { ARCHETYPES, SITUATIONS, SCORE_BANDS } from '../src/content/archetype.js';
import { MOOD_MAKER_LINE, GROUP_LINE } from '../src/content/group.js';

let seed = 20261213;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const pickOne = (arr) => arr[Math.floor(rnd() * arr.length)];

function randomPerson(i) {
  const y = 1960 + Math.floor(rnd() * 45);
  const m = 1 + Math.floor(rnd() * 12);
  const d = 1 + Math.floor(rnd() * 27);
  const hasTime = rnd() > 0.5;
  const hh = Math.floor(rnd() * 24);
  const p = computeSaju({
    birth: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
    time: hasTime ? `${String(hh).padStart(2, '0')}:00` : null,
    gender: rnd() > 0.5 ? 'F' : 'M',
  });
  return { ...p, id: `p${i}`, name: `P${i}` };
}

const persons = Array.from({ length: 40 }, (_, i) => randomPerson(i));
const today = computeTodayIljin(new Date('2026-12-14T12:00:00+09:00'));

const scores = [];
const archCount = {};
const samples = [];

for (let i = 0; i < 300; i += 1) {
  const a = pickOne(persons);
  let b = pickOne(persons);
  while (b.id === a.id) b = pickOne(persons);
  const pair = analyzePair(a, b, today);
  scores.push(pair.score);
  archCount[pair.archKey] = (archCount[pair.archKey] || 0) + 1;
  if (i < 4) {
    samples.push({
      pair: `${a.name}(${a.dayStem}${a.dayElement}) × ${b.name}(${b.dayStem}${b.dayElement})`,
      score: pair.score,
      arch: pair.nickname,
      usual: talkOf(pair, 'usual').point.slice(0, 44),
      fight: talkOf(pair, 'fight').point.slice(0, 44),
    });
  }
}

const avg = scores.reduce((x, y) => x + y, 0) / scores.length;
const sorted = [...scores].sort((x, y) => x - y);
const bucket = {};
scores.forEach((s) => { const k = Math.floor(s / 10) * 10; bucket[k] = (bucket[k] || 0) + 1; });

/* 같은 화면에 같은 문장이 두 번 나오지 않는지 (두 줄 카드: 금지어·열쇠) */
const dupHits = [];
for (const a of persons.slice(0, 20)) {
  for (const b of persons.slice(0, 20)) {
    if (a.id === b.id) continue;
    const pair = analyzePair(a, b, today);
    for (const s of SITUATIONS) {
      const talk = talkOf(pair, s.key);
      if (talk.bans.length === 2 && talk.bans[0] === talk.bans[1]) dupHits.push(`${a.name}x${b.name}/${s.key}/ban`);
      if (talk.cheats.length === 2 && talk.cheats[0] === talk.cheats[1]) dupHits.push(`${a.name}x${b.name}/${s.key}/cheat`);
    }
  }
}

const bp = bestPartner(persons[0], persons.slice(1, 20));

console.log(`페어 300쌍 · 평균 ${avg.toFixed(1)} · 최소 ${sorted[0]} · 중앙 ${sorted[150]} · 최대 ${sorted[sorted.length - 1]}`);
console.log('점수대 분포:', bucket);
console.log('결 9종 커버:', Object.keys(archCount).length, archCount);
console.log(`최적 파트너 매칭: ${bp ? `${bp.person.name} (케미 ${bp.pair.score}, 채워주는 기운 ${bp.fits.join('·') || '없음'})` : '없음'}`);
console.log(`두 줄 카드 문장 중복: ${dupHits.length ? `❌ ${dupHits.length}건` : '✅ 0건'}`);
if (dupHits.length) { console.log(dupHits.slice(0, 5)); process.exit(1); }
console.log('\n샘플 4쌍:');
samples.forEach((s) => {
  console.log(`- ${s.pair} → ${s.score} · ${s.arch}`);
  console.log(`    평소: ${s.usual}`);
  console.log(`    싸움: ${s.fight}`);
});

/* 케미 문구 톤 검사 — 반말·음슴체(～임/～함/～음.)와 거친 표현이 남아 있으면 실패 */
const CASUAL = /(?:[가-힣](?:임|함|음)\.)|(?:거임|잖음|뭐임|순삭|싸해짐|치트키)/;
const casualHits = [];
const walk = (node, path) => {
  if (typeof node === 'string') {
    if (CASUAL.test(node)) casualHits.push(`${path}: ${node.slice(0, 40)}`);
  } else if (Array.isArray(node)) {
    node.forEach((v, i) => walk(v, `${path}[${i}]`));
  } else if (node && typeof node === 'object') {
    Object.entries(node).forEach(([k, v]) => walk(v, `${path}.${k}`));
  }
};
walk(ARCHETYPES, 'archetype');
walk(SCORE_BANDS, 'band');
Object.entries(MOOD_MAKER_LINE).forEach(([k, fn]) => { if (CASUAL.test(fn('테스트')) || CASUAL.test(fn('하은'))) casualHits.push(`group.mood.${k}`); });
GROUP_LINE.forEach((s, i) => { if (CASUAL.test(s)) casualHits.push(`group.line[${i}]`); });
console.log(`\n케미 문구 톤(해요체) 검사: ${casualHits.length ? `❌ ${casualHits.length}건` : '✅ 위반 0건'}`);
casualHits.slice(0, 10).forEach((h) => console.log('  -', h));
if (casualHits.length) process.exit(1);
