/** 한자 읽기 점검 — 화면에 쓰는 모든 한자에 (발음)과 해석이 있는지 src 전체를 훑는다 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HANJA, hanjaRead, hanjaMean, hanjaNote } from '../src/content/hanja.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CJK = /[\u3400-\u4DBF\u4E00-\u9FFF]/g;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (name.endsWith('.js')) out.push(full);
  }
  return out;
}

const files = walk(join(ROOT, 'src'));
const used = new Map();
files.forEach((file) => {
  const text = readFileSync(file, 'utf8');
  (text.match(CJK) || []).forEach((ch) => {
    if (!used.has(ch)) used.set(ch, file.replace(`${ROOT}/`, ''));
  });
});

const missing = [...used.entries()].filter(([ch]) => !HANJA[ch] || !HANJA[ch][0] || !HANJA[ch][1]);
const badDict = Object.entries(HANJA).filter(([, v]) => !Array.isArray(v) || v.length !== 2 || !v[0] || !v[1]);
const brokenPair = ['丁巳', '壬戌', '四柱', '火土'].filter((s) => !hanjaNote(s) || hanjaRead(s).length !== s.length);

console.log(`화면 사용 한자 ${used.size}자 · 사전 ${Object.keys(HANJA).length}자`);
if (missing.length) {
  console.log(`❌ 발음·해석 누락 ${missing.length}자`);
  missing.slice(0, 20).forEach(([ch, file]) => console.log(`  - ${ch} (${file})`));
}
if (badDict.length) {
  console.log(`❌ 사전 형식 오류 ${badDict.length}건`);
  badDict.slice(0, 10).forEach(([k]) => console.log(`  - ${k}`));
}
if (brokenPair.length) console.log(`❌ 두 글자 조합 실패: ${brokenPair.join(' ')}`);

const ok = !missing.length && !badDict.length && !brokenPair.length;
console.log(ok ? 'PASS 한자 발음·해석 점검 통과' : 'FAIL 한자 발음·해석 점검');
process.exit(ok ? 0 : 1);
