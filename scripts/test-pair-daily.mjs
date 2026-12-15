/** 케미 7쪽 새 엔진 점검 — 매일 바뀌는 오늘 케미 · 주도권 역할 · 사주로 본 두 사람 */
import { computeSaju, computeTodayIljin, STEMS } from '../src/core/saju.js';
import { analyzePair, powerDynamic, originOf, todayPairView, remedyOf, todayVerdict } from '../src/core/scoring.js';
import { MEET, ROLE } from '../src/content/pairDeep.js';

let pass = 0;
let fail = 0;
function ok(label, cond, detail = '') {
  if (cond) pass += 1;
  else {
    fail += 1;
    console.log(`FAIL ${label} — ${detail}`);
  }
}

const a = { ...computeSaju({ birth: '1987-06-17', time: '09:00', gender: 'M' }), id: 'me', name: '종구' };
const b = { ...computeSaju({ birth: '1990-07-02', time: null, gender: 'F' }), id: 'p1', name: '김대리' };

/* 1) 오늘 둘의 케미가 날마다 달라지는지 */
const topics = new Set();
const states = new Set();
const verdicts = new Set();
const bonds = new Set();
for (let d = 14; d <= 27; d += 1) {
  const today = computeTodayIljin(new Date(2026, 11, d, 12, 0, 0));
  const pair = analyzePair(a, b, today);
  const view = todayPairView(pair, today, '밤 8시~10시');
  topics.add(view.talk.topic);
  states.add(view.state.line);
  verdicts.add(view.verdict);
  bonds.add(view.between.bonds);
  ok(`오늘 케미 ${d}일 — 주제·상태·결론 채워짐`, Boolean(view.talk.topic && view.state.line && view.between.head), view.between.head);
  ok(`오늘 케미 ${d}일 — 처방 채워짐`, Boolean(remedyOf(pair, view.verdict).opener), '');
}
ok('날마다 대화 주제가 바뀐다', topics.size >= 3, `${topics.size}종`);
ok('날마다 상대 컨디션이 바뀐다', states.size >= 2, `${states.size}종`);
ok('날마다 오늘의 결론이 바뀐다', verdicts.size >= 2, `${verdicts.size}종: ${[...verdicts].join(',')}`);
ok('날마다 둘 사이 문장이 바뀐다', bonds.size >= 3, `${bonds.size}종`);

/* 2) 관계 주도권 — 천간 10종 조합에서 역할이 갈리는지 */
const roles = new Set();
const godSeen = new Set();
STEMS.forEach((sa) => {
  STEMS.forEach((sb) => {
    const pa = { ...computeSaju({ birth: '1990-01-01', time: null }), dayStem: sa, dayElement: undefined, name: 'A' };
    pa.dayElement = ['목', '목', '화', '화', '토', '토', '금', '금', '수', '수'][STEMS.indexOf(sa)];
    const pb = { ...pa, dayStem: sb, name: 'B' };
    pb.dayElement = ['목', '목', '화', '화', '토', '토', '금', '금', '수', '수'][STEMS.indexOf(sb)];
    const r = powerDynamic(pa, pb);
    roles.add(`${r.me}|${r.other}`);
    godSeen.add(r.god);
    if (!r.me || !r.other || !r.line || !r.tip) ok('주도권 역할', false, JSON.stringify(r));
  });
});
ok('주도권 역할이 6가지 이상으로 갈린다', roles.size >= 6, `${roles.size}종`);
ok('십성 10종이 모두 역할로 매핑된다', godSeen.size === 10, `${godSeen.size}종`);
ok('십성 10종 모두 문구 보유', Object.keys(ROLE).length === 10, String(Object.keys(ROLE).length));

/* 3) 사주로 본 두 사람 — 생극 5가지가 모두 문구를 가진다 */
const names = ['종구', '김대리'];
const lines = new Set();
['목', '화', '토', '금', '수'].forEach((ea) => {
  ['목', '화', '토', '금', '수'].forEach((eb) => {
    const pa = { ...a, name: names[0], dayElement: ea, dayBranchElement: ea };
    const pb = { ...b, name: names[1], dayElement: eb, dayBranchElement: eb };
    const o = originOf(pa, pb);
    lines.add(o.meet.title);
    if (!o.meet.line || !o.meet.tip || !o.fill.length || !o.joins.length) ok('사주로 본 두 사람', false, `${ea}×${eb}`);
    if (!o.work.a || !o.work.diff || !o.life.a || !o.life.comfort) ok('일할 때/사석에서', false, `${ea}×${eb}`);
  });
});
['생:mineToTheirs', '생:theirsToMine', '극:mineToTheirs', '극:theirsToMine', 'same'].forEach((k) => {
  ok(`기운 관계 문구 ${k}`, Boolean(MEET[k] && MEET[k].title && MEET[k].line && MEET[k].tip), '');
});
ok('생극 5가지가 모두 다른 제목', lines.size === 5, `${lines.size}종`);

/* 4) 결론 계산이 늘 셋 중 하나 */
const today = computeTodayIljin(new Date(2026, 11, 14, 12, 0, 0));
const pair = analyzePair(a, b, today);
ok('오늘의 결론 값', ['smooth', 'mixed', 'caution'].includes(todayVerdict(pair, today)), todayVerdict(pair, today));
const view = todayPairView(pair, today, '밤 8시~10시');
ok('골든타임이 오늘 지면에 실림', view.talk.golden === '밤 8시~10시', view.talk.golden);
const rem = remedyOf(pair, view.verdict);
ok('실전 처방 4종 데이터', rem.mines.length >= 1 && Boolean(rem.opener) && Boolean(rem.praise.say && rem.praise.point) && Boolean(rem.place && rem.avoid), JSON.stringify(rem).slice(0, 80));

console.log(`케미 7쪽 엔진: ${pass}개 통과 · ${fail}개 실패`);
process.exit(fail ? 1 : 0);
