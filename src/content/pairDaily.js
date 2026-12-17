/**
 * 오늘케미 — 같은 사람이라도 동료·연인·친구에 따라 오늘의 문구를 통째로 갈아 끼운다.
 *
 * 원칙
 *  · 날짜·쌍·관계를 씨앗으로 고정 (하루 안에서는 같은 문장, 다음 날은 다른 문장)
 *  · 동료는 업무 톡(존댓말 구어체), 연인·친구는 실제 카톡 반말 그대로 복사할 수 있게
 *  · 사주 계산은 scoring.js가 하고, 이 파일은 '그 날 그 관계의 말'만 맡는다
 *  · 금지어 3종 0건, 개발 용어 0건
 */

import { LOVE_LINE } from './relation.js';

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pick(list, seed) {
  if (!list || !list.length) return '';
  return list[hash(seed) % list.length];
}

/** 조사 앞 글자에 받침이 있는지 */
function hasFinal(word) {
  const w = String(word || '').trim();
  if (!w) return false;
  const code = w.charCodeAt(w.length - 1);
  if (code < 0xac00 || code > 0xd7a3) return false;
  return (code - 0xac00) % 28 !== 0;
}

/** '현우 님은' / '미영은' — 이름 뒤 조사를 받침에 맞춘다 */
function withName(name, withParticle, withoutParticle) {
  return `${name}${hasFinal(name) ? withParticle : withoutParticle}`;
}

const fill = (text, vars) => String(text || '').replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m));

/* ══════════════════════════════════════════════════════════
 * 동료 — 회사 · 협업
 * ══════════════════════════════════════════════════════════ */
