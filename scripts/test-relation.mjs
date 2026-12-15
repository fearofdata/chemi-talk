/*관계 톤 데이터 점검 — 동료·친구 문구에 연애 어휘 0건, 결 9종이 모두 덮이는지*/
import { WORK_VOICE, WORK_GROUP, WORK_ROLE, WORK_MEET, WORK_PRAISE, FRIEND_LABEL, LOVE_LINE, RELATIONS, RELATION_META } from '../src/content/relation.js';
import { ARCHETYPES } from '../src/content/archetype.js';

const ROMANCE = ['사랑', '설렘', '설레', '연인', '커플', '썸', '키스', '데이트', '애인', '두근', '심장', '첫사랑'];
const problems = [];
const ok = (cond, msg) => { if (!cond) problems.push(msg); };

const collect = (obj, out = []) => {
  if (typeof obj === 'string') out.push(obj);
  else if (Array.isArray(obj)) obj.forEach((v) => collect(v, out));
  else if (obj && typeof obj === 'object') Object.values(obj).forEach((v) => collect(v, out));
  return out;
};

/* 1) 결 9종이 동료 묶음·친구 이름·연인 한 줄에 모두 있다 */
const archKeys = Object.keys(ARCHETYPES);
ok(archKeys.length === 9, `결 개수 ${archKeys.length}`);
archKeys.forEach((k) => {
  ok(WORK_GROUP[k], `WORK_GROUP 누락: ${k}`);
  ok(FRIEND_LABEL[k], `FRIEND_LABEL 누락: ${k}`);
  ok(LOVE_LINE[k], `LOVE_LINE 누락: ${k}`);
});
const groups = [...new Set(Object.values(WORK_GROUP))];
ok(groups.length === 3, `동료 묶음 ${groups.length}`);
groups.forEach((g) => {
  const v = WORK_VOICE[g];
  ok(v, `WORK_VOICE 누락: ${g}`);
  if (!v) return;
  ['nickname', 'tag'].forEach((f) => ok(v[f], `${g}.${f} 비어 있음`));
  ok(v.fact?.length >= 2, `${g}.fact 부족`);
  ['usual', 'fight', 'closer'].forEach((s) => {
    const sit = v[s];
    ok(sit, `${g}.${s} 누락`);
    if (!sit) return;
    ['point', 'ban', 'cheat', 'doTogether'].forEach((f) => ok(sit[f]?.length >= 1, `${g}.${s}.${f} 부족`));
  });
  ['myLens', 'theirLens', 'translated', 'experiment'].forEach((f) => ok(v.lens?.[f]?.length >= 1, `${g}.lens.${f} 부족`));
});

/* 2) 동료 문구에 연애 어휘 0건 */
const workStrings = collect(WORK_VOICE).concat(collect(WORK_ROLE), collect(WORK_MEET), collect(WORK_PRAISE));
workStrings.forEach((s) => {
  ROMANCE.forEach((w) => {
    if (s.includes(w)) problems.push(`동료 문구에 '${w}': ${s.slice(0, 40)}`);
  });
});

/* 3) 친구 이름·연인 한 줄에도 연애 어휘 0건(친구) */
collect(FRIEND_LABEL).forEach((s) => {
  ROMANCE.forEach((w) => { if (s.includes(w)) problems.push(`친구 이름에 '${w}': ${s}`); });
});

/* 4) 동료 부속 풀 커버리지 */
['정인', '편인', '식신', '상관', '정재', '편재', '정관', '편관', '비견', '겁재'].forEach((g) => {
  ok(WORK_ROLE[g]?.line && WORK_ROLE[g]?.tip, `WORK_ROLE 누락: ${g}`);
});
['생:mineToTheirs', '생:theirsToMine', '극:mineToTheirs', '극:theirsToMine', 'same'].forEach((k) => {
  ok(WORK_MEET[k]?.line && WORK_MEET[k]?.tip, `WORK_MEET 누락: ${k}`);
});
['비겁', '식상', '재성', '관성', '인성'].forEach((g) => {
  ok(WORK_PRAISE[g]?.point && WORK_PRAISE[g]?.say, `WORK_PRAISE 누락: ${g}`);
});

/* 5) 관계 3종 메타 */
RELATIONS.forEach((r) => {
  const m = RELATION_META[r];
  ok(m, `RELATION_META 누락: ${r}`);
  ok(m?.situations?.length === 3, `${r} 상황 3종 아님`);
  ok(m?.kicker && m?.coverLabel, `${r} kicker/coverLabel 비어 있음`);
});

if (problems.length) {
  console.error('❌ 관계 톤 점검 실패');
  problems.forEach((p) => console.error(' - ' + p));
  process.exit(1);
}
console.log(`PASS 관계 톤 점검 통과 — 결 ${archKeys.length}종 · 관계 ${RELATIONS.length}종 · 동료 문구 ${workStrings.length}줄 연애 어휘 0건`);
