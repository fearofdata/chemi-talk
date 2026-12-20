/**
 * 오늘케미 v14.5.1 — 일상팁 8가지 · 둘만의 속사정 10가지 (100% 무료 개방)
 *
 *  · 2장 '오늘 일상팁 8가지' 카드와 상세 팝업 — 오늘 일진 × 두 사람 사주(십성·오행·일지) · 골든타임 ·
 *    비는 오행(한 끼·한 잔) · 관계별 장소·화제·톡·칭찬·조심할 말 · 내일(KST +1일) 미리보기
 *  · 3장 '속사정 10가지' 카드와 상세 팝업 — 십성 분포 · 일지 합충 · 신살(도화·홍염·역마·화개·귀인 등,
 *    없으면 없다고 정직하게) · 오늘 일진 · 앞으로 30일 변곡점 3일을 13종 관계에 맞춰 푼다
 *  · 자물쇠·가격·결제 유도 문구 0건 — 지금은 18종 모두 그대로 열린다
 *  · 금지 표현·옛 라벨 0건 · 개발 용어 0건
 *  · 받침 조사는 josa 헬퍼로 맞춘다
 *  · 직장·가족·친구 관계에는 연애 표현(스킨십·밤의 취향·질투·밀당·설렘)을 쓰지 않는다
 */
import {
  ELEMENT_LABEL, STEMS, STEM_ELEMENT, BRANCHES, BRANCH_ELEMENT,
  tenGod, upcomingIljinDays, tomorrowIljinOf,
} from '../core/saju.js';
import { analyzePair, todayPairView, pairGolden } from '../core/scoring.js';
import { pairDailyOf } from './pairDaily.js';
import { STEM_IMAGE, BRANCH_IMAGE } from './sajuReport.js';
import { FOOD } from './todayHub.js';

/* ══════════════════════════════════════════════════════════
   기본 도우미
   ══════════════════════════════════════════════════════════ */
const EL_HANJA = { 목: '木', 화: '火', 토: '土', 금: '金', 수: '水' };
const elLab = (e) => ELEMENT_LABEL[e] || e || '';
const stemHanja = (s) => (STEM_IMAGE[s] || {}).hanja || s || '';
const branchHanja = (b) => (BRANCH_IMAGE[b] || {}).hanja || b || '';

const finalOf = (w) => {
  const s = String(w ?? '').trim();
  if (!s) return 0;
  const c = s.charCodeAt(s.length - 1);
  return c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0;
};
const josaPart = (w, withF, withoutF) => {
  const f = finalOf(w);
  if (withF === '으로' && f === 8) return withoutF;
  return f ? withF : withoutF;
};
const josa = (w, withF, withoutF) => `${w}${josaPart(w, withF, withoutF)}`;
const josaRo = (w) => josa(w, '으로', '로');
const isFriction = (br) => ['충', '형', '파', '해'].includes(br);
const isHarmony = (br) => ['육합', '삼합', '반합'].includes(br);

const GOD_WORD = { 비겁: '주관', 식상: '표현', 재성: '재성', 관성: '규칙', 인성: '배움' };
const TEMP_RANK = { up: 3, ok: 2, low: 1, spent: 0 };
const TEMP_WORD = { up: '기운이 올라온 날', ok: '무난한 날', low: '살짝 가라앉은 날', spent: '기운이 빠진 날' };

const SAMHAP_EL = [['신', '자', '진', '수'], ['해', '묘', '미', '목'], ['인', '오', '술', '화'], ['사', '유', '축', '금']];
function branchPairElement(x, y) {
  const g = SAMHAP_EL.find((arr) => arr.includes(x) && arr.includes(y));
  return g ? g[3] : '';
}

const EL_FOOD_SHORT = {
  목: '싱싱한 채소 한 접시', 화: '매콤한 국물 한 그릇', 토: '고구마·단 거 한 조각',
  금: '견과·우유 한 잔', 수: '맑은 국물 한 상',
};
const EL_DRINK = { 목: '매실차나 녹차', 화: '따뜻한 차', 토: '단호박 라테', 금: '우유나 두유', 수: '따뜻한 물' };
const EL_FRAGRANCE = { 목: '풀잎·녹차 향', 화: '따뜻한 우디·시트러스 향', 토: '바닐라·샌달우드 향', 금: '깨끗한 비누·코튼 향', 수: '바다·소나무 향' };
const EL_SPACE = { 목: '창가에 식물 놓인 밝은 곳', 화: '조명이 낮고 따뜻한 곳', 토: '바닥에 앉을 수 있는 아늑한 곳', 금: '정리된 깔끔한 곳', 수: '물가나 조용한 구석' };

const GOD_WANT = {
  비견: '내 방식을 그대로 밀고 싶어요', 겁재: '경쟁심이 올라 규모를 키우고 싶어요',
  식신: '안에 있는 걸 편하게 꺼내고 싶어요', 상관: '하고 싶은 말이 톡 튀어나와요',
  편재: '기회와 돈 쪽으로 눈이 넓어져요', 정재: '손에 쥔 걸 꾸준히 챙기고 싶어요',
  편관: '일이 밀려와 바짝 긴장해요', 정관: '틀과 순서, 책임을 다하려고 단단해져요',
  편인: '생각이 깊어지며 말이 아껴져요', 정인: '받아들이고 품어 주며 마음이 넉넉해져요',
};

const BRANCH_GOD_PHRASE = {
  비견: '내 방향을 밀고 가는 쪽', 겁재: '경쟁하며 규모를 키우는 쪽',
  식신: '편하게 꺼내고 표현하는 쪽', 상관: '톡 쏘며 드러내는 쪽',
  편재: '밖으로 일을 넓히며 챙기는 쪽', 정재: '손에 쥔 걸 꾸준히 쌓는 쪽',
  편관: '밀어붙이며 긴장하게 하는 쪽', 정관: '틀 안에서 단단해지는 쪽',
  편인: '생각이 깊어지며 말이 아껴지는 쪽', 정인: '품어 주고 받아들이는 쪽',
};
const BRANCH_GOD_MONEY = {
  비견: '내가 관리해야 안심하는 쪽', 겁재: '같이 쓰면 새기 쉬운 쪽',
  식신: '기분과 취향으로 쓰는 쪽', 상관: '눈에 띄는 데 쓰는 쪽',
  편재: '크게 굴리며 버는 쪽', 정재: '알뜰히 모으는 쪽',
  편관: '기준을 빡세게 세우는 쪽', 정관: '계획대로 쓰는 쪽',
  편인: '남다른 감각으로 고르는 쪽', 정인: '안전하게 모으는 쪽',
};

const TEN_GOD_SHORT = {
  비견: '나와 같은 결', 겁재: '일을 키우는 승부의 결', 식신: '편하게 만들어 내는 재주',
  상관: '톡 쏘는 말과 재주', 편재: '넓게 도는 돈과 인맥', 정재: '꾸준히 쌓는 살림',
  편관: '밀어붙이는 카리스마', 정관: '틀 안에서 인정받는 기품', 편인: '남다른 눈과 직감', 정인: '품어 주는 배움과 보호',
};

/* 십성 갈래 5종 — 같은 갈래라도 관계마다 다른 결로 풀어 쓴다 */
const PROFILE = {
  비겁: {
    trait: '내 기준이 또렷해서 한번 정하면 밀고 가는 편',
    want: '내 방식을 그대로 인정받고 싶은 마음',
    lackLine: '내 주장을 잘 내세우지 못해요',
    talk: '생각을 정리하기 전에 결론부터 내 방식대로 말해요',
    talk2: '“알아서 할게”라고 말하면 속으론 “내 방식대로 해보고 싶어”라는 뜻이에요',
    love: '먼저 다가가고 분위기를 이끌 때 설레요',
    loveNeed: '주도권을 존중받을 때 마음이 열려요',
    work: '맡은 몫은 내 방식대로 끝까지 해내요',
    trust: '말보다 결과로 신뢰를 쌓아요',
    family: '챙기는 방식이 자기 방식대로라 가끔 투박해요',
    friend: '편한 사이에선 할 말을 아끼지 않아요',
    money: '내 돈은 내가 관리해야 안심해요',
    gift: '실용적이고 바로 쓰는 선물을 좋아해요',
    contact: '답장은 빠른데 짧게 끊어요',
    trigger: '내 방식을 지적당할 때 서운해져요',
    decide: '내가 앞장서서 이끄는 쪽',
    praise: '“너가 해낼 줄 알았어”',
    need: '결정을 내릴 때 한 번 더 물어봐 주는 게 좋아요',
    relax: '혼자만의 시간을 조금 주면 금방 풀려요',
    hand: '한 번 믿어주면 끝까지 가요',
    mood: '말보다 먼저 다가가는 뜨거움',
  },
  식상: {
    trait: '하고 싶은 말과 재주가 밖으로 먼저 튀어나와요',
    want: '말과 행동을 눈치채 주고 반응해 주길 바라는 마음',
    lackLine: '하고 싶은 말이 속에서 잘 안 나와요',
    talk: '떠오른 걸 바로 말로 꺼내요',
    talk2: '“다 됐어?”라고 묻는다면 속으론 “빨리 자랑하고 싶어”라는 뜻이에요',
    love: '표현을 아끼지 않아 설레는 말이 절로 나와요',
    loveNeed: '반응해 주고 맞장구쳐 줄 때 신이 나요',
    work: '만들어서 보여주는 쪽이라 결과물로 말해요',
    trust: '재치와 센스로 분위기를 풀며 신뢰를 쌓아요',
    family: '다정한 말이 먼저 나오는 쪽이에요',
    friend: '웃기고 떠드는 자리에서 제일 빛나요',
    money: '기분 좋을 때 쓰는 쪽이라 새기 쉬워요',
    gift: '센스 있는 작은 선물에 약해요',
    contact: '재미있는 걸 보면 바로 보내요',
    trigger: '무반응이나 짧은 “ㅇㅇ”에 금세 식어요',
    decide: '아이디어를 먼저 던지는 쪽',
    praise: '“이거 진짜 네 감각이다”',
    need: '감정을 말로 풀어내니 들어주는 것만으로 충분해요',
    relax: '하고 싶은 얘기를 들어주면 금방 풀려요',
    hand: '한 번 웃어주면 금방 풀려요',
    mood: '표현으로 피어오르는 설렘',
  },
  재성: {
    trait: '현실 감각이 좋고 손에 잡히는 걸로 판단해요',
    want: '행동과 실속으로 챙겨 주길 바라는 마음',
    lackLine: '현실 감각보다 마음이 앞설 때가 있어요',
    talk: '결과와 숫자부터 꺼내요',
    talk2: '“그거 얼마야?”라고 묻는다면 속으론 “현실적으로 같이 맞춰 보고 싶어”라는 뜻이에요',
    love: '말보다 챙김과 손에 닿는 것으로 마음을 보여요',
    loveNeed: '말보다 먼저 손을 잡아 주면 풀려요',
    work: '숫자와 결과로 성과를 확인해요',
    trust: '챙기고 마무리하는 모습으로 신뢰를 쌓아요',
    family: '필요한 걸 미리 챙겨 두는 쪽이에요',
    friend: '만나면 동선과 계산까지 알뜰하게 챙겨요',
    money: '챙겨 쓰고 계획 세우는 걸 좋아해요',
    gift: '가격 대비 실속 있는 선물을 고마워해요',
    contact: '용건이 있으면 빠르게, 없으면 조용해요',
    trigger: '성의 없이 대충 넘길 때 서운해져요',
    decide: '실속과 조건을 따져 계획을 세우는 쪽',
    praise: '“너가 챙겨 준 덕에 편했어”',
    need: '말보다 실제로 챙겨 주는 행동이 먼저예요',
    relax: '보이는 챙김 하나면 금방 풀려요',
    hand: '말보다 먼저 손을 잡아 주면 풀려요',
    mood: '챙김과 손길로 데워지는 온기',
  },
  관성: {
    trait: '예의와 순서를 지키고 책임을 다하려고 해요',
    want: '약속을 지키고 존중받길 바라는 마음',
    lackLine: '틀과 순서 없이 움직이면 마음이 불안해져요',
    talk: '순서와 예의를 갖춰 조심스레 말해요',
    talk2: '“확인만 해볼게”라고 말하면 속으론 “틀 안에서 안전하게 가고 싶어”라는 뜻이에요',
    love: '순서를 정해 부드럽게 리드할 때 제일 잘 맞아요',
    loveNeed: '예의와 순서를 지켜 주면 마음이 놓여요',
    work: '틀과 기준을 세워 보고는 결론부터 깔끔하게 해요',
    trust: '약속을 지키는 모습으로 신뢰를 쌓아요',
    family: '예의를 지키고 표현은 조금 절제돼요',
    friend: '선은 지키되 한번 정한 우정은 오래 가요',
    money: '기준을 세워 쓰고 함부로 안 써요',
    gift: '성의와 격식이 느껴지는 선물을 좋아해요',
    contact: '답은 정중하지만 조금 늦을 때가 있어요',
    trigger: '약속이 가볍게 어겨질 때 서운해져요',
    decide: '기준과 순서를 정리하는 쪽',
    praise: '“믿고 맡길 수 있어”',
    need: '급하게 몰아붙이지 않고 순서를 지켜 주길 바라요',
    relax: '약속을 다시 확인해 주면 금방 풀려요',
    hand: '순서와 예의를 갖추면 열려요',
    mood: '분위기와 순서로 잡는 긴장감',
  },
  인성: {
    trait: '듣고 생각한 뒤 천천히 말하는 편이에요',
    want: '마음을 알아주고 곁에 있어 주길 바라는 마음',
    lackLine: '생각이 길어지지 않아 바로 반응하는 편이에요',
    talk: '듣고 골라서 천천히 말해요',
    talk2: '“좀 더 생각해볼게”라고 말하면 속으론 “머릿속에서 정리가 끝나야 말이 나와”라는 뜻이에요',
    love: '분위기와 마음이 통하는 대화에서 열려요',
    loveNeed: '조용히 곁에 있어 주면 마음이 열려요',
    work: '배워서 구조로 묶는 쪽이라 설명이 차분해요',
    trust: '들어주고 정리해 주는 모습으로 신뢰를 쌓아요',
    family: '들어주고 품어 주는 쪽이에요',
    friend: '한 번 친해지면 오래 깊게 가요',
    money: '안전하게 모으는 쪽이라 충동이 적어요',
    gift: '뜻이 담긴 편지나 오래 두는 선물을 좋아해요',
    contact: '답장이 조금 늦어도 정성껏 써요',
    trigger: '다그치거나 무시당할 때 마음이 닫혀요',
    decide: '다른 쪽 의견을 듣고 정리하는 쪽',
    praise: '“네가 있어서 마음이 놓여”',
    need: '먼저 조용히 곁에 있어 주는 게 제일 커요',
    relax: '조용히 들어주면 금방 풀려요',
    hand: '천천히 들어주면 마음이 열려요',
    mood: '대화와 분위기로 녹는 여유',
  },
};