const WORK = {
  modeDefault: 'work',
  pageLabel: '오늘 협업',
  scoreLabel: '오늘 협업 지수',
  lineLabel: '오늘 협업 한 줄',
  bondsLabel: '오늘 둘의 업무 기운',
  timeLabel: '잘 통하는 때',
  openLabel: '먼저 건넬 업무 말',
  avoidLabel: '피할 보고 말투',
  planLabel: '오늘 협업할 때',
  planSide: '짧게',
  topicLabel: '직장 대화 주제',
  cautionLabel: '조심할 점',
  talkLead: '지금 바로 보낼 업무 톡',
  talkCardLabel: '업무 말투가 통하는 자리',
  handMode: '일할 땐 결론부터, 한 줄로',
  handLife: '일 끝나고는 사람으로 먼저',
  stateLabel: (name) => `${name} 업무 컨디션`,
  rows: { action: '업무 요청 순서', more: '하나 더', place: '어울리는 자리', mood: '분위기' },
  bonds: ({ a, b, bondA, bondB }) => `${withName(a.name, '은', '는')} ${bondA} · ${b.name} 님은 ${bondB}`,
  head: {
    smooth: [
      '오늘은 말이 잘 먹히는 날이에요',
      '같이 하면 일이 빨리 풀리는 날이에요',
      '오늘은 물어보면 바로 통하는 날이에요',
      '요청을 꺼내기 좋은 날이에요',
    ],
    mixed: [
      '말을 한 번 고르면 훨씬 편한 날이에요',
      '급한 것만 정리하고 나머지는 내일로 넘기세요',
      '반 박자 늦게 말하면 부드러운 날이에요',
    ],
    caution: [
      '오늘은 확인을 한 번 더 하는 날이에요',
      '새로 벌이기보다 정리만 하는 게 나은 날이에요',
      '말이 세게 들릴 수 있는 날이에요',
    ],
  },
  quote: {
    smooth: [
      '같이 하면 속도가 붙는 날이에요.',
      '설명을 줄여도 통하는 날이에요.',
      '오늘 정한 건 오늘 끝까지 가요.',
    ],
    mixed: [
      '말은 짧게, 확인은 한 번 더.',
      '서로 반 박자씩만 양보하면 풀려요.',
      '결정은 미루고 정리부터 하면 편해요.',
    ],
    caution: [
      '오늘은 결론을 서두르지 마세요.',
      '확인 한 번이 오늘 하루를 편하게 만들어요.',
      '새 일은 내일 꺼내는 게 좋아요.',
    ],
  },
  state: {
    up: [
      { line: '{name} 님은 오늘 일이 손에 잡히는 날이에요.', tip: '요청을 꺼내기 좋은 날이라 먼저 말 걸어 보세요.' },
      { line: '{name} 님은 오늘 머리가 잘 돌아가요.', tip: '확인받기 좋은 날이에요. 오전에 물어보세요.' },
    ],
    ok: [
      { line: '{name} 님은 오늘 무난하게 돌아가는 날이에요.', tip: '급하지 않으면 점심 지나서 말 꺼내세요.' },
      { line: '{name} 님은 오늘 평소 속도로 일하고 있어요.', tip: '한 번에 한 가지만 부탁하면 바로 받아요.' },
    ],
    low: [
      { line: '{name} 님은 오늘 할 일이 겹쳐 있어요.', tip: '요청은 하나로 줄이고 마감은 내일로 잡아 주세요.' },
      { line: '{name} 님은 오늘 손이 모자란 날이에요.', tip: '대신 해줄 수 있는 걸 먼저 말하면 훨씬 편해해요.' },
    ],
    spent: [
      { line: '{name} 님은 오늘 머리가 꽉 차 있어요.', tip: '오늘은 결정을 미루고 내일 다시 물어보세요.' },
      { line: '{name} 님은 오늘 정신이 없는 날이에요.', tip: '긴 설명 말고 한 줄로만 남겨 주세요.' },
    ],
  },
  openers: [
    '{b} 님, 어제 정리한 것 하나만 확인하고 싶어요.',
    '10분만 보실래요? 지난번 건 초안만 잡아뒀어요.',
    '오늘 오후에 5분만 시간 되세요?',
    '그 건 제가 정리해서 공유드릴게요. 방향만 봐 주세요.',
    '점심 드시고 커피 한잔하실래요? 어제 얘기 마저요.',
    '바쁘신 거 알지만 이거 하나만 봐 주세요.',
    '{b} 님 방식이 더 나을 것 같아요. 어떻게 보세요?',
    '오늘 일정 빡빡하시죠? 급한 건 내일 봐 주세요.',
  ],
  avoid: [
    '“이거 왜 이렇게 됐어요?” 같은 추궁',
    '“그건 제 일이 아니에요” 같은 선 긋기',
    '“아까 말씀드렸잖아요” 같은 받아치기',
    '“대충 하면 안 되죠” 같은 평가',
    '여럿 앞에서 “언제까지 되세요?”',
    '“원래 이렇게 하는 거예요” 같은 무시',
  ],
  action: {
    smooth: [
      '결론부터 말하고 이유는 두 줄로 줄이면 오늘은 바로 통해요.',
      '요청은 하나로 묶어서 한 번에 말하면 오늘은 잘 먹혀요.',
      '지금 정할 수 있는 건 지금 정하고 나머지는 내일로 넘기세요.',
    ],
    mixed: [
      '결론, 이유, 마감 순서로 한 번에 말하면 오해가 줄어요.',
      '결정은 얼굴 보고 하고 확인은 메신저 한 줄로 끝내세요.',
      '요청은 한 사람씩 — 둘을 같이 부르면 이야기가 섞여요.',
    ],
    caution: [
      '요청은 한 건만 하고 두 개를 같이 꺼내지 마세요.',
      '진행 얘기보다 확인부터 하는 쪽이 오늘은 빨라요.',
      '마감을 오늘로 잡지 말고 하루 여유를 두세요.',
    ],
  },
  more: [
    '확인은 메신저 한 줄로, 결정은 얼굴 보고 하는 게 좋아요.',
    '마감을 정할 때 여유를 하루 두면 훨씬 편해져요.',
    '자료는 한 장으로 줄여서 보여 주세요.',
    '회의 끝에 누가 뭘 하기로 했는지만 한 줄로 남기세요.',
    '중간 보고를 한 번 넣으면 마무리가 훨씬 가벼워져요.',
  ],
  place: [
    '회의실에서 10분만',
    '점심 먹고 커피 한잔',
    '티타임에 잠깐',
    '메신저로 짧게',
    '자리에서 5분',
    '퇴근 전에 10분',
  ],
  mood: [
    '잡담 반, 용건 반이 오늘은 잘 맞아요.',
    '짧게 끝내는 쪽이 서로 편해요.',
    '결론을 정해두고 헤어지면 깔끔해요.',
    '편하게 웃으면서 시작하는 게 좋아요.',
  ],
  topics: [
    '요즘 어떤 일이 제일 재밌어요?',
    '이번 주에 제일 바빴던 건 뭐였어요?',
    '팀에서 요즘 자주 도는 얘기가 있어요?',
    '점심은 보통 어디서 드세요?',
    '요즘 새로 배우는 업무 있어요?',
    '이번 주에 하나만 줄인다면 뭘 줄이고 싶어요?',
    '주말엔 보통 어떻게 쉬세요?',
  ],
  caution: [
    '업무 갈등은 사실 확인부터 하고 추측으로 말하지 마세요.',
    '메신저로 길게 쓰면 말투가 세게 읽혀요 — 짧게 끊어 보내세요.',
    '일이 꼬였을 때 누구 탓으로 읽히는 말은 오늘 조심하세요.',
    '칭찬과 지적을 한 메시지에 담으면 지적만 남아요.',
  ],
  talk: [
    '아까 말씀하신 건 초안만 먼저 잡아뒀어요. 오후에 10분만 보실래요?',
    '점심 먹고 잠깐 커피 한잔하실래요? 아까 건 정리할 겸요',
    '오늘 회의 내용 정리해서 공유드렸어요. 빠진 거 있으면 알려주세요.',
    '그 건 제가 오전까지 정리해서 다시 말씀드릴게요.',
    '바쁘실 텐데 급한 건 아니에요. 내일 봐 주셔도 됩니다.',
    '어제 말씀하신 부분, 제가 이렇게 이해했는데 맞나요?',
    '이번 건 제가 먼저 해볼게요. 막히면 바로 말씀드릴게요.',
    '오늘 안에 다 안 되면 내일 오전에 마무리해도 될까요?',
  ],
  modeRows: ({ a, b, origin, roleLine }) => [
    { k: '역할 분담', v: roleLine?.line || '' },
    { k: '내 몫', v: sideOf(origin.work.a, a.name) },
    { k: `${b.name} 몫`, v: sideOf(origin.work.b, b.name) },
    { k: '부딪히는 지점', v: origin.work.diff },
    { k: '보고·요청 요령', v: origin.meet.tip || origin.meet.line },
  ],
  lifeRows: ({ a, b, origin }) => [
    { k: '내 쪽', v: sideOf(origin.life.a, a.name) },
    { k: `${b.name} 쪽`, v: sideOf(origin.life.b, b.name) },
    { k: '서운한 날', v: origin.life.diff },
    { k: '편해지는 법', v: origin.life.comfort },
  ],
};

