/**
 * 오늘 탭 — 내 사주 일상팁 8가지 · 속사정 10가지 (v14.5.1)
 *
 *  계산 재료는 전부 core 가 이미 낸 값만 쓴다:
 *    app.me · app.sajuDetail · app.self · app.today(일진) · app.todayFortune · app.todayHub · app.dailyWellbeing
 *  문장 포맷은 쌍 궁합(pairDetail.js)과 같은 모양(deck + popup)을 쓴다.
 *  규칙:
 *    · 스토리텔링 + `사주로 보면`(why) 박스 핵심 근거 · 해명식 계산 문체 금지
 *    · 금지어(정해진 금지 목록) 0건
 *    · 등록된 다른 사람 이름 0건 · 자물쇠·결제 문구 0건
 *    · 같은 팝업·팝업끼리 중복 문장 없음
 */
import {
  ELEMENT_LABEL, GENERATES, CONTROLS, tenGod, TEN_GOD_GROUP,
  branchRelation, branchRelationIn, stemRelation, tomorrowIljinOf,
} from '../core/saju.js';
import { todayScore, decisionOf } from '../core/todayFortune.js';

const el = (e) => ELEMENT_LABEL[e] || e || '';
const BR_MAIN = { 자: '계', 축: '기', 인: '갑', 묘: '을', 진: '무', 사: '병', 오: '정', 미: '기', 신: '경', 유: '신', 술: '무', 해: '임' };
const DEC_MARK = { O: '○', X: '×', '△': '△' };
const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];

export const TODAY_BASIC_TITLES = [
  '일·결정', '돈·소비', '말·대인', '몸·컨디션', '집중 시간', '행운 3종', '인간관계', '밤 마무리',
];
export const TODAY_BASIC_SUBS = [
  '오늘 승부 볼 일과 미룰 일',
  '지갑 열리는 순간 vs 돈 모이는 자리',
  '오늘 잘 먹히는 말투와 삼갈 말',
  '오늘 컨디션·피로 포인트·잘 맞는 한 입',
  '하루 중 기운이 가장 또렷한 골든타임',
  '오늘의 색·방향·장소',
  '오늘 끌리는 사람 vs 실제로 도움 되는 사람',
  '잠들기 전 비울 생각 하나와 오늘의 부적',
];
export const TODAY_DETAIL_TITLES = [
  '용신 · 부족한 기운', '십성 작용', '합 · 충 · 형', '귀인 · 신살', '공망 체크',
  '협상 · 보고', '연애 · 썸', '지출 · 투자', '멘탈 · 감정', '내일 예고',
];
export const TODAY_DETAIL_SUBS = [
  '오늘 일진이 부족한 기운을 채우는지, 넘치는 기운을 더 얹는지',
  '오늘 들어온 십성이 내 일상에 일으키는 사건',
  '오늘 일진이 내 사주 네 기둥 중 어느 곳을 흔드는지',
  '천을귀인·도화·역마·화개 등 오늘 켜지는 살과 활용법',
  '오늘 비어 있는 칸(공망)이 걸려서 헛수고하기 쉬운 영역',
  '오늘 윗사람·거래처·동료 설득이 먹히는 방식',
  '오늘 상대에게 내가 어떻게 비치는지, 먼저 움직일 타이밍',
  '충동결제 주의 구간과 큰돈 결정 가능 여부',
  '오늘 유독 예민해지는 트리거와 풀어내는 법',
  '내일 일진으로 넘어갈 때 오늘 밤 미리 챙길 1가지',
];

/* ── 조사·씨앗 도우미 ─────────────────────────────────────── */

function finalOf(w) {
  const s = String(w || '').trim();
  const c = s.charCodeAt(s.length - 1);
  return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0;
}
const josa = (w, withF, withoutF) => `${w}${finalOf(w) ? withF : withoutF}`;
const josaPart = (w, withF, withoutF) => (finalOf(w) ? withF : withoutF);

function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) % 1000003;
  return h;
}
const pickBy = (list, seed) => (list && list.length ? list[hashStr(String(seed)) % list.length] : '');
const elCount = (sd, e) => Number((sd?.bars || []).find((b) => b.e === e)?.n ?? 0);

const decLabelOf = (code) => (code === 'O' ? '진행해도 됨' : code === '△' ? '확인하고 결정' : '오늘은 미루기');
const TIER_WORD = { good: '좋음', flat: '무난함', low: '낮음' };

const PILLAR_AREA = {
  year: { label: '연주', area: '윗세대와 어린 시절의 기반', word: '집안·윗사람' },
  month: { label: '월주', area: '일과 사회, 부모·형제', word: '일·직장' },
  day: { label: '일주', area: '나 자신과 배우자', word: '나·가까운 사이' },
  hour: { label: '시주', area: '후배·자식과 앞날의 계획', word: '앞날·계획' },
};
const PILLAR_KEYS = ['year', 'month', 'day', 'hour'];

const GROUP_AREA = {
  비겁: { label: '또래·경쟁·내 몫', line: '동료·친구 사이와 내 몫을 챙기는 일' },
  식상: { label: '말·표현·결과물', line: '말과 글, 아이디어를 꺼내는 일' },
  재성: { label: '돈·거래·현실 감각', line: '돈과 거래, 현실적인 계산' },
  관성: { label: '규칙·일정·윗사람', line: '규칙과 일정, 윗사람과의 약속' },
  인성: { label: '공부·문서·휴식', line: '배움과 문서, 쉬어 가는 시간' },
};

/* 일진 지지의 정기(본기) 글자로 십성을 본다 — 열 글자 별 작용 */
const GOD_EVENT = {
  비견: {
    head: '내가 앞에 서는 쪽으로 기운이 쏠려요',
    day: '회의나 약속에서 내 의견을 먼저 꺼내게 되고, 내 몫을 직접 챙겨야 하는 일이 생겨요.',
    good: '혼자 결정할 일을 끝까지 밀어내기 좋아요. 같은 처지의 동료와 손을 맞대면 속도가 붙어요.',
    care: '남의 일까지 내 일처럼 떠안으면 저녁에 기운이 텅 비어요. 하나는 정중히 넘기세요.',
  },
  겁재: {
    head: '경쟁과 비교가 먼저 눈에 들어와요',
    day: '내 자리를 누가 건드리거나, 남이 내 공을 가져가는 장면이 보이는 날이에요.',
    good: '내 실력을 숫자와 결과로 보여주면 오히려 평가가 올라가요. 승부는 짧고 분명하게.',
    care: '이기려는 말이 나오기 쉬워요. 한 번 묻고 답하면 싸움이 줄어요.',
  },
  식신: {
    head: '하고 싶은 말과 재주가 밖으로 나와요',
    day: '먹고 마시는 자리, 편하게 웃는 자리에서 이야기가 잘 열려요. 설명도 평소보다 부드러워져요.',
    good: '발표·상담·글쓰기처럼 꺼내 보여주는 일이 잘 먹혀요. 하나를 끝까지 다듬어 보여주세요.',
    care: '편해서 흐트러지기 쉬워요. 마감 하나만 정해두면 좋은 쪽만 남아요.',
  },
  상관: {
    head: '톡 쏘는 말과 새 시도가 튀어나와요',
    day: '틀린 걸 바로 짚거나, 남들이 안 해본 방식을 꺼내게 되는 날이에요.',
    good: '개선 아이디어를 내거나 낡은 방식을 바꾸는 자리에서 힘이 나요. 대신 윗사람에게는 순서대로 말하세요.',
    care: '정면으로 반박하면 오늘은 세게 읽혀요. 확인하는 말투로 바꾸면 같은 말이 먹혀요.',
  },
  편재: {
    head: '돈과 사람, 기회가 넓게 움직여요',
    day: '누가 쏘는 연락, 거래처 제안, 사람을 새로 만나는 자리가 생기는 날이에요.',
    good: '밖으로 나가 사람을 만나고 조건을 주고받는 쪽이 잘 붙어요. 큰 건보다 여러 갈래로 넓혀 보세요.',
    care: '들어오는 만큼 나가기 쉬워요. 오늘 쓸 한도를 먼저 정해 두세요.',
  },
  정재: {
    head: '현실적인 계산과 꾸준함이 힘을 내요',
    day: '월급·정산·영수증처럼 손에 잡히는 숫자를 확인하게 되는 날이에요.',
    good: '미뤄둔 정산을 끝내거나, 고정 지출을 점검하면 바로 이득이 남아요. 조건을 문서로 남기면 안전해요.',
    care: '짠돌이가 아니라 안전하게 가자는 쪽이에요. 다만 아껴야 할 것과 써야 할 것을 헷갈리지 마세요.',
  },
  편관: {
    head: '압박과 책임이 크게 들어와요',
    day: '마감, 평가, 갑작스러운 요청처럼 버거운 일이 먼저 들어오는 날이에요.',
    good: '힘든 자리를 맡아 끝내면 그게 가장 큰 이력이 돼요. 범위를 정해 두고 시작하세요.',
    care: '화가 앞서면 말이 세게 나가요. 결정과 반박은 한 박자 두고 하세요.',
  },
  정관: {
    head: '규칙과 순서가 나를 바로 세워요',
    day: '보고, 평가, 공식 일정처럼 격식을 갖춰야 하는 자리가 생기는 날이에요.',
    good: '순서대로 차분히 보고하면 인정받기 쉬워요. 모양을 반듯하게 갖추는 것만으로 점수가 붙어요.',
    care: '기준에 너무 맞추려다 할 말을 접지 마세요. 사실을 짧게 덧붙이면 충분해요.',
  },
  편인: {
    head: '혼자 파고드는 생각이 깊어져요',
    day: '남들은 안 궁금해하는 걸 혼자 탐색하거나, 갑작스러운 아이디어가 떠오르는 날이에요.',
    good: '조용히 집중해서 정리·분석하는 일이 잘 돼요. 오늘 떠오른 아이디어는 메모로 남기세요.',
    care: '생각만 길어지고 시작을 못 할 수 있어요. 작은 것 하나부터 손으로 옮기세요.',
  },
  정인: {
    head: '배움과 보호, 도움의 손길이 들어와요',
    day: '선배의 조언, 자료·문서, 공부할 거리가 나를 채워주는 날이에요.',
    good: '모르는 걸 물어보고 배우는 쪽이 남아요. 문서와 공부를 정리해 두면 나중에 크게 돌아와요.',
    care: '편안함에 기대어 미루기 쉬워요. 오늘 하나만 마무리하면 충분해요.',
  },
};

const GROUP_TALK = {
  비겁: { voice: '솔직하게 내 얘기부터 꺼내는 말투', avoid: '남과 비교하는 말' },
  식상: { voice: '재밌는 예시와 가벼운 농담을 섞은 말투', avoid: '훈수 두는 말' },
  재성: { voice: '얻는 것과 조건을 숫자로 말해주는 말투', avoid: '어디까지 해줄 거냐고 다그치는 말' },
  관성: { voice: '순서와 기준을 차분히 짚어주는 말투', avoid: '지적하고 평가하는 말' },
  인성: { voice: '배경부터 차분히 들려주는 말투', avoid: '알아서 하라는 말' },
};

const GROUP_TRIGGER = {
  비겁: '내 몫을 누가 가져간다고 느껴질 때',
  식상: '내 말이 끊기거나 무시당했다고 느낄 때',
  재성: '손해 본다는 계산이 머리에 박힐 때',
  관성: '시켜 놓고 기준이 자꾸 바뀔 때',
  인성: '이유도 없이 재촉당할 때',
};
const GROUP_RELEASE = {
  비겁: ['숨을 길게 쉬고 내 몫부터 한 줄로 적기', '따로 10분 걸어서 기분을 내려놓기'],
  식상: ['말하고 싶은 걸 메모로 옮겨 두고 밤에 다시 보기', '손으로 짧게 쓴 뒤 한 번 더 읽고 보내기'],
  재성: ['오늘 쓴 돈을 3줄로 적고 내일 판단하기', '큰 지출은 장바구니에만 넣어 두기'],
  관성: ['해야 할 일을 순서대로 적고 위에서 하나만 하기', '기준이 바뀐 건 글로 확인 요청하기'],
  인성: ['조용한 곳에서 5분만 눈 감고 생각을 털어내기', '도움되는 글 한 대목만 읽고 덮기'],
};