const GAP_TAIL = {
  me_hot: (n) => `같은 하루인데 ${n} 쪽이 먼저 데워졌어요.`,
  you_hot: (n) => `같은 하루인데 ${n} 쪽이 먼저 데워졌어요.`,
  both_hot: () => '같은 하루인데 둘 다 기운이 올라와 있어요.',
  both_cool: () => '같은 하루인데 둘 다 기운이 가라앉아 있어요.',
  even: () => '같은 하루인데 둘의 온도가 비슷해요.',
};

function gapKeyOf(da, db) {
  const ra = TEMP_RANK[da?.level] ?? 0;
  const rb = TEMP_RANK[db?.level] ?? 0;
  if (da?.level === 'up' && db?.level === 'up') return 'both_hot';
  if (ra <= 1 && rb <= 1) return 'both_cool';
  if (ra > rb) return 'me_hot';
  if (rb > ra) return 'you_hot';
  return 'even';
}

/* ── 관계 갈래 · 10종 테마 이름 ─────────────────────────── */
const FAMILY_OF_REL = {
  썸: 'love', 연인: 'love', 배우자: 'love',
  상사: 'work', 동료: 'work', 부하직원: 'work', 거래처: 'work',
  부모님: 'family', '형제·자매': 'family', '장인·장모': 'family', 시부모님: 'family', 친척: 'family',
  친구: 'friend',
};
export function familyOf(rel) { return FAMILY_OF_REL[rel] || 'friend'; }

const FAMILY_META = {
  love: {
    pill: '연인 · 썸 전용', heading: '둘만의 속사정', sub: '십성과 일지로 읽은 둘만의 취향',
    sectionSub: '연인·썸 전용 — 관계를 바꾸면 말투와 내용이 따라 바뀌어요',
    line: '둘만의 속사정 10가지', foot: '열면 10종 모두 스토리로 이어져요',
    basicHand: '8종이 매일 새로 나와요', strip: '한 줄은 먼저 보여드려요',
    cautionLabel: '오늘 밤에 조심할 한 가지',
    timeFriction: '부딪히기 쉬워요', timeAdvice: '서운한 말은 그 뒤로 미뤄 두세요',
    timeHand: '먼저 건네면 잘 받아요',
    pickHand: '하나만 골라서', activity30: '30분 손 잡고 걷기',
    placeHand: '짧아도 손을 잡고', praiseHand: '말 한 마디면 충분해요',
  },
  work: {
    pill: '직장 전용', heading: '일할 때의 속사정', sub: '십성과 일지로 읽은 일할 때의 결',
    sectionSub: '직장 전용 — 관계를 바꾸면 말투와 내용이 따라 바뀌어요',
    line: '일할 때의 속사정 10가지', foot: '열면 10종 모두 스토리로 이어져요',
    basicHand: '8종이 매일 새로 나와요', strip: '한 줄은 먼저 보여드려요',
    cautionLabel: '오늘 일할 때 조심할 한 가지',
    timeFriction: '말이 어긋나기 쉬워요', timeAdvice: '중요한 보고는 그 뒤로 미뤄 두세요',
    timeHand: '먼저 건네면 잘 받아요',
    pickHand: '한 가지씩만', activity30: '30분 밖에 나가 걷기',
    placeHand: '짧게 움직이며 풀어요', praiseHand: '한 마디면 충분해요',
  },
  family: {
    pill: '가족 · 친척 전용', heading: '가족 사이의 속사정', sub: '십성과 일지로 읽은 가족 사이의 결',
    sectionSub: '가족·친척 전용 — 관계를 바꾸면 말투와 내용이 따라 바뀌어요',
    line: '가족 사이의 속사정 10가지', foot: '열면 10종 모두 스토리로 이어져요',
    basicHand: '8종이 매일 새로 나와요', strip: '한 줄은 먼저 보여드려요',
    cautionLabel: '오늘 대화에서 조심할 한 가지',
    timeFriction: '말이 세게 들리기 쉬워요', timeAdvice: '서운한 얘기는 그 뒤로 미뤄 두세요',
    timeHand: '먼저 건네면 잘 받아요',
    pickHand: '하나만 골라서', activity30: '30분 같이 동네 한 바퀴',
    placeHand: '짧아도 같이 걸어요', praiseHand: '한 마디면 충분해요',
  },
  friend: {
    pill: '친구 전용', heading: '친구 사이의 속사정', sub: '십성과 일지로 읽은 친구 사이의 결',
    sectionSub: '친구 전용 — 관계를 바꾸면 말투와 내용이 따라 바뀌어요',
    line: '친구 사이의 속사정 10가지', foot: '열면 10종 모두 스토리로 이어져요',
    basicHand: '8종이 매일 새로 나와요', strip: '한 줄은 먼저 보여드려요',
    cautionLabel: '오늘 만날 때 조심할 한 가지',
    timeFriction: '농담이 세게 들리기 쉬워요', timeAdvice: '진지한 얘기는 그 뒤로 미뤄 두세요',
    timeHand: '먼저 건네면 잘 받아요',
    pickHand: '한 번만 놀리기', activity30: '30분 같이 동네 한 바퀴',
    placeHand: '짧아도 같이 걸어요', praiseHand: '말 한 마디면 충분해요',
  },
};
export function familyMetaOf(rel) { return FAMILY_META[familyOf(rel)]; }
export function familyMeta(fam) { return FAMILY_META[fam] || FAMILY_META.friend; }

const LOVE_TITLES = ['스킨십 · 밤의 취향', '속마음 번역기', '반하는 포인트 · 공략법', '삐졌을 때 화해 매뉴얼', '돈 · 소비 · 계산 취향', '연락 · 답장 · 밀당 온도', '질투 · 서운함 트리거', '같이 결정할 때 역할', '선물 · 향 · 공간 취향', '앞으로 30일 변곡점 3일'];
const DETAIL_TITLES = {
  썸: LOVE_TITLES, 연인: LOVE_TITLES, 배우자: LOVE_TITLES,
  상사: ['보고 스타일 · 업무 온도', '속마음 번역기', '신뢰 얻는 포인트 · 공략법', '어긋났을 때 수습 매뉴얼', '예산 · 성과 · 계산 취향', '보고 · 연락 · 답장 템포', '예민해지는 트리거', '같이 결정할 때 역할', '인정 · 격려 · 공간 취향', '앞으로 30일 변곡점 3일'],
  동료: ['협업 스타일 · 손발 온도', '속마음 번역기', '호흡 맞추는 포인트 · 공략법', '어긋났을 때 수습 매뉴얼', '예산 · 성과 · 계산 취향', '연락 · 답장 · 협업 템포', '예민해지는 트리거', '같이 결정할 때 역할', '인정 · 격려 · 공간 취향', '앞으로 30일 변곡점 3일'],
  부하직원: ['피드백 스타일 · 성장 온도', '속마음 번역기', '마음 얻는 포인트 · 공략법', '어긋났을 때 수습 매뉴얼', '성과 · 보상 · 계산 취향', '연락 · 보고 · 피드백 템포', '예민해지는 트리거', '같이 결정할 때 역할', '인정 · 격려 · 공간 취향', '앞으로 30일 변곡점 3일'],
  거래처: ['미팅 스타일 · 조율 온도', '속마음 번역기', '신뢰 얻는 포인트 · 공략법', '어긋났을 때 수습 매뉴얼', '조건 · 예산 · 계산 취향', '연락 · 미팅 · 답장 템포', '예민해지는 트리거', '같이 결정할 때 역할', '접대 · 격려 · 공간 취향', '앞으로 30일 변곡점 3일'],
  부모님: ['표현 · 다정함 거리', '속마음 번역기', '마음 여는 포인트 · 공략법', '서운해졌을 때 푸는 매뉴얼', '용돈 · 소비 · 계산 취향', '연락 · 안부 · 답장 템포', '서운함 · 눈치 보는 트리거', '같이 결정할 때 역할', '선물 · 향 · 공간 취향', '앞으로 30일 변곡점 3일'],
  '형제·자매': ['거리 · 다정함 표현', '속마음 번역기', '마음 여는 포인트 · 공략법', '티격태격 풀리는 매뉴얼', '돈 · 소비 · 계산 취향', '연락 · 답장 · 안부 템포', '서운함 · 예민해지는 트리거', '같이 결정할 때 역할', '선물 · 향 · 공간 취향', '앞으로 30일 변곡점 3일'],
  '장인·장모': ['예의 · 다정함 거리', '속마음 번역기', '마음 얻는 포인트 · 공략법', '어색해졌을 때 푸는 매뉴얼', '용돈 · 소비 · 계산 취향', '연락 · 안부 · 답장 템포', '눈치 보이는 트리거', '같이 결정할 때 역할', '선물 · 향 · 공간 취향', '앞으로 30일 변곡점 3일'],
  시부모님: ['예의 · 다정함 거리', '속마음 번역기', '마음 얻는 포인트 · 공략법', '어색해졌을 때 푸는 매뉴얼', '살림 · 소비 · 계산 취향', '연락 · 안부 · 답장 템포', '눈치 보이는 트리거', '같이 결정할 때 역할', '선물 · 향 · 공간 취향', '앞으로 30일 변곡점 3일'],
  친척: ['거리 · 다정함 표현', '속마음 번역기', '마음 여는 포인트 · 공략법', '어색해졌을 때 푸는 매뉴얼', '돈 · 소비 · 계산 취향', '연락 · 안부 · 답장 템포', '오해 · 눈치 보이는 트리거', '같이 결정할 때 역할', '선물 · 향 · 공간 취향', '앞으로 30일 변곡점 3일'],
  친구: ['거리 · 장난 · 표현 온도', '속마음 번역기', '호감 얻는 포인트 · 공략법', '삐졌을 때 화해 매뉴얼', '돈 · 소비 · 계산 취향', '연락 · 답장 · 텀', '서운함 · 선 긋는 트리거', '같이 결정할 때 역할', '선물 · 향 · 공간 취향', '앞으로 30일 변곡점 3일'],
};
export function detailTitlesOf(rel) { return DETAIL_TITLES[rel] || DETAIL_TITLES.친구; }