/* ══════════════════════════════════════════════════════════
 * 연인 — 연애 · 데이트
 * ══════════════════════════════════════════════════════════ */
const LOVE = {
  modeDefault: 'life',
  pageLabel: '오늘 연애',
  scoreLabel: '오늘 연애 지수',
  lineLabel: '오늘 연애 한 줄',
  bondsLabel: '오늘 둘의 마음 기운',
  timeLabel: '마음이 열리는 때',
  openLabel: '먼저 건넬 다정한 말',
  avoidLabel: '피할 말',
  planLabel: '오늘 만날 때',
  planSide: '천천히',
  topicLabel: '연인 대화 주제',
  cautionLabel: '조심할 점',
  talkLead: '지금 바로 보낼 카톡',
  talkCardLabel: '다정함이 통하는 자리',
  handMode: '같이 일할 땐 짧게, 결론만',
  handLife: '사석에선 한 박자 천천히',
  stateLabel: (name) => `${name} 마음 컨디션`,
  rows: { action: '오늘 할 것', more: '하나 더', place: '어울리는 자리', mood: '분위기' },
  bonds: ({ a, b, bondA, bondB }) => `${withName(a.name, '은', '는')} ${bondA} · ${withName(b.name, '은', '는')} ${bondB}`,
  head: {
    smooth: [
      '오늘은 마음이 잘 통하는 날이에요',
      '먼저 말 걸면 더 좋아하는 날이에요',
      '오늘은 같이 있으면 편안한 날이에요',
      '손 내밀면 바로 잡아주는 날이에요',
    ],
    mixed: [
      '말 한 마디를 아껴두면 좋은 날이에요',
      '오늘은 확인보다 다정한 말이 먼저예요',
      '서두르지 않으면 마음이 더 가까워져요',
    ],
    caution: [
      '오늘은 말이 세게 들릴 수 있어요',
      '서운한 게 있어도 한 번만 참아보세요',
      '오늘은 따지기보다 안아주는 쪽이 나아요',
    ],
  },
  quote: {
    smooth: [
      '먼저 손 내밀면 오늘은 바로 풀려요.',
      '같이 있는 것만으로 마음이 채워지는 날이에요.',
      '오늘 한 말이 오래 남아요. 다정하게 말하세요.',
    ],
    mixed: [
      '다정한 말 한 마디가 오늘 제일 세요.',
      '확인보다 안심시키는 말이 먼저예요.',
      '오늘은 묻기보다 먼저 챙겨 주세요.',
    ],
    caution: [
      '오늘은 따지지 말고 안아주는 쪽이 이겨요.',
      '짧게 말하고 오늘은 넘어가 주세요.',
      '서운한 마음은 내일 말해도 늦지 않아요.',
    ],
  },
  state: {
    up: [
      { line: '{name} 쪽은 오늘 기분이 좋아요.', tip: '먼저 다가가면 오늘은 잘 받아줘요.' },
      { line: '{name} 쪽은 오늘 마음이 가벼워 보여요.', tip: '하고 싶었던 말이 있으면 오늘 꺼내 보세요.' },
    ],
    ok: [
      { line: '{name} 쪽은 오늘 평소 같아요.', tip: '무난한 날이라 작은 말도 잘 먹혀요.' },
      { line: '{name} 쪽은 오늘 조용히 자기 하루를 보내요.', tip: '먼저 안부를 물으면 대화가 편하게 열려요.' },
    ],
    low: [
      { line: '{name} 쪽은 오늘 조금 지쳐 보여요.', tip: '오늘은 물어보기보다 먼저 챙겨 주세요.' },
      { line: '{name} 쪽은 오늘 말수가 적어요.', tip: '연락이 짧아도 서운해하지 말고 기다려 주세요.' },
    ],
    spent: [
      { line: '{name} 쪽은 오늘 마음이 무거워 보여요.', tip: '말로 풀려 하지 말고 곁에 있어 주세요.' },
      { line: '{name} 쪽은 오늘 혼자 있고 싶어 해요.', tip: '오늘은 짧게 안부만 남기고 기다려 주세요.' },
    ],
  },
  openers: [
    '오늘 하루 어땠어? 힘들었으면 말해줘.',
    '생각보다 네 얼굴 보고 싶어서 연락했어.',
    '오늘 뭐 먹었어? 나는 네가 해주는 거 생각났어.',
    '이따 시간 되면 잠깐 통화할래? 별일은 아니고 그냥.',
    '요즘 네가 애쓰는 거 알아. 고맙다는 말 하고 싶었어.',
    '오늘 좀 힘들었으면 나한테 다 쏟아도 돼.',
    '오늘 하루 중에 네가 제일 좋아했던 순간 뭐야?',
    '이따 저녁에 뭐 해? 같이 있으면 좋겠어.',
  ],
  avoid: [
    '“내가 몇 번 말했어” 같은 따짐',
    '“네가 그러니까” 같은 탓',
    '“알아서 해” 같은 끝내기',
    '바쁜 날 “왜 연락이 없어”',
    '“다들 그렇다던데” 같은 비교',
    '“아무것도 아니야” 같은 넘기기',
  ],
  action: {
    smooth: [
      '먼저 안부를 묻고 하고 싶은 말은 그다음에 꺼내세요.',
      '오늘 만나면 다음에 볼 날까지 정해 두면 마음이 편해져요.',
      '지금 고맙다는 말을 한 번 하면 오늘 하루가 좋게 남아요.',
    ],
    mixed: [
      '말로 풀기 전에 먼저 챙겨 주면 오늘은 잘 풀려요.',
      '오늘은 짧게 만나도 되니 다정하게 헤어지세요.',
      '물어보기 전에 한 번만 더 기다려 주세요.',
    ],
    caution: [
      '하고 싶은 말은 하나만 골라서 부드럽게 꺼내세요.',
      '오늘은 따지지 말고 안아주고 끝내는 게 좋아요.',
      '감정이 올라오면 대화는 내일로 미루세요.',
    ],
  },
  more: [
    '짧게라도 손 잡고 걷는 시간을 넣어 보세요.',
    '사진 한 장 남기면 나중에 그날을 다시 꺼내 볼 수 있어요.',
    '고맙다는 말을 한 번 크게 해 주세요.',
    '오늘은 상대가 좋아하는 걸 하나 골라 주세요.',
    '헤어지기 전에 다음에 하고 싶은 걸 하나 말해 두세요.',
  ],
  place: [
    '조용한 저녁 식사',
    '해 질 무렵 산책',
    '사람 적은 카페',
    '집 앞에서 잠깐 걷기',
    '오늘은 집에서 편하게',
    '차 안에서 수다',
  ],
  mood: [
    '말수 적어도 괜찮은 분위기가 좋아요.',
    '밝게 웃는 쪽이 오늘은 잘 맞아요.',
    '조용한 쪽이 오히려 마음이 가까워져요.',
    '서두르지 않고 천천히 있는 게 좋아요.',
  ],
  topics: [
    '오늘 하루 중에 제일 좋았던 순간은?',
    '요즘 네가 자주 생각하는 게 뭐야?',
    '이번 주말에 같이 뭐 하고 싶어?',
    '어렸을 때 제일 좋아하던 장소 있어?',
    '요즘 나한테 서운한 것 있어?',
    '우리 처음 만났을 때 기억나?',
    '올해 안에 같이 하고 싶은 거 하나 있어?',
  ],
  caution: [
    '서운함은 오늘 하나만 꺼내세요 — 다 꺼내면 부딪혀요.',
    '말보다 먼저 안아주면 오늘은 잘 풀려요.',
    '답장이 늦어도 의미를 붙이지 마세요.',
    '다른 사람과 비교하는 말은 오늘 특히 오래 남아요.',
  ],
  talk: [
    '오늘 많이 바빴지? 이따 저녁엔 내가 맛있는 거 사 갈게',
    '아까 말 짧았던 거 미안, 바빠서 그랬어. 이따 전화할게',
    '오늘 하루 어땠어? 보고 싶다는 말 하려고 연락했어',
    '이따 시간 되면 잠깐 통화할래? 별일은 아니야',
    '오늘 네가 생각나서 사진 보다가 연락했어 ㅎㅎ',
    '고생 많았어. 오늘은 푹 쉬어',
    '내일 같이 저녁 먹자. 네가 먹고 싶은 거 골라',
    '오늘 하루 수고했어. 자러 가기 전에 한 번만 연락해줘',
  ],
  modeRows: ({ a, b, origin, archKey, seed }) => [
    { k: '내 마음', v: sideOf(origin.life.a, a.name) },
    { k: `${b.name} 마음`, v: sideOf(origin.life.b, b.name) },
    { k: '감정선', v: LOVE_LINE[archKey] || origin.life.diff },
    { k: '서운한 날', v: origin.life.diff },
    { k: '다정함 표현법', v: pick(AFFECTION, `${seed}|care`) },
  ],
  workRows: ({ a, b, origin, roleLine }) => [
    { k: '역할 분담', v: roleLine?.line || '' },
    { k: '내 몫', v: sideOf(origin.work.a, a.name) },
    { k: `${b.name} 몫`, v: sideOf(origin.work.b, b.name) },
    { k: '부딪히는 지점', v: origin.work.diff },
    { k: '요령', v: origin.meet.tip || origin.meet.line },
  ],
};