/* 오늘 켜지는 살 — @magiof/saju-calendar 의 신살 계산표를 일진 지지 기준으로 옮긴 것 */
const SAL_TABLES = {
  천을귀인: { 갑: ['축', '미'], 을: ['자', '신'], 병: ['해', '유'], 정: ['해', '유'], 무: ['축', '미'], 기: ['자', '신'], 경: ['축', '미'], 신: ['오', '인'], 임: ['묘', '사'], 계: ['묘', '사'] },
  문창귀인: { 갑: '사', 을: '오', 병: '신', 정: '유', 무: '신', 기: '유', 경: '해', 신: '자', 임: '인', 계: '묘' },
  학당귀인: { 갑: '해', 을: '오', 병: '인', 정: '유', 무: '인', 기: '유', 경: '사', 신: '자', 임: '신', 계: '묘' },
  태극귀인: { 갑: ['자', '오'], 을: ['자', '오'], 병: ['묘', '유'], 정: ['묘', '유'], 무: ['진', '술', '축', '미'], 기: ['진', '술', '축', '미'], 경: ['인', '해'], 신: ['인', '해'], 임: ['사', '신'], 계: ['사', '신'] },
  암록: { 갑: '해', 을: '술', 병: '신', 정: '미', 무: '신', 기: '미', 경: '사', 신: '진', 임: '인', 계: '축' },
  도화살: { 인: '묘', 오: '묘', 술: '묘', 신: '유', 자: '유', 진: '유', 사: '오', 유: '오', 축: '오', 해: '자', 묘: '자', 미: '자' },
  역마살: { 인: '신', 신: '인', 사: '해', 해: '사', 자: '오', 오: '자', 묘: '유', 유: '묘', 진: '술', 술: '진', 축: '미', 미: '축' },
  화개살: { 인: '술', 오: '술', 술: '술', 신: '진', 자: '진', 진: '진', 사: '축', 유: '축', 축: '축', 해: '미', 묘: '미', 미: '미' },
  홍염살: { 갑: '오', 을: '신', 병: '인', 정: '미', 무: '진', 기: '진', 경: '술', 신: '유', 임: '자', 계: '신' },
  양인살: { 갑: '묘', 을: '진', 병: '오', 정: '미', 무: '오', 기: '미', 경: '유', 신: '술', 임: '자', 계: '축' },
  금여: { 갑: '진', 을: '사', 병: '미', 정: '신', 무: '미', 기: '신', 경: '술', 신: '해', 임: '축', 계: '인' },
};
const TWELVE_START = [
  { branches: ['신', '자', '진'], start: '진' },
  { branches: ['인', '오', '술'], start: '술' },
  { branches: ['해', '묘', '미'], start: '미' },
  { branches: ['사', '유', '축'], start: '축' },
];
const TWELVE_NAMES = ['화개살', '겁살', '재살', '천살', '지살', '년살', '월살', '망신살', '장성살', '반안살', '역마살', '육해살'];
const BRANCH_IDX = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];

function twelveSalOf(yearBranch, targetBranch) {
  const g = TWELVE_START.find((x) => x.branches.includes(yearBranch));
  if (!g) return '';
  const start = BRANCH_IDX.indexOf(g.start);
  const t = BRANCH_IDX.indexOf(targetBranch);
  if (start < 0 || t < 0) return '';
  return TWELVE_NAMES[((t - start) + 12) % 12];
}

function todaySalOf(me, iljin) {
  const out = [];
  const t = iljin.branch;
  const add = (name) => { if (name && !out.includes(name)) out.push(name); };
  Object.keys(SAL_TABLES).forEach((name) => {
    const table = SAL_TABLES[name];
    const byStem = ['천을귀인', '문창귀인', '학당귀인', '태극귀인', '암록', '홍염살', '양인살', '금여'].includes(name);
    const key = byStem ? me.dayStem : me.dayBranch;
    const hit = table[key];
    if (Array.isArray(hit) && hit.includes(t)) add(name);
    else if (hit === t) add(name);
  });
  return out;
}

const SAL_USE = {
  천을귀인: { good: true, line: '막힐 때 누가 먼저 손을 내미는 날이에요.', how: '혼자 끙끙대지 말고 막힌 곳을 한 줄로 적어서 물어보세요. 한 번 묻는 것만으로 길이 열려요.' },
  문창귀인: { good: true, line: '글로 정리하면 말보다 세게 통하는 날이에요.', how: '말로 설명하기 전에 세 줄짜리 글이나 메모로 먼저 보여주세요. 문서가 오늘 내 편이 돼요.' },
  학당귀인: { good: true, line: '배운 걸 남에게 풀어주면 빛이 나는 날이에요.', how: '아는 것을 동료나 후배에게 하나만 설명해 보세요. 설명하다 보면 내 것도 정리돼요.' },
  태극귀인: { good: true, line: '남들이 안 궁금해하는 걸 이해하는 눈이 켜지는 날이에요.', how: '궁금한 것 하나를 끝까지 파고들어 보세요. 대신 그걸 남에게 설명할 말 한 줄도 준비해 두세요.' },
  암록: { good: true, line: '드러내지 않았는데 조용히 도움이 붙는 살이에요.', how: '티 내지 않아도 내 편인 사람이 있어요. 고맙다는 말 한 번을 아끼지 마세요.' },
  도화살: { good: true, line: '딱히 애쓰지 않아도 눈에 들어오는 날이에요.', how: '사람을 만나는 일, 말 걸어야 하는 일은 오늘 답이에요. 다만 가까운 사이에서는 호의가 오해로 읽히지 않게 선을 한 번 밝히세요.' },
  홍염살: { good: true, line: '말과 표정에 은근한 분위기가 묻어나는 날이에요.', how: '첫인상이 필요한 자리 — 통화·미팅·인사 — 에 오늘 먼저 나서 보세요. 말투만 부드럽게 하면 절반은 먹혀요.' },
  역마살: { good: true, line: '한곳에 붙어 있기보다 움직일 때 풀리는 날이에요.', how: '머물러서 답이 안 나오면 자리를 옮겨 보세요. 밖으로 나가거나, 다른 곳에서 일하거나, 누가 보는 곳에 가서 일하는 것만으로 풀려요.' },
  화개살: { good: true, line: '혼자 깊게 파고드는 결이 켜지는 날이에요.', how: '사람 많은 자리보다 혼자 몰입하는 시간이 결과를 남겨요. 한 가지에만 몰입하되, 결과는 밖으로 한 번 보여주세요.' },
  양인살: { good: false, line: '칼처럼 날이 선 기운이 함께 올라와요.', how: '머리 식히면 결단력이 되고, 날카로우면 말이 베여요. 결단은 오전에, 말은 한 박자 늦게 하세요.' },
  금여: { good: true, line: '누가 나를 챙겨주는 복이 붙는 날이에요.', how: '가진 것을 자랑하기보다 고맙다고 말할 때 오늘의 복이 커져요. 조건을 살펴보고 챙겨 받으세요.' },
  화개: { good: true, line: '혼자 파고드는 결이 켜지는 날이에요.', how: '조용한 곳에서 하나를 끝내면 결실이 남아요.' },
  겁살: { good: false, line: '갑자기 누가 개입하거나 일이 끊기는 힘이 도는 날이에요.', how: '충동이 올라오면 한 박자 두고 움직이세요. 이기려는 말은 오늘 덮어두는 게 좋아요.' },
  재살: { good: false, line: '작은 일에 걸려 마음이 상하기 쉬운 날이에요.', how: '사소한 말은 흘려보내고, 꼭 하는 말만 짧게 하세요. 화가 나면 자리를 먼저 피하세요.' },
  천살: { good: false, line: '생각지도 않은 일로 막히는 날이에요.', how: '계획이 하나 어긋나도 나머지 순서대로만 가면 돼요. 무리한 새 시작은 미뤄 두세요.' },
  지살: { good: true, line: '이동과 자리 옮김이 잘 풀리는 날이에요.', how: '현장에 가거나 직접 발로 움직이는 일이 답이에요. 집에만 있으면 답답해질 수 있어요.' },
  년살: { good: false, line: '감정이 겉으로 잘 드러나는 날이에요.', how: '기쁨도 화도 크게 나와요. 말하기 전에 숨을 한 번 쉬고, 기분 좋은 말은 바로 표현해도 돼요.' },
  월살: { good: false, line: '기운이 가라앉고 손이 잘 안 붙는 날이에요.', how: '새 일을 벌이기보다 하던 걸 정리하는 쪽으로 바꾸세요. 물 한 잔 마시고 쉬어 가세요.' },
  망신살: { good: false, line: '실수가 겉으로 드러나기 쉬운 날이에요.', how: '발표·메시지·계약은 한 번 더 확인하고 보내세요. 오늘은 한 줄로 짧게, 실수 여지를 줄이세요.' },
  장성살: { good: true, line: '여럿 앞에서 앞장서는 힘이 도는 날이에요.', how: '앞에 서야 하는 자리가 오면 피하지 마세요. 대신 공은 나눠서 말하면 오래 가요.' },
  반안살: { good: true, line: '익숙한 곳에 앉아 있을 때 편해지는 날이에요.', how: '새로 옮기기보다 잘 아는 곳에서 하나를 깊게 파세요. 정해진 자리와 순서가 나를 도와요.' },
  육해살: { good: false, line: '사람 사이에 오해가 살짝 끼기 쉬운 날이에요.', how: '짧은 메시지일수록 받는 사람이 다르게 읽어요. 오늘은 한 번 더 확인하는 말을 붙이세요.' },
};