const CARD_BG = ['var(--pt-water-bg)', 'var(--pt-card)', 'var(--pt-earth-bg)', 'var(--pt-card)', 'var(--pt-wood-bg)', 'var(--pt-card)', 'var(--pt-fire-bg)', 'var(--pt-card)', 'var(--pt-earth-bg)', 'var(--pt-card)'];

/* ══════════════════════════════════════════════════════════
   한 사람 · 두 사람의 계산값 풀기
   ══════════════════════════════════════════════════════════ */
function normalizeSal(s) { return String(s || '').replace(/살$/, '').trim(); }

function sinsalOf(p) {
  const core = p?.advanced?.sinsal?.core || [];
  const sec = p?.advanced?.sinsal?.secondary || [];
  const list = [...new Set([...core, ...sec].map(normalizeSal).filter(Boolean))];
  const has = (k) => list.some((x) => x.includes(k));
  return {
    ok: Boolean(p?.advanced?.ok),
    list,
    dohwa: has('도화'), hongyeom: has('홍염'), yeokma: has('역마'), hwagae: has('화개'),
    guyin: list.filter((x) => x.includes('귀인')),
  };
}

function godDetailCounts(p) {
  const out = {};
  (p?.pillarsDetail || []).forEach((x) => {
    if (x.stemGod) out[x.stemGod] = (out[x.stemGod] || 0) + 1;
    if (x.branchGod) out[x.branchGod] = (out[x.branchGod] || 0) + 1;
  });
  return out;
}

function personProfile(p) {
  const dom = p?.godDominant || '비겁';
  const lack = p?.godLacking || '인성';
  const counts = p?.godCount || {};
  const domN = Number(counts[dom] ?? 0);
  const lackN = Number(counts[lack] ?? 0);
  const dayPillar = (p?.pillarsDetail || []).find((x) => x.label === '일주') || {};
  const dayBranchEl = BRANCH_ELEMENT[BRANCHES.indexOf(p?.dayBranch)] || p?.dayBranchElement || '';
  return {
    p, name: p?.name || '',
    dom, lack, domN, lackN,
    domCount: domN,
    dayBranchGod: dayPillar.branchGod || '',
    dayBranchEl,
    dayStemHanja: stemHanja(p?.dayStem || ''),
    dayBranchHanja: branchHanja(p?.dayBranch || ''),
    godDetail: godDetailCounts(p),
    sal: sinsalOf(p),
    elCount: (e) => Number(p?.elementCount?.[e] ?? 0),
  };
}

function elPairShort(a, b, er) {
  const ea = a.dayElement;
  const eb = b.dayElement;
  if (er.type === '비') return `같은 ${ea}`;
  if (er.type === '생') return er.direction === 'mineToTheirs' ? `${ea}생${eb}` : `${eb}생${ea}`;
  if (er.type === '극') return er.direction === 'mineToTheirs' ? `${ea}극${eb}` : `${eb}극${ea}`;
  return `${ea}·${eb} 다른 결`;
}

function elLongPhrase(a, b, er) {
  const ea = a.dayElement; const eb = b.dayElement;
  const pairName = `일간 ${a.dayStem}×${b.dayStem}은`;
  if (er.type === '비') return `${pairName} 같은 ${elLab(ea)} 기운이라 서로 닮아 가는 사이예요`;
  if (er.type === '생') {
    if (er.direction === 'mineToTheirs') return `${pairName} ${a.name} 쪽이 ${b.name} 쪽을 살려 주는 결이라, ${a.name} 쪽이 먼저 주면 ${b.name} 쪽이 금세 따라와요`;
    return `${pairName} ${b.name} 쪽이 ${a.name} 쪽을 살려 주는 결이라, ${b.name} 쪽이 먼저 챙겨 주면 ${a.name} 쪽이 금세 따라와요`;
  }
  if (er.type === '극') {
    if (er.direction === 'mineToTheirs') return `${pairName} ${ea}극${eb}이라, ${b.name} 쪽이 먼저 다가가도 마지막 선은 ${a.name} 쪽이 그어요`;
    return `${pairName} ${eb}극${ea}이라, ${a.name} 쪽이 먼저 다가가도 마지막 선은 ${b.name} 쪽이 그어요`;
  }
  return `${pairName} 서로 엇갈리지 않고 각자 제 결대로 도는 사이예요`;
}

function brLongPhrase(a, b, br, brEl) {
  if ((br === '삼합' || br === '반합') && brEl) return `${br}으로 ${elLab(brEl)} 기운을 만들어요`;
  return ({
    육합: '육합으로 서로 자연스럽게 당겨요',
    삼합: '삼합으로 한 방향에 모여요',
    반합: '반합으로 같은 방향을 봐요',
    충: '충이라 정면으로 부딪혀요',
    형: '형이라 서로 예민해져요',
    파: '파라 슬그머니 어긋나요',
    해: '해라 속으로 상하기 쉬워요',
    무관: '서로 부딪히는 데가 없어 호흡이 편해요',
  })[br] || '서로 부딪히는 데가 없어 호흡이 편해요';
}

function brHeadline(br, fam) {
  if (fam === 'love') {
    if (br === '육합' || br === '삼합') return '처음부터 결이 맞아 자연스럽게 가까워지는 사이예요';
    if (br === '반합') return '첫눈에 타는 타입은 아니지만, 한 번 붙으면 오래 가요';
    if (isFriction(br)) return '부딪히면서도 자꾸 당기는 사이예요';
    return '천천히 데워지다가 한 번 붙으면 오래 가요';
  }
  if (br === '육합' || br === '삼합' || br === '반합') return '같이 굴러가면 손발이 척척 맞는 결이에요';
  if (isFriction(br)) return '한 번씩 정면으로 부딪히는 지점이 있어요';
  return '서로 부딪히는 데가 없어 편하게 오가는 결이에요';
}

function pairSigOf(a, b, pair) {
  const br = pair?.branchRelation || '무관';
  const brEl = branchPairElement(a.dayBranch, b.dayBranch);
  const er = pair?.elementRelation || { type: '무관', direction: 'none' };
  return {
    br, brEl, er,
    brLong: brLongPhrase(a, b, br, brEl),
    elLong: elLongPhrase(a, b, er),
    stemChip: `일간 ${stemHanja(a.dayStem)} × ${stemHanja(b.dayStem)} · ${elPairShort(a, b, er)}`,
    iljiChip: `일지 ${branchHanja(a.dayBranch)}${branchHanja(b.dayBranch)} ${br}${brEl ? ` · ${EL_HANJA[brEl]}` : ''}`,
    tenGodAB: pair?.tenGod || tenGod(a.dayStem, b.dayStem),
    tenGodBA: tenGod(b.dayStem, a.dayStem),
  };
}

function dateTextOf(app) {
  const dt = app?.todayDate || new Date();
  const W = ['일', '월', '화', '수', '목', '금', '토'];
  return `${dt.getMonth() + 1}.${dt.getDate()} ${W[dt.getDay()]}요일`;
}
function mdTextOf(app) {
  const dt = app?.todayDate || new Date();
  return `${dt.getMonth() + 1}.${dt.getDate()}`;
}

/** 두 사람 · 오늘 · 관계를 한 번에 풀어 둔 문맥 */
function ctxOf(app, s) {
  const { pair, a, b, rel, daily, day, golden = '', avoidHour = '' } = s;
  const fam = familyOf(rel);
  const P = personProfile(a);
  const Q = personProfile(b);
  const ps = pairSigOf(a, b, pair);
  const today = app?.today || pair?.today?.iljin || {};
  return {
    app, s, a, b, rel, fam, P, Q, ps, pair, daily, day,
    golden, avoidHour, today,
    meta: familyMeta(fam),
    dateText: dateTextOf(app),
    md: mdTextOf(app),
  };
}

function chipA(P) { return `${P.name} · ${P.p.dayStem}${P.p.dayElement} 일간 · ${GOD_WORD[P.dom]} ${P.domN}`; }
function chipB(Q) { return `${Q.name} · ${Q.p.dayStem}${Q.p.dayElement} 일간 · ${GOD_WORD[Q.dom]} ${Q.domN}`; }
function lackChip(P) { return `${GOD_WORD[P.lack]} ${P.lackN}`; }

const praiseLine = (g) => `${PROFILE[g].praise} 한 마디`;

/* 관계 갈래별 한 마디 · 분위기 — 직장·가족·친구에는 연애 표현(손 잡기·설렘)을 쓰지 않는다 */
const HAND_BY_FAM = {
  work: { 비겁: '한 번 믿고 맡겨주면 끝까지 가요', 식상: '결과물부터 봐주면 신이 나요', 재성: '숫자와 결과로 보여주면 통해요', 관성: '순서와 기준을 지켜 주면 열려요', 인성: '차분히 들어주면 마음이 열려요' },
  family: { 비겁: '자기 방식대로 해야 편해요', 식상: '반응해 주면 금방 풀려요', 재성: '챙겨 주는 모습이 먼저예요', 관성: '예의를 갖추면 마음이 열려요', 인성: '천천히 들어주면 마음이 열려요' },
  friend: { 비겁: '한 번 믿어주면 끝까지 가요', 식상: '한 번 웃어주면 금방 풀려요', 재성: '챙겨 주는 게 먼저예요', 관성: '선은 지켜주면 편해요', 인성: '천천히 들어주면 마음이 열려요' },
};
const MOOD_BY_FAM = {
  work: { 비겁: '말보다 먼저 나서는 추진력', 식상: '센스로 풀어내는 분위기', 재성: '숫자와 결과로 정리하는 안정감', 관성: '기준과 순서로 잡는 신뢰', 인성: '설명과 정리로 채우는 여유' },
  family: { 비겁: '자기 방식대로 챙기는 투박한 정', 식상: '말과 웃음으로 푸는 분위기', 재성: '필요한 걸 미리 챙기는 살뜰함', 관성: '예의로 지키는 안정감', 인성: '들어주고 품어 주는 넉넉함' },
  friend: { 비겁: '먼저 나서는 의리', 식상: '떠들며 푸는 분위기', 재성: '알뜰하게 챙기는 감각', 관성: '선을 지키는 편안함', 인성: '오래 들어주는 여유' },
};
const handFor = (g, fam) => (fam === 'love' ? PROFILE[g].hand : (HAND_BY_FAM[fam] || HAND_BY_FAM.friend)[g]);
const moodFor = (g, fam) => (fam === 'love' ? PROFILE[g].mood : (MOOD_BY_FAM[fam] || MOOD_BY_FAM.friend)[g]);
const ieyo = (w) => `${w}${josaPart(w, '이에요', '예요')}`;
const ira = (w) => `${w}${josaPart(w, '이라', '라')}`;
const bgPhrase = (god) => BRANCH_GOD_PHRASE[god] || '제 결대로 움직이는 쪽';

function gapsOf(C) {
  const { a, b, daily } = C;
  const gk = daily.gapKey || gapKeyOf(daily.dayA, daily.dayB);
  const tail = GAP_TAIL[gk];
  const who = gk === 'me_hot' ? a.name : b.name;
  return { gk, tail: tail(who) };
}

/* 내일(KST +1일) 일진으로 그날의 케미 한 벌을 그대로 계산한다 */
export function tomorrowPackOf(app, s) {
  const il = tomorrowIljinOf(app?.todayDate || new Date());
  const pair = analyzePair(s.a, s.b, il);
  const golden = pairGolden(pair, il);
  const day = todayPairView(pair, il, golden.label);
  const daily = pairDailyOf({ rel: s.rel, a: s.a, b: s.b, pair, day, golden: golden.label });
  return { il, pair, golden, day, daily };
}