/* ══════════════════════════════════════════════════════════
 * 친구 — 수다 · 모임
 * ══════════════════════════════════════════════════════════ */
const FRIEND = {
  modeDefault: 'life',
  pageLabel: '오늘 모임',
  scoreLabel: '오늘 모임 텐션',
  lineLabel: '오늘 모임 한 줄',
  bondsLabel: '오늘 둘의 기분 기운',
  timeLabel: '분위기 좋은 때',
  openLabel: '먼저 던질 말',
  avoidLabel: '선 넘는 말 주의',
  planLabel: '오늘 만날 때',
  planSide: '가볍게',
  topicLabel: '친구 수다 주제',
  cautionLabel: '조심할 점',
  talkLead: '지금 바로 보낼 톡',
  talkCardLabel: '말투가 통하는 자리',
  handMode: '일로 만난 사이라도 결론은 한 줄로',
  handLife: '편하게, 대신 선은 지키기',
  stateLabel: (name) => `${name} 기분 컨디션`,
  rows: { action: '같이 하기 좋은 것', more: '하나 더', place: '어울리는 자리', mood: '분위기' },
  bonds: ({ a, b, bondA, bondB }) => `${withName(a.name, '은', '는')} ${bondA} · ${withName(b.name, '은', '는')} ${bondB}`,
  head: {
    smooth: [
      '오늘 만나면 웃음이 끊기지 않아요',
      '오늘은 편하게 놀기 좋은 날이에요',
      '오늘은 부르면 바로 나올 날이에요',
      '아무 얘기나 해도 재밌는 날이에요',
    ],
    mixed: [
      '오늘은 가볍게 한잔이 딱이에요',
      '농담은 한 번만, 나머지는 편하게',
      '오늘은 짧게 만나도 충분해요',
    ],
    caution: [
      '오늘은 말이 세게 튈 수 있어요',
      '오늘은 놀리지 말고 그냥 들어주세요',
      '오늘은 진지한 얘기를 꺼내지 마세요',
    ],
  },
  quote: {
    smooth: [
      '오늘은 웃으면서 하루가 다 가요.',
      '아무 말 안 해도 편한 날이에요.',
      '오늘 한 번 웃으면 오래 남아요.',
    ],
    mixed: [
      '적당히 놀리고 적당히 챙기면 좋은 날이에요.',
      '오늘은 리액션만 잘해도 분위기가 좋아요.',
      '길게 끌지 말고 한 번 만나고 헤어지세요.',
    ],
    caution: [
      '오늘은 웃으면서 넘어가는 쪽이 좋아요.',
      '농담이 선을 넘기 쉬운 날이에요.',
      '오늘은 그냥 들어주는 쪽이 좋아요.',
    ],
  },
  state: {
    up: [
      { line: '{nameOn} 오늘 기분이 올라가 있어요.', tip: '지금 톡하면 바로 답 올 확률이 높아요.' },
      { line: '{nameOn} 오늘 말이 많아질 것 같아요.', tip: '먼저 만나자고 하면 흔쾌히 나와요.' },
    ],
    ok: [
      { line: '{nameOn} 오늘 평소 같아요.', tip: '편하게 말 걸어도 되는 날이에요.' },
      { line: '{nameOn} 오늘 조용히 지나가는 날이에요.', tip: '가볍게 안부만 던져도 좋아요.' },
    ],
    low: [
      { line: '{nameOn} 오늘 좀 가라앉아 보여요.', tip: '오늘은 놀리지 말고 먼저 물어봐 주세요.' },
      { line: '{nameOn} 오늘 말수가 적어요.', tip: '만나자는 말보다 안부가 먼저예요.' },
    ],
    spent: [
      { line: '{nameOn} 오늘 기운이 빠져 있어요.', tip: '오늘은 만나자는 말 대신 안부만 남겨 보세요.' },
      { line: '{nameOn} 오늘 혼자 쉬고 싶어 해요.', tip: '다음에 보자는 말이 오히려 고마워요.' },
    ],
  },
  openers: [
    '야 오늘 저녁 시간 됨? 별일 없으면 잠깐 얼굴이나 보자',
    '아까 톡 왜 이렇게 웃김 ㅋㅋ 오늘 퇴근하고 뭐 해?',
    '오늘 뭐 먹었어? 나는 아직도 고민 중',
    '이번 주말에 한 번 모이자. 시간 맞춰 볼까?',
    '너 요즘 뭐 하고 지내? 궁금해서 연락했다',
    '오늘 뭔가 하나 터졌는데 만나면 얘기해줄게',
    '집 앞 카페에서 잠깐 볼래? 한 30분만',
    '너가 좋아하던 거 생각나서 연락했어 ㅋㅋ',
  ],
  avoid: [
    '“너는 맨날 그래” 같은 단정',
    '남들 앞에서 놀리는 말',
    '“그게 뭐가 고민이야” 같은 넘기기',
    '돈 얘기를 농담으로 꺼내기',
    '“너 없어도 잘 놀아” 같은 시험',
    '다른 친구와 비교하는 말',
  ],
  action: {
    smooth: [
      '먼저 만나자고 말해 보세요 — 오늘은 상대도 기다려요.',
      '같이 몸을 움직이는 쪽이 앉아 있는 것보다 잘 맞아요.',
      '사진 한 장 남겨 두면 오래 기억에 남아요.',
    ],
    mixed: [
      '오늘은 짧게 만나는 게 좋아요 — 길면 이야기가 무거워져요.',
      '먹는 걸 먼저 정하면 나머지가 편해져요.',
      '농담은 한 번만 하고 두 번째부터는 들어주세요.',
    ],
    caution: [
      '진지한 얘기는 다음으로 미루고 가볍게 끝내세요.',
      '술은 한 잔만 — 오늘은 말이 세게 나가기 쉬워요.',
      '오늘은 안부만 남기고 다음에 보는 것도 좋아요.',
    ],
  },
  more: [
    '마지막에 다음 약속을 잡아 두면 사이가 끊기지 않아요.',
    '사진은 한 장만. 많이 찍으면 오히려 자리가 어색해져요.',
    '안부를 먼저 물으면 오늘 대화가 길게 이어져요.',
    '누가 뭘 낼지 미리 정하면 계산할 때 편해요.',
    '헤어지기 전에 다음에 먹을 걸 하나 정해 두세요.',
  ],
  place: [
    '동네 호프집',
    '집 앞 카페',
    '포장해서 집에서',
    '야식 먹을 곳',
    '가볍게 걸을 수 있는 코스',
    '조용한 골목 식당',
  ],
  mood: [
    '시끄러운 쪽이 오늘은 잘 맞아요.',
    '조용히 수다 떠는 쪽이 편해요.',
    '오래 있어도 지루하지 않은 자리가 좋아요.',
    '편하게 웃을 수 있는 자리가 제일이에요.',
  ],
  topics: [
    '요즘 제일 웃겼던 일 뭐야?',
    '요즘 뭐 보면서 지내?',
    '이번 주에 뭐가 제일 힘들었어?',
    '최근에 산 것 중에 제일 만족한 거 있어?',
    '너 요즘 어디 자주 가?',
    '우리 몇 년 됐지? 처음 만났을 때 기억나?',
    '요즘 새로 시작한 거 있어?',
  ],
  caution: [
    '농담이 선을 넘기 쉬워요 — 상대가 웃어도 한 번은 멈추세요.',
    '자존심 건드리는 얘기는 오늘은 넘어가세요.',
    '돈이나 연애 얘기는 상대가 먼저 꺼낼 때만 하세요.',
    '다른 친구 얘기로 화제를 돌리면 오늘은 오해가 생겨요.',
  ],
  talk: [
    '야 오늘 저녁 시간 됨? 별일 없으면 잠깐 얼굴이나 보자',
    '아까 톡 왜 이렇게 웃김 ㅋㅋ 오늘 퇴근하고 뭐 해?',
    '오늘 한잔 어때? 안 마셔도 되고 그냥 얼굴 보자',
    '너 요즘 바쁜가 보다. 시간 될 때 한 번 보자',
    '이거 네가 좋아할 것 같아서 보냄 ㅋㅋ',
    '오늘 뭐 먹었어? 나는 아직도 고민 중',
    '이번 주말에 한 번 보자. 시간 맞춰 볼까?',
    '별일은 아닌데 그냥 네 생각나서 ㅋㅋ',
  ],
  modeRows: ({ a, b, origin, seed }) => [
    { k: '내 쪽', v: sideOf(origin.life.a, a.name) },
    { k: `${b.name} 쪽`, v: sideOf(origin.life.b, b.name) },
    { k: '거리감', v: pick(DISTANCE, `${seed}|distance`) },
    { k: '티키타카 요령', v: pick(TIKI, `${seed}|tiki`) },
    { k: '요령', v: origin.meet.tip || origin.meet.line },
  ],
  workRows: ({ a, b, origin, roleLine }) => [
    { k: '역할 분담', v: roleLine?.line || '' },
    { k: '내 몫', v: sideOf(origin.work.a, a.name) },
    { k: `${b.name} 몫`, v: sideOf(origin.work.b, b.name) },
    { k: '부딪히는 지점', v: origin.work.diff },
    { k: '요령', v: origin.meet.tip || origin.meet.line },
  ],
};

