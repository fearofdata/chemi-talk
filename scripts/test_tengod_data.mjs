/**
 * 열 가지 기운 × 네 자리 문구 데이터 점검 — 빠진 조합·짧은 문장·화면 금지어를 잡는다.
 * 실행: npm run test:tengod
 */
import { TEN_GOD_MEANING, PILLAR_POSITION, TEN_GOD_AT, DAY_STEM_SELF } from '../src/content/tenGods.js';

const GODS = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];
const KEYS = ['year', 'month', 'day', 'hour'];
const BANNED = ['십성', '간지', '용신', '천간', '지지', '합충', '사주 100', 'localStorage', '주기능', 'JSON', 'API', 'DB', 'MVP'];

const fails = [];
const ok = (cond, label, detail = '') => {
  if (!cond) fails.push(`${label}${detail ? ` — ${detail}` : ''}`);
};

KEYS.forEach((k) => {
  ok(PILLAR_POSITION[k] && PILLAR_POSITION[k].label && PILLAR_POSITION[k].stage && PILLAR_POSITION[k].lead.length > 20,
    `자리 정의 ${k}`);
  GODS.forEach((g) => {
    const read = (TEN_GOD_AT[k] || {})[g];
    ok(typeof read === 'string' && read.length >= 60, `조합 ${k}×${g}`, read ? `${read.length}자` : '없음');
  });
});

GODS.forEach((g) => {
  const m = TEN_GOD_MEANING[g];
  ok(m && m.plain && m.plain.length >= 8, `쉬운 뜻 ${g}`);
  ok(m && m.desc && m.desc.length >= 12, `짧은 설명 ${g}`);
});

const STEMS = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
STEMS.forEach((s) => {
  const d = DAY_STEM_SELF[s];
  ok(d && d.plain && d.plain.length >= 10 && d.read && d.read.length >= 40, `일간 결 ${s}`);
});

const all = JSON.stringify({ TEN_GOD_MEANING, PILLAR_POSITION, TEN_GOD_AT, DAY_STEM_SELF });
/* v17.3.0 — 사용자 확정 용어 `천간 (위 글자·겉기운)` / `지지 (아래 글자·속기운)` 두 형태만 허용한다 */
const allChecked = all.replace(/천간 \(위 글자·겉기운\)/g, ' ').replace(/지지 \(아래 글자·속기운\)/g, ' ');
BANNED.forEach((w) => ok(!allChecked.includes(w), `금지어 미포함: ${w}`));

const combos = KEYS.reduce((n, k) => n + GODS.filter((g) => (TEN_GOD_AT[k] || {})[g]).length, 0);
console.log(`기운 ${Object.keys(TEN_GOD_MEANING).length}개 · 자리 ${KEYS.length}개 · 조합 ${combos}/40 · 일간 결 ${Object.keys(DAY_STEM_SELF).length}/10`);
if (fails.length) {
  console.log(`FAIL ${fails.length}건`);
  fails.forEach((f) => console.log(' -', f));
  process.exit(1);
}
console.log('PASS 문구 데이터 점검 통과');