/* 앞으로 30일(내일부터 KST +30일) 변곡점 — 가장 가까워지는 날 1일 · 말 조심할 날 2일 */
export function monthPivotOf(app, s) {
  const days = upcomingIljinDays(app?.todayDate || new Date(), 30);
  const rows = days.map((il) => {
    const pair = analyzePair(s.a, s.b, il);
    const golden = pairGolden(pair, il);
    const day = todayPairView(pair, il, golden.label);
    const daily = pairDailyOf({ rel: s.rel, a: s.a, b: s.b, pair, day, golden: golden.label });
    return {
      il, pair, golden, day, daily,
      score: pair.todayScore,
      base: pair.score,
      diff: pair.todayScore - pair.score,
    };
  });
  const byDate = (x, y) => (x.il.date < y.il.date ? -1 : x.il.date > y.il.date ? 1 : 0);
  const bestSorted = [...rows].sort((x, y) => (y.diff - x.diff) || (y.score - x.score) || byDate(x, y));
  const best = bestSorted[0];
  const worstSorted = rows.filter((r) => r !== best)
    .sort((x, y) => (x.diff - y.diff) || (x.score - y.score) || byDate(x, y));
  const worst = worstSorted.slice(0, 2).sort(byDate);
  return { best, worst, rows };
}

/* ══════════════════════════════════════════════════════════
   2장 — 오늘 일상팁 8가지 카드
   ══════════════════════════════════════════════════════════ */
export function basicDeckOf(app, s, opt = {}) {
  const C = ctxOf(app, s);
  const { a, b, rel, fam, meta, P, Q, ps, pair, daily, golden, avoidHour, today } = C;
  const tm = tomorrowPackOf(app, s);
  const tEl = elLab(today.stemElement);
  const tHanja = EL_HANJA[today.stemElement] || '';
  const { tail: gapTail } = gapsOf(C);

  const lackA = a.lacking || '토';
  const lackB = b.lacking || '토';
  const drinkKey = [lackA, lackB].includes('화') ? '화' : [lackA, lackB].includes('수') ? '수' : (lackA || '토');
  const sameLack = lackA === lackB;
  const foodMid = sameLack
    ? `${EL_FOOD_SHORT[lackA]}${josa(EL_FOOD_SHORT[lackA], '으로', '로')} 한 번에`
    : `${EL_FOOD_SHORT[lackA]} + ${EL_FOOD_SHORT[lackB]}`;
  const topic = opt.topic || daily.topic;
  const tmLabel = `내일 ${tm.il.mdw} ${tm.pair.todayScore}점`;

  const c1 = {
    big: `${josa(a.name, '은', '는')} ${daily.tempA.word},<br>${josa(b.name, '은', '는')} ${daily.tempB.word}`,
    sub: `오늘은 ${today.stem}${today.branch}(${tHanja})일. ${a.name}에겐 ${daily.godA}${josaPart(daily.godA, '이', '가')} 들어와 ${GOD_WANT[daily.godA]}. ${b.name}에겐 ${daily.godB}${josaPart(daily.godB, '이', '가')} 들어와 ${GOD_WANT[daily.godB]}. ${gapTail}`,
    tags: [`나 · ${daily.tempA.word}`, `${b.name} · ${daily.tempB.word}`, `일지 ${daily.brA} × ${daily.brB}`],
  };
  const c2 = {
    mid: golden ? `${golden}, ${daily.timeLabel}` : daily.timeLabel,
    sub: `${avoidHour || '길게 붙는 때'}엔 ${meta.timeFriction}. ${meta.timeAdvice}.`,
    hand: meta.timeHand,
  };
  const c3 = {
    mid: foodMid,
    sub: `${a.name}에게 비는 ${elLab(lackA)}은 ${FOOD[lackA] || ''}, ${b.name}에게 비는 ${elLab(lackB)}은 ${FOOD[lackB] || ''}이에요.`,
    hand: `한 잔은 ${josaRo(EL_DRINK[drinkKey])}`,
  };
  const c4 = {
    mid: `${daily.place} · ${meta.activity30}`,
    sub: `${daily.mood} ${daily.action2}`.trim(),
    hand: meta.placeHand,
  };
  const c5 = {
    mid: `“${topic}”`,
    say: daily.talkSay,
    copySay: daily.talkSay,
    hand: rel === '동료' || fam === 'work' ? '한 번에 한 가지 요청만' : '한 번에 한 마디만',
  };
  const c6 = {
    mid: `“${daily.praiseSay}”`,
    sub: `${daily.praisePoint} ${daily.stateTip}`.trim(),
    hand: meta.praiseHand,
  };
  const c7 = {
    mid: daily.avoidTwo || daily.avoidText,
    sub: daily.caution,
    hand: meta.pickHand,
  };
  const c8 = {
    dateLine: tmLabel,
    head: tm.daily.head,
    sub: `${josa(a.name, '은', '는')} ${tm.daily.tempA.word}, ${josa(b.name, '은', '는')} ${tm.daily.tempB.word}. ${tm.daily.lineQuote}`,
    tags: [
      `${tm.il.stem}${tm.il.branch}일`,
      `${tm.daily.timeLabel} ${tm.golden.label}`,
      `어울리는 곳 · ${tm.daily.place}`,
      `오늘 ${pair.todayScore}점 → 내일 ${tm.pair.todayScore}점`,
    ],
  };
  return [c1, c2, c3, c4, c5, c6, c7, c8];
}

/* ══════════════════════════════════════════════════════════
   3장 — 둘만의 속사정 10가지 카드
   ══════════════════════════════════════════════════════════ */
export function detailDeckOf(app, s) {
  const C = ctxOf(app, s);
  const { a, b, fam, P, Q, ps, daily, golden, avoidHour, meta } = C;
  const titles = detailTitlesOf(C.rel);
  const P_ = PROFILE;
  const tg = ps.tenGodAB;
  const kv = `${GOD_WORD[P.dom]} ${P.domN} × ${GOD_WORD[Q.dom]} ${Q.domN}`;
  const low = `${GOD_WORD[Q.lack]} ${Q.lackN} · ${GOD_WORD[P.lack]} ${P.lackN}`;

  const d1Teaser = fam === 'love'
    ? `${josa(a.name, '은', '는')} ${P_[P.dom].love}. ${josa(b.name, '은', '는')} ${P_[Q.dom].love}. ${ps.brLong}.`
    : `${josa(a.name, '은', '는')} ${P_[P.dom].trait}. ${josa(b.name, '은', '는')} ${P_[Q.dom].trait}.`;
  const d1Chips = [ps.iljiChip, kv];

  const d2Teaser = `${josa(b.name, '은', '는')} ${P_[Q.dom].talk2}.`;
  const d3Teaser = fam === 'love'
    ? `${b.name} 쪽은 ${P_[Q.dom].want}이 커요. ${praiseLine(Q.dom)}가 그 사람을 움직여요.`
    : `${b.name} 쪽은 ${P_[Q.dom].want}이 커요. ${praiseLine(Q.dom)}가 ${fam === 'work' ? '신뢰를 열어요' : fam === 'family' ? '마음을 열어요' : '호감을 쌓아요'}.`;
  const d4Teaser = `${josa(b.name, '은', '는')} ${P_[Q.dom].relax}. ${josa(a.name, '은', '는')} ${P_[P.dom].relax}.`;
  const d5Teaser = `${josa(a.name, '은', '는')} ${P_[P.dom].money}. ${josa(b.name, '은', '는')} ${P_[Q.dom].money}.`;
  const d6Teaser = `${josa(b.name, '은', '는')} ${P_[Q.dom].contact}. ${josa(a.name, '은', '는')} ${P_[P.dom].contact}.`;
  const d7Teaser = `${a.name} 쪽은 ${P_[P.dom].trigger}. ${b.name} 쪽은 ${P_[Q.dom].trigger}.`;
  const roleLine = C.s.roleLine || {};
  const d8Teaser = `${a.name} 쪽은 ${roleLine.me || '조율자'}, ${b.name} 쪽은 ${roleLine.other || '추진가'}. ${roleLine.line || ''}`.trim();
  const d9Teaser = `${josa(b.name, '은', '는')} ${P_[Q.dom].gift}. ${josa(a.name, '은', '는')} ${P_[P.dom].gift}.`;
  const d10Teaser = '30일 안에 확 가까워지는 날 1일, 말 한 마디가 세게 박히는 날 2일을 미리 짚어드려요.';

  const elChip = `${elLab(b.dominant || '금')} ${b.elementCount?.[b.dominant] ?? 0} × ${elLab(a.lacking || '토')} ${a.elementCount?.[a.lacking] ?? 0}`;

  const cards = [
    { no: 1, teaser: d1Teaser, chips: d1Chips },
    { no: 2, teaser: d2Teaser, chips: [kv, low] },
    { no: 3, teaser: d3Teaser, chips: [`일간 ${stemHanja(a.dayStem)} × ${stemHanja(b.dayStem)}`, `${GOD_WORD[Q.dom]} ${Q.domN} · ${GOD_WORD[Q.lack]} ${Q.lackN}`] },
    { no: 4, teaser: d4Teaser, chips: [`${GOD_WORD[Q.dom]} ${Q.domN}`, `${GOD_WORD[P.dom]} ${P.domN}`] },
    { no: 5, teaser: d5Teaser, chips: [kv, `${P.dayBranchGod} · ${Q.dayBranchGod}`.trim()] },
    { no: 6, teaser: d6Teaser, chips: [low, fam === 'love' ? '답장 온도' : '연락 템포'] },
    { no: 7, teaser: d7Teaser, chips: [`${a.name} · ${GOD_WORD[P.dom]}`, `${b.name} · ${GOD_WORD[Q.dom]}`] },
    { no: 8, teaser: d8Teaser, chips: [`${roleLine.me || '조율자'} · ${roleLine.other || '추진가'}`, `${TEN_GOD_SHORT[tg] ? '상대는 내게 ' + tg : '역할 나누기'}`] },
    { no: 9, teaser: d9Teaser, chips: [elChip, '오행 보완'] },
    { no: 10, teaser: d10Teaser, chips: ['30일 캘린더', '변곡점 3일'] },
  ];
  return cards.map((c, i) => ({
    no: c.no,
    key: `detail-${c.no}`,
    title: titles[i] || `속사정 ${c.no}`,
    bg: CARD_BG[i],
    teaser: c.teaser,
    chips: c.chips,
    pill: '열어보기',
  }));
}

/* ══════════════════════════════════════════════════════════
   오늘 일상팁 8가지 상세 팝업
   ══════════════════════════════════════════════════════════ */
const BASIC_TITLES = [
  '오늘 둘의 온도차 스토리', '황금 · 조심 시간대', '같이 먹을 한 끼 · 한 잔', '같이 가볼 곳 · 30분 활동',
  '대화 화제 · 바로 보낼 톡', '채워줄 빈칸 · 칭찬', '피할 말 · 조심 장면', '내일 케미 미리보기',
];

function popupOf(C, no, total, kind, lead, blocks) {
  const title = kind === 'basic' ? BASIC_TITLES[no - 1] : detailTitlesOf(C.rel)[no - 1];
  const line = kind === 'basic' ? '오늘 일상팁 8가지' : C.meta.line;
  const num = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'][no - 1] || `${no}`;
  return {
    no, total, kind, title,
    kicker: `SAJU-CHEMI · ${kind === 'basic' ? '오늘 일상팁' : C.meta.heading} ${num}`,
    sub: `${C.a.name} × ${C.b.name} · ${C.rel} · ${kind === 'basic' ? `${C.dateText} · 오늘 ${C.pair.todayScore}점` : C.meta.sub}`,
    cardrow: `${line} 중 ${no}번째`,
    lead,
    blocks,
    tags: [C.meta.pill, kind === 'basic' ? '오늘 일상팁 8가지' : '십성×취향', `${num} ${title}`],
    stamp: `${no}/${total}`,
  };
}