/* ── 관계별 3장 보조 문구 ── */
const AFFECTION = [
  '말보다 먼저 손을 잡아 주세요.',
  '고맙다는 말을 한 번 더 하면 그날이 좋게 남아요.',
  '오늘은 상대가 좋아하는 걸 하나 골라 주세요.',
  '짧아도 좋으니 다정한 말을 한 번 남기세요.',
  '헤어지기 전에 안아 주면 하루가 다르게 남아요.',
];

const DISTANCE = [
  '연락 텀이 길어도 사이가 멀어진 건 아니에요.',
  '오늘은 각자 바쁜 게 당연한 사이예요.',
  '가끔은 만나지 않는 게 사이를 오래 가게 해요.',
  '너무 자주 붙으면 오히려 말이 거칠어질 수 있어요.',
  '서로 사는 게 달라도 만나면 바로 붙는 사이예요.',
];

const TIKI = [
  '받아치는 말보다 한 번 더 웃어주는 쪽이 잘 맞아요.',
  '농담은 짧게, 리액션은 크게 하면 분위기가 좋아요.',
  '한 사람이 말할 때 한 사람은 듣는 순서를 지키면 편해요.',
  '같이 웃을 거리를 하나 찾아두면 대화가 잘 이어져요.',
  '말 끊지만 말고 한 번은 물어봐 주면 훨씬 편해져요.',
];