/* 오늘 일진의 공망 두 칸 (60갑자 순 공망) */
export function gongmangBranchesOf(iljin) {
  const s = Math.max(0, BRANCH_IDX.length && ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'].indexOf(iljin.stem));
  const b = BRANCH_IDX.indexOf(iljin.branch);
  if (b < 0) return [];
  const xunStart = ((b - s) % 12 + 12) % 12;
  return [BRANCH_IDX[(xunStart + 10) % 12], BRANCH_IDX[(xunStart + 11) % 12]];
}
const BRANCH_EL = { 자: '수', 축: '토', 인: '목', 묘: '목', 진: '토', 사: '화', 오: '화', 미: '토', 신: '금', 유: '금', 술: '토', 해: '수' };

function godGroupOf(myEl, otherEl) {
  if (!myEl || !otherEl) return '비겁';
  if (myEl === otherEl) return '비겁';
  if (GENERATES[myEl] === otherEl) return '식상';
  if (CONTROLS[myEl] === otherEl) return '재성';
  if (CONTROLS[otherEl] === myEl) return '관성';
  return '인성';
}

/* ── 오늘 × 내 사주 문맥 ──────────────────────────────────── */

export function todaySelfCtx(app) {
  const me = app.me || {};
  const sd = app.sajuDetail || {};
  const f = app.todayFortune || {};
  const h = app.todayHub || {};
  const w = app.dailyWellbeing || {};
  const iljin = app.today || {};
  const date = app.todayDate || new Date();
  const name = me.name || '나';
  const dateLabel = h.dateLabel || `${date.getMonth() + 1}월 ${date.getDate()}일`;
  const iljinLabel = h.iljinLabel || `${iljin.stem || ''}${iljin.branch || ''}일`;
  const pillars = sd.pillars || [];
  const byKey = Object.fromEntries(pillars.map((p) => [p.key, p]));
  const dayP = byKey.day || pillars.find((p) => p.isDay) || {};
  const myEl = me.dayElement || sd.dayElement || '';
  const sEl = iljin.stemElement || '';
  const bEl = iljin.branchElement || sEl;
  const todayGod = tenGod(me.dayStem, iljin.stem);
  const todayGroup = TEN_GOD_GROUP[todayGod] || '비겁';
  const brGod = tenGod(me.dayStem, BR_MAIN[iljin.branch] || '');
  const brGroup = TEN_GOD_GROUP[brGod] || todayGroup;
  const relKey = f.relationKey || 'same';
  const branchRel = f.branchRel || '무관';
  const score = Number(h.score ?? f.score ?? 0);
  const decCode = decisionOf(score);
  const decLabel = decLabelOf(decCode);
  const tierWord = h.tierWord || TIER_WORD[score >= 78 ? 'good' : score >= 62 ? 'flat' : 'low'];
  const golden = h.golden || '';
  const lucky = f.lucky || {};
  const tomorrow = tomorrowIljinOf(date);
  const tm = todayScore(me, tomorrow);
  const tmGod = tenGod(me.dayStem, tomorrow.stem);
  const tmGroup = TEN_GOD_GROUP[tmGod] || '비겁';
  const tmLabel = `${tomorrow.stem}${tomorrow.branch}일`;
  const seedBase = `${me.key || me.dayStem || ''}|${iljin.date || ''}`;
  const pick = (pool, tag) => pickBy(pool, `${seedBase}|self|${tag}`);

  const yongEl = sd.yongsin?.element || me.lacking || '';
  const lackEl = me.lacking || sd.weak?.e || '';
  const strongEl = sd.strong?.e || me.dominant || '';
  const todayEls = [sEl, bEl].filter(Boolean);

  const gm = gongmangBranchesOf(iljin);
  const gmEls = gm.map((b) => BRANCH_EL[b]).filter(Boolean);
  const gmHitPillars = PILLAR_KEYS.filter((k) => byKey[k] && gm.includes(byKey[k].branch));

  const salList = todaySalOf(me, iljin);
  const twelveSal = twelveSalOf(byKey.year?.branch || '', iljin.branch);

  const pillarRels = PILLAR_KEYS.map((k) => {
    const p = byKey[k];
    if (!p) return null;
    const others = pillars.map((x) => x.branch).concat(iljin.branch);
    const br = branchRelationIn(others, iljin.branch, p.branch);
    const st = stemRelation(iljin.stem, p.stem);
    return { key: k, ...PILLAR_AREA[k], pillar: p, br, st };
  }).filter(Boolean);

  const hubItem = (ch, k) => (h.chapters || []).find((c) => c.key === ch)?.items?.find((i) => i.key === k) || {};

  return {
    app, me, sd, f, h, w, iljin, date, name, dateLabel, iljinLabel, score, decCode, decLabel, tierWord,
    pillars, byKey, dayP, myEl, sEl, bEl, todayGod, todayGroup, brGod, brGroup,
    relKey, relLabel: f.relationLabel || '', branchRel, golden, lucky,
    tomorrow, tm, tmGod, tmGroup, tmLabel, tmTierWord: TIER_WORD[tm.tier] || '',
    yongEl, lackEl, strongEl, todayEls, gm, gmEls, gmHitPillars, salList, twelveSal, pillarRels,
    hubItem, pick,
  };
}

/* ══════════════════════════════════════════════════════════
   일상팁 8가지 — 카드 요약
   ══════════════════════════════════════════════════════════ */

const DEC_SHORT = {
  O: ['머리가 정리돼 있어 그 자리에서 정리해도 좋아요.', '조건만 확인하고 오늘 안에 끝내는 쪽이 남아요.'],
  '△': ['확인할 것 하나만 짚고 넘기면 무난해요.', '큰 결정보다 확인·정리가 맞는 날이에요.'],
  X: ['중요한 결정과 계약은 한 박자 두고 내일로 미뤄요.', '급한 불 하나만 끄고 나머지는 접어두세요.'],
};
const B1_WORK = {
  in: ['정리해 둔 기획안 하나를 끝까지 마무리하기', '미뤄둔 결정 하나를 오늘 안에 내리기'],
  out: ['위에서 받은 일 중 가장 급한 것 하나 끝내기', '내 몫을 남겨두고 나머지만 넘기기'],
  same: ['하던 일 순서대로 마무리하기', '확인만 하고 새로 벌이지 않기'],
  press: ['급한 불 하나만 끄고 나머지는 내일로 넘기기', '계약·서명·큰 결제는 오늘 접어두기'],
  push: ['방향만 정하고 조건은 글로 남기기', '둘 중 하나만 골라 끝까지 하기'],
};
const B1_HOLD = {
  in: ['새로 시작하는 일은 다음 주로 미뤄도 돼요', '새로운 약속은 주말 이후가 더 편해요'],
  out: ['설명이 길어지는 자리는 오늘 줄여도 돼요', '남의 부탁을 새로 받는 건 내일로 넘기세요'],
  same: ['새 프로젝트는 다음 주에 꺼내도 늦지 않아요', '굳이 오늘 바꾸지 않아도 되는 일은 그대로 두세요'],
  press: ['새로 서명·결제할 일은 오늘 미루세요', '예민한 얘기는 오늘 꺼내지 않는 게 나아요'],
  push: ['혼자서도 되는 일은 일단 보류해도 돼요', '두 번째 일은 내일로 넘겨도 돼요'],
};

const MONEY_OPEN = {
  비겁: ['모임·약속 자리에서 계산이 먼저 나가는 순간', '동료가 같이 사자고 말을 걸 때'],
  식상: ['기분 전환용 작은 소비 — 커피·간식·취미 결제', '재밌어 보이는 새 것을 장바구니에 담을 때'],
  재성: ['장보기·온라인 장바구니에서 결제 버튼을 누를 때', '특가 안내를 열어볼 때'],
  관성: ['마감·납부 안내가 와서 바로 결제할 때', '격식을 갖춰야 하는 자리의 비용을 낼 때'],
  인성: ['책·강의·자격증처럼 배움에 돈을 쓸 때', '편해지는 구독·도구를 결제할 때'],
};
const MONEY_SAVE = {
  비겁: '미뤄둔 정산·더치페이 확인',
  식상: '안 쓰는 구독 하나 점검',
  재성: '카드 내역·영수증 한 번 훑기',
  관성: '자동이체·납부일 확인',
  인성: '안 쓰는 자료·구독 정리',
};
const ATTRACT_SHORT = {
  in: ['리액션 큰 사람', '말 잘하고 웃긴 사람'],
  out: ['힘들 때 잡아주는 사람', '편하게 옆에 있을 수 있는 사람'],
  same: ['취향이 비슷한 사람', '익숙해서 말이 잘 통하는 사람'],
  press: ['말 안 해도 알아주는 사람', '조용하고 차분한 사람'],
  push: ['같이 결정해주는 사람', '단호하게 정리해주는 사람'],
};
const HELPFUL_SHORT = {
  in: ['일을 아는 사람', '조용히 챙겨주는 사람'],
  out: ['안 해도 되는 일을 알려주는 사람', '오늘 바빠서 옆에 있어 주는 사람'],
  same: ['현실적인 사람', '한 번 더 확인해주는 사람'],
  press: ['감정 말고 사실을 말해주는 사람', '오늘 나를 건드리지 않는 사람'],
  push: ['조건을 정리해주는 사람', '말보다 일을 하는 사람'],
};
const NIGHT_SHORT = {
  in: ['오늘 끝내지 못한 것 하나만 적고 끄세요', '머리에 들어온 것 중 하나만 메모하고 잠드세요'],
  out: ['오늘 다 해준 일 중 하나는 내일 안 하기로 정하세요', '왜 나만이라는 말은 내일 할 말로 적어두고 잠드세요'],
  same: ['안 끝낸 것 하나만 적고 끄세요', '오늘 제일 편했던 순간 하나만 떠올려 보세요'],
  press: ['오늘 화난 일 하나만 적고 지우세요', '오늘 참은 말 하나를 적어두고 잠드세요'],
  push: ['민 것 중 안 된 것 하나만 적어두세요', '내일 순서 세 줄을 적고 잠드세요'],
};

const CARD_BG = ['var(--pt-water-bg)', 'var(--pt-card)', 'var(--pt-earth-bg)', 'var(--pt-card)', 'var(--pt-wood-bg)', 'var(--pt-card)', 'var(--pt-fire-bg)', 'var(--pt-card)', 'var(--pt-earth-bg)', 'var(--pt-card)'];

export function todaySelfBasicDeck(app) {
  const c = todaySelfCtx(app);
  const { h, w, lucky, golden, todayGroup, relKey, pick } = c;
  const talk = c.hubItem('people', 'talk').body || '';
  const words = c.hubItem('people', 'words').body || '';
  const cond = w?.today?.condition || {};
  const food = w?.today?.dish || (w?.eat || [])[0]?.name || '따뜻한 물 한 잔';
  const condLine = String(cond.line || w?.body || '').split('.')[0];
  const attract = c.hubItem('people', 'attract').rows || [];
  const goldenNote = c.hubItem('day', 'golden').body || '';

  return [
    {
      no: 1, key: 'tbasic-1', title: TODAY_BASIC_TITLES[0], desc: TODAY_BASIC_SUBS[0],
      big: true, bg: 'var(--pt-water-bg)',
      mid: `${DEC_MARK[c.decCode]} ${c.decLabel}`,
      sub: `${pick(DEC_SHORT[c.decCode], 'dec')} 승부 볼 일은 ${pick(B1_WORK[relKey] || B1_WORK.same, 'work')}.`,
      chips: [`오늘 결정 ${c.decLabel}`, `${c.tierWord} · ${c.score}점`],
      hand: '결정은 짧게, 확인은 한 번 더',
    },
    {
      no: 2, key: 'tbasic-2', title: TODAY_BASIC_TITLES[1], desc: TODAY_BASIC_SUBS[1],
      bg: 'var(--pt-card)',
      mid: pick(MONEY_OPEN[todayGroup] || MONEY_OPEN.비겁, 'open'),
      sub: `돈 모이는 곳은 ${MONEY_SAVE[todayGroup] || MONEY_SAVE.비겁}.`,
      chips: [`오늘 ${c.todayGod}`, `지갑 ${c.decLabel}`],
      hand: '오늘 한도는 미리 정해두기',
    },
    {
      no: 3, key: 'tbasic-3', title: TODAY_BASIC_TITLES[2], desc: TODAY_BASIC_SUBS[2],
      bg: 'var(--pt-earth-bg)',
      mid: talk || `${GROUP_TALK[todayGroup].voice}`,
      sub: `삼갈 말 — ${words}`,
      chips: [`오늘 ${c.todayGod}`, `${todayGroup} 말투`],
      hand: '한 번 묻고 말하기',
    },
    {
      no: 4, key: 'tbasic-4', title: TODAY_BASIC_TITLES[3], desc: TODAY_BASIC_SUBS[3],
      bg: 'var(--pt-wood-bg)',
      mid: cond.label || '오늘 컨디션 한 번 살펴보세요',
      sub: condLine ? `${condLine}.` : (w?.body || '오늘 컨디션을 한 번 살펴보세요.'),
      chips: [`${w?.label || '내'} 체질`, `한 입 ${food}`],
      hand: '하나만 챙겨도 달라요',
    },
    {
      no: 5, key: 'tbasic-5', title: TODAY_BASIC_TITLES[4], desc: TODAY_BASIC_SUBS[4],
      bg: 'var(--pt-card)',
      mid: golden || '오전 9시~11시',
      sub: goldenNote || '그 시간에 제일 중요한 일 하나를 놓아 보세요.',
      chips: ['골든타임', `${el(c.sEl)} 기운`],
      hand: '그 시간엔 한 가지에만',
    },
    {
      no: 6, key: 'tbasic-6', title: TODAY_BASIC_TITLES[5], desc: TODAY_BASIC_SUBS[5],
      bg: 'var(--pt-earth-bg)',
      mid: `${lucky.color || '-'} · ${lucky.direction || '-'} · ${lucky.place || '-'}`,
      sub: '가방·지갑·옷 한 조각이면 충분해요.',
      chips: ['색·방향·장소', `시간 ${golden}`],
      hand: '크게 바꾸지 않아도 돼요',
      rows: [
        { k: '색', v: lucky.color || '' },
        { k: '방향', v: lucky.direction || '' },
        { k: '장소', v: lucky.place || '' },
      ],
    },
    {
      no: 7, key: 'tbasic-7', title: TODAY_BASIC_TITLES[6], desc: TODAY_BASIC_SUBS[6],
      bg: 'var(--pt-fire-bg)',
      mid: `끌리는 쪽은 ${pick(ATTRACT_SHORT[relKey] || ATTRACT_SHORT.same, 'attract')}, 도움 되는 쪽은 ${pick(HELPFUL_SHORT[relKey] || HELPFUL_SHORT.same, 'helpful')}.`,
      sub: attract.length ? `${attract[0].v}` : '오늘은 이름보다 기운으로 사람을 봐요.',
      chips: ['끌리는 쪽', '도움 되는 쪽'],
      hand: '기분 좋은 사람보다 도움 되는 사람',
    },
    {
      no: 8, key: 'tbasic-8', title: TODAY_BASIC_TITLES[7], desc: TODAY_BASIC_SUBS[7],
      big: true, bg: 'var(--pt-wood-bg)',
      mid: pick(NIGHT_SHORT[relKey] || NIGHT_SHORT.same, 'night'),
      sub: `오늘의 부적 — ${h.amulet || '하나만 골라 끝까지'}`,
      chips: ['밤 마무리', `오늘의 부적`],
      hand: '잠들기 전 한 줄이면 충분해요',
    },
  ];
}

/* ══════════════════════════════════════════════════════════
   속사정 10가지 — 카드 요약
   ══════════════════════════════════════════════════════════ */

function yongStatusOf(c) {
  const fill = c.todayEls.filter((e) => e === c.yongEl).length;
  const over = c.todayEls.filter((e) => e === c.strongEl).length;
  const lack = c.todayEls.filter((e) => e === c.lackEl).length;
  if (fill && over) return 'both';
  if (fill) return 'fill';
  if (over) return 'over';
  if (lack) return 'lack';
  return 'neutral';
}

function pillarMainOf(c) {
  const rankF = ['충', '형', '파', '해'];
  const rankT = ['육합', '삼합', '반합', '합'];
  const hits = c.pillarRels.filter((x) => rankF.includes(x.br));
  const ties = c.pillarRels.filter((x) => rankT.includes(x.br));
  const hit = hits.sort((a, b) => rankF.indexOf(a.br) - rankF.indexOf(b.br))[0] || null;
  const tie = ties.sort((a, b) => rankT.indexOf(a.br) - rankT.indexOf(b.br))[0] || null;
  return { hit, tie, hits, ties };
}

function gongmangMainOf(c) {
  const areas = [];
  c.gmHitPillars.forEach((k) => areas.push(PILLAR_AREA[k]));
  const groups = [...new Set(c.gmEls.map((e) => godGroupOf(c.myEl, e)))];
  return { areas, groups };
}

const PAIR_STATUS_WORD = { fill: '채워지는 날', over: '얹히는 날', both: '섞인 날', lack: '빈칸 닿는 날', neutral: '고르게 가는 날' };

export function todaySelfDetailDeck(app) {
  const c = todaySelfCtx(app);
  const st = yongStatusOf(c);
  const pm = pillarMainOf(c);
  const gmMain = gongmangMainOf(c);
  const salTop = c.salList[0] || c.twelveSal || '화개살';
  const salUse = SAL_USE[salTop] || SAL_USE[화개살];
  const moneyCaution = {
    press: '오후 3~5시, 마음이 급해질 때',
    out: '저녁 7~9시, 기운이 빠질 때',
    in: '점심 직후, 들뜬 김에 결제할 때',
    same: '밤 9시 이후, 누워서 쇼핑할 때',
    push: '오후 5~7시, 밀어붙이고 싶을 때',
  }[c.relKey] || '오후~저녁, 들뜬 순간';
  const bigMoney = c.decCode === 'O' ? '오늘은 조건을 확인하고 정리해도 돼요.' : c.decCode === '△' ? '작은 결정까지가 좋아요. 큰 건은 확인 뒤로 미루세요.' : '큰돈 결정은 오늘 접어두세요. 내일 다시 보는 쪽이 안전해요.';
  const trigger = GROUP_TRIGGER[c.todayGroup] || '작은 일에 마음이 상할 때';

  const tmMa = {
    in: '내 기운이 안으로 모이는 날', out: '내 기운이 밖으로 나가는 날', same: '오늘과 결이 같은 날',
    press: '살짝 눌리는 날', push: '내가 방향을 잡아야 풀리는 날',
  }[c.tm.key] || '무난한 날';

  return [
    {
      no: 1, key: 'tdetail-1', title: TODAY_DETAIL_TITLES[0], bg: CARD_BG[0],
      teaser: `${PAIR_STATUS_WORD[st]} — ${st === 'fill' ? `오늘 일진이 필요한 ${el(c.yongEl)} 기운을 채워줘요.` : st === 'over' ? `이미 넘치는 ${el(c.strongEl)} 기운을 더 얹는 날이에요.` : st === 'both' ? `채워주는 기운과 넘치는 기운이 같이 들어와요.` : st === 'lack' ? `가장 비어 있는 ${el(c.lackEl)} 기운이 오늘 닿아요.` : '오늘 일진은 내 빈 곳을 직접 채우지도, 더 얹지도 않아요.'}`,
      chips: [`용신 ${el(c.yongEl)}`, `부족 ${el(c.lackEl)}`, PAIR_STATUS_WORD[st]],
    },
    {
      no: 2, key: 'tdetail-2', title: TODAY_DETAIL_TITLES[1], bg: CARD_BG[1],
      teaser: `오늘 천간 ${c.iljin.stem}${josaPart(c.iljin.stem, '이', '가')} ${c.todayGod}${josaPart(c.todayGod, '으로', '로')} 들어와요. ${GOD_EVENT[c.todayGod]?.head || ''}`,
      chips: [`천간 ${c.todayGod}`, `지지 ${c.brGod}`],
    },
    {
      no: 3, key: 'tdetail-3', title: TODAY_DETAIL_TITLES[2], bg: CARD_BG[2],
      teaser: pm.hit ? `오늘 일지가 ${pm.hit.label}(${PILLAR_AREA[pm.hit.key].word}) 쪽을 ${pm.hit.br}${josaPart(pm.hit.br, '으로', '로')} 흔들어요.${pm.tie ? ` ${pm.tie.label}${josaPart(pm.tie.label, '은', '는')} ${pm.tie.br}${josaPart(pm.tie.br, '으로', '로')} 붙고요.` : ''}` : pm.tie ? `오늘 일지가 ${pm.tie.label}(${PILLAR_AREA[pm.tie.key].word})와 ${pm.tie.br}${josaPart(pm.tie.br, '으로', '로')} 붙어요. 흔드는 곳은 없어요.` : '오늘 일지는 내 네 기둥과 크게 부딪히거나 붙지 않아요. 조용한 날이에요.',
      chips: [`지지 ${c.branchRel}`, pm.hit ? `${pm.hit.label} ${pm.hit.br}` : (pm.tie ? `${pm.tie.label} ${pm.tie.br}` : '네 기둥 무관')],
    },
    {
      no: 4, key: 'tdetail-4', title: TODAY_DETAIL_TITLES[3], bg: CARD_BG[3],
      teaser: c.salList.length ? `오늘 켜지는 살은 ${c.salList.join('·')}${c.twelveSal ? `, 십이신살로는 ${c.twelveSal}` : ''}. ${salUse.line}` : `오늘 새로 켜지는 살은 없고, 십이신살 ${c.twelveSal || '화개살'}${josaPart(c.twelveSal || '화개살', '이', '가')} 함께 돌아요. ${salUse.line}`,
      chips: c.salList.length ? [c.salList[0], `${c.twelveSal || '십이신살'} · 십이신살`] : ['새로 켜지는 살 없음', `십이신살 ${c.twelveSal || '화개살'}`],
    },
    {
      no: 5, key: 'tdetail-5', title: TODAY_DETAIL_TITLES[4], bg: CARD_BG[4],
      teaser: `오늘 공망은 ${c.gm.join('·')}${c.gmHitPillars.length ? ` — 내 ${c.gmHitPillars.map((k) => PILLAR_AREA[k].label).join('·')}에 걸려요.` : ' — 내 네 기둥에 직접 걸린 곳은 없어요.'} ${gmMain.groups.map((g) => GROUP_AREA[g].label).join('·')} 쪽이 비어요.`,
      chips: [`공망 ${c.gm.join('·')}`, gmMain.groups[0] ? GROUP_AREA[gmMain.groups[0]].label.split('·')[0] : '빈칸'],
    },
    {
      no: 6, key: 'tdetail-6', title: TODAY_DETAIL_TITLES[5], bg: CARD_BG[5],
      teaser: `오늘 설득은 '${GROUP_TALK[c.todayGroup].voice}' 쪽으로 가야 먹혀요. 윗사람에겐 결론부터, 거래처엔 조건부터 꺼내세요.`,
      chips: [`오늘 ${c.todayGod}`, `설득 ${c.decLabel}`],
    },
    {
      no: 7, key: 'tdetail-7', title: TODAY_DETAIL_TITLES[6], bg: CARD_BG[6],
      teaser: `오늘 내 모습은 '${c.todayGroup === '비겁' ? '솔직하고 당당한 쪽' : c.todayGroup === '식상' ? '말과 표정에 재주가 묻어나는 쪽' : c.todayGroup === '재성' ? '현실적이고 믿을 만한 쪽' : c.todayGroup === '관성' ? '차분하고 반듯한 쪽' : '조용히 잘 들어주는 쪽'}'으로 비쳐요. 먼저 움직이는 때는 ${c.golden}.`,
      chips: [`보이는 결 ${c.todayGod}`, `타이밍 ${c.golden}`],
    },
    {
      no: 8, key: 'tdetail-8', title: TODAY_DETAIL_TITLES[7], bg: CARD_BG[7],
      teaser: `충동결제 주의 구간은 ${moneyCaution}. 큰돈은 ${c.decLabel}. ${bigMoney}`,
      chips: [`오늘 결정 ${c.decLabel}`, `주의 ${moneyCaution.split(',')[0]}`],
    },
    {
      no: 9, key: 'tdetail-9', title: TODAY_DETAIL_TITLES[8], bg: CARD_BG[8],
      teaser: `오늘 예민해지는 트리거는 '${trigger}'. 그 순간에 답하지 말고 한 박자 두고 보세요.`,
      chips: [`트리거 ${c.todayGroup}`, '한 박자 두기'],
    },
    {
      no: 10, key: 'tdetail-10', title: TODAY_DETAIL_TITLES[9], bg: CARD_BG[9],
      teaser: `내일은 ${c.tmLabel} ${c.tm.score}점(${c.tmTierWord}) · ${tmMa}. 오늘 밤 ${c.tmGroup === '관성' ? '확인할 것 하나만 적어두세요' : c.tmGroup === '재성' ? '지출·정산 하나만 챙겨두세요' : c.tmGroup === '식상' ? '하고 싶은 말 하나만 메모해 두세요' : c.tmGroup === '인성' ? '자료 하나만 책상에 꺼내두세요' : '순서 세 줄만 적어두세요'}.`,
      chips: [`내일 ${c.tm.score}점`, `내일 ${c.tmGod}`],
    },
  ];
}

/* ══════════════════════════════════════════════════════════
   일상팁 8가지 — 상세 팝업 데이터
   ══════════════════════════════════════════════════════════ */

const B1_STORY = {
  in: ['오늘은 머리가 맑아 판단이 빠른 날이에요. 고민하던 것 하나를 지금 정리하면 오래 끌지 않아요.', '정리해 둔 일을 끝내기 좋은 날이에요. 조건만 한 번 짚고 마무리하세요.'],
  out: ['오늘은 내가 움직여야 굴러가요. 다만 남의 일까지 챙기다 정작 내 결정이 밀리기 쉬워요.', '설명할 일이 늘어요. 가장 급한 하나만 정하고 나머지는 내일로 넘기세요.'],
  same: ['오늘은 평소 속도대로 가면 되는 날이에요. 크게 바꾸지 말고 확인만 잘하면 돼요.', '튀지도 가라앉지도 않아요. 하던 순서대로 움직이면 실수가 적어요.'],
  press: ['오늘은 예민함이 앞서요. 그 자리에서 결정하면 뒤에 손보게 돼요. 하루 두고 보세요.', '마음이 급해지기 쉬워요. 답장과 계약은 한 박자 늦게가 안전해요.'],
  push: ['오늘은 방향을 내가 잡아야 풀려요. 여러 개 말고 하나만 골라 미세요.', '밀면 되는데 조건을 말로만 넘기면 새기 쉬워요. 글로 남기세요.'],
};

function basicPopupData(c, no, body) {
  const num = CIRCLED[no - 1] || `${no}`;
  return {
    no, total: 8, kind: 'basic',
    title: `${TODAY_BASIC_TITLES[no - 1]} — ${TODAY_BASIC_SUBS[no - 1]}`,
    kicker: `SAJU-CHEMI · 오늘 일상팁 ${num}`,
    sub: `${c.name} · ${c.dateLabel} · ${c.iljinLabel} · 오늘 ${c.score}점`,
    cardrow: `오늘 일상팁 8가지 중 ${no}번째`,
    lead: body.lead || '',
    blocks: body.blocks || [],
    tags: ['오늘 일상팁 8가지', `${num} ${TODAY_BASIC_TITLES[no - 1]}`, `${c.iljinLabel} · ${c.tierWord}`],
    stamp: `${no}/8`,
  };
}

function basic1(c) {
  const d = c.hubItem('night', 'checks');
  return {
    lead: `${DEC_MARK[c.decCode]} ${c.decLabel}`,
    blocks: [
      {
        k: '오늘 결정 신호', bg: '#dbeafe',
        v: `${DEC_MARK[c.decCode]} ${c.decLabel}`,
        p: c.pick(DEC_SHORT[c.decCode], 'dec'),
        rows: [
          ['오늘 결정', `${DEC_MARK[c.decCode]} ${c.decLabel}`],
          ['기준', '○ 진행해도 됨 · △ 확인하고 결정 · × 오늘은 미루기'],
          ['오늘 기운', `${c.iljinLabel} · ${c.tierWord} ${c.score}점`],
        ],
        why: `오늘 ${c.iljinLabel} 천간 ${c.iljin.stem}(${el(c.sEl)}) 기운이 내 일간 ${c.me.dayStem}(${el(c.myEl)})에게 '${c.relLabel}'으로 닿아요. 일지 ${c.iljin.branch}${josaPart(c.iljin.branch, '은', '는')} 내 일지 ${c.me.dayBranch}${josaPart(c.me.dayBranch, '과', '와')} ${c.branchRel}${josaPart(c.branchRel, '을', '를')} 맺는 날이라, 오늘은 그 결에 맞춰 밀고 접는 게 편해요.`,
        stamp: '1/8',
      },
      {
        k: '오늘 승부 볼 일',
        v: c.pick(B1_WORK[c.relKey] || B1_WORK.same, 'work'),
        p: c.pick(B1_STORY[c.relKey] || B1_STORY.same, 'story'),
      },
      {
        k: '미뤄도 되는 일',
        v: c.pick(B1_HOLD[c.relKey] || B1_HOLD.same, 'hold'),
        p: '오늘 손대지 않아도 내일 아침에 다시 보면 훨씬 가볍게 풀려요. 미루는 것도 결정이에요.',
      },
      {
        k: '결정 전에 확인할 것', bg: '#fef3c7',
        v: c.h.summary?.mistake || '조건을 말로만 넘기지 않기',
        p: '숫자·날짜·조건 셋 중 하나만 글로 남겨도 오늘의 실수가 확 줄어요.',
        tags: [c.tierWord, `${c.iljinLabel}`, `결정 ${c.decLabel}`],
        hand: c.h.summary?.move || '확인은 한 번 더',
      },
    ],
  };
}

const B2_WHERE = {
  비겁: ['모임비·선물·사람 사이의 지출이 먼저 나가기 쉬워요.', '누가 같이 사자고 하면 끊기 어려워요.'],
  식상: ['기분 전환용 작은 지출이 쌓이기 쉬워요.', '재밌어 보이는 것에 지갑이 먼저 열려요.'],
  재성: ['장바구니를 열면 결제 버튼이 가까워요.', '특가를 보면 계산 없이 담게 돼요.'],
  관성: ['마감·납부 안내를 받으면 바로 결제하게 돼요.', '격식을 갖춰야 하는 자리에서 비용이 생겨요.'],
  인성: ['배움·도구·구독에 돈을 쓰고 싶어지는 날이에요.', '편해지는 쪽으로 결제가 흘러가기 쉬워요.'],
};
const B2_HOW = {
  비겁: '공동 결제는 한도 하나만 정해 두고, 나머지는 내일 다시 보세요.',
  식상: '오늘은 장바구니에 담기만 하고 결제는 내일로 미루세요.',
  재성: '카드 한 장만 쓰고, 한도 안에서만 움직이세요.',
  관성: '자동이체 목록을 열어 안 쓰는 항목 하나만 정리하세요.',
  인성: '이미 가진 것 중 하나를 끝내고 나서 다음을 결제하세요.',
};
const B2_WHY = {
  비겁: '오늘 ${god}${josaPart2} 들어와 사람과 내 몫 사이에서 지갑이 열리기 쉬워요.',
  식상: '오늘 ${god}${josaPart2} 들어와 꺼내고 쓰는 쪽으로 기운이 기울어요.',
  재성: '오늘 ${god}${josaPart2} 들어와 돈을 직접 만지는 일이 눈에 띄어요.',
  관성: '오늘 ${god}${josaPart2} 들어와 납부·마감이 지갑을 먼저 건드려요.',
  인성: '오늘 ${god}${josaPart2} 들어와 배움과 편안함 쪽으로 지갑이 열려요.',
};
const josaPart2 = (g) => josaPart(g, '이', '가');

function basic2(c) {
  const g = c.todayGroup;
  return {
    lead: '돈이 나가는 순간을 먼저 알면 지갑을 막을 수 있어요.',
    blocks: [
      {
        k: '지갑 열리는 순간', bg: '#fef3c7',
        v: c.pick(MONEY_OPEN[g] || MONEY_OPEN.비겁, 'open'),
        p: c.pick(B2_WHERE[g] || B2_WHERE.비겁, 'where'),
        why: B2_WHY[g].replace('${god}', c.todayGod).replace('${josaPart2}', josaPart2(c.todayGod)),
        stamp: '2/8',
      },
      {
        k: '돈 모이는 곳',
        v: MONEY_SAVE[g] || MONEY_SAVE.비겁,
        p: '크게 버는 날이 아니라 새는 곳을 하나 막는 날이에요. 작은 확인 하나가 오늘의 실속이 돼요.',
      },
      {
        k: '오늘 지갑 한 수',
        v: B2_HOW[g] || B2_HOW.비겁,
        p: `오늘은 ${c.decLabel} 쪽이에요. 큰 결제일수록 하루 두고 보는 게 안전해요.`,
        hand: c.lucky.avoid || '충동결제 하나만 참아보세요',
      },
    ],
  };
}

function basic3(c) {
  const talk = c.hubItem('people', 'talk');
  const words = c.hubItem('people', 'words');
  const gt = GROUP_TALK[c.todayGroup] || GROUP_TALK.비겁;
  return {
    lead: `오늘 ${c.todayGod}${josaPart(c.todayGod, '의', '의')} 날, 말투 하나만 바꿔도 반응이 달라져요.`,
    blocks: [
      {
        k: '오늘 잘 먹히는 말투', bg: '#dbeafe',
        v: gt.voice,
        p: talk.body || '짧게 던지고 한 번 물어보는 쪽이 잘 통해요.',
        why: `오늘 ${c.iljin.stem}${c.iljin.branch}일이 내 일간 ${c.me.dayStem}에게 ${c.todayGod}${josaPart2(c.todayGod)} 들어와요. 내 사주에서 ${c.me.godDominant || c.todayGroup} 쪽이 가장 두터우니, 말도 그 결(${gt.voice})로 꺼낼 때 상대가 빨리 들어요.`,
        stamp: '3/8',
      },
      {
        k: '오늘 삼갈 말', bg: '#fee2e2',
        v: words.body || gt.avoid,
        p: '그 말이 나올 것 같으면 보내기 전에 한 번 읽고, 한 박자 두고 보내세요.',
      },
      {
        k: '오늘 말이 잘 닿는 때',
        v: c.golden || '오전 시간',
        p: '중요한 연락이나 부탁은 이 시간에 몰아 보내세요. 늦은 밤 문자는 짧을수록 안전해요.',
        hand: c.pick(['한 번 묻고 말하세요', '짧게, 결론부터'], 'b3hand'),
      },
    ],
  };
}

const B4_FATIGUE = {
  목: '눈과 목이 먼저 마르고, 아침에 몸이 굳어 있어요.',
  화: '얼굴과 머리가 먼저 달아오르고, 마음이 급해져요.',
  토: '배가 더부룩하고, 몸이 무겁게 가라앉아요.',
  금: '호흡이 짧아지고, 어깨와 목이 굳어요.',
  수: '허리와 다리에 힘이 빠지고, 손발이 차가워져요.',
};

function basic4(c) {
  const w = c.w || {};
  const cond = w.today?.condition || {};
  const foodName = w.today?.dish || (w.eat || [])[0]?.name || '따뜻한 물 한 잔';
  const meals = (w.meals || []).map((m) => [m.when, m.menu || m.base || '']);
  return {
    lead: '오늘은 몸이 먼저예요 — 하나만 챙겨도 달라요',
    blocks: [
      {
        k: '오늘 컨디션', bg: '#dcfce7',
        v: cond.label ? `${cond.label}` : `${c.todayGroup} 쪽으로 기운이 쏠려요`,
        p: cond.line || w.body || '오늘은 몸이 먼저예요. 하나만 챙겨도 달라져요.',
        why: `오늘 ${c.iljinLabel} 천간 ${el(c.sEl)}·지지 ${el(c.bEl)} 기운이 내 ${w.label || el(c.yongEl)} 체질 위에 얹혀요. 그래서 평소보다 ${B4_FATIGUE[c.sEl] || '몸이 먼저 신호를 보내요.'}`,
        stamp: '4/8',
      },
      {
        k: '오늘 피로 포인트',
        v: w.today?.avoid || (w.avoid || [])[0] || '늦은 밤 카페인',
        p: `${w.today?.avoid ? `오늘 특히 조심할 건 '${w.today.avoid}'${josaPart(w.today.avoid, '이에요', '예요')}.` : '오늘은 늦은 카페인과 늦은 야식을 먼저 덜어내세요.'} 잠은 평소보다 30분 일찍 눈을 감는 쪽이 좋아요.`,
      },
      {
        k: '잘 맞는 한 입', bg: '#fef3c7',
        v: foodName,
        p: `${w.today?.dish ? '오늘은 이 한 가지가 몸을 편하게 해줘요.' : '오늘은 평소 먹던 걸로 고르세요.'} 한 입은 가볍게, 늦은 밤 야식은 한 번 덜어내세요.`,
        rows: meals.length ? meals.slice(0, 3) : [['한 입', foodName]],
        hand: w.today?.activity ? `움직임 — ${w.today.activity}` : (w.workout || '짧게라도 걸어보세요'),
      },
    ],
  };
}

const B5_NOTE = {
  in: ['머리가 맑게 올라오는 시간이에요. 정리해 둔 일 하나를 여기서 끝내세요.', '판단이 제일 또렷한 때예요. 미뤄둔 결정 하나를 여기서 내려도 좋아요.'],
  out: ['집중이 오래 안 가는 때예요. 짧게 하나만 하고 끊어 쉬세요.', '누가 말을 걸면 시간이 훅 가요. 이 시간만큼은 문 닫고 하세요.'],
  same: ['하던 일 순서대로 마무리하기 좋은 시간이에요.', '확인해야 할 것 하나만 이때 해두면 실수가 줄어요.'],
  press: ['이 시간엔 판단이 급해져요. 결정은 미루고 정리만 하세요.', '답장은 이 시간 지나서 보내세요. 지금 보내면 세게 읽혀요.'],
  push: ['밀어야 할 하나를 이 시간에 붙잡으세요.', '조건과 일정을 이 시간에 글로 남겨두세요.'],
};

function basic5(c) {
  const golden = c.hubItem('day', 'golden');
  const timeRows = c.hubItem('day', 'time').rows || [];
  const focus = c.hubItem('work', 'focus');
  const goldenTime = c.golden || '오전 9시~11시';
  return {
    lead: `오늘 하루 중 기운이 가장 또렷한 때는 ${goldenTime}`,
    blocks: [
      {
        k: '오늘 골든타임', bg: '#dcfce7',
        v: goldenTime,
        p: c.pick(B5_NOTE[c.relKey] || B5_NOTE.same, 'golden'),
        why: `오늘 천간 ${c.iljin.stem}(${el(c.sEl)}) 기운이 가장 또렷하게 오르는 시간이 ${goldenTime}이에요. 이때 내 일간 ${c.me.dayStem}(${el(c.myEl)})에게 닿는 오늘 기운이 한껏 살아나요.`,
        stamp: '5/8',
      },
      {
        k: '오전 · 오후 · 밤 기분',
        v: timeRows.map((r) => r.k).join(' → '),
        rows: timeRows.map((r) => [r.k, r.v]),
        p: '오전에는 머리가 맑고, 오후에는 확인과 정리, 밤에는 마무리만 하는 쪽이 오늘 결에 맞아요.',
      },
      {
        k: '집중이 잘 되는 곳',
        v: c.lucky.place || '조용한 곳',
        p: focus.body || '문 닫고 한 가지에만 집중해 보세요.',
        hand: '알림은 끄고 한 가지만',
      },
    ],
  };
}

function basic7(c) {
  const match = c.hubItem('people', 'people-match');
  const attract = c.hubItem('people', 'attract').rows || [];
  const handle = c.hubItem('people', 'handle');
  const gap = c.hubItem('people', 'gap');
  const att = attract.find((r) => r.k === '끌리는 쪽')?.v || c.pick(ATTRACT_SHORT[c.relKey] || ATTRACT_SHORT.same, 'attract');
  const hel = attract.find((r) => r.k === '도움 되는 쪽')?.v || c.pick(HELPFUL_SHORT[c.relKey] || HELPFUL_SHORT.same, 'helpful');
  const goodEl = Object.keys(GENERATES).find((k) => GENERATES[k] === c.myEl) || '수';
  const badEl = Object.keys(CONTROLS).find((k) => CONTROLS[k] === c.myEl) || '화';
  return {
    lead: '오늘은 마음이 가는 쪽과 실제로 도움이 되는 쪽이 다를 수 있어요.',
    blocks: [
      {
        k: '오늘 끌리는 쪽', bg: '#fef3c7',
        v: att,
        p: '기분이 좋아지는 쪽이에요. 오늘은 그 쪽에 마음이 먼저 가기 쉬워요.',
        stamp: '7/8',
      },
      {
        k: '실제로 도움 되는 쪽',
        v: hel,
        p: '오늘 나를 편하게 놔두지 않고 한 번 더 확인해 주는 쪽이 진짜 도움이 돼요.',
      },
      {
        k: '오늘 사람 한 수', bg: '#dbeafe',
        rows: [
          ['잘 붙는 기운', `${el(goodEl)} 기운 — 나를 채워주는 쪽`],
          ['엇갈리기 쉬운 기운', `${el(badEl)} 기운 — 말이 어긋나기 쉬운 쪽`],
        ],
        p: match.body || '오늘은 오행 기준으로 나를 채워주는 쪽 사람과 말이 잘 붙어요. 이름보다 기운을 보고 고르세요.',
        why: `내 일간 ${c.me.dayStem}(${el(c.myEl)})을 낳아 주는 기운은 ${el(goodEl)}, 누르는 기운은 ${el(badEl)}이에요. 오늘 일진 ${c.iljinLabel} 위에서 그 두 기운의 차이가 평소보다 또렷해요.`,
      },
      {
        k: '사람에게 넘기는 법',
        v: handle.body || '한 박자 숨 쉬고 답하세요.',
        p: gap.body || '겉은 괜찮다고 넘기면서 속으로 계산이 길어지기 쉬운 날이에요. 한 번은 진짜 마음을 말로 꺼내 보세요.',
        hand: c.pick(['기분 좋은 사람보다 도움 되는 사람', '말보다 행동으로 보여주는 쪽'], 'b7hand'),
      },
    ],
  };
}

function basic8(c) {
  const night = c.hubItem('night', 'night');
  const empty = c.hubItem('night', 'empty');
  const chance = c.hubItem('night', 'chance');
  const amulet = c.h.amulet || '하나만 골라 끝까지';
  return {
    lead: '잠들기 전에 한 줄만 비우면 하루가 가벼워져요.',
    blocks: [
      {
        k: '잠들기 전 비울 생각', bg: '#dbeafe',
        v: night.body || c.pick(NIGHT_SHORT[c.relKey] || NIGHT_SHORT.same, 'night'),
        p: '오늘 안 끝낸 것 하나만 적어두고 그대로 덮으세요. 내일 아침에 보면 훨씬 작아져 있어요.',
        stamp: '8/8',
      },
      {
        k: '오늘의 부적', bg: '#fef3c7',
        v: amulet,
        p: '아침에 한 번, 잠들기 전에 한 번 떠올려 보세요.',
        why: `오늘 ${c.iljinLabel} 일진이 내 일간 ${c.me.dayStem}(${el(c.myEl)})에게 주는 결을 한 줄로 줄인 말이에요. 오늘 하루의 판단이 흔들릴 때 이 한 줄로 돌아오면 돼요.`,
      },
      {
        k: '비워둘 것 하나',
        v: empty.body || '책상 위 컵 하나 치우기',
        p: chance.body || '눈에 안 띠는 확인 하나가 나중에 이득이 돼요.',
        hand: c.pick(['오늘 하루 수고했어요', '적고 끄면 돼요'], 'b8hand'),
      },
    ],
  };
}

export function todaySelfBasicPopupOf(app, no) {
  const c = todaySelfCtx(app);
  const n = Math.min(8, Math.max(1, Number(no) || 1));
  let body;
  if (n === 1) body = basic1(c);
  else if (n === 2) body = basic2(c);
  else if (n === 3) body = basic3(c);
  else if (n === 4) body = basic4(c);
  else if (n === 5) body = basic5(c);
  else if (n === 7) body = basic7(c);
  else body = basic8(c);
  return basicPopupData(c, n, body);
}

/* ══════════════════════════════════════════════════════════
   속사정 10가지 — 상세 팝업 데이터
   ══════════════════════════════════════════════════════════ */

function detailPopupData(c, no, body) {
  const num = CIRCLED[no - 1] || `${no}`;
  return {
    no, total: 10, kind: 'detail',
    title: TODAY_DETAIL_TITLES[no - 1],
    kicker: `SAJU-CHEMI · 내 사주 속사정 ${num}`,
    sub: `${c.name} · ${c.dateLabel} · ${c.iljinLabel} · 오늘 ${c.score}점`,
    cardrow: `내 사주 속사정 10가지 중 ${no}번째`,
    lead: body.lead || '',
    blocks: body.blocks || [],
    tags: ['내 사주 속사정 10가지', `${num} ${TODAY_DETAIL_TITLES[no - 1]}`, `${c.iljinLabel} · ${c.tierWord}`],
    stamp: `${no}/10`,
  };
}

function detail1(c) {
  const st = yongStatusOf(c);
  const yong = c.yongEl || c.lackEl;
  const lack = c.lackEl || yong;
  const strong = c.strongEl || c.me.dominant;
  const has = (e) => c.todayEls.includes(e);
  const partOf = (e) => (c.sEl === e && c.bEl === e ? '천간과 지지 모두' : c.sEl === e ? '천간' : c.bEl === e ? '지지' : '');
  const statusText = {
    fill: `오늘 일진이 필요한 ${el(yong)} 기운을 채워줘요`,
    over: `오늘 일진이 넘치는 ${el(strong)} 기운을 더 얹어요`,
    both: `채워주는 ${el(yong)} 기운과 넘치는 ${el(strong)} 기운이 같이 들어와요`,
    lack: `가장 비어 있는 ${el(lack)} 기운이 오늘 닿아요`,
    neutral: `오늘 일진은 ${josa(el(yong), '을', '를')} 직접 채우지도, ${josa(el(strong), '을', '를')} 더 얹지도 않아요`,
  }[st];
  const story = {
    fill: `오늘 ${c.iljinLabel}의 ${partOf(yong)} ${el(yong)} 기운이 내 사주에 모자란 ${josa(el(yong), '을', '를')} 그대로 채워줘요. 평소 힘들었던 정리·결정이 오늘 유독 가볍게 풀려요.`,
    over: `오늘 ${c.iljinLabel}의 ${partOf(strong)} ${el(strong)} 기운이 내 사주에서 이미 넘치는 ${josa(el(strong), '을', '를')} 한 겹 더 얹어요. 기운이 과해지지 않게 일부러 빈 곳을 채워주는 쪽이 좋아요.`,
    both: `오늘 천간은 ${el(c.sEl)}, 지지는 ${el(c.bEl)} 기운이라 채워주는 쪽과 얹는 쪽이 반반 들어와요. 한 번은 내가 나서고, 한 번은 물러서는 식으로 나눠 쓰면 좋아요.`,
    lack: `오늘 ${c.iljinLabel}의 ${partOf(lack)} ${el(lack)} 기운이 내 사주에서 가장 적게 자리한 빈 곳에 닿아요. 오늘 이 기운을 하나 곁들이면 빈 곳이 조금은 채워져요.`,
    neutral: `오늘 ${c.iljinLabel}은 ${el(c.sEl)}·${el(c.bEl)} 기운이라 내 용신 ${josa(el(yong), '과', '와')}는 다른 결이에요. 부족한 곳을 억지로 채우기보다 생활에 한 가지만 섞어 보세요.`,
  }[st];
  const how = (c.sd.yongsin?.how || c.sd.weak?.fills || []).filter(Boolean).slice(0, 3);
  const lackN = elCount(c.sd, lack);
  const yongN = elCount(c.sd, yong);
  return {
    lead: statusText,
    blocks: [
      {
        k: '오늘 용신 기운', bg: '#dcfce7',
        v: `${c.sd.yongsin?.label || `${el(yong)} 기운`}`,
        p: c.sd.yongsin?.why || `${el(yong)} 기운이 내 사주가 멈췄을 때 다시 뻗게 해주는 쪽이에요.`,
        stamp: '1/10',
      },
      {
        k: '오늘 일진이 채우나 얹나',
        v: `오늘 ${c.iljinLabel} · ${el(c.sEl)}·${el(c.bEl)} 기운`,
        p: story,
        rows: [
          ['오늘 천간', `${c.iljin.stem} · ${el(c.sEl)} 기운`],
          ['오늘 지지', `${c.iljin.branch} · ${el(c.bEl)} 기운`],
          ['내 용신', `${el(yong)} (${yongN}개)`],
          ['가장 넘치는 기운', `${el(strong)} (${elCount(c.sd, strong)}개)`],
        ],
        why: `내 사주에서 가장 적은 기운은 ${el(lack)} ${lackN}개, 용신은 ${el(yong)} ${yongN}개예요. 오늘 ${c.iljinLabel}의 ${el(c.sEl)}·${el(c.bEl)} 기운이 그 빈 곳과 넘치는 곳 중 어디에 닿는지를 봤어요.`,
      },
      {
        k: '생활에서 채우는 법', bg: '#fef3c7',
        v: `오늘은 ${el(yong)} 기운을 생활에 한 가지만 섞어보세요`,
        p: how.length ? `${how.join(', ')} 중 하나만 골라 해보세요.` : '산책·물 마시기처럼 작은 것 하나면 충분해요.',
        hand: '하나면 충분해요',
      },
    ],
  };
}

function detail2(c) {
  const g = GOD_EVENT[c.todayGod] || GOD_EVENT.비견;
  const bg = GOD_EVENT[c.brGod] || GOD_EVENT.비견;
  const dom = c.me.godDominant || c.todayGroup;
  const domN = (c.me.godCount || {})[dom] ?? 0;
  return {
    lead: `오늘은 천간에 ${c.todayGod}, 지지에 ${c.brGod}${josaPart(c.brGod, '이', '가')} 들어와요.`,
    blocks: [
      {
        k: '오늘 들어온 십성', bg: '#dbeafe',
        v: `${c.todayGod} · ${c.brGod}`,
        rows: [
          ['천간', `${c.iljin.stem}(${el(c.sEl)}) → ${c.todayGod} · ${c.todayGroup}`],
          ['지지', `${c.iljin.branch}(${el(c.bEl)}) → ${c.brGod} · ${c.brGroup}`],
        ],
        p: `천간에서 ${c.todayGod}${josaPart(c.todayGod, '이', '가')} 먼저 들어오고, 아래 글자에서 ${c.brGod}${josaPart(c.brGod, '이', '가')} 받쳐줘요.`,
        why: `내 일간 ${c.me.dayStem}(${el(c.myEl)})을 기준으로 오늘 천간 ${c.iljin.stem}${josaPart(c.iljin.stem, '은', '는')} ${c.todayGod}, 지지 ${c.iljin.branch}의 본기 ${BR_MAIN[c.iljin.branch] || ''}${josaPart(BR_MAIN[c.iljin.branch] || '', '은', '는')} ${c.brGod}${josaPart(c.brGod, '으로', '로')} 읽혀요. 평소 내 사주에서 ${dom}${josaPart(dom, '이', '가')} ${domN}개로 가장 두터우니, 그 결 위에 오늘 십성이 한 겹 얹힌 셈이에요.`,
        stamp: '2/10',
      },
      {
        k: '일상에서 이렇게 나타나요',
        v: g.head,
        p: c.todayGod === c.brGod ? g.day : `${g.day} ${bg.day}`,
      },
      {
        k: '오늘 쓰면 좋은 쪽', bg: '#dcfce7',
        v: `${c.todayGod}${josaPart(c.todayGod, '의', '의')} 좋은 쪽`,
        p: g.good,
      },
      {
        k: '오늘 조심할 쪽', bg: '#fee2e2',
        v: `${c.todayGod}${josaPart(c.todayGod, '의', '의')} 조심할 쪽`,
        p: g.care,
        hand: `${c.todayGod} ${g.head}`,
      },
    ],
  };
}

const REL_WORD = {
  육합: '서로 붙어 풀리는', 삼합: '셋이 모여 힘이 커지는', 반합: '두 글자만으로도 반쯤 붙는',
  합: '서로 합하는', 충: '정면으로 부딪히는', 형: '안에서 서먹하게 어긋나는', 파: '약속이 깨지기 쉬운',
  해: '은근히 걸리는', 무관: '따로 노는',
};
const REL_ADVICE = {
  육합: '오늘은 사람을 통해 풀리는 쪽이에요. 혼자 막히면 관련된 사람에게 한 번 물어보세요.',
  삼합: '여럿이 힘을 모으면 커지는 날이에요. 같이 하는 일에 오늘 한 번 말을 꺼내 보세요.',
  반합: '반쯤 붙어 있는 쪽이에요. 한 번 더 손을 내밀면 관계가 가까워져요.',
  합: '부드럽게 합하는 날이에요. 미뤄둔 연락이나 확인 하나를 오늘 하면 좋아요.',
  충: '정면으로 부딪히기 쉬워요. 그 자리에서 밀고 나가기보다 하루 두고 다시 보세요.',
  형: '안에서 서먹하게 어긋나기 쉬워요. 말을 짧게, 기준을 글로 남기면 덜 부딪혀요.',
  파: '약속이 깨지기 쉬워요. 시간과 조건을 한 번 더 확인하세요.',
  해: '은근히 걸리는 날이에요. 작은 오해가 커지지 않게 한 번 더 물어보세요.',
  무관: '오늘은 크게 부딪히지 않는 날이에요. 하던 대로 차분히 가면 돼요.',
};

function detail3(c) {
  const pm = pillarMainOf(c);
  const rows = c.pillarRels.map((x) => [
    x.label,
    `${x.pillar.stem}${x.pillar.branch} · 지지 ${x.br}${x.st !== '무관' ? ` · 천간 ${x.st}` : ''}`,
  ]);
  const main = pm.hit || pm.tie;
  const mainLine = pm.hit
    ? `오늘 일지 ${c.iljin.branch}${josaPart(c.iljin.branch, '이', '가')} 내 ${pm.hit.label}(${PILLAR_AREA[pm.hit.key].area})의 ${pm.hit.pillar.branch}${josaPart(pm.hit.pillar.branch, '과', '와')} ${pm.hit.br}${josaPart(pm.hit.br, '으로', '로')} 부딪혀요. 그 자리에서 먼저 신호가 와요.`
    : pm.tie
      ? `오늘 일지 ${c.iljin.branch}${josaPart(c.iljin.branch, '이', '가')} 내 ${pm.tie.label}(${PILLAR_AREA[pm.tie.key].area})의 ${pm.tie.pillar.branch}${josaPart(pm.tie.pillar.branch, '과', '와')} ${pm.tie.br}${josaPart(pm.tie.br, '으로', '로')} 붙어요. 오늘은 이쪽으로 길이 열려요.`
      : `오늘 일지 ${c.iljin.branch}${josaPart(c.iljin.branch, '은', '는')} 내 네 기둥과 크게 부딪히거나 붙지 않아요. 조용히 지나가는 날이에요.`;
  return {
    lead: pm.hit ? `${pm.hit.label}${josaPart(pm.hit.label, '이', '가')} 흔들리는 날` : pm.tie ? `${pm.tie.label}${josaPart(pm.tie.label, '이', '가')} 붙는 날` : '네 기둥이 조용한 날',
    blocks: [
      {
        k: '오늘 일진과 네 기둥', bg: '#dbeafe',
        v: `${c.iljin.stem}${c.iljin.branch}일 × 내 사주`,
        rows,
        why: `내 사주의 연·월·일·시 네 지지와 오늘 일지 ${c.iljin.branch}${josaPart(c.iljin.branch, '을', '를')} 하나씩 맞대어 합·충·형·파·해를 봤어요. 천간 ${c.iljin.stem}${josaPart(c.iljin.stem, '도', '도')} 네 기둥의 천간과 맞대어 봤어요.`,
        stamp: '3/10',
      },
      {
        k: pm.hit ? '가장 크게 흔들리는 곳' : (pm.tie ? '오늘 크게 붙는 곳' : '흔들리는 곳'),
        v: main ? `${main.label} · ${main.br}` : '흔들림 없음',
        p: mainLine,
        ...(main ? { tags: [`${main.label} ${main.pillar.stem}${main.pillar.branch}`, `${REL_WORD[main.br]} 결`] } : {}),
      },
      {
        k: '그 자리에서 일어나는 일', bg: '#fef3c7',
        v: main ? PILLAR_AREA[main.key].area : '오늘은 네 기둥 모두 한 박자 쉬는 날',
        p: main
          ? `${PILLAR_AREA[main.key].word} 쪽에서 먼저 신호가 와요. ${main.br === '충' ? '부딪히는 말이 나오기 전에 한 번 멈추면 크게 안 번져요.' : main.br === '형' ? '서먹한 틈을 메우려 하기보다 한 번 쉬어 가는 게 나아요.' : main.br === '파' || main.br === '해' ? '약속과 말을 한 번 더 확인하는 것만으로 오늘은 충분해요.' : '붙는 기운을 살려 사람과 일정을 연결해 보세요.'}`
          : '오늘은 큰 사건 없이 하던 일에 집중하기 좋아요. 조용한 날일수록 기본을 지키는 게 이득이에요.',
      },
      {
        k: '오늘 쓸 한 수',
        v: pm.hit ? REL_ADVICE[pm.hit.br] : (pm.tie ? REL_ADVICE[pm.tie.br] : '하던 대로 차분히'),
        p: `오늘 ${c.iljinLabel}과 내 일주 ${c.me.dayStem}${c.me.dayBranch}${josaPart(c.me.dayBranch, '은', '는')} ${c.branchRel === '무관' ? '크게 부딪히지 않는 결' : `${c.branchRel}${josaPart(c.branchRel, '의', '의')} 결`}이에요. 그 결을 거스르지 않게 한 박자 두고 움직이세요.`,
        hand: main ? `${main.label} ${main.br} — ${REL_WORD[main.br]}` : '조용한 날',
      },
    ],
  };
}

function detail4(c) {
  const sals = c.salList;
  const twelveUse = SAL_USE[c.twelveSal] || {};
  const dupTwelve = sals.includes(c.twelveSal);
  const natal = [...(c.sd.sinsal?.core || []), ...(c.sd.sinsal?.second || [])].slice(0, 2).map((x) => x.name);
  return {
    lead: sals.length ? `${sals.join(' · ')}${josaPart(sals[sals.length - 1], '이', '가')} 오늘 켜져요` : `${c.twelveSal || '화개살'}${josaPart(c.twelveSal || '화개살', '이', '가')} 오늘 도는 날`,
    blocks: [
      {
        k: '오늘 켜지는 살', bg: '#dbeafe',
        v: sals.length ? sals.join(' · ') : '새로 켜지는 살은 없고, 십이신살 하나만 돕니다',
        p: sals.length
          ? `오늘 일지 ${c.iljin.branch}${josaPart(c.iljin.branch, '이', '가')} 내 일주 ${c.me.dayStem}${c.me.dayBranch}${josaPart(c.me.dayBranch, '과', '와')} 만나 위 살을 켜요. 어떤 식으로 쓰면 되는지는 아래 블록에서 하나씩 짚어드려요.`
          : `오늘 일지 ${c.iljin.branch}${josaPart(c.iljin.branch, '은', '는')} 내 일주와 특별한 살을 새로 켜지는 않아요. 대신 년지 기준 십이신살이 한 자리 돌고 있어요.`,
        why: `천을귀인·문창·학당·태극·암록·홍염·양인·금여는 내 일간 ${c.me.dayStem} 기준, 도화·역마·화개는 내 일지 ${c.me.dayBranch} 기준으로 오늘 일지 ${c.iljin.branch}${josaPart(c.iljin.branch, '을', '를')} 맞대어 봤어요.`,
        stamp: '4/10',
      },
      ...(sals.length ? sals.slice(0, 2).map((x, i) => ({
        k: i === 0 ? '오늘 이 살 쓰는 법' : '함께 켜진 살 쓰는 법',
        v: `${x} — ${(SAL_USE[x] || {}).line || ''}`,
        p: (SAL_USE[x] || {}).how || '오늘 이 기운을 한 번만 의식해서 써보세요.',
      })) : []),
      {
        k: '오늘 도는 십이신살', bg: '#fef3c7',
        v: dupTwelve ? `${c.twelveSal}${josaPart(c.twelveSal, '이', '가')} 위 살과 겹쳐 더 또렷해요` : `${c.twelveSal || '화개살'}${josaPart(c.twelveSal || '화개살', '이', '가')} 함께 돌아요`,
        p: dupTwelve
          ? '같은 살이 위에서 한 번 더 켜진 셈이라 오늘 그 결이 두 배로 느껴져요. 위에서 말한 활용법을 그대로 쓰면 돼요.'
          : `${twelveUse.line || '오늘의 작은 결을 더해주는 살이에요.'} ${twelveUse.how || '하루에 한 번만 의식해 보세요.'}`,
      },
      {
        k: '내 사주에 원래 있는 살',
        v: natal.length ? natal.join(' · ') : '원국에 두드러진 살은 적은 편',
        p: natal.length
          ? `내 원국에 깔린 ${natal.join('·')}${josaPart(natal[natal.length - 1], '은', '는')} 오늘 일진과 만나 조금 더 또렷해져요.`
          : '원국에 살이 적은 편이라 오늘 켜지는 살의 색이 더 분명하게 느껴져요.',
        hand: sals.length ? `${sals[0]} — ${(SAL_USE[sals[0]] || {}).line || ''}` : `${c.twelveSal || '화개살'} — ${twelveUse.line || ''}`,
      },
    ],
  };
}

function detail5(c) {
  const gmMain = gongmangMainOf(c);
  const gmText = c.gm.join(' · ');
  const hitLine = c.gmHitPillars.length
    ? `오늘 공망 ${gmText} 가운데 내 ${c.gmHitPillars.map((k) => `${PILLAR_AREA[k].label}(${c.byKey[k].branch})`).join('·')}에 걸려요. ${c.gmHitPillars.map((k) => `${PILLAR_AREA[k].area} 쪽은 오늘 기대를 크게 걸지 않는 편이 편해요.`).join(' ')}`
    : `오늘 공망 ${c.gm[0]}과 ${c.gm[1]}${josaPart(c.gm[1] || '술', '은', '는')} 내 네 기둥 어디에도 직접 걸리지 않아요. 대신 공망의 기운이 닿는 영역에서 조금 조심하면 돼요.`;
  const groupLines = gmMain.groups.map((g) => `${GROUP_AREA[g].label} — ${GROUP_AREA[g].line}`).join(' / ');
  const groupHow = gmMain.groups.map((g) => ({
    비겁: '동료·친구의 부탁은 오늘 다 받지 말고 하나만 골라 받으세요.',
    식상: '말과 글은 오늘 다 쏟아내지 말고, 하나만 다듬어 내놓으세요.',
    재성: '돈과 거래는 새로 벌이기보다 이미 잡힌 것만 확인하는 쪽이 안전해요.',
    관성: '새 약속·새 규칙은 오늘 크게 잡지 말고 이미 있는 일정을 지키세요.',
    인성: '공부·문서는 하나만 끝내고 나머지는 비워 두세요.',
  }[g])).join(' ');
  return {
    lead: `오늘 공망은 ${gmText}`,
    blocks: [
      {
        k: '오늘의 공망 칸', bg: '#dbeafe',
        v: gmText,
        p: `오늘 ${c.iljinLabel}의 공망은 ${c.gm[0]}과 ${c.gm[1]}${josaPart(c.gm[1], '이에요', '예요')}. 비어 있다고 못 쓰는 칸은 아니고, 남의 기준대로 애쓰면 잘 안 붙는 칸이에요.`,
        why: `오늘 일진 ${c.iljinLabel}의 천간과 지지를 갑자 순에 맞춰 보면 공망이 ${c.gm[0]}과 ${c.gm[1]}${josaPart(c.gm[1], '이에요', '예요')}. 그 두 글자의 기운이 ${c.gmEls.map(el).join('·')} 쪽이라, 오늘 내 사주에서 그 기운이 맡는 영역을 같이 봤어요.`,
        stamp: '5/10',
      },
      {
        k: '헛수고하기 쉬운 영역',
        v: groupLines || `${el(c.gmEls[0] || '토')} 기운이 맡는 영역`,
        p: '이 쪽은 남의 기대에 나를 다 맞추려 하면 오늘 헛수고가 되기 쉬워요. 내가 고른 것 하나만 붙잡으세요.',
        tags: c.gmEls.map((e) => `${el(e)} 기운`),
      },
      {
        k: '내 사주에서 걸린 곳', bg: '#fef3c7',
        v: c.gmHitPillars.length ? c.gmHitPillars.map((k) => `${PILLAR_AREA[k].label} · ${PILLAR_AREA[k].word}`).join(' / ') : '직접 걸린 기둥은 없음',
        p: hitLine,
      },
      {
        k: '오늘 공망을 쓰는 법',
        v: '비워두는 것도 답이에요',
        p: `${groupHow} 비어 있는 곳은 내가 고른 것 하나로 채우면 오히려 편해져요.`,
        hand: c.gmHitPillars.length ? `${PILLAR_AREA[c.gmHitPillars[0]].word} 쪽은 한 박자 두기` : '비워두면 편해져요',
      },
    ],
  };
}

function nthLine(c) {
  const g = gongmangMainOf(c);
  return g.groups.map((x) => GROUP_AREA[x].label).join('과 ') || `${el(c.gmEls[0] || '토')} 기운`;
}

const REPORT_ORDER = {
  비겁: '내 얘기 한 줄 → 같이 할 일 → 부탁 순서',
  식상: '결론 한 줄 → 예시 하나 → 다음 행동',
  재성: '숫자·조건 → 얻는 것 → 일정 순서',
  관성: '결론 → 근거 → 확인 요청 순서',
  인성: '배경 → 이유 → 결론 순서',
};
const REPORT_TONE = {
  비겁: '동료처럼 편하게, 하지만 내 몫은 분명히 말하는 톤',
  식상: '쉽게, 예시를 곁들여, 길지 않게 말하는 톤',
  재성: '짧고 분명하게, 숫자로 말하는 톤',
  관성: '차분하게, 격식을 갖춰 순서대로 말하는 톤',
  인성: '조곤조곤, 배경을 설명해 주는 톤',
};
const REPORT_CARE = {
  비겁: '내가 다 맞다는 식으로 몰아붙이는 말',
  식상: '상대를 가르치려는 톤, 훈수',
  재성: '얼마나 버느냐고 다그치는 말',
  관성: '평가하고 채점하는 말투',
  인성: '알아서 하라는 식의 말',
};

function detail6(c) {
  const g = c.todayGroup;
  const order = REPORT_ORDER[g] || REPORT_ORDER.비겁;
  const tone = REPORT_TONE[g] || REPORT_TONE.비겁;
  return {
    lead: `오늘 설득은 '${tone}'${josaPart(tone, '이', '가')} 먹혀요`,
    blocks: [
      {
        k: '오늘 통하는 설득 순서', bg: '#dbeafe',
        v: order,
        p: `오늘 ${c.iljinLabel}은 ${c.todayGod}${josaPart(c.todayGod, '의', '의')} 날이에요. 설명을 길게 늘어놓기보다 ${order}로 꺼내면 상대가 빨리 움직여요.`,
        why: `오늘 천간 ${c.iljin.stem}${josaPart(c.iljin.stem, '이', '가')} 내 일간 ${c.me.dayStem}(${el(c.myEl)})에게 ${c.todayGod}${josaPart(c.todayGod, '으로', '로')} 들어와, 설득도 ${c.todayGroup} 쪽 결을 따라야 해요. ${c.todayGod}${josaPart(c.todayGod, '은', '는')} ${c.todayGroup} 쪽이라 말의 순서와 톤이 그대로 먹혀요.`,
        stamp: '6/10',
      },
      {
        k: '상대별 한 줄',
        rows: [
          ['윗사람·보고', g === '관성' ? '순서와 근거를 차분히 붙여서 보고하세요.' : g === '재성' ? '결론과 숫자부터 보여주세요.' : g === '식상' ? '결론 한 줄 + 예시 하나로 짧게 꺼내세요.' : g === '인성' ? '배경과 이유를 먼저 듣고 결론을 붙이세요.' : '내가 맡은 몫부터 분명히 말하고 부탁하세요.'],
          ['거래처·협상', g === '재성' ? '조건과 얻는 것을 숫자로 정리해 보여주세요.' : g === '관성' ? '규칙과 일정을 문서로 남기세요.' : g === '비겁' ? '상대 이익도 같이 챙기는 쪽으로 꺼내세요.' : g === '식상' ? '상대가 바로 이해할 예시 하나를 들고 가세요.' : '자료를 한 장으로 정리해 가야 편해요.'],
          ['동료·부탁', g === '비겁' ? '편하게 말하되 마감과 조건은 분명히 붙이세요.' : g === '식상' ? '부탁은 한 번에 하나만 하세요.' : g === '재성' ? '서로 얻는 것이 분명하게 말하세요.' : g === '관성' ? '순서와 기한을 같이 정하세요.' : '왜 필요한지 한 줄로 설명하면 잘 들어줘요.'],
        ],
      },
      {
        k: '오늘 피해야 할 말', bg: '#fee2e2',
        v: REPORT_CARE[g] || REPORT_CARE.비겁,
        p: `${c.decLabel} 쪽인 날이라 말이 앞서기 쉬워요. 보내기 전에 한 번 읽고 보내면 오늘의 협상은 충분히 이득이에요.`,
        hand: c.pick(['결론 먼저, 조건은 글로', '짧게, 한 번에 하나만'], 'd6hand'),
      },
    ],
  };
}

const LOVE_LOOK_SHORT = {
  비겁: '솔직하고 당당한 쪽', 식상: '말과 표정에 재주가 있는 쪽', 재성: '믿을 만한 쪽',
  관성: '차분하고 반듯한 쪽', 인성: '잘 들어주는 쪽',
};
const LOVE_LOOK = {
  비겁: '솔직하고 당당한 쪽으로 보여요. 하고 싶은 말을 먼저 꺼내는 모습이 매력으로 읽혀요.',
  식상: '말과 표정에 재주가 묻어나요. 웃는 얼굴과 가벼운 농담이 상대를 편하게 해요.',
  재성: '현실적이고 믿을 만한 쪽으로 보여요. 챙겨주는 행동이 말보다 먼저 보여요.',
  관성: '차분하고 반듯한 쪽으로 보여요. 예의와 선을 지키는 모습이 신뢰로 읽혀요.',
  인성: '조용히 잘 들어주는 쪽으로 보여요. 상대의 말을 끝까지 듣는 태도가 매력이 돼요.',
};
const LOVE_TIME = {
  in: '마음이 채워지는 날이라 먼저 연락해도 부담이 없어요.',
  out: '내 기운이 밖으로 나가는 날이라 먼저 다가가면 술술 풀려요.',
  same: '결이 같은 날이라 편하게 말을 꺼내도 잘 통해요.',
  press: '마음이 예민해지기 쉬운 날이라 짧고 부드럽게 먼저 말을 거세요.',
  push: '내가 방향을 잡아야 풀리는 날이라 약속 시간을 내가 먼저 정해 보세요.',
};
const LOVE_CARE = {
  비겁: '내가 맞다는 식으로 몰아붙이면 상대가 물러서요.',
  식상: '농담이 지나치면 진심이 안 읽혀요.',
  재성: '돈 얘기로 시작하면 분위기가 식어요.',
  관성: '평가하듯 말하면 상대가 긴장해요.',
  인성: '말이 길어지면 상대가 지쳐요.',
};

function detail7(c) {
  const hasDohwa = c.salList.includes('도화살') || c.salList.includes('홍염살') || c.twelveSal === '년살';
  const look = LOVE_LOOK[c.todayGroup] || LOVE_LOOK.비겁;
  const timing = c.golden || '오전 시간';
  return {
    lead: `${LOVE_LOOK_SHORT[c.todayGroup] || LOVE_LOOK_SHORT.비겁}${josaPart(LOVE_LOOK_SHORT[c.todayGroup] || LOVE_LOOK_SHORT.비겁, '으로', '로')} 비쳐요`,
    blocks: [
      {
        k: '오늘 상대에게 비치는 나', bg: '#fef3c7',
        v: LOVE_LOOK_SHORT[c.todayGroup] || LOVE_LOOK_SHORT.비겁,
        p: look,
        why: `오늘 천간 ${c.iljin.stem}${josaPart(c.iljin.stem, '이', '가')} 내 일간 ${c.me.dayStem}에게 ${c.todayGod}${josaPart(c.todayGod, '으로', '로')} 들어와요. ${c.todayGod}${josaPart(c.todayGod, '의', '의')} 결이 밖에서 보이는 내 표정과 말투로 드러나요.`,
        stamp: '7/10',
      },
      {
        k: '상대가 느끼는 결',
        v: hasDohwa ? '은근히 눈에 들어오는 날' : (c.relLabel || '평소 결 그대로'),
        p: hasDohwa
          ? `오늘은 도화·홍염 계열의 힘이 함께 켜져서, 애쓰지 않아도 표정과 말투에 분위기가 묻어나요. ${LOVE_TIME[c.relKey] || ''}`
          : `${LOVE_TIME[c.relKey] || '오늘은 평소 결 그대로가 자연스럽게 비쳐요.'} 억지로 꾸미기보다 평소 모습이 오래 남아요.`,
      },
      {
        k: '먼저 움직일 타이밍', bg: '#dbeafe',
        v: timing,
        p: `연락이나 약속 잡기는 ${timing}에 하는 게 오늘 가장 자연스러워요. 그 시간에 짧게 던지고 상대 답을 기다리세요.`,
        hand: c.pick(['짧게 던지고 기다리기', '한 번에 한 마디만'], 'd7hand'),
      },
      {
        k: '오늘 조심할 한 마디', bg: '#fee2e2',
        v: LOVE_CARE[c.todayGroup] || LOVE_CARE.비겁,
        p: '그 한 마디가 나올 것 같으면 보내기 전에 한 번 더 읽어보세요. 오늘은 그것만 참아도 분위기가 오래 가요.',
      },
    ],
  };
}

const SPEND_WINDOW = {
  in: '점심 직후, 들뜬 김에 결제 버튼을 누를 때',
  out: '저녁 7~9시, 기운이 빠지면서 충동이 올라올 때',
  same: '밤 9시 이후, 누워서 쇼핑할 때',
  press: '오후 3~5시, 마음이 급해질 때',
  push: '오후 5~7시, 밀어붙이고 싶어질 때',
};
const SPEND_SAVE = {
  비겁: '미뤄둔 정산·더치페이 하나를 오늘 확인하세요.',
  식상: '안 쓰는 구독 하나를 점검하면 바로 이득이에요.',
  재성: '카드 내역과 영수증을 한 번 훑으면 새는 돈이 보여요.',
  관성: '자동이체와 납부일을 확인하세요.',
  인성: '이미 산 책·강의·자료 중 하나를 끝내는 게 돈을 버는 일이에요.',
};
const BIG_MONEY = {
  O: '오늘은 조건을 확인하고 정리해도 되는 날이에요. 숫자만 한 번 더 보세요.',
  '△': '작은 결정까지가 좋아요. 큰 건은 조건을 확인하고 내일 다시 보세요.',
  X: '큰돈 결정은 오늘 접어두세요. 내일 다시 보는 쪽이 훨씬 안전해요.',
};

function detail8(c) {
  const win = SPEND_WINDOW[c.relKey] || SPEND_WINDOW.same;
  return {
    lead: `충동결제 주의 구간은 ${win}`,
    blocks: [
      {
        k: '충동결제 주의 구간', bg: '#fee2e2',
        v: win,
        p: `오늘은 이 시간대에 지갑이 먼저 열려요. 그 전에 오늘 쓸 한도를 정해 두면 마음이 편해요.`,
        why: `오늘 ${c.iljinLabel}의 결이 '${c.relLabel}' 쪽이라, 하루 중 기운이 기울는 시간대에 판단이 급해지기 쉬워요. 그래서 결제 버튼은 그 시간대를 지나서 누르는 게 좋아요.`,
        stamp: '8/10',
      },
      {
        k: '큰돈 결정 가능 여부', bg: '#dbeafe',
        v: `${DEC_MARK[c.decCode]} ${c.decLabel}`,
        p: BIG_MONEY[c.decCode] || BIG_MONEY['△'],
      },
      {
        k: '오늘 돈 모이는 곳',
        v: SPEND_SAVE[c.todayGroup] || SPEND_SAVE.비겁,
        p: `오늘은 ${c.todayGod}${josaPart(c.todayGod, '의', '의')} 날이에요. 돈을 크게 버는 것보다 오늘은 새는 곳 하나를 막는 게 실속이에요.`,
        hand: c.pick(['결제 전 하루 두고 보기', '한도 정하고 지갑 열기'], 'd8hand'),
      },
    ],
  };
}

function detail9(c) {
  const trigger = c.pick(GROUP_TRIGGER[c.todayGroup] ? [GROUP_TRIGGER[c.todayGroup]] : ['작은 일에 마음이 상할 때'], 'trigger');
  const shows = c.todayGroup === '비겁' ? '티를 내지 않으려고 더 쎄게 말하거나, 반대로 완전히 말을 줄여요.'
    : c.todayGroup === '식상' ? '평소보다 말이 빨라지고, 한 번 더 강조하게 돼요.'
      : c.todayGroup === '재성' ? '손해 계산이 머리에 박혀서 그 생각을 놓지 못해요.'
        : c.todayGroup === '관성' ? '기준과 순서를 자꾸 되묻고 매달리게 돼요.'
          : '말 없이 혼자 곱씹다가 저녁에 지쳐요.';
  const releases = GROUP_RELEASE[c.todayGroup] || GROUP_RELEASE.비겁;
  const branch = c.branchRel === '충' ? '오늘 일지가 내 일지와 충이라 부딪히는 말이 먼저 나오기 쉬워요.'
    : c.branchRel === '형' ? '오늘 일지가 내 일지와 형이라 서먹한 감정이 쌓이기 쉬워요.'
      : c.branchRel === '파' || c.branchRel === '해' ? '오늘 일지가 내 일지와 살짝 걸려서 작은 일이 크게 느껴져요.'
        : '오늘 일지가 내 일지를 크게 건드리지 않아 감정 기복은 평소보다 적은 편이에요.';
  return {
    lead: `오늘 예민해지는 트리거는 '${trigger}'`,
    blocks: [
      {
        k: '오늘 예민한 트리거', bg: '#fee2e2',
        v: trigger,
        p: '그래서인지 오늘은 마음이 평소보다 쉽게 움직여요.',
        why: `내 일간 ${c.me.dayStem}(${el(c.myEl)})에게 오늘 ${c.todayGod}${josaPart(c.todayGod, '이', '가')} 들어와요. ${c.todayGod}${josaPart(c.todayGod, '은', '는')} ${c.todayGroup} 쪽 결이라, ${GROUP_TRIGGER[c.todayGroup] || '작은 자극에도 마음이 먼저 움직이는'} 같은 순간이 평소보다 크게 다가와요.`,
        stamp: '9/10',
      },
      {
        k: '그래서 이렇게 나와요',
        v: shows,
        p: branch,
        hand: '한 박자 두고 답하기',
      },
      {
        k: '풀어내는 법', bg: '#dcfce7',
        v: '감정이 올라올 때 바로 답하지 않기',
        rows: releases.map((x, i) => [`방법 ${i + 1}`, x]),
        p: '감정이 올라올 때 바로 답하지 말고 위 방법 중 하나만 해보세요. 오늘은 그것만으로 충분해요.',
        hand: c.pick(['한 박자 두고 답하세요', '숨 한 번, 말 한 번'], 'd9hand'),
      },
    ],
  };
}

const TM_HEAD = {
  in: '내 기운이 안으로 모이는 날', out: '내 기운이 밖으로 나가는 날', same: '오늘과 결이 같은 날',
  press: '살짝 눌리는 날', push: '내가 방향을 잡아야 풀리는 날',
};
const TM_TONIGHT = {
  관성: '오늘 밤 내일 보고·일정에서 확인할 것 하나만 메모해 두세요.',
  재성: '오늘 밤 지출·정산에서 확인할 것 하나만 챙겨두세요.',
  식상: '오늘 밤 내일 먼저 꺼낼 말 한 줄만 적어두세요.',
  인성: '오늘 밤 내일 볼 자료 하나만 책상에 꺼내두세요.',
  비겁: '오늘 밤 내일 순서 세 줄만 적어두세요.',
};
const TM_WHY = {
  in: '내일 일진이 내 일간을 낳아 주는 쪽이라 몸과 마음이 먼저 채워져요.',
  out: '내일 일진이 내 기운을 밖으로 빼가는 쪽이라, 설명할 일이 늘어요.',
  same: '내일 일진이 오늘과 같은 결이라 하던 결을 이어 가기 좋아요.',
  press: '내일 일진이 내 일간을 누르는 쪽이라 말과 결정을 한 번 더 줄이는 게 좋아요.',
  push: '내일 일진이 내가 눌러야 풀리는 쪽이라, 방향을 먼저 잡아 두면 편해요.',
};

function detail10(c) {
  const tm = c.tm;
  const tmKey = tm.key;
  const diff = tm.score - c.score;
  const diffText = diff > 0 ? `오늘보다 ${diff}점 높아요` : diff < 0 ? `오늘보다 ${Math.abs(diff)}점 낮아요` : '오늘과 같은 점수예요';
  const tmGodEv = GOD_EVENT[c.tmGod] || GOD_EVENT.비견;
  return {
    lead: `내일은 ${c.tmLabel} ${tm.score}점(${c.tmTierWord}) · ${TM_HEAD[tmKey] || '무난한 날'}`,
    blocks: [
      {
        k: '내일 일진', bg: '#dbeafe',
        v: `${c.tmLabel} · ${tm.score}점 · ${c.tmTierWord}`,
        rows: [
          ['내일 천간 십성', `${c.tmGod} · ${c.tmGroup}`],
          ['일지 관계', `${tm.branchRel}`],
          ['오늘과 비교', diffText],
        ],
        p: `${TM_HEAD[tmKey] || '무난한 날'}이에요. ${tmGodEv.day}`,
        why: `내일 ${c.tmLabel}의 천간 ${c.tomorrow.stem}(${el(c.tomorrow.stemElement)})${josaPart(c.tomorrow.stem, '이', '가')} 내 일간 ${c.me.dayStem}(${el(c.myEl)})에게 ${c.tmGod}${josaPart(c.tmGod, '으로', '로')} 들어와요. 일지 ${c.tomorrow.branch}${josaPart(c.tomorrow.branch, '은', '는')} 내 일지 ${c.me.dayBranch}${josaPart(c.me.dayBranch, '과', '와')} ${tm.branchRel}${josaPart(tm.branchRel, '을', '를')} 맺어요.`,
        stamp: '10/10',
      },
      {
        k: '오늘과 달라지는 점',
        v: `${TM_WHY[tmKey] || '결이 조금 달라져요'}`,
        p: `오늘은 ${c.todayGod}${josaPart(c.todayGod, '의', '의')} 날이었고 내일은 ${c.tmGod}${josaPart(c.tmGod, '의', '의')} 날이에요. ${tmGodEv.good}`,
      },
      {
        k: '오늘 밤 미리 챙길 한 가지', bg: '#fef3c7',
        v: TM_TONIGHT[c.tmGroup] || TM_TONIGHT.비겁,
        p: '잠들기 전 5분이면 충분해요. 메모 한 줄 적어두고 덮으면 내일 아침 머리가 한결 가벼워요.',
      },
      {
        k: '내일 아침 첫 한 수',
        v: ({ 비겁: '내 몫부터 한 줄로 정리하기', 식상: '먼저 꺼낼 말 하나 정하기', 재성: '정산·지출 하나 확인하기', 관성: '일정·순서 하나 확인하기', 인성: '볼 자료 하나 펼쳐놓기' }[c.tmGroup] || '할 일 하나만 정하기'),
        p: `내일 아침에는 ${c.tmGod}${josaPart(c.tmGod, '의', '의')} 기운이 먼저 돌아요. 서두르지 말고 위 한 가지부터 하고 하루를 여세요.`,
        hand: c.pick(['오늘 밤 한 줄, 내일 아침 한 걸음', '미리 적어두면 내일이 가벼워요'], 'd10hand'),
      },
    ],
  };
}

export function todaySelfDetailPopupOf(app, no) {
  const c = todaySelfCtx(app);
  const n = Math.min(10, Math.max(1, Number(no) || 1));
  let body;
  if (n === 1) body = detail1(c);
  else if (n === 2) body = detail2(c);
  else if (n === 3) body = detail3(c);
  else if (n === 4) body = detail4(c);
  else if (n === 5) body = detail5(c);
  else if (n === 6) body = detail6(c);
  else if (n === 7) body = detail7(c);
  else if (n === 8) body = detail8(c);
  else if (n === 9) body = detail9(c);
  else body = detail10(c);
  return detailPopupData(c, n, body);
}