function basic1(C) {
  const { a, b, daily, pair, today } = C;
  const tEl = elLab(today.stemElement);
  const tH = EL_HANJA[today.stemElement] || '';
  return {
    lead: daily.head,
    blocks: [
      {
        k: '오늘 둘 사이 온도차', bg: '#dbeafe',
        v: `${josa(a.name, '은', '는')} ${daily.tempA.word}, ${josa(b.name, '은', '는')} ${daily.tempB.word}`,
        p: daily.gapLine,
        stamp: '1/8',
      },
      {
        k: `${a.name} 쪽 오늘 결`,
        v: `${daily.godA} · ${daily.tempA.word}`,
        p: daily.tempA.line,
        why: `오늘 ${daily.iljinLabel}의 천간 ${elLab(today.stemElement)} 기운이 ${a.name}(${a.dayStem}${a.dayBranch})에게 ${daily.godA}${josaPart(daily.godA, '으로', '로')} 들어왔어요.`,
      },
      {
        k: `${b.name} 쪽 오늘 결`,
        v: `${daily.godB} · ${daily.tempB.word}`,
        p: daily.tempB.line,
        why: `오늘 ${daily.iljinLabel}의 천간 ${elLab(today.stemElement)} 기운이 ${b.name}(${b.dayStem}${b.dayBranch})에게 ${daily.godB}${josaPart(daily.godB, '으로', '로')} 들어왔어요.`,
      },
      {
        k: '오늘 일진이 얹힌 방식',
        v: `${daily.iljinLabel} · ${tEl} 기운`,
        p: daily.energyLine,
        rows: [
          ['일진', `${daily.iljinLabel} (${tH})`],
          ['내 십성', `${daily.godA} · 일지 ${daily.brA}`],
          [`${b.name} 십성`, `${daily.godB} · 일지 ${daily.brB}`],
          ['기본 궁합 → 오늘', `${pair.score}점 → ${pair.todayScore}점 (${daily.scoreShift.label})`],
        ],
        hand: daily.lineQuote,
      },
    ],
  };
}

function basic2(C) {
  const { a, b, daily, golden, avoidHour, meta, today } = C;
  return {
    lead: `${golden || daily.timeLabel} — ${daily.timeLabel}`,
    blocks: [
      {
        k: '오늘 황금 시간대', bg: '#dcfce7',
        v: `${golden || daily.timeLabel} · ${daily.timeLabel}`,
        p: `두 사람 일지와 비어 있는 기운까지 보고 고른 때예요. ${daily.timeLabel}라 중요한 말은 이때 꺼내면 잘 받아요.`,
        why: `${a.name} 일지 ${josa(a.dayBranch, '과', '와')} ${b.name} 일지 ${b.dayBranch} 사이에 오늘 기운이 가장 부드럽게 닿는 시간대예요.`,
        stamp: '2/8',
      },
      {
        k: '오늘 조심 시간대', bg: '#fee2e2',
        v: avoidHour || '길게 붙는 때',
        p: `${avoidHour || '길게 붙는 때'}엔 ${meta.timeFriction}. ${meta.timeAdvice}.`,
        why: `오늘 ${today.stem}${today.branch}일의 지지가 두 사람 일지와 엇갈리는 때라 말이 조금 더 세게 들려요.`,
      },
      {
        k: '시간대를 쓰는 법',
        v: `${golden || daily.timeLabel}에 한 마디, ${avoidHour || '좋지 않은 때'}엔 한 박자`,
        p: daily.talkWhy,
        why: `오늘 ${daily.iljinLabel}의 ${elLab(today.stemElement)} 기운이 ${b.name} 쪽에 ${daily.godB}${josaPart(daily.godB, '으로', '로')} 들어와, 말을 꺼내는 때에 따라 받아들이는 온도가 달라져요.`,
        hand: meta.timeHand,
      },
    ],
  };
}

function basic3(C) {
  const { a, b, today, daily } = C;
  const lackA = a.lacking || '토';
  const lackB = b.lacking || '토';
  const countA = Number(a.elementCount?.[lackA] ?? 0);
  const countB = Number(b.elementCount?.[lackB] ?? 0);
  const sameLack = lackA === lackB;
  const drinkKey = [lackA, lackB].includes('화') ? '화' : [lackA, lackB].includes('수') ? '수' : lackA;
  const foodMid = sameLack
    ? `${EL_FOOD_SHORT[lackA]}${josa(EL_FOOD_SHORT[lackA], '으로', '로')} 한 번에`
    : `${EL_FOOD_SHORT[lackA]} + ${EL_FOOD_SHORT[lackB]}`;
  return {
    lead: `${a.name}에게 비는 ${elLab(lackA)}, ${b.name}에게 비는 ${elLab(lackB)}`,
    blocks: [
      {
        k: '내게 비는 기운', bg: '#fef3c7',
        v: `${elLab(lackA)} ${countA}개 — ${FOOD[lackA] || ''}`,
        p: `${a.name} 쪽 오행에서 ${elLab(lackA)}이 ${countA}개로 가장 적어요. 그 빈 기운을 ${FOOD[lackA] || ''}${josaPart(FOOD[lackA] || '', '으로', '로')} 채워 주면 마음이 한결 편해져요.`,
        why: `일간 ${a.dayStem}${a.dayElement}의 사주에서 ${elLab(lackA)}이 가장 적게 자리한 빈칸이에요.`,
        stamp: '3/8',
      },
      {
        k: `${b.name}에게 비는 기운`,
        v: `${elLab(lackB)} ${countB}개 — ${FOOD[lackB] || ''}`,
        p: `${b.name} 쪽 오행에서 ${elLab(lackB)}이 ${countB}개로 가장 적어요. 오늘 한 끼에 이 기운을 하나 곁들여 주면 좋아요.`,
        why: `일간 ${b.dayStem}${b.dayElement}의 사주에서 ${elLab(lackB)}이 가장 적게 자리한 빈칸이에요.`,
      },
      {
        k: '오늘 한 끼·한 잔 추천', bg: '#dcfce7',
        v: foodMid,
        p: sameLack
          ? `두 사람에게 같은 ${elLab(lackA)}이 비어 있어서 한 상에 ${EL_FOOD_SHORT[lackA]}${josaPart(EL_FOOD_SHORT[lackA], '을', '를')} 같이 놓아 보세요. 한 잔은 ${EL_DRINK[drinkKey]}${josaPart(EL_DRINK[drinkKey], '으로', '로')}.`
          : `둘 다 챙기려면 한 상에 ${josa(EL_FOOD_SHORT[lackA], '과', '와')} ${josaPart(EL_FOOD_SHORT[lackB], '을', '를')} 같이 놓아 보세요. 한 잔은 ${EL_DRINK[drinkKey]}${josaPart(EL_DRINK[drinkKey], '으로', '로')}.`,
        why: `오늘 ${today.stem}(${elLab(today.stemElement)}) 기운이 오르는 날이라, ${elLab(today.stemElement)}이 낳아 주는 기운 쪽 식사가 몸을 부드럽게 해 줘요.`,
        rows: [
          ['한 끼', foodMid],
          ['한 잔', EL_DRINK[drinkKey]],
        ],
      },
    ],
  };
}
function basic4(C) {
  const { a, b, daily, ps, meta, golden } = C;
  return {
    lead: daily.mood,
    blocks: [
      {
        k: '오늘 어울리는 곳', bg: '#f7fbf2',
        v: daily.place,
        p: daily.mood,
        rows: [
          ['어울리는 곳', daily.place],
          ['분위기', daily.mood],
          ['30분 활동', meta.activity30],
        ],
        why: `두 사람 일지 ${josa(a.dayBranch, '과', '와')} ${josa(b.dayBranch, '이', '가')} ${ps.br}으로 만나고, 오늘 ${C.daily.iljinLabel} 기운과 ${josa(daily.place, '이', '가')} 잘 어울려요.`,
        stamp: '4/8',
      },
      {
        k: '30분 활동 제안',
        v: meta.activity30,
        p: daily.action2,
        why: `오늘은 ${daily.gapWord}. ${a.name} 쪽은 ${daily.tempA.word}, ${b.name} 쪽은 ${ira(daily.tempB.word)} 짧게 몸을 움직이며 기분을 맞추는 쪽이 편해요.`,
        hand: `${golden ? golden + '에 나서면 더 좋아요' : meta.placeHand}`,
      },
    ],
  };
}

function basic5(C) {
  const { a, b, daily } = C;
  const topics = [daily.topic, ...(daily.topics || [])].filter((t, i, arr) => t && arr.indexOf(t) === i).slice(0, 4);
  return {
    lead: `“${daily.topic}”`,
    blocks: [
      {
        k: '오늘 화제를 여는 결', bg: '#dbeafe',
        v: `${b.name} 쪽은 오늘 ${daily.godB}`,
        p: daily.topicTip,
        why: `오늘 ${daily.iljinLabel}의 ${elLab(C.today.stemElement)} 기운이 ${b.name}에게 ${daily.godB}${josaPart(daily.godB, '으로', '로')} 들어와, 이 화제에 말문이 부드럽게 열려요.`,
        stamp: '5/8',
      },
      {
        k: '오늘 꺼내기 좋은 화제',
        v: `“${daily.topic}”`,
        rows: topics.map((t, i) => [i === 0 ? '오늘 화제' : `화제 ${i + 1}`, t]),
      },
      {
        k: '바로 보낼 톡', bg: '#fef3c7',
        v: `“${daily.talkSay}”`,
        p: daily.talkWhy,
        hand: `한 번에 한 마디만`,
      },
      {
        k: '오늘 말투',
        rows: [
          [a.name || '나', stripSpeaker(daily.talkA, a.name)],
          [b.name, stripSpeaker(daily.talkB, b.name)],
        ],
        p: daily.comfort,
      },
    ],
  };
}

function stripSpeaker(text, name) {
  const t = String(text || '');
  const n = String(name || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!n) return t;
  return t.replace(new RegExp(`^${n}\\s*(님은|님께는|님께|쪽은|쪽 말투는)?\\s*`), '');
}

function basic6(C) {
  const { a, b, daily, P, Q } = C;
  return {
    lead: daily.praisePoint,
    blocks: [
      {
        k: '오늘 채워줄 칭찬', bg: '#fef3c7',
        v: `“${daily.praiseSay}”`,
        p: daily.praisePoint,
        why: `오늘 ${b.name} 쪽에 ${daily.godB}${josaPart(daily.godB, '이', '가')} 얹혀 ${GOD_WANT[daily.godB]}. ${PROFILE[Q.dom].praise} 같은 말이 특히 잘 꽂혀요.`,
        stamp: '6/8',
      },
      {
        k: '칭찬이 통하는 이유',
        v: `${b.name} 쪽은 ${GOD_WORD[Q.dom]}이 ${Q.domN}개`,
        p: `${PROFILE[Q.dom].want}이 커요. ${PROFILE[Q.dom].trait}.`,
        why: `일지 ${b.dayBranch}(${elLab(Q.dayBranchEl)})에 ${Q.dayBranchGod}${josaPart(Q.dayBranchGod, '이', '가')} 깔려 ${bgPhrase(Q.dayBranchGod)}${josaPart('쪽', '이에요', '예요')}.`,
      },
      {
        k: '한 번 더 보탤 말',
        v: daily.stateTip,
        p: `${daily.comfort} ${a.name} 쪽은 ${PROFILE[P.dom].trait}.`,
        hand: '오늘은 이 한 마디로 충분해요',
      },
    ],
  };
}

function basic7(C) {
  const { a, b, daily, meta } = C;
  return {
    lead: daily.avoidTwo || daily.avoidText,
    blocks: [
      {
        k: '오늘 조심할 말', bg: '#fee2e2',
        v: daily.avoidTwo || daily.avoidText,
        p: `이 말은 오늘 유독 세게 박혀요. ${daily.caution}`,
        why: daily.cautionWhy,
        stamp: '7/8',
      },
      {
        k: '오늘 조심할 장면',
        v: daily.gapWord,
        p: daily.stateTip,
        rows: [
          ['피할 말', daily.avoidText],
          ['오늘의 온도차', daily.gapWord],
          ['말이 세게 들리는 때', C.avoidHour || '길게 붙는 때'],
        ],
      },
      {
        k: '미리 막는 법', bg: '#dcfce7',
        v: daily.comfort,
        p: `${meta.timeAdvice}. ${daily.timeLabel}에 다시 꺼내면 훨씬 부드러워요.`,
        hand: meta.pickHand,
      },
    ],
  };
}