/** '미영 쪽은 …'에서 이름표를 덜어 낸다 — 행 라벨에 이미 이름이 있다 */
function sideOf(text, name) {
  const t = String(text || '');
  const n = String(name || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return t.replace(new RegExp(`^${n}\\s*쪽은\\s*`), '').replace(new RegExp(`^${n}\\s*`), '');
}

const PACKS = { 동료: WORK, 연인: LOVE, 친구: FRIEND };

export function dailyPackOf(rel) {
  return PACKS[rel] || FRIEND;
}

/**
 * 그 날 · 그 쌍 · 그 관계의 오늘케미 문구 한 벌
 * @param {{rel:string, a:object, b:object, pair:object, day:object, golden:string, origin:object, roleLine:object}} ctx
 */
export function pairDailyOf(ctx) {
  const { rel, a, b, pair, day, golden = '', origin, roleLine } = ctx;
  const pack = dailyPackOf(rel);
  const date = pair?.today?.iljin?.date || '';
  const root = `${pair?.pairKey || ''}|${date}|${rel}`;
  const verdict = day?.verdict || 'mixed';
  const level = day?.level || 'ok';
  const between = day?.between || {};
  const vars = { a: a?.name || '', b: b?.name || '', name: b?.name || '', nameOn: withName(b?.name || '', '은', '는') };

  const statePool = pack.state[level] || pack.state.ok;
  const st = pick(statePool, `${root}|state|${level}`);

  const rowCtx = { a, b, origin, roleLine, archKey: pair?.archKey, seed: root };
  const rowsFor = (mode) => {
    if (mode === 'work') return (pack.workRows || pack.modeRows)(rowCtx);
    return (pack.lifeRows || pack.modeRows)(rowCtx);
  };

  return {
    rel,
    modeDefault: pack.modeDefault,
    pageLabel: pack.pageLabel,
    scoreLabel: pack.scoreLabel,
    lineLabel: pack.lineLabel,
    bondsLabel: pack.bondsLabel,
    timeLabel: pack.timeLabel,
    openLabel: pack.openLabel,
    avoidLabel: pack.avoidLabel,
    planLabel: pack.planLabel,
    planSide: pack.planSide,
    topicLabel: pack.topicLabel,
    cautionLabel: pack.cautionLabel,
    talkLead: pack.talkLead,
    talkCardLabel: pack.talkCardLabel,
    handMode: pack.handMode,
    handLife: pack.handLife,
    stateLabel: pack.stateLabel(b?.name || ''),
    rowLabels: pack.rows,

    head: pick(pack.head[verdict] || pack.head.mixed, `${root}|head|${verdict}`),
    lineQuote: pick(pack.quote[verdict] || pack.quote.mixed, `${root}|quote|${verdict}`),
    stateLine: fill(st.line, vars),
    stateTip: st.tip,
    bondsText: pack.bonds({ a, b, bondA: between.bondA || '', bondB: between.bondB || '' }),
    opener: fill(pick(pack.openers, `${root}|open|${level}`), vars),
    avoidText: pick(pack.avoid, `${root}|avoid|${verdict}`),
    action: pick(pack.action[verdict] || pack.action.mixed, `${root}|action|${verdict}`),
    action2: pick(pack.more, `${root}|more`),
    place: pick(pack.place, `${root}|place`),
    mood: pick(pack.mood, `${root}|mood`),
    topic: pick(pack.topics, `${root}|topic|${level}`),
    topics: pack.topics,
    caution: pick(pack.caution, `${root}|caution|${verdict}`),
    talkSay: pick(pack.talk, `${root}|talk|${verdict}`),
    workRows: rowsFor('work'),
    lifeRows: rowsFor('life'),
  };
}
