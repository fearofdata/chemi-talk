/*문구 안전장치 점검 — 빈칸 템플릿·깨진 따옴표·중복 문장 차단*/
import { safe, clip, clip2, makeLedger } from '../src/ui/feed.js';

const problems = [];
const ok = (cond, msg) => { if (!cond) problems.push(msg); };

/* 1) safe — undefined / null / NaN / 빈 중괄호 제거 */
const cases = [
  ['이름은 undefined 입니다', 'undefined'],
  ['값이 null 이에요', 'null'],
  ['계산 NaN 결과', 'NaN'],
  ['{name}님 안녕', '{'],
  ['빈 따옴표 "" 는', '""'],
];
cases.forEach(([input, banned]) => {
  const out = safe(input);
  ok(!out.includes(banned), `safe('${input}') → '${out}' 에 '${banned}' 남음`);
});

/* 2) safe — 따옴표가 홀수면 마지막 열린 따옴표 앞에서 자른다 */
const broken = safe('그는 "오늘은 가지 마');
ok((broken.match(/"/g) || []).length % 2 === 0, `따옴표 홀수: ${broken}`);
const closed = safe('그는 "오늘은 가지 마"라고 했다');
ok(closed.includes('"오늘은 가지 마"'), `정상 따옴표가 잘림: ${closed}`);

/* 3) clip — 문장을 자를 때 따옴표 안에서 끝나지 않는다 */
const long = '그는 "이번 주에 꼭 다시 이야기해 보자고 했는데 그 말이 계속 마음에 남아서 잠을 설치게 됐다"라고 말했어요.';
const c = clip(long, 40);
ok((c.match(/"/g) || []).length % 2 === 0, `clip 따옴표 홀수: ${c}`);
ok(c.length <= 42, `clip 길이 초과: ${c.length}`);

/* 4) clip2 — 두 문장까지 */
const two = clip2('첫 문장이에요. 두 번째 문장이에요.', 60);
ok(two.includes('첫 문장') || two.includes('두 번째'), `clip2 실패: ${two}`);

/* 5) ledger — 같은 문장을 두 번 쓰지 않는다 */
const L = makeLedger();
const pool = ['첫 번째 문장이에요.', '두 번째 문장이에요.', '세 번째 문장이에요.'];
const a = L.pick(pool, 'a');
const b = L.pick(pool, 'a');
ok(a !== b, `ledger 중복: ${a} / ${b}`);
ok(L.has(a), 'ledger 기록 실패');

/* 6) 빈 입력은 빈 문자열 */
ok(safe(undefined) === '', 'safe(undefined)');
ok(safe(null) === '', 'safe(null)');
ok(clip('') === '', 'clip("")');

if (problems.length) {
  console.error('❌ 문구 점검 실패');
  problems.forEach((p) => console.error(' - ' + p));
  process.exit(1);
}
console.log('PASS 문구 점검 통과 — 빈칸 템플릿 0 · 깨진 따옴표 0 · 중복 문장 차단');