function basic8(C, tm) {
  const { a, b, pair, daily, today } = C;
  const il = tm.il;
  const td = tm.daily;
  const diff = tm.pair.todayScore - pair.todayScore;
  const diffText = diff > 0 ? `내일은 오늘보다 ${diff}점 올라가요` : diff < 0 ? `내일은 오늘보다 ${Math.abs(diff)}점 내려가요` : '내일도 오늘과 같은 점수예요';
  return {
    lead: tm.daily.head,
    blocks: [
      {
        k: '내일 일진과 점수', bg: '#dbeafe',
        v: `내일 ${il.mdw} · ${il.stem}${il.branch}일 · ${tm.pair.todayScore}점`,
        p: `기본 궁합 ${tm.pair.score}점에 내일 일진이 붙으면 ${tm.pair.todayScore}점이에요. ${diffText}. ${td.scoreWhy}`,
        stamp: '8/8',
      },
      {
        k: `${a.name} 쪽 내일 결`,
        v: `${td.godA} · ${td.tempA.word}`,
        p: td.tempA.line,
        why: `내일 ${il.stem}${il.branch}일의 천간 ${elLab(il.stemElement)} 기운이 ${a.name}(${a.dayStem}${a.dayBranch})에게 ${td.godA}${josaPart(td.godA, '으로', '로')} 들어와요. 일지로는 ${td.brA}이고요.`,
      },
      {
        k: `${b.name} 쪽 내일 결`,
        v: `${td.godB} · ${td.tempB.word}`,
        p: td.tempB.line,
        why: `내일 ${il.stem}${il.branch}일의 천간 ${elLab(il.stemElement)} 기운이 ${b.name}(${b.dayStem}${b.dayBranch})에게 ${td.godB}${josaPart(td.godB, '으로', '로')} 들어와요. 일지로는 ${td.brB}이고요.`,
      },
      {
        k: '내일 시간대와 어울리는 곳', bg: '#dcfce7',
        v: `${td.timeLabel} ${tm.golden.label}`,
        rows: [
          [td.timeLabel, tm.golden.label],
          ['피할 때', tm.golden.avoid],
          ['어울리는 곳', td.place],
          ['분위기', td.mood],
          [td.talkLead, td.talkSay],
        ],
        hand: td.lineQuote,
      },
    ],
  };
}

/* ══════════════════════════════════════════════════════════
   속사정 10가지 상세 팝업
   ══════════════════════════════════════════════════════════ */

/* ① 스킨십 · 밤의 취향 (연애) / 관계별 첫 테마 */
function detail1(C) {
  const { a, b, fam, P, Q, ps, daily, pair, today, meta, golden, avoidHour } = C;
  const love = fam === 'love';
  const salTitle = love ? '도화' : '합충';
  const salK = love
    ? `일지 × 도화 — ${a.name} ${P.dayBranchHanja} × ${b.name} ${Q.dayBranchHanja}`
    : `일지 ${ps.br} — ${a.name} ${P.dayBranchHanja} × ${b.name} ${Q.dayBranchHanja}`;
  const salSentence = love
    ? (P.sal.dohwa && Q.sal.dohwa
      ? '두 사람 신살에 도화가 모두 있어 끌림이 서로 마주쳐요.'
      : P.sal.dohwa
        ? `신살을 보면 ${a.name} 쪽에 도화가 있어 끌림을 먼저 여는 쪽이에요.`
        : Q.sal.dohwa
          ? `신살을 보면 ${b.name} 쪽에 도화가 있어 먼저 눈을 붙잡는 쪽이에요.`
          : '두 사람 신살에는 도화가 없어요.')
    : (Q.sal.guyin.length || P.sal.guyin.length
      ? `신살을 보면 ${Q.sal.guyin.length ? `${b.name} 쪽에 ${Q.sal.guyin[0]}${josaPart(Q.sal.guyin[0], '이', '가')}` : `${a.name} 쪽에 ${P.sal.guyin[0]}${josaPart(P.sal.guyin[0], '이', '가')}`} 붙어 있어요.`
      : '두 사람 신살에 귀인은 없지만, 일지 합충이 두 사람의 결을 만들어요.');
  const lead = love
    ? (isHarmony(ps.br) ? '첫눈에 타는 타입은 아니지만, 한 번 붙으면 오래 가요' : isFriction(ps.br) ? '부딪히면서도 자꾸 당기는 사이예요' : '겉은 차분한데, 마음이 움직이는 순간은 따로 있어요')
    : (isHarmony(ps.br) ? '같이 굴러가면 결이 금세 맞는 사이예요' : isFriction(ps.br) ? '부딪히는 지점이 있어도 해법이 보여요' : '겉은 차분한데, 같이 있어 보면 결이 드러나요');
  const rowsHead = love ? '리드' : '주도';
  const rowMood = love ? '온도' : '분위기';
  const pomWord = love ? '취향' : '성향';
  return {
    lead: `“${lead}”`,
    blocks: [
      {
        k: '내 십성 × 상대 십성 × 일지', bg: '#dbeafe',
        tags: [chipA(P), lackChip(P), chipB(Q), lackChip(Q), ps.iljiChip, ps.stemChip],
        onTags: 2,
        stamp: '1/10',
      },
      {
        k: `${a.name}의 ${pomWord} — ${GOD_WORD[P.dom]} ${P.domN} · ${GOD_WORD[P.lack]} ${P.lackN} · 일지 ${P.dayBranchGod}`,
        v: { love: PROFILE[P.dom].love, work: PROFILE[P.dom].work, family: PROFILE[P.dom].family, friend: PROFILE[P.dom].friend }[fam],
        p: `${GOD_WORD[P.dom]}이 ${P.domN}개라 ${PROFILE[P.dom].trait}. ${GOD_WORD[P.lack]}이 ${P.lackN}개라 ${PROFILE[P.lack].lackLine}.`,
        why: `${a.dayStem}${a.dayElement} 일간에 ${GOD_WORD[P.dom]}이 ${P.domN}개로 받쳐 주고, 일지 ${a.dayBranch}(${elLab(P.dayBranchEl)})에 ${P.dayBranchGod}${josaPart(P.dayBranchGod, '이', '가')} 깔려 ${bgPhrase(P.dayBranchGod)}${josaPart('쪽', '이에요', '예요')}.`,
        hand: `“${handFor(P.dom, fam)}”`,
      },
      {
        k: `${b.name}의 ${pomWord} — ${GOD_WORD[Q.dom]} ${Q.domN} · ${GOD_WORD[Q.lack]} ${Q.lackN} · 일지 ${Q.dayBranchGod}`,
        v: { love: PROFILE[Q.dom].love, work: PROFILE[Q.dom].work, family: PROFILE[Q.dom].family, friend: PROFILE[Q.dom].friend }[fam],
        p: `${GOD_WORD[Q.dom]}이 ${Q.domN}개라 ${PROFILE[Q.dom].trait}. ${GOD_WORD[Q.lack]}이 ${Q.lackN}개라 ${PROFILE[Q.lack].lackLine}.`,
        why: `${b.dayStem}${b.dayElement} 일간에 ${GOD_WORD[Q.dom]}이 ${Q.domN}개로 받쳐 주고, 일지 ${b.dayBranch}(${elLab(Q.dayBranchEl)})에 ${Q.dayBranchGod}${josaPart(Q.dayBranchGod, '이', '가')} 깔려 ${bgPhrase(Q.dayBranchGod)}${josaPart('쪽', '이에요', '예요')}.`,
        hand: `“${handFor(Q.dom, fam)}”`,
      },
      {
        k: salK, bg: '#fef3c7',
        v: brHeadline(ps.br, fam),
        p: `${salSentence} 일지 ${josa(a.dayBranch, '과', '와')} ${josa(b.dayBranch, '이', '가')} 만나 ${ps.brLong}. ${ps.elLong}.`,
        rows: [
          [rowsHead, `${a.name} ${C.s.roleLine?.me || ''} · ${b.name} ${C.s.roleLine?.other || ''}`.trim()],
          [rowMood, `${moodFor(P.dom, fam)} · ${moodFor(Q.dom, fam)}`],
          ['템포', `${golden || daily.timeLabel}에 꺼내고 ${avoidHour || '좋지 않은 때'}엔 한 박자 두기`],
          ['한 마디', `“${daily.opener}”`],
        ],
        stamp: '1/10',
      },
      {
        k: meta.cautionLabel, bg: '#fee2e2',
        v: daily.caution,
        p: daily.stateTip,
        why: daily.cautionWhy,
      },
    ],
  };
}

/* ② 속마음 번역기 */
function detail2(C) {
  const { a, b, P, Q, ps, daily, today } = C;
  const pomWord = C.fam === 'love' ? '말 버릇' : '속마음';
  return {
    lead: `“${PROFILE[Q.dom].talk2}”`,
    blocks: [
      {
        k: '말 번역의 열쇠', bg: '#dbeafe',
        v: `${a.name} 쪽 말투는 ${GOD_WORD[P.dom]}, ${b.name} 쪽 말투는 ${GOD_WORD[Q.dom]}`,
        p: `${a.name} 쪽은 ${PROFILE[P.dom].talk}. ${b.name} 쪽은 ${PROFILE[Q.dom].talk}.`,
        tags: [chipA(P), chipB(Q), lackChip(P), lackChip(Q)],
        onTags: 2,
        stamp: '2/10',
      },
      {
        k: `${a.name}의 ${pomWord}`,
        v: PROFILE[P.dom].talk2,
        p: `${GOD_WORD[P.dom]}이 ${P.domN}개라 ${PROFILE[P.dom].trait}. ${GOD_WORD[P.lack]}이 ${P.lackN}개라 ${PROFILE[P.lack].lackLine}.`,
        why: `일지 ${a.dayBranch}에 ${P.dayBranchGod}${josaPart(P.dayBranchGod, '이', '가')} 깔려 말끝이 ${bgPhrase(P.dayBranchGod)}으로 기울어요.`,
      },
      {
        k: `${b.name}의 ${pomWord}`,
        v: PROFILE[Q.dom].talk2,
        p: `${GOD_WORD[Q.dom]}이 ${Q.domN}개라 ${PROFILE[Q.dom].trait}. ${GOD_WORD[Q.lack]}이 ${Q.lackN}개라 ${PROFILE[Q.lack].lackLine}.`,
        why: `일지 ${b.dayBranch}에 ${Q.dayBranchGod}${josaPart(Q.dayBranchGod, '이', '가')} 깔려 말끝이 ${bgPhrase(Q.dayBranchGod)}으로 기울어요.`,
      },
      {
        k: '오늘 하루 말 통역', bg: '#dcfce7',
        v: `${a.name} 쪽은 오늘 ${daily.godA}, ${b.name} 쪽은 오늘 ${daily.godB}`,
        p: daily.talkWhy,
        rows: [
          [`${b.name} 쪽 오늘 마음`, daily.tempB.line],
          ['건넬 한 마디', `“${daily.opener}”`],
        ],
        hand: `“${daily.talkSay}”`,
      },
    ],
  };
}

/* ③ 반하는 포인트 · 공략법 (관계별 이름) */
function detail3(C) {
  const { a, b, fam, P, Q, ps, daily, today } = C;
  const verb = fam === 'love' ? '반하는' : fam === 'work' ? '신뢰가 쌓이는' : fam === 'family' ? '마음이 열리는' : '호감이 쌓이는';
  return {
    lead: PROFILE[Q.dom].praise,
    blocks: [
      {
        k: '공략의 열쇠', bg: '#dbeafe',
        v: `${a.name} 쪽은 ${GOD_WORD[P.dom]}, ${b.name} 쪽은 ${GOD_WORD[Q.dom]}${josaPart(GOD_WORD[Q.dom], '으로', '로')} 움직여요`,
        p: `두 사람 사이에는 ${ps.elLong}. ${ps.brLong}.`,
        tags: [ps.stemChip, ps.iljiChip, chipA(P), chipB(Q)],
        onTags: 2,
        stamp: '3/10',
      },
      {
        k: `${a.name} 쪽이 ${verb} 한 수`,
        v: praiseLine(P.dom),
        p: `${PROFILE[P.dom].trait}. ${PROFILE[P.dom].want}이 커서 이 한 마디에 마음이 열려요.`,
        why: `일지 ${a.dayBranch}에 ${P.dayBranchGod}${josaPart(P.dayBranchGod, '이', '가')} 깔려 ${bgPhrase(P.dayBranchGod)}${josaPart('쪽', '이에요', '예요')}.`,
        hand: `“${handFor(P.dom, fam)}”`,
      },
      {
        k: `${b.name} 쪽이 ${verb} 한 수`,
        v: praiseLine(Q.dom),
        p: `${PROFILE[Q.dom].trait}. ${PROFILE[Q.dom].want}이 커서 이 한 마디에 마음이 열려요.`,
        why: `일지 ${b.dayBranch}에 ${Q.dayBranchGod}${josaPart(Q.dayBranchGod, '이', '가')} 깔려 ${bgPhrase(Q.dayBranchGod)}${josaPart('쪽', '이에요', '예요')}.`,
        hand: `“${handFor(Q.dom, fam)}”`,
      },
      {
        k: '오늘 바로 써먹을 한 수', bg: '#fef3c7',
        v: `${b.name} 쪽 ${praiseLine(Q.dom)}`,
        p: `오늘 ${b.name} 쪽에 ${daily.godB}${josaPart(daily.godB, '이', '가')} 얹혀 ${GOD_WANT[daily.godB]}. ${GOD_WORD[Q.dom]}${josaPart(GOD_WORD[Q.dom], '을', '를')} 알아봐 주는 말이 오늘 가장 잘 먹혀요.`,
        why: `오늘 ${daily.iljinLabel}의 ${elLab(today.stemElement)} 기운이 ${b.name}에게 ${daily.godB}${josaPart(daily.godB, '으로', '로')} 들어와 ${PROFILE[Q.dom].want}${josaPart(PROFILE[Q.dom].want, '을', '를')} 한껏 키워요.`,
        rows: [['오늘 한 마디', `“${daily.praiseSay}”`]],
      },
    ],
  };
}

