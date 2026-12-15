/** 날짜·시간 직접 입력 해석 점검 — npm test에 포함 */
import { parseBirth, birthText, formatBirthTyping, parseTime, timeParts } from '../src/core/parseInput.js';

let pass = 0;
let fail = 0;
function eq(label, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (ok) pass += 1;
  else {
    fail += 1;
    console.log(`FAIL ${label} — got ${JSON.stringify(got)} / want ${JSON.stringify(want)}`);
  }
}

/* 생년월일 — 숫자 8자리, 점·하이픈 섞여도 같은 날짜로 */
eq('생일 8자리', parseBirth('19920514'), '1992-05-14');
eq('생일 점 표기', parseBirth('1992.05.14'), '1992-05-14');
eq('생일 하이픈 표기', parseBirth('1992-05-14'), '1992-05-14');
eq('생일 자릿수 부족', parseBirth('1992-05'), '');
eq('생일 없는 날(2월 30일)', parseBirth('19920230'), '');
eq('생일 13월', parseBirth('19921301'), '');
eq('생일 범위 밖', parseBirth('18991231'), '');
eq('생일 빈 값', parseBirth(''), '');

eq('타이핑 4자리', formatBirthTyping('1992'), '1992');
eq('타이핑 6자리', formatBirthTyping('199205'), '1992.05');
eq('타이핑 8자리', formatBirthTyping('19920514'), '1992.05.14');
eq('타이핑 하이픈 붙여넣기', formatBirthTyping('1992-05-14'), '1992.05.14');
eq('타이핑 8자리 초과', formatBirthTyping('199205141'), '1992.05.14');
eq('표시 형식', birthText('1992-05-14'), '1992.05.14');

/* 시간 — 오전·오후 + 직접 타이핑 */
eq('오전 0930', parseTime('0930', 'AM'), '09:30');
eq('오후 0930', parseTime('0930', 'PM'), '21:30');
eq('오후 9:30', parseTime('9:30', 'PM'), '21:30');
eq('24시간 2130', parseTime('2130', 'AM'), '21:30');
eq('오전 12시', parseTime('12', 'AM'), '00:00');
eq('오후 12시', parseTime('12', 'PM'), '12:00');
eq('오전 0시', parseTime('0', 'AM'), '00:00');
eq('분 60', parseTime('1260', 'AM'), '');
eq('시간 빈 값', parseTime('', 'AM'), '');
eq('시간 글자만', parseTime('아침', 'AM'), '');

eq('표시 19:30', timeParts('19:30'), { ampm: 'PM', text: '07:30' });
eq('표시 00:30', timeParts('00:30'), { ampm: 'AM', text: '12:30' });
eq('표시 12:00', timeParts('12:00'), { ampm: 'PM', text: '12:00' });
eq('표시 09:00', timeParts('09:00'), { ampm: 'AM', text: '09:00' });
eq('표시 빈 값', timeParts(''), { ampm: 'AM', text: '' });

console.log(`날짜·시간 입력 해석: ${pass}개 통과 · ${fail}개 실패`);
process.exit(fail ? 1 : 0);