/* ④ 삐졌을 때 화해 매뉴얼 (관계별 이름) */
function detail4(C) {
  const { a, b, fam, P, Q, ps, daily, golden, avoidHour, today } = C;
  const titleWord = fam === 'work' ? '어긋났을 때의 순서' : fam === 'family' ? '서운해졌을 때의 순서' : '삐졌을 때의 순서';
  return {
    lead: `“${PROFILE[Q.dom].relax}”`,
    blocks: [
      {
        k: titleWord, bg: '#dbeafe',
        v: `${a.name} 쪽은 ${PROFILE[P.dom].relax}. ${b.name} 쪽은 ${PROFILE[Q.dom].relax}`,
        p: `서운함이 올라오면 ${a.name} 쪽은 ${GOD_WORD[P.dom]}${josaPart(GOD_WORD[P.dom], '을', '를')} 먼저 세우고, ${b.name} 쪽은 ${GOD_WORD[Q.dom]}${josaPart(GOD_WORD[Q.dom], '을', '를')} 먼저 세워요. 그래서 한 사람이 말로 풀자고 할 때 다른 한 사람은 한 박자 쉬고 싶어져요.`,
        why: ps.elLong + '.',
        stamp: '4/10',
      },
      {
        k: `${a.name} 쪽이 풀리는 법`,
        v: praiseLine(P.dom),
        p: `${PROFILE[P.dom].trait}. ${PROFILE[P.dom].need}.`,
        why: `일지 ${a.dayBranch}에 ${P.dayBranchGod}${josaPart(P.dayBranchGod, '이', '가')} 깔려 ${bgPhrase(P.dayBranchGod)}${ira('쪽')}, 그 결을 건드리지 않는 쪽이 빨리 풀려요.`,
        hand: `“${handFor(P.dom, fam)}”`,
        hand: `“${PROFILE[P.dom].hand}”`,
      },
      {
        k: `${b.name} 쪽이 풀리는 법`,
        v: praiseLine(Q.dom),
        p: `${PROFILE[Q.dom].trait}. ${PROFILE[Q.dom].need}.`,
        why: `일지 ${b.dayBranch}에 ${Q.dayBranchGod}${josaPart(Q.dayBranchGod, '이', '가')} 깔려 ${bgPhrase(Q.dayBranchGod)}${ira('쪽')}, 그 결을 건드리지 않는 쪽이 빨리 풀려요.`,
        hand: `“${handFor(Q.dom, fam)}”`,
      },
      {
        k: '오늘 화해 타이밍', bg: '#dcfce7',
        v: `${golden || daily.timeLabel}${golden ? ' — ' + daily.timeLabel : ''}`,
        p: `오늘 ${daily.iljinLabel} — ${a.name} 쪽은 ${daily.tempA.word}, ${b.name} 쪽은 ${daily.tempB.word}. ${daily.caution} ${daily.stateTip}`,
        rows: [
          ['피할 때', avoidHour || '길게 붙는 때'],
          ['풀리는 말', `“${daily.praiseSay}”`],
        ],
        why: daily.cautionWhy,
      },
    ],
  };
}

/* ⑤ 돈 · 소비 · 계산 취향 */
function detail5(C) {
  const { a, b, P, Q, daily, today } = C;
  const payer = daily.tempB.level === 'up' ? b.name : a.name;
  return {
    lead: `“${PROFILE[P.dom].money} / ${PROFILE[Q.dom].money}”`,
    blocks: [
      {
        k: '돈을 보는 눈', bg: '#dcfce7',
        v: `${a.name} 쪽은 ${GOD_WORD[P.dom]}, ${b.name} 쪽은 ${GOD_WORD[Q.dom]}${josaPart(GOD_WORD[Q.dom], '으로', '로')} 돈을 봐요`,
        p: `${PROFILE[P.dom].money}. ${PROFILE[Q.dom].money}.`,
        tags: [chipA(P), chipB(Q), `일지 ${P.dayBranchGod} · ${Q.dayBranchGod}`.trim()],
        onTags: 2,
        stamp: '5/10',
      },
      {
        k: `${a.name}의 씀씀이`,
        v: PROFILE[P.dom].money,
        p: `${PROFILE[P.dom].trait}. ${GOD_WORD[P.lack]}이 ${P.lackN}개라 ${PROFILE[P.lack].lackLine}.`,
        why: `일지 ${a.dayBranch}(${elLab(P.dayBranchEl)})에 ${P.dayBranchGod}${josaPart(P.dayBranchGod, '이', '가')} 깔려 돈을 ${BRANCH_GOD_MONEY[P.dayBranchGod] || '제 감각대로 쓰게 돼요'}.`,
      },
      {
        k: `${b.name}의 씀씀이`,
        v: PROFILE[Q.dom].money,
        p: `${PROFILE[Q.dom].trait}. ${GOD_WORD[Q.lack]}이 ${Q.lackN}개라 ${PROFILE[Q.lack].lackLine}.`,
        why: `일지 ${b.dayBranch}(${elLab(Q.dayBranchEl)})에 ${Q.dayBranchGod}${josaPart(Q.dayBranchGod, '이', '가')} 깔려 돈을 ${BRANCH_GOD_MONEY[Q.dayBranchGod] || '제 감각대로 쓰게 돼요'}.`,
      },
      {
        k: '오늘 한턱 · 계산 한 수', bg: '#fef3c7',
        v: `오늘은 ${josa(payer, '이', '가')} 내는 쪽이 편해요`,
        p: `${daily.tempA.line} ${daily.tempB.line}`,
        why: `오늘 ${daily.iljinLabel}의 ${elLab(today.stemElement)} 기운이 ${a.name}에게 ${daily.godA}, ${b.name}에게 ${daily.godB}${josaPart(daily.godB, '으로', '로')} 들어와요.`,
        hand: `한 번씩 나눠 내도 좋아요`,
      },
    ],
  };
}

/* ⑥ 연락 · 답장 · 밀당 온도 (관계별 이름) */
function detail6(C) {
  const { a, b, P, Q, daily, golden, avoidHour, today } = C;
  const lastK = C.fam === 'work' ? '오늘 보고·연락 타이밍' : '오늘 연락 타이밍';
  return {
    lead: `“${PROFILE[Q.dom].contact}”`,
    blocks: [
      {
        k: '연락의 기본 속도', bg: '#dbeafe',
        v: `${a.name} 쪽은 ${GOD_WORD[P.dom]}, ${b.name} 쪽은 ${GOD_WORD[Q.dom]}${josaPart(GOD_WORD[Q.dom], '으로', '로')} 연락해요`,
        p: `${a.name} 쪽은 ${PROFILE[P.dom].contact}. ${b.name} 쪽은 ${PROFILE[Q.dom].contact}.`,
        tags: [chipA(P), chipB(Q), lackChip(P), lackChip(Q)],
        onTags: 2,
        stamp: '6/10',
      },
      {
        k: `${a.name} 쪽 답장 해석`,
        v: PROFILE[P.dom].talk2,
        p: `${PROFILE[P.dom].contact}. ${GOD_WORD[P.lack]}이 ${P.lackN}개라 ${PROFILE[P.lack].lackLine}.`,
        why: `일지 ${a.dayBranch}에 ${P.dayBranchGod}${josaPart(P.dayBranchGod, '이', '가')} 깔려 답장의 온도도 ${bgPhrase(P.dayBranchGod)}${josaPart('쪽', '이에요', '예요')}.`,
      },
      {
        k: `${b.name} 쪽 답장 해석`,
        v: PROFILE[Q.dom].talk2,
        p: `${PROFILE[Q.dom].contact}. ${GOD_WORD[Q.lack]}이 ${Q.lackN}개라 ${PROFILE[Q.lack].lackLine}.`,
        why: `일지 ${b.dayBranch}에 ${Q.dayBranchGod}${josaPart(Q.dayBranchGod, '이', '가')} 깔려 답장의 온도도 ${bgPhrase(Q.dayBranchGod)}${josaPart('쪽', '이에요', '예요')}.`,
      },
      {
        k: lastK, bg: '#dcfce7',
        v: `${golden || daily.timeLabel}에 한 마디`,
        p: daily.talkWhy,
        why: `오늘 ${daily.iljinLabel}의 ${elLab(today.stemElement)} 기운이 ${b.name} 쪽에 ${daily.godB}${josaPart(daily.godB, '으로', '로')} 들어와, 보내는 때와 길이에 따라 답이 달라져요.`,
        rows: [
          ['연락 피할 때', avoidHour || '길게 붙는 때'],
          ['바로 보낼 톡', `“${daily.talkSay}”`],
        ],
      },
    ],
  };
}

/* ⑦ 질투 · 서운함 트리거 (관계별 이름) */
function detail7(C) {
  const { a, b, P, Q, ps, daily, today } = C;
  return {
    lead: `“${PROFILE[P.dom].trigger}”`,
    blocks: [
      {
        k: '서운함이 올라오는 결', bg: '#fee2e2',
        v: `${a.name} 쪽은 ${GOD_WORD[P.dom]}, ${b.name} 쪽은 ${GOD_WORD[Q.dom]}${josaPart(GOD_WORD[Q.dom], '이', '가')} 먼저 예민해져요`,
        p: `${a.name} 쪽은 ${PROFILE[P.dom].trigger}. ${b.name} 쪽은 ${PROFILE[Q.dom].trigger}.`,
        why: ps.elLong + '.',
        stamp: '7/10',
      },
      {
        k: `${a.name} 쪽 트리거`,
        v: PROFILE[P.dom].trigger,
        p: `${PROFILE[P.dom].trait}. ${GOD_WORD[P.lack]}이 ${P.lackN}개라 ${PROFILE[P.lack].lackLine}.`,
        why: `일지 ${a.dayBranch}에 ${P.dayBranchGod}${josaPart(P.dayBranchGod, '이', '가')} 깔려 그 지점을 건드리면 눈에 띄게 굳어요.`,
      },
      {
        k: `${b.name} 쪽 트리거`,
        v: PROFILE[Q.dom].trigger,
        p: `${PROFILE[Q.dom].trait}. ${GOD_WORD[Q.lack]}이 ${Q.lackN}개라 ${PROFILE[Q.lack].lackLine}.`,
        why: `일지 ${b.dayBranch}에 ${Q.dayBranchGod}${josaPart(Q.dayBranchGod, '이', '가')} 깔려 그 지점을 건드리면 눈에 띄게 굳어요.`,
      },
      {
        k: '오늘은 이렇게 막아요', bg: '#dcfce7',
        v: daily.gapWord,
        p: `${daily.caution} ${daily.cautionWhy}`,
        rows: [
          ['오늘 조심할 말', daily.avoidText],
          ['오늘 대신 건넬 말', `“${daily.opener}”`],
        ],
        why: `오늘 ${daily.iljinLabel}의 ${elLab(today.stemElement)} 기운이 ${b.name} 쪽에 ${daily.godB}${josaPart(daily.godB, '으로', '로')} 얹혀 그 지점이 더 예민해져요.`,
      },
    ],
  };
}

/* ⑧ 같이 결정할 때 역할 */
function detail8(C) {
  const { a, b, fam, P, Q, pair, ps, daily, golden, avoidHour, today, s } = C;
  const roleLine = s.roleLine || {};
  const tg = pair?.tenGod || ps.tenGodAB;
  return {
    lead: `“${roleLine.line || '한 사람이 이끌고 한 사람이 받쳐요'}”`,
    blocks: [
      {
        k: '결정하는 방식', bg: '#dbeafe',
        v: `${a.name} 쪽은 ${roleLine.me || '조율자'}, ${b.name} 쪽은 ${roleLine.other || '추진가'}`,
        p: roleLine.line || '',
        why: `${b.name}의 일간 ${b.dayStem}이 ${a.name}에게 ${tg}${josaPart(tg, '으로', '로')} 들어와 ${TEN_GOD_SHORT[tg] || '서로 다른 기운'}의 결이 오가요.`,
        stamp: '8/10',
      },
      {
        k: `${a.name} 쪽 역할`,
        v: roleLine.me || '조율자',
        p: `${PROFILE[P.dom].trait}. ${PROFILE[P.dom].work}.`,
        why: `일지 ${a.dayBranch}에 ${P.dayBranchGod}${josaPart(P.dayBranchGod, '이', '가')} 깔려 ${bgPhrase(P.dayBranchGod)}이에요.`,
        hand: `“${handFor(P.dom, fam)}”`,
      },
      {
        k: `${b.name} 쪽 역할`,
        v: roleLine.other || '추진가',
        p: `${PROFILE[Q.dom].trait}. ${PROFILE[Q.dom].work}.`,
        why: `일지 ${b.dayBranch}에 ${Q.dayBranchGod}${josaPart(Q.dayBranchGod, '이', '가')} 깔려 ${bgPhrase(Q.dayBranchGod)}이에요.`,
        hand: `“${handFor(Q.dom, fam)}”`,
      },
      {
        k: '둘이 정할 때 한 수', bg: '#fef3c7',
        v: `${golden || daily.timeLabel}에 정하면 편해요`,
        p: `${roleLine.tip || ''} 오늘은 ${daily.action}`.trim(),
        rows: [
          ['정하기 좋은 때', golden || daily.timeLabel],
          ['피할 때', avoidHour || '길게 붙는 때'],
          ['오늘 맡길 것', daily.action],
        ],
        why: `오늘 ${daily.iljinLabel}의 ${elLab(today.stemElement)} 기운이 ${a.name}에게 ${daily.godA}, ${b.name}에게 ${daily.godB}${josaPart(daily.godB, '으로', '로')} 들어와요.`,
      },
    ],
  };
}

/* ⑨ 선물 · 향 · 공간 취향 */
function detail9(C) {
  const { a, b, P, Q, ps, daily, today } = C;
  const lackA = a.lacking || '토';
  const lackB = b.lacking || '토';
  const domA = a.dominant || '';
  const domB = b.dominant || '';
  const fillBits = [];
  if (domB && domB === lackA) fillBits.push(`${b.name} 쪽의 ${elLab(domB)} 기운이 ${a.name} 쪽의 빈 ${elLab(lackA)}${josaPart(lackA, '을', '를')} 채워 줘요`);
  if (domA && domA === lackB) fillBits.push(`${a.name} 쪽의 ${elLab(domA)} 기운이 ${b.name} 쪽의 빈 ${elLab(lackB)}${josaPart(lackB, '을', '를')} 채워 줘요`);
  if (!fillBits.length) fillBits.push(a.lacking === b.lacking
    ? `두 사람 모두 ${elLab(lackA)}이 비어 있어 같은 기운을 같이 채워 주는 사이예요`
    : `${b.name} 쪽의 ${elLab(domB || lackB)} 기운이 ${a.name} 쪽의 빈 ${elLab(lackA)}${josaPart(lackA, '에', '에')} 부드럽게 닿아요`);
  return {
    lead: `“${PROFILE[P.dom].gift}”`,
    blocks: [
      {
        k: '좋아하는 결', bg: '#dbeafe',
        v: `${a.name} 쪽은 ${elLab(lackA)}이 비고, ${b.name} 쪽은 ${elLab(lackB)}이 비어요`,
        p: `오행을 보면 ${a.name} 쪽은 ${josa(elLab(domA), '이', '가')} ${a.elementCount?.[domA] ?? 0}개로 넘치고 ${josa(elLab(lackA), '이', '가')} ${a.elementCount?.[lackA] ?? 0}개로 비어 있어요. ${b.name} 쪽은 ${josa(elLab(domB), '이', '가')} ${b.elementCount?.[domB] ?? 0}개로 넘치고 ${josa(elLab(lackB), '이', '가')} ${b.elementCount?.[lackB] ?? 0}개로 비어 있어요.`,
        why: `${fillBits.join('. ')}.`,
        tags: [`${elLab(domB)} ${b.elementCount?.[domB] ?? 0} × ${elLab(lackA)} ${a.elementCount?.[lackA] ?? 0}`, '오행 보완'],
        stamp: '9/10',
      },
      {
        k: `${a.name}에게 통하는 선물`,
        v: PROFILE[P.dom].gift,
        p: `${PROFILE[P.dom].trait}. ${GOD_WORD[P.lack]}이 ${P.lackN}개라 ${PROFILE[P.lack].lackLine}.`,
        why: `일지 ${a.dayBranch}(${elLab(P.dayBranchEl)})에 ${P.dayBranchGod}${josaPart(P.dayBranchGod, '이', '가')} 깔려 ${bgPhrase(P.dayBranchGod)}이에요.`,
      },
      {
        k: `${b.name}에게 통하는 선물`,
        v: PROFILE[Q.dom].gift,
        p: `${PROFILE[Q.dom].trait}. ${GOD_WORD[Q.lack]}이 ${Q.lackN}개라 ${PROFILE[Q.lack].lackLine}.`,
        why: `일지 ${b.dayBranch}(${elLab(Q.dayBranchEl)})에 ${Q.dayBranchGod}${josaPart(Q.dayBranchGod, '이', '가')} 깔려 ${bgPhrase(Q.dayBranchGod)}이에요.`,
      },
      {
        k: '오늘 곁들이면 좋은 것', bg: '#fef3c7',
        v: `향은 ${EL_FRAGRANCE[lackA]}, 공간은 ${EL_SPACE[lackB]}`,
        p: `오늘은 ${today.stem}${today.branch}(${EL_HANJA[today.stemElement]})일. ${a.name}에게 비는 ${elLab(lackA)}은 ${EL_FRAGRANCE[lackA]}, ${b.name}에게 비는 ${elLab(lackB)}은 ${EL_SPACE[lackB]}${josaPart(EL_SPACE[lackB], '으로', '로')} 채워 주면 좋아요.`,
        rows: [
          ['내 쪽 빈 기운', `${elLab(lackA)} · ${EL_FRAGRANCE[lackA]}`],
          ['상대 쪽 빈 기운', `${elLab(lackB)} · ${EL_FRAGRANCE[lackB]}`],
          ['오늘 어울리는 곳', daily.place],
        ],
        hand: '작아도 바로 쓰는 걸로',
      },
    ],
  };
}

/* ⑩ 앞으로 30일 변곡점 3일 */
function detail10(C, mp) {
  const { a, b, pair, daily } = C;
  const dayBlock = (r, k, bg, withHead) => ({
    k,
    v: `${r.il.mdw} · ${r.il.stem}${r.il.branch}일 · ${r.score}점${withHead ? ` — ${r.daily.head}` : ''}`,
    p: `${a.name} 쪽에 ${r.daily.godA}${josaPart(r.daily.godA, '이', '가')}, ${b.name} 쪽에 ${r.daily.godB}${josaPart(r.daily.godB, '이', '가')} 들어와요. ${josa(a.name, '은', '는')} ${r.daily.tempA.word}, ${josa(b.name, '은', '는')} ${r.daily.tempB.word}.`,
    why: `일지로는 ${a.name} 쪽이 ${r.daily.brA}, ${b.name} 쪽이 ${r.daily.brB}이고요. 기본 궁합 ${r.base}점에서 ${r.diff > 0 ? `+${r.diff}점` : r.diff < 0 ? `${r.diff}점` : '그대로'} 달라져요.`,
    rows: [
      ['그날의 결', r.daily.head],
      ['그날 보낼 톡', `“${r.daily.talkSay}”`],
    ],
    bg,
  });
  const best = mp.best;
  const w1 = mp.worst[0];
  const w2 = mp.worst[1];
  const blocks = [
    {
      k: '앞으로 30일의 결', bg: '#dbeafe',
      v: `앞으로 30일 — 제일 밝은 날은 ${best.il.mdw}`,
      p: '앞으로 30일 동안 하루씩 일진이 두 사람 위에 얹힐 때 기운이 크게 달라지는 날이 있어요. 그중에 제일 가까워지는 날 1일과, 말 한 마디가 세게 박히기 쉬운 날 2일을 짚어드려요.',
      why: `오늘 점수는 ${pair.todayScore}점, 기본 궁합은 ${pair.score}점이에요. 하루 일진이 붙으면 이 점수가 오르내려요.`,
      stamp: '10/10',
    },
    dayBlock(best, '확 가까워지는 날', '#dcfce7', true),
    dayBlock(w1, '말 한 마디 조심할 날 ①', '#fee2e2', false),
    w2 ? dayBlock(w2, '말 한 마디 조심할 날 ②', '#fee2e2', false) : null,
    {
      k: '30일을 대하는 법',
      v: '좋은 날에 한 걸음, 조심할 날엔 한 박자',
      p: `점수가 낮은 날엔 중요한 얘기를 미루고, 높은 날엔 다음 약속을 잡아 보세요. ${daily.timeLabel}에 꺼내면 한결 부드러워요.`,
      rows: [
        ['확 가까워지는 날', `${best.il.mdw} (${best.score}점)`],
        ['조심할 날 ①', `${w1.il.mdw} (${w1.score}점)`],
        ...(w2 ? [['조심할 날 ②', `${w2.il.mdw} (${w2.score}점)`]] : []),
      ],
      why: `오늘 일진은 내일이면 바뀌어요. 날짜마다 ${a.name}과 ${b.name} 위에 얹히는 십성이 달라지니, 그날의 기운에 맞춰 말을 고르면 돼요.`,
      hand: '날짜는 한 번 더 확인해 주세요',
    },
  ].filter(Boolean);
  return {
    lead: '“확 가까워지는 날 1일, 말 조심할 날 2일”',
    blocks,
  };
}

/* ══════════════════════════════════════════════════════════
   공개 API — 팝업 데이터
   ══════════════════════════════════════════════════════════ */
export function basicPopupOf(app, s, no) {
  const C = ctxOf(app, s);
  const n = Math.min(8, Math.max(1, Number(no) || 1));
  let body;
  if (n === 1) body = basic1(C);
  else if (n === 2) body = basic2(C);
  else if (n === 3) body = basic3(C);
  else if (n === 4) body = basic4(C);
  else if (n === 5) body = basic5(C);
  else if (n === 6) body = basic6(C);
  else if (n === 7) body = basic7(C);
  else body = basic8(C, tomorrowPackOf(app, s));
  return popupOf(C, n, 8, 'basic', body.lead || '', body.blocks || []);
}

export function detailPopupOf(app, s, no) {
  const C = ctxOf(app, s);
  const n = Math.min(10, Math.max(1, Number(no) || 1));
  let body;
  if (n === 1) body = detail1(C);
  else if (n === 2) body = detail2(C);
  else if (n === 3) body = detail3(C);
  else if (n === 4) body = detail4(C);
  else if (n === 5) body = detail5(C);
  else if (n === 6) body = detail6(C);
  else if (n === 7) body = detail7(C);
  else if (n === 8) body = detail8(C);
  else if (n === 9) body = detail9(C);
  else body = detail10(C, monthPivotOf(app, s));
  return popupOf(C, n, 10, 'detail', body.lead || '', body.blocks || []);
}
