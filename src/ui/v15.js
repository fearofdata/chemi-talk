/**
 * chemi-talk v18.4.0 — 8글자 명리 해독 시트 + 4기둥 한눈 요약 (v18.3.0 「밝은 벤토 해독기」 위에 추가)
 *
 *  · v18.4.0 — '나' 탭 해독기 카드(sajuDecoderCardHtml):
 *    · 표 위 안내 칩 `칸을 눌러 자세히 보기`(시 미상이면 `? 시간 모름 칸도 눌러 안내 보기`)
 *    · 8칸(4기둥 × 천간·지지) 모두 <button data-act="v184-cell"> — 누르면 src/ui/v184.js 「명리 1장 해독 시트」
 *    · ① 표 아래 · ② 오행 순환 위에 「4기둥 한눈 요약」(해 → 달 → 날 → 때 4줄 · 누르면 그 기둥 천간 시트 · 날·나 줄 연라임)
 *    · 칸 안쪽 v183-cell 모양·값은 그대로 (문구·값은 v18.3.0 그대로)
 *
 * chemi-talk v18.3.0 — '나' 탭 사주 풀이를 1안 「밝은 벤토 해독기」로 교체
 *   (reports/chemi-talk-myeongri-decoder-mockups/1_decoder_light.png · 사용자 선택 "1번으로")
 *
 *  · v18.3.0 — '나' 탭 사주 풀이(sajuDecoderCardHtml):
 *    · 헤더 `사주 풀이 · 한눈에 해독` + 부제 `한자 8글자를 자연 이미지와 일상 말로 풀었어요` + 일주 필(정유)
 *    · ① 내 8글자 = 인생 시간표 4칸: 때·말년 / ★ 날·나(네온 라임 #BFFF00 + #0A0A0A 보더) / 달·일 / 해·배경
 *      × 천간(겉모습) · 지지(속마음) — 칸마다 오행 색 소프트 카드 · 자연 이미지 · 한글+한자 · 일상 말(나·촛불 등)
 *    · ② 오행 순환(다크 #0B0D10 카드): SVG 5기운 순환 링(엔진 개수 · 가장 많은 기운 글로우 · 0은 점선 원
 *      · 가장 강한 생(키움) 연결 라임 아크) + 라임 필 + 동적 제목 한 줄 + 비어 있는 기운 한 줄 풀이
 *    · ③ 내 사주 속 핵심 관계 (한자 번역): 合 합(블랙+라임) · 沖 충(#FFE4E9/#BE123C) · 刑·害·破(#FEF3C7/#B45309)
 *      + `사(🐍) + 유(💎) = 자석처럼 붙음` + 기둥 태그 + 1~2문장 일상 풀이 · 관계 0건이면 무난 안내 카드
 *    · ④ 신강(身强)·신약(身弱)·중화(中和) = 내 배터리 잔량: 주도형/유연형/균형형 점수 필 + 내 편/힘 쓰는 편 2칸 막대
 *    · 해독표·문구는 src/content/myeongriDecoder.js · 값은 전부 sajuDetail 엔진 계산값 (하드코딩 0)
 *    · 케미 두 사람 기둥(v182PillarTile)에도 날(천간·지지) 자연 이미지 + 뜻(`🕯️ 정(丁) 촛불` · `💎 유(酉) 보석·칼`) 추가
 *
 *  · v18.2.0 — 케미 두 사람 사주 비교를 B안 「노드 연결 보드」로 통일
 *    (아래 v18.1.0 '나' 탭 사주 풀이는 v18.3.0 해독기로 교체됨 · 토큰은 v182 보드가 그대로 사용)
 *
 *  · v18.2.0 — 케미 상세 시트(상황별 케미 6종 `왜 이런지`)와 케미 탭 기본 궁합 `사주 풀이`의
 *    두 사람 사주 비교 블록을 v18.1.0 '나' 탭에서 검증된 B안 「노드 연결 보드」 토큰으로 통일한다(pairNodeBoardHtml):
 *    · 두 사람 기둥 스트립(.v182-strip #F1F5F9 · 라운드 18): 좌 `나` 기둥(네온 라임 #BFFF00 + 1.5px #0A0A0A 보더)
 *      / 우 `상대 이름` 기둥(흰 벤토 + 1px #E2E8F0) · 오행 도트 2개(천간·지지) · 위 천간(겉기운) · 점선 · 아래 지지(속기운) · 한글+한자
 *    · 직관 노드 연결 행 3개(천간·지지·기운): [나 · 정(불)] ━ [중앙 필] ━ [상대 · 무(흙)]
 *      · mp-ok(블랙+라임 실선)=끌어당김·합·살려줌 · mp-warn(코랄 점선)=부딪힘·충·누름
 *      · mp-mid(앰버 점선)=어긋남(형·해·파) · mp-calm(회색 실선)=무난·같은 기운
 *    · 다크 미니 링 `케미 점수`(.v182-power #0A0A0A · 라운드 18 · 56px conic-gradient(#BFFF00 0 X% …))
 *      + 관계 결 핵심 타이틀(`서로 살려주는 사주 결` 등) + 한 줄 요약
 *    · 기존 상세 시트 핵심 항목 보존: 왜 이런지 4행 · 건넬 말+복사 · 피할 말·바로 할 행동 · 닫기 단독 · 직장·동료 톤 분리
 *    · `천간 (위 글자·겉기운) · 지지 (아래 글자·속기운)` 연라임 칩 1회 유지 · 값은 analyzePair·saju 엔진 계산값만 (하드코딩 0)
 *
 *  · v18.1.0 — 사용자 최종 선택 B안(reports/chemi-talk-saju-puri-mockups/B_node_board.png):
 *    · 헤더: `사주 풀이` + 블랙/네온 라임 필(일간·별칭, 예: 정유 · 촛불처럼 오래 타는 사람)
 *    · 4기둥 스트립(#F1F5F9 · 라운드 18): 위 천간(겉기운) / 아래 지지(속기운) · 오행 도트 2개
 *      · 한글+한자(가운데 점선 구분) · `날 · 나` 기둥만 네온 라임 #BFFF00 + 1.5px #0A0A0A 보더
 *    · 지지 관계 노드 연결 보드(기존 곡선 SVG 아크 제거): 관계 쌍마다 1행
 *      [때 · 사] ━ [같은 방향] ━ [날 · 유] · 합=mp-ok(블랙+라임 실선) · 충=mp-warn(코랄 점선)
 *      · 형·해·파=mp-mid(앰버 점선) · 날·나 노드 = 연라임(.me) · 관계 0건이면 고른 사주 빈 상태 한 줄
 *    · 다크 미니 링 `내 힘 강도`(#0A0A0A · 라운드 18 · 58px conic-gradient 링 · 점수 네온 라임
 *      · 동적 라벨 `내 힘 주도형 (신강)` 등 + 핵심 한 줄)
 *    · 핵심 요약 칩(기운 강함·비어 있음·잘 맞는 방향, flex-wrap) + 계산 기준 작은 각주
 *    · 값은 전부 사주 엔진(sajuDetail) 계산값 — 시안 예시 숫자·글자 하드코딩 0
 *
 *  · v18.0.0 — 사용자 최종 승인 CD1(reports/chemi-talk-redesign-v18-mockups/CD1_bento_kinetic.png):
 *    · 상단 브랜드 `케미토크` + 라임 도트 · 3탭 세그먼트 필(#E6EAF0 · 활성 #0A0A0A/흰 글씨)
 *    · 세 탭 최상단 다크 히어로(#0A0A0A→#18181B→#1E293B) + 16칸 세그먼트 LED 바(기운 5색 · 점수 네온 라임 #BFFF00)
 *      — 나: 날 기둥·캐릭터 한 줄 + 기운 비중 LED + 내 힘 강도 / 오늘: 점수 + LED + 한 줄 결론 / 케미: 오늘 케미 % + LED + 한 줄
 *    · 밝은 벤토 카드(#FFFFFF · 1px #E6EAF0 · 22px · 0 6px 18px rgba(15,23,42,.04)) · Pretendard Variable 800~900
 *      · 딥올리브 #3F6212 / 연라임 칩 #ECFCCB · 스카이 #38BDF8 / #E0F2FE · 코랄 #F43F5E / #FFE4E6
 *      · 날 기둥 (나) 블록 네온 라임 · 대운 곡선·`지금 여기` 핀 블랙+라임 · 바텀 시트도 같은 토큰
 *    · 값·문장은 전부 엔진 계산값 · `흐름`·`리듬`·내부 용어 0 · v17.3.0 삭제 블록 재등장 0
 *
 *  · v17.4.1 — v17.4.0 시각화의 시각 결함 2곳만 수정:
 *    ① 다섯 기운 도넛: stroke-dasharray/offset 원 → 12시에서 시계 방향으로 도는 호 path(A)로 교체.
 *       v17.4.0은 마지막 세그먼트의 dashoffset이 패턴 경계에 딱 걸려 브라우저가 위상을 잘못 읽었고,
 *       12시 경계에서 회색(쇠) 세그먼트가 초록(목) 위로 15°쯤 덧칠돼 뾰족한 꺾임처럼 보였다.
 *    ② 사주 풀이 지지 관계 아크: 라벨을 자기 아크 정점 아래가 아니라 모든 아크보다 아래 줄에 패킹해,
 *       더 깊은 아크(예: 날·해 부딪힘)가 다른 라벨(달·해 어긋남)을 가로지르지 않게 했다.
 *
 *  · 배경 #f3f5f8 · 흰 카드(radius 18 · padding 16 · soft shadow) · 시스템 산세리프.
 *    모눈·종이결·테이프·도장·손글씨·노란 메모지 같은 다꾸 장식은 전부 걷어냈다.
 *  · v17.4.0 — '나' 탭 4개 섹션을 텍스트·얇은 막대에서 차트·도형 중심으로 바꿨다:
 *    타고난 성향(100% 누적 비중 바 + 2×2 강조 카드) · 다섯 기운 분포(SVG 도넛 + 범례·상태 배지)
 *    · 10년 큰 운(현재 대운 강조 카드 + 곡선 타임라인 · `지금 여기` 핀) · 사주 풀이(4기둥 매트릭스
 *    + 지지 관계 아크·칩 + 내 힘 강도 게이지). 모든 값은 sajuDetail 엔진 계산값으로만 그린다.
 *  · 오늘: 상단(날짜·이름 + 일진) → 종합 진단(점수·어제 대비·반등 배지·한 줄 진단·5일 SVG 추이)
 *    → 항목별 진단 4개(일·집중/컨디션/사람/돈·소비) → 시간대별 공략 3칸(엔진 골든타임 강조)
 *    → 생활 처방 3칸(색·식사·숫자·방향) → 이달 Top 3 → 하루 이야기 → 사주 풀이(천간·지지 2×2 기둥 도형)
 *    → 잠들기 전·속사정을 흰 카드로 이어 붙인다.
 *  · 케미: 상단(`오늘의 인맥 케미` + `+ 사람 추가`) → 오늘 나랑 잘 맞는 순위(저장한 전원 계산·정렬·
 *    누르면 그 사람으로 바뀜) → 선택된 사람 오늘 공략법(오늘 나 vs 오늘 상대 · 보낼 톡 복사 ·
 *    먹을 메뉴·추천 활동 · 피할 말) → 궁합 항목 점수 3개 → 평생 기본 궁합 리포트 전체 보기(같은 흰 카드).
 *    사람이 0명이면 인라인 상대 입력(v15np prefix 유지) 카드.
 *  · 나: 상단(이름·정보 수정) → 정체성 카드 → 5가지 기운 밸런스(오각 레이더) → 신살·귀인 칩
 *    → 핵심 강점 vs 주의점 → 주제별 인생 리포트 → 나를 뜻하는 글자 → 타고난 성향·다섯 기운·10년 큰 운·사주 풀이.
 *  · 데이터는 core/diagnostic.js 와 기존 엔진 값만 쓴다 (고정 더미 없음).
 */
import {
  tenGod, branchRelation, godPlain, elementRelationText, ELEMENT_LABEL,
  TEN_GOD_GROUP, STEMS, BRANCHES, STEM_ELEMENT, BRANCH_ELEMENT, GENERATES, PILLAR_LABEL, PILLAR_SHORT,
} from '../core/saju.js';
import { todayScore } from '../core/todayFortune.js';
import { dayOf } from '../core/calendarMonth.js';
import { todaySelfStory, todaySelfDetailDeck, todayHook } from '../core/todayHub.js';
import { themeFortunes, monthTops, situationPrescriptions, situationCombo, lifeReports, themeDetail, situationDetail } from '../core/diversity.js';
import { THEME_BASIS_NOTE, MONTH_TOP_LABEL, LIFE_META, SIT_COMBO_TAG } from '../content/diversity.js';
import { STEM_IMAGE, BRANCH_IMAGE, RELATION_PLAIN } from '../content/sajuReport.js';
import {
  stemDecode, branchDecode, elementCycleDecode, relationDecode, strengthMeterDecode, EL_ORDER, EL_NAME,
} from '../content/myeongriDecoder.js';
import { salLabel } from '../content/sajuAdvanced.js';
import { pillarHubHtml } from './v184.js';
import {
  todayDecoderWrapHtml, themeBasisBlockHtml, chemiDecoderWrapHtml, sitBandHtml, partnerPillarStripHtml,
} from './v185.js';
import { familyMetaOf, basicDeckOf, detailDeckOf, pairDayStory } from '../content/pairDetail.js';
import { RELATIONS, relationOf, relationSelectHtml } from '../content/relation.js';
import { FOOD } from '../content/todayHub.js';
import {
  trendFive, yesterdayDeltaOf, lookaheadOf, metricOf, slotPlan, prescriptionOf, radarOf, pairSubScores,
} from '../core/diagnostic.js';
import { analyzePair } from '../core/scoring.js';
import { calcBasis } from './evidence.js';
import { safe, clip } from './feed.js';
import { pairView } from './views.js';
import * as d from './dom.js';

const es = (t) => d.esc(safe(t));
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
const decMark = (code) => ({ O: '○', X: '×', '△': '△' }[code] || code || '');
const elLab = (e) => ELEMENT_LABEL[e] || e || '';

const EL_BG = { 목: '#f0fdf4', 화: '#fff1f2', 토: '#fffbeb', 금: '#f8fafc', 수: '#eff6ff' };
const GOD_LINE = { 비겁: '#0d9488', 식상: '#3b82f6', 재성: '#f59e0b', 관성: '#e11d48', 인성: '#8b5cf6' };
const ELS = ['목', '화', '토', '금', '수'];

/* ── v17.3.0 — 사주 풀이 시각화 (천간·지지 2×2 기둥 블록 도형 + 관계 배지) ──
   · 사용자 확정 용어: `천간 (위 글자·겉기운)` / `지지 (아래 글자·속기운)`
   · 공간이 좁은 도형 블록 안에서는 `천간` + 보조 `위·겉기운` 2단 표기 */
const PILLAR_HINT = '천간 = 말투·분위기 / 지지 = 속마음·현실';
const EL_TONE = {
  목: { bg: '#ecfdf5', bd: '#10b981', ink: '#047857' },
  화: { bg: '#fff1f2', bd: '#f43f5e', ink: '#be123c' },
  토: { bg: '#fffbeb', bd: '#d97706', ink: '#b45309' },
  금: { bg: '#f1f5f9', bd: '#64748b', ink: '#334155' },
  수: { bg: '#eff6ff', bd: '#3b82f6', ink: '#1d4ed8' },
};
const EL_KEY = { 나무: '목', 불: '화', 흙: '토', 쇠: '금', 물: '수' };
const elTone = (e) => EL_TONE[e] || EL_TONE[EL_KEY[e]] || EL_TONE.토;
const stemHanjaOf = (ch) => (STEM_IMAGE[ch] || {}).hanja || '';
const branchHanjaOf = (ch) => (BRANCH_IMAGE[ch] || {}).hanja || '';
const BADGE = {
  pull: { key: 'pull', label: '끌어당김', tone: 'teal' },
  clash: { key: 'clash', label: '부딪힘', tone: 'coral' },
  give: { key: 'give', label: '생해줌', tone: 'blue' },
  calm: { key: 'calm', label: '무난', tone: 'gray' },
};
const GOOD_BR = ['육합', '삼합', '반합', '합'];
const BAD_BR = ['충', '형', '파', '해'];

/** 오늘(일진) ↔ 나 사이 관계 배지 — 천간 관계 + 지지 관계를 한 단어로 */
function todayBadge(key, br) {
  if (BAD_BR.includes(br)) return BADGE.clash;
  if (GOOD_BR.includes(br)) return BADGE.pull;
  if (key === 'press' || key === 'push') return BADGE.clash;
  if (key === 'in' || key === 'out') return BADGE.give;
  return BADGE.calm;
}

/** 궁합 두 사람 사이 관계 배지 */
function pairBadge(pair) {
  const el = pair?.elementRelation?.type || '비';
  const br = pair?.branchRelation || '무관';
  if (el === '극' || BAD_BR.includes(br)) return BADGE.clash;
  if (GOOD_BR.includes(br)) return BADGE.pull;
  if (el === '생') return BADGE.give;
  return BADGE.calm;
}

/** 기둥 블록 하나 — 천간(위·겉기운) / 지지(아래·속기운)를 2단 라벨로 줄여 쓴다 */
function pillarBlock(kind, ch, el, hanja) {
  const tone = elTone(el);
  const k = kind === 'stem' ? ['천간', '위·겉기운'] : ['지지', '아래·속기운'];
  return `<div class="v173-blk ${kind}" data-v173block="${kind}" data-el="${es(el)}" style="--elbg:${tone.bg};--elbd:${tone.bd};--elink:${tone.ink}">
      <span class="v173-blk-k"><b>${k[0]}</b><em>${k[1]}</em></span>
      <span class="v173-blk-v"><b>${es(ch)}</b>${hanja ? `<i>${es(hanja)}</i>` : ''}</span>
      <span class="v173-blk-el">${es(el)} 기운</span>
    </div>`;
}

const pillarSide = (title, p) => `<div class="v173-side">
    <div class="v173-side-h">${es(title)}</div>
    ${pillarBlock('stem', p.stem.ch, p.stem.el, p.stem.hanja)}
    ${pillarBlock('branch', p.branch.ch, p.branch.el, p.branch.hanja)}
  </div>`;

/** 2×2 기둥 블록 도형 — 왼쪽(나) 천간·지지 ↔ 가운데 관계 배지 ↔ 오른쪽(오늘·상대) 천간·지지 */
function pillarDiagram(left, right, badge, label) {
  return `<div class="v173-diagram" data-v173diagram data-badge="${badge.key}" role="group" aria-label="${es(label)}">
      ${pillarSide(left.title, left)}
      <div class="v173-mid">
        <span class="v173-rel ${badge.tone}" data-rel-badge="${badge.key}">${es(badge.label)}</span>
        <span class="v173-arrow" aria-hidden="true">↔</span>
      </div>
      ${pillarSide(right.title, right)}
    </div>`;
}

/** 내 사주 객체 → 기둥 도형 왼쪽 칸 */
function meSideOf(me, title = '나') {
  const m = me || {};
  return {
    title,
    stem: { ch: m.dayStem || '', el: elLab(m.dayElement), hanja: stemHanjaOf(m.dayStem) },
    branch: { ch: m.dayBranch || '', el: elLab(m.dayBranchElement), hanja: branchHanjaOf(m.dayBranch) },
  };
}
const otherSideOf = (p, title) => {
  const q = p || {};
  return {
    title,
    stem: { ch: q.dayStem || '', el: elLab(q.dayElement), hanja: stemHanjaOf(q.dayStem) },
    branch: { ch: q.dayBranch || '', el: elLab(q.dayBranchElement), hanja: branchHanjaOf(q.dayBranch) },
  };
};

export const V15_TABS = [['me', '나'], ['today', '오늘'], ['chemi', '케미']];

const mdw = (date) => `${date.getMonth() + 1}.${date.getDate()} ${WEEK[date.getDay()]}`;
const hl = (text) => es(text).replace(/\{\{([\s\S]+?)\}\}/g, '<em>$1</em>');

/* ── 공통 조각 ─────────────────────────────────────────────── */

function tabbar(tab) {
  return `<nav class="v15-tabbar" role="tablist" aria-label="화면 고르기">${
    V15_TABS.map(([key, label]) => `<button type="button" role="tab" data-act="tab" data-tab="${key}" class="${tab === key ? 'on' : ''}" aria-selected="${tab === key ? 'true' : 'false'}" aria-current="${tab === key ? 'page' : 'false'}"><span class="v15-tn">${label}</span></button>`).join('')
  }</nav>`;
}

const row = (k, v) => (v ? `<div class="v17-row"><b>${es(k)}</b><span>${es(v)}</span></div>` : '');

const josaPart = (w, wf, wo) => {
  const s = String(w || '').trim();
  const c = s.charCodeAt(s.length - 1);
  const fin = c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0;
  if (wf === '으로' && fin === 8) return wo;
  return fin ? wf : wo;
};

function ctaRow(kind, pairId = '') {
  const k = ['today', 'me', 'todayChemi', 'chemi'].includes(kind) ? kind : 'chemi';
  const id = pairId ? ` data-id="${es(pairId)}"` : '';
  return `<div class="v17-cta-row" data-cta="${k}">
    <button type="button" class="v17-btn v17-btn-primary" data-act="share-image" data-kind="${k}"${id}>결과 저장</button>
    <button type="button" class="v17-btn v17-btn-kakao" data-act="share-kakao" data-kind="${k}"${id}>카톡 공유</button>
    <button type="button" class="v17-btn v17-btn-light" data-act="open-invite">초대 링크</button>
  </div>`;
}

function seoLinks() {
  return `<nav class="v17-seolinks" aria-label="사주 가이드">
      <a href="./today/">오늘의 사주 운세</a><span aria-hidden="true">·</span>
      <a href="./couple/">커플 사주 궁합</a><span aria-hidden="true">·</span>
      <a href="./work/">직장 동료 케미</a><span aria-hidden="true">·</span>
      <a href="./friend/">친구 케미</a>
    </nav>`;
}

const footnote = '<p class="v17-footnote">재미로 보는 콘텐츠예요 · 내 정보는 이 기기에만 저장돼요</p>';

/* ══════════════════════════════════════════════════════════
   온보딩 — 내 생일 하나만 넣으면 `오늘` 탭으로 직행
   ══════════════════════════════════════════════════════════ */

function onboardingView() {
  return `<div class="v15-phone cd1-phone v15-onboard-phone">
    <div class="v15-scroll" id="v15-scroll">
      <main class="v15-main v15-onboard" data-v15tab="onboarding">
        ${brandRow()}
        <h1 class="v17-onboard-h">내 생일만 넣으면<br>오늘 진단이 바로 열려요</h1>
        <p class="v17-onboard-sub">가입 없이 이 기기에만 저장돼요. 출생시간은 몰라도 돼요.</p>
        <form id="form-v15-onboard" class="v17-card v15-form" autocomplete="off" novalidate>
          <div class="v15-field">
            <label class="v15-label" for="me-name"><span>이름</span><em>선택 · 16자까지</em></label>
            <input class="v15-input" type="text" id="me-name" placeholder="이름 또는 별명" maxlength="16" autocomplete="off" aria-label="이름 또는 별명 (선택)"/>
          </div>
          <div class="v15-field" data-birth-field="me">
            <div class="v15-label"><span data-cal-label>생년월일</span>
              <span class="v15-segsm" role="group" aria-label="양력 음력" data-seg="me-cal">
                <button type="button" data-act="cal" data-target="me" data-value="solar" class="on" aria-pressed="true">양력</button>
                <button type="button" data-act="cal" data-target="me" data-value="lunar" aria-pressed="false">음력</button>
              </span>
            </div>
            <input class="v15-input" type="text" inputmode="numeric" autocomplete="off" id="me-birth" placeholder="예: 1992.05.14" maxlength="10" aria-label="생년월일 (예: 1992.05.14)"/>
            <span class="v15-segsm" role="group" aria-label="평달 윤달" data-leap-seg="me" hidden>
              <button type="button" data-act="leap" data-target="me" data-value="0" class="on" aria-pressed="true">평달</button>
              <button type="button" data-act="leap" data-target="me" data-value="1" aria-pressed="false">윤달</button>
            </span>
            <input type="hidden" id="me-cal" value="solar"/>
            <input type="hidden" id="me-leap" value="0"/>
            <p class="birth-note hidden" id="me-cal-note" data-cal-note></p>
          </div>
          <div class="v15-field">
            <div class="v15-label"><span>출생시간</span><em>선택 · 모르면 비워도 돼요</em></div>
            <div class="v15-time">
              <span class="v15-segsm" role="group" aria-label="오전 오후" data-seg="me-ampm">
                <button type="button" data-act="ampm" data-target="me" data-value="AM" class="on" aria-pressed="true">오전</button>
                <button type="button" data-act="ampm" data-target="me" data-value="PM" aria-pressed="false">오후</button>
              </span>
              <input class="v15-input" type="text" inputmode="numeric" autocomplete="off" id="me-time" placeholder="예: 0930" maxlength="5" aria-label="출생시간 (예: 0930)"/>
              <button type="button" class="v15-ghost" data-act="time-none" data-target="me">시간 모름</button>
            </div>
            <input type="hidden" id="me-ampm" value="AM"/>
          </div>
          <div class="v15-field">
            <div class="v15-label"><span>성별</span><em>필수</em></div>
            <span class="v15-segsm v15-segsm-wide" role="group" aria-label="성별" data-seg="me">
              <button type="button" data-act="gender" data-target="me" data-value="F" aria-pressed="false">여성</button>
              <button type="button" data-act="gender" data-target="me" data-value="M" aria-pressed="false">남성</button>
            </span>
            <input type="hidden" id="me-gender" value=""/>
          </div>
          <button type="submit" class="v17-btn v17-btn-primary v17-btn-lg">오늘 진단 보기</button>
          <p class="v17-note v17-center">재미로 보는 콘텐츠예요 · 입력한 정보는 이 기기에만 저장돼요</p>
        </form>
      </main>
    </div>
  </div>`;
}

/* ══════════════════════════════════════════════════════════
   오늘 탭 — 진단 대시보드 → 아래 흰 카드로 상세
   ══════════════════════════════════════════════════════════ */

function todaySajuModel(app) {
  const t = app.today || {};
  const h = app.todayHub || {};
  const sd = app.sajuDetail || {};
  const f = app.todayFortune || {};
  const day = (sd.pillars || []).find((x) => x.isDay) || {};
  const sEl = elLab(t.stemElement);
  const bEl = elLab(t.branchElement);
  const myEl = elLab(sd.dayElement);
  const dayBrEl = elLab(day.branchElement);
  const iljin = h.iljinLabel || `${t.stem || ''}${t.branch || ''}일`;
  const god = t.stem && sd.stem ? tenGod(sd.stem, t.stem) : '';
  const br = t.branch && day.branch ? branchRelation(t.branch, day.branch) : (f.branchRel || '무관');
  const brWord = {
    육합: '서로 자연스럽게 끌리는 사이예요', 삼합: '같은 방향으로 힘이 확 모여요', 반합: '반쪽만 같은 방향을 봐요',
    합: '서로 묶이는 사이예요', 충: '정면으로 마주 서 부딪히는 사이예요', 형: '서로 예민해지는 사이예요',
    파: '슬그머니 어긋나기 쉬워요', 해: '속으로 상하기 쉬워요', 무관: '서로 부딪히는 데가 없어 호흡이 편해요',
  };
  const badge = todayBadge(f.relationKey || h.key, br);
  const left = {
    title: '나',
    stem: { ch: sd.stem || '', el: myEl, hanja: sd.stemHanja || stemHanjaOf(sd.stem) },
    branch: { ch: day.branch || '', el: dayBrEl, hanja: day.branchHanja || branchHanjaOf(day.branch) },
  };
  const right = {
    title: '오늘',
    stem: { ch: t.stem || '', el: sEl, hanja: stemHanjaOf(t.stem) },
    branch: { ch: t.branch || '', el: bEl, hanja: branchHanjaOf(t.branch) },
  };
  return {
    iljin, badge, left, right, god, br,
    leads: [
      `오늘 천간 (위 글자·겉기운) ${t.stem}(${sEl})이 내 천간 ${sd.stem}(${myEl})에게 '${f.relationLabel || ''}' 쪽으로 닿아요.`,
      `오늘 지지 (아래 글자·속기운) ${t.branch}(${bEl})은 내 지지 ${day.branch}(${dayBrEl})와 ${brWord[br] || brWord.무관}.`,
    ],
    rows: [
      ['오늘 강해지는 기분', `${godPlain(god)} · ${f.relationLabel || ''}`],
      ['오늘의 결', f.elementLine || ''],
    ].filter((x) => x[1]),
  };
}

/** 5일 추이 — 실제 점수로 그리는 인라인 SVG (점 위 숫자와 겹침 없음) */
function trendSvg(trend) {
  const W = 326;
  const left = 20;
  const right = 306;
  const top = 28;
  const bottom = 56;
  const gapX = (right - left) / (trend.length - 1);
  const scores = trend.map((t) => t.score);
  const hi = Math.max(...scores) + 6;
  const lo = Math.min(...scores) - 6;
  const yOf = (s) => bottom - ((s - lo) / Math.max(1, hi - lo)) * (bottom - top);
  const pts = trend.map((t, i) => ({ ...t, x: left + gapX * i, y: yOf(t.score) }));
  const line = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} ${pts.slice(1).map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')} L ${right} 66 L ${left} 66 Z`;
  const circles = pts.map((p) => {
    if (p.kind === 'today') return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5.5" fill="#0d9488" stroke="#ffffff" stroke-width="2.5"/>`;
    return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="${p.kind === 'past' ? '#94a3b8' : '#0d9488'}"/>`;
  }).join('');
  const nums = pts.map((p) => {
    const fill = p.kind === 'past' ? '#6b7280' : '#0f766e';
    const size = p.kind === 'today' ? 11 : 10;
    const weight = p.kind === 'today' ? 900 : p.kind === 'future' ? 800 : 700;
    return `<text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${fill}">${p.score}</text>`;
  }).join('');
  const days = pts.map((p) => {
    const today = p.kind === 'today';
    return `<text x="${p.x.toFixed(1)}" y="81" text-anchor="middle" font-size="10" font-weight="${today ? 800 : 600}" fill="${today ? '#0f766e' : '#6b7280'}">${es(p.label)}</text>`;
  }).join('');
  const aria = trend.map((t) => `${t.label} ${t.score}점`).join(', ');
  return `<svg class="v17-spark" viewBox="0 0 ${W} 86" width="100%" height="86" role="img" aria-label="최근 5일 점수 추이: ${es(aria)}">
        <defs>
          <linearGradient id="v17spark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0d9488" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#0d9488" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${area}" fill="url(#v17spark)"/>
        <polyline points="${line}" fill="none" stroke="#0d9488" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        ${circles}
        ${nums}
        ${days}
      </svg>`;
}

function metricRow(label, score, color, note, wide = false) {
  return `<div class="v17-metric">
      <div class="v17-m-label${wide ? ' wide' : ''}">${es(label)}</div>
      <div class="v17-m-bar-wrap">
        <div class="v17-m-track"><div class="v17-m-fill" style="width:${Math.max(4, Math.min(100, score))}%;background:${color}"></div></div>
        ${note ? `<div class="v17-m-note">${es(note)}</div>` : ''}
      </div>
      <div class="v17-m-val">${score}</div>
    </div>`;
}

function todayView(app) {
  const h = app.todayHub || {};
  const f = app.todayFortune || {};
  const sd = app.sajuDetail || {};
  const t = app.today || {};
  const now = app.todayDate || new Date();
  const myName = app.state.me?.name || '나';
  const chapters = h.chapters || [];
  const dayItems = (chapters.find((c) => c.key === 'day') || {}).items || [];
  const nightItems = (chapters.find((c) => c.key === 'night') || {}).items || [];
  const timeRows = (dayItems.find((i) => i.key === 'time') || {}).rows || [];
  const nightItem = (k) => nightItems.find((i) => i.key === k) || {};
  const dec = h.summary?.decision || {};
  const iljin = h.iljinLabel || `${t.stem || ''}${t.branch || ''}일`;
  const lucky = f.lucky || {};
  const story = todaySelfStory(app);
  const details = todaySelfDetailDeck(app);
  const pts = f.points || [];
  const saju = todaySajuModel(app);
  const hook = todayHook(app);

  const trend = trendFive(app.me, now);
  const delta = yesterdayDeltaOf(trend);
  const look = lookaheadOf(trend);
  const metrics = metricOf({
    score: h.score,
    key: f.relationKey || h.key,
    branchRel: f.branchRel,
    balance: app.self?.balance,
    godBars: sd.godBars,
    points: pts,
    tip: app.self?.balance?.tip || '',
    god: tenGod(sd.stem || app.me.dayStem, t.stem),
    todayEl: t.stemElement,
    todayBrEl: t.branchElement,
    me: app.me,
  });
  const slots = slotPlan(h, f);
  const presc = prescriptionOf(app.me, f, t);
  const themes = themeFortunes(app);
  const tops = monthTops(app.me, now);

  const topbar = `<header class="v17-top">
    <h1 class="v17-top-t">${es(mdw(now))} · ${es(myName)}님</h1>
    <span class="v17-pill">${es(iljin)}</span>
  </header>`;

  /* 1. 오늘의 종합 진단 — v18.0.0 CD1 다크 히어로 + 16칸 세그먼트 점수 LED 바 */
  const hero = `<section class="v17-card v17-hero cd1-hero cd1-hero-today" data-v17hero data-cd1hero="today">
    <div class="v17-sec-head">
      <div class="v17-sec-title">오늘의 종합 진단</div>
      ${delta ? `<span class="v17-badge ${delta.dir === 'down' ? 'b-down' : delta.dir === 'up' ? 'b-up' : 'b-teal'}">${es(delta.text)}</span>` : ''}
    </div>
    <div class="v17-hero-row">
      <div class="v17-score-big"><span class="v17-score-num" data-count="${h.score}">${h.score}</span><small>점</small></div>
      ${look ? `<span class="v17-badge ${look.dir === 'up' ? 'b-up' : look.dir === 'same' ? 'b-teal' : 'b-mid'}">${es(look.text)}</span>` : ''}
    </div>
    ${ledScoreHtml(h.score, 'today')}
    <div class="v17-verdict">${hl(hook)}</div>
    <div class="v17-verdict-sub">${es(h.summary?.headline || '')}</div>
    <div class="v17-chart-wrap">${trendSvg(trend)}</div>
  </section>`;

  /* v18.5.0 — 오늘 글자 × 내 8글자 해독 보드 · 점수 분해 · 시간대별 기운 4구간 (다크 히어로 바로 아래) */
  const decoderWrap = todayDecoderWrapHtml(app);

  /* 2. 항목별 진단 4개 */
  const metricCard = `<section class="v17-card" data-v17metrics>
    <div class="v17-sec-head">
      <div class="v17-sec-title">항목별 진단</div>
      <div class="v17-sec-meta">어제 대비 기준</div>
    </div>
    ${metrics.map((m) => metricRow(m.label, m.score, m.color, m.note)).join('')}
  </section>`;

  /* 3. 시간대별 공략 3칸 */
  const slotCard = `<section class="v17-card" data-v17slots>
    <div class="v17-sec-head">
      <div class="v17-sec-title">시간대별 공략</div>
      <div class="v17-sec-meta">언제 움직이면 좋을까</div>
    </div>
    <div class="v17-slots">
      ${slots.map((s) => `<div class="v17-slot${s.best ? ' best' : ''}" data-slot="${s.key}">
        <div class="v17-slot-time">${es(s.time)}</div>
        <div class="v17-slot-title">${es(s.title)}</div>
        <div class="v17-slot-desc">${es(s.tip)}</div>
      </div>`).join('')}
    </div>
  </section>`;

  /* 4. 오늘의 생활 처방 3칸 */
  const prescCard = `<section class="v17-card" data-v17presc>
    <div class="v17-sec-head">
      <div class="v17-sec-title">오늘의 생활 처방</div>
      <div class="v17-sec-meta">바로 써먹기</div>
    </div>
    <div class="v17-grid3">
      <div class="v17-chipbox"><div class="v17-chipbox-k">${es(presc.color.label)}</div><div class="v17-chipbox-v"><i class="v17-swatch" style="background:${es(presc.color.hex)}"></i>${es(presc.color.value)}</div></div>
      <div class="v17-chipbox"><div class="v17-chipbox-k">${es(presc.food.label)}</div><div class="v17-chipbox-v">${es(presc.food.value)}</div></div>
      <div class="v17-chipbox"><div class="v17-chipbox-k">${es(presc.numberDir.label)}</div><div class="v17-chipbox-v">${es(presc.numberDir.value)}<br>${es(presc.numberDir.sub)}</div></div>
    </div>
  </section>`;

  /* v17.3.0 — `오늘 피할 것` 경고 바는 걷어냈다 (사용자 지시) */

  /* v17.1.0 ② 오늘의 테마 운세 6종 — 테마마다 다른 각도의 조언과 점수·상태
     v17.2.0 — 카드를 누르면 상세 시트(data-act="v17-theme") · 우측 하단 › 로 누를 수 있다는 힌트 */
  const themeTint = (score) => (score >= 78 ? '#f0fdfa' : score >= 66 ? '#eff6ff' : score >= 56 ? '#fffbeb' : '#fff1f2');
  const themeCard = `<section class="v17-card" data-v171themes data-v172themes>
    <div class="v17-sec-head">
      <div class="v17-sec-title">오늘의 테마 운세</div>
      <div class="v17-sec-meta">6가지 주제로 따로 보기</div>
    </div>
    <div class="v171-themes">
      ${themes.map((x) => `<div class="v171-theme" role="button" tabindex="0" data-act="v17-theme" data-theme="${x.key}" data-state="${x.stateKey}" aria-label="${es(x.label)} ${x.score}점 상세 보기" style="--tc:${x.color};--tbg:${themeTint(x.score)}">
        <div class="v171-theme-top"><span class="v171-theme-label">${x.emoji} ${es(x.label)}</span><span class="v171-theme-score">${x.score}<small>점</small></span></div>
        <span class="v171-theme-state">${es(x.state)}</span>
        <div class="v171-theme-bar"><i style="width:${Math.max(6, x.score)}%"></i></div>
        <div class="v171-theme-advice">${es(x.advice)}</div>
        <span class="v172-go" aria-hidden="true">›</span>
      </div>`).join('')}
    </div>
    <p class="v17-note v17-mt">${es(THEME_BASIS_NOTE)}</p>
    <p class="v17-note v17-mt8">카드를 누르면 왜 그 점수인지, 오늘 해 볼 것까지 자세히 열려요</p>
  </section>`;

  /* v17.1.0 ② 이번 달 좋은 날 · 조심할 날 Top 3 — 날짜를 누르면 그날 풀이 시트 */
  const dayPill = (x, tone) => `<button type="button" class="v171-daypill ${tone}${x.isToday ? ' today' : ''}" data-act="v15-day" data-date="${x.iso}" aria-label="${x.month}월 ${x.day}일 ${es(x.iljin)} ${x.score}점">
      <span class="v171-daypill-d">${x.month}.${x.day}<span>${WEEK[x.dow]}</span></span>
      <b class="v171-daypill-s">${x.score}</b>
      <em class="v171-daypill-l">${x.isToday ? es(MONTH_TOP_LABEL.today) : es(x.iljin)}</em>
    </button>`;
  const top3Card = `<section class="v17-card" data-v171month>
    <div class="v17-sec-head">
      <div class="v17-sec-title">이번 달 좋은 날 · 조심할 날 Top 3</div>
      <div class="v17-sec-meta">${tops.month}월</div>
    </div>
    <div class="v171-top3-k good">${es(MONTH_TOP_LABEL.good)}</div>
    <div class="v171-top3" data-top3="good">${tops.good.map((x) => dayPill(x, 'good')).join('')}</div>
    <div class="v171-top3-k bad">${es(MONTH_TOP_LABEL.bad)}</div>
    <div class="v171-top3" data-top3="bad">${tops.bad.map((x) => dayPill(x, 'bad')).join('')}</div>
    <p class="v17-note v17-mt8">${es(MONTH_TOP_LABEL.hint)}</p>
  </section>`;

  /* ── 아래 상세 — 같은 흰 카드로 이어 붙인다 (숨기는 접이식 없음) ── */

  /* v17.3.0 — 근거 시트 제목을 `사주 풀이`로 바꾸고, 긴 줄글 대신 2×2 기둥 블록 도형으로 보여 준다.
     왼쪽 `나`(천간·지지) ↔ 관계 배지(`끌어당김`·`부딪힘`·`생해줌`·`무난`) ↔ 오른쪽 `오늘`(천간·지지) */
  const storyCard = `<section class="v17-card" data-v17story>
    <div class="v17-sec-head">
      <div class="v17-sec-title">오늘 내 하루 전체 이야기</div>
      <div class="v17-sec-meta">${es(h.dateLabel || '')}</div>
    </div>
    <p class="v17-p">${es(story)}</p>
    <div class="v17-amulet">“${es(h.amulet || '')}” — ${es(h.summary?.move || '')} · 결정은 ${es(h.golden || '')}에.</div>
  </section>`;

  const sajuCard = `<section class="v17-card" data-v173saju>
    <div class="v17-sec-head">
      <div class="v17-sec-title">사주 풀이</div>
      <div class="v17-sec-meta">${es(saju.iljin)} · ${es(saju.badge.label)}</div>
    </div>
    <p class="v173-hint" data-v173hint>${es(PILLAR_HINT)}</p>
    ${pillarDiagram(saju.left, saju.right, saju.badge, '나와 오늘의 천간·지지 기둥 비교')}
    <p class="v17-p v17-p-sm v17-mt">${es(saju.leads[0])} ${es(saju.leads[1])}</p>
    <div class="v17-rows v17-mt">${saju.rows.map(([k, val]) => row(k, val)).join('')}${row('행운의 자리', [lucky.direction, lucky.place].filter(Boolean).join(' · '))}${row('오늘 결정', `${decMark(dec.code)} ${dec.label}${dec.why ? ` — ${dec.why}` : ''}`)}</div>
  </section>`;

  const nightCard = `<section class="v17-card" data-v17night>
    <div class="v17-sec-head"><div class="v17-sec-title">잠들기 전</div></div>
    <div class="v17-rows">
      ${row('비울 것 하나', nightItem('empty').body)}
      ${row('잠들기 전 한 생각', nightItem('night').body)}
      ${row('은근히 들어오는 기회', nightItem('chance').body)}
    </div>
  </section>`;

  /* v17.1.0 — v15 에서 남아 겹치던 `하루 4장면`(장면 4줄)은 걷어내고 `속사정 6가지`만 남긴다 */
  const tipsCard = `<section class="v17-card" data-v17tips>
    <div class="v17-sec-head"><div class="v17-sec-title">내 사주 속사정 6가지</div><div class="v17-sec-meta">오늘 하루가 그렇게 된 이유</div></div>
    <div class="v17-taprows">${details.map((s) => `<div class="v17-taprow"><b>${es(s.title)}</b><span>${es(s.teaser)}</span></div>`).join('')}</div>
  </section>`;

  const basisLine = `<p class="v17-note v17-center">계산 기준 · ${es(calcBasis(app.state.me || {}))}</p>`;

  return `${topbar}
    ${hero}
    ${decoderWrap}
    ${themeCard}
    ${metricCard}
    ${slotCard}
    ${prescCard}
    ${top3Card}
    ${storyCard}
    ${sajuCard}
    ${nightCard}
    ${tipsCard}
    ${ctaRow('today')}
    ${basisLine}
    ${footnote}
    ${seoLinks()}`;
}

/* ══════════════════════════════════════════════════════════
   나 탭 — 정체성 카드 · 5가지 기운 밸런스(레이더) · 신살 · 강점/주의
   ══════════════════════════════════════════════════════════ */

/** 실제 개수(십성 5갈래)로 그리는 오각 레이더 — viewBox 여백으로 한글 라벨이 잘리지 않는다 */
function radarSvg(axes) {
  const cx = 80;
  const cy = 80;
  const R = 56;
  const point = (i, r) => {
    const ang = ((-90 + i * 72) * Math.PI) / 180;
    return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r];
  };
  const poly = (r) => axes.map((_, i) => point(i, r).map((n) => n.toFixed(1)).join(',')).join(' ');
  const dataPts = axes.map((a, i) => point(i, R * a.frac).map((n) => n.toFixed(1)).join(',')).join(' ');
  const spokes = axes.map((_, i) => {
    const [x, y] = point(i, R);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/>`;
  }).join('');
  const dots = axes.map((a, i) => {
    if (a.n <= 0) return '';
    const [x, y] = point(i, R * a.frac);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#0d9488"/>`;
  }).join('');
  const anchors = ['middle', 'start', 'middle', 'middle', 'end'];
  const labels = axes.map((a, i) => {
    const [x, y] = point(i, R + 15);
    return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchors[i]}" font-size="11" font-weight="${a.n > 0 ? 800 : 600}" fill="${a.n > 0 ? '#111827' : '#6b7280'}">${es(a.label)}</text>`;
  }).join('');
  return `<svg class="v17-radar-svg" viewBox="-38 -6 236 172" role="img" aria-label="5가지 기운 밸런스: ${es(axes.map((a) => `${a.label} ${a.n}`).join(', '))}">
        <polygon points="${poly(R)}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <polygon points="${poly(R * 0.55)}" fill="none" stroke="#e2e8f0" stroke-width="1"/>
        ${spokes}
        <polygon points="${dataPts}" fill="rgba(13,148,136,0.22)" stroke="#0d9488" stroke-width="2.2" stroke-linejoin="round"/>
        ${dots}
        ${labels}
      </svg>`;
}

/* ── v17.4.0 — '나' 탭 시각화 헬퍼 ───────────────────────────
   · 타고난 성향: 100% 누적 비중 바(.v174-seg-bar) + 2×2 강조 카드(.v174-seg-grid)
   · 다섯 기운 분포: SVG 도넛 + 범례·상태 배지(넘침/적당/비어 있음) + 미니 요약 2칸
   · 10년 큰 운: 현재 대운 강조 카드 + 곡선 타임라인 SVG + `지금 여기` 핀
   · 사주 풀이: 4기둥(때·날·달·해) 매트릭스 + 지지 관계 아크 SVG·칩 + 내 힘 강도 게이지
   모든 값·비중·글이 엔진(sajuDetail) 계산값으로만 동적 렌더링된다. */
const V174_GROUP_COLOR = { 비겁: '#e11d48', 식상: '#0d9488', 재성: '#f59e0b', 관성: '#8b5cf6', 인성: '#3b82f6' };
const V174_EL_COLOR = { 목: '#10b981', 화: '#f43f5e', 토: '#f59e0b', 금: '#64748b', 수: '#3b82f6' };
const V174_STRENGTH_TAG = { strong: '강한 편', weak: '유연한 편', neutral: '균형 잡힌 편' };
const V174_PILLAR_NAME = { hour: '때 기둥', day: '날 기둥', month: '달 기둥', year: '해 기둥' };
const V174_STAGE_SCORE = { 건록: 1, 제왕: 1, 장생: 0.85, 관대: 0.8, 사: 0.6, 쇠: 0.55, 병: 0.45, 묘: 0.4, 절: 0.3, 태: 0.4, 양: 0.5, 목욕: 0.35 };
const V174_KI_MAP = { 비견: '비겁', 겁재: '비겁', 식신: '식상', 상관: '식상', 편재: '재성', 정재: '재성', 편관: '관성', 정관: '관성', 편인: '인성', 정인: '인성' };

/* ── v17.4.1 — SVG 도넛 호 지오메트리 ─────────────────────────
   세그먼트를 dash가 아니라 실제 호(path A)로 그린다. 경계 각도는 누적 비중(정수)에서 바로 계산해
   이웃 세그먼트가 같은 점 문자열을 공유하므로 12시 닫힘 경계까지 틈·덧칠이 생기지 않는다. */
export const V174_DONUT_R = 46;
export const V174_DONUT_CX = 66;
/** 도넛 위의 각도(12시=0°, 시계 방향) → 좌표 */
export function donutPointAt(pct) {
  const p = (((pct % 100) + 100) % 100) / 100;
  const a = p * Math.PI * 2 - Math.PI / 2;
  return { x: V174_DONUT_CX + V174_DONUT_R * Math.cos(a), y: V174_DONUT_CX + V174_DONUT_R * Math.sin(a) };
}
/** startPct에서 시계 방향으로 pct만큼 도는 호 path d — pct 100이면 두 번의 반원으로 닫힌 고리 */
export function donutArcD(startPct, pct) {
  const R = V174_DONUT_R;
  const fmt = (p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
  if (pct >= 100) {
    const top = donutPointAt(startPct);
    const bot = donutPointAt(startPct + 50);
    return `M ${fmt(top)} A ${R} ${R} 0 1 1 ${fmt(bot)} A ${R} ${R} 0 1 1 ${fmt(top)}`;
  }
  const p1 = donutPointAt(startPct);
  const p2 = donutPointAt(startPct + pct);
  const large = pct * 3.6 > 180 ? 1 : 0;
  return `M ${fmt(p1)} A ${R} ${R} 0 ${large} 1 ${fmt(p2)}`;
}

/** 개수 배열 → 합계 100인 정수 비중(최대잔여법). 0인 항목은 0%로 남긴다 */
export function pct100Of(counts) {
  const list = counts.map((n) => Math.max(0, Number(n) || 0));
  const total = list.reduce((a, b) => a + b, 0);
  if (total <= 0) return list.map(() => 0);
  const raw = list.map((n) => (n / total) * 100);
  const out = raw.map((x) => Math.floor(x));
  let left = 100 - out.reduce((a, b) => a + b, 0);
  const order = raw.map((x, i) => ({ i, r: x - out[i] })).sort((a, b) => b.r - a.r || a.i - b.i);
  for (let k = 0; k < order.length && left > 0; k += 1) {
    if (list[order[k].i] > 0) { out[order[k].i] += 1; left -= 1; }
  }
  return out;
}

/* ── v18.0.0 — CD1 「벤토 × 키네틱」 공통 조각 ──────────────────
   · 16칸 세그먼트 LED 바: 기운 비중(오행 5색 매핑) / 오늘 점수 / 케미 점수 (전부 네온 라임)
   · 모든 값은 엔진 계산값(개수·점수)에서만 나온다 — 고정 더미 0 */
export const CD1_LED_N = 16;
const CD1_EL_DARK = { 목: '#BFFF00', 화: '#F43F5E', 토: '#FBBF24', 금: '#CBD5E1', 수: '#38BDF8' };

/** 개수 배열 → 합 n인 정수 칸(최대잔여법). 0인 항목은 0칸 */
export function ledAlloc(counts, n = CD1_LED_N) {
  const list = (counts || []).map((x) => Math.max(0, Number(x) || 0));
  const total = list.reduce((a, b) => a + b, 0);
  if (total <= 0) return list.map(() => 0);
  const raw = list.map((v) => (v / total) * n);
  const out = raw.map((x) => Math.floor(x));
  let left = n - out.reduce((a, b) => a + b, 0);
  const order = raw.map((x, i) => ({ i, r: x - out[i] })).sort((a, b) => b.r - a.r || a.i - b.i);
  for (let k = 0; k < order.length && left > 0; k += 1) {
    if (list[order[k].i] > 0) { out[order[k].i] += 1; left -= 1; }
  }
  return out;
}

/** 점수(0~100) → 켜지는 LED 칸 수(0~16) */
export function ledScoreOn(score) {
  const s = Math.max(0, Math.min(100, Number(score) || 0));
  return Math.round((s / 100) * CD1_LED_N);
}

/** 기운 비중 LED 바 — 오행 5색 매핑 · 항상 16칸 · 개수 많은 기운부터 왼쪽에 */
function ledElementsHtml(bars) {
  const src = bars || [];
  const counts = src.map((b) => Math.max(0, Number(b.n) || 0));
  const segs = ledAlloc(counts);
  const order = src.map((b, i) => ({ b, i, n: counts[i] })).sort((x, y) => y.n - x.n || x.i - y.i);
  const cells = [];
  order.forEach(({ b, i }) => {
    for (let k = 0; k < segs[i]; k += 1) cells.push(`<i class="cd1-led-c" data-el="${es(b.e)}" style="background:${CD1_EL_DARK[b.e] || '#CBD5E1'}"></i>`);
  });
  while (cells.length < CD1_LED_N) cells.push('<i class="cd1-led-c" data-el=""></i>');
  const aria = order.map(({ b, i }) => `${b.label} ${segs[i]}칸`).join(', ');
  return `<div class="cd1-led" data-cd1led="elements" data-count="${CD1_LED_N}" role="img" aria-label="기운 비중 16칸 막대: ${es(aria)}">${cells.slice(0, CD1_LED_N).join('')}</div>`;
}

/** 점수 LED 바 — 켜진 칸은 네온 라임 · 항상 16칸 */
function ledScoreHtml(score, kind) {
  const on = ledScoreOn(score);
  let cells = '';
  for (let k = 0; k < CD1_LED_N; k += 1) cells += `<i class="cd1-led-c${k < on ? ' on' : ''}" data-on="${k < on ? 1 : 0}"></i>`;
  const word = kind === 'chemi' ? '오늘 케미' : '오늘 점수';
  return `<div class="cd1-led" data-cd1led="${es(kind)}" data-count="${CD1_LED_N}" data-on="${on}" role="img" aria-label="${es(word)} ${on}/16칸">${cells}</div>`;
}

/** 다크 히어로 위 오행 범례 — 개수 많은 순 상위 3개 (비중은 합 100 정수) */
function cd1ElLegend(bars) {
  const src = bars || [];
  const pcts = pct100Of(src.map((b) => Math.max(0, Number(b.n) || 0)));
  return src.map((b, i) => ({ ...b, pct: pcts[i] }))
    .filter((b) => b.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, 3)
    .map((b) => `<span class="cd1-elleg" data-el="${es(b.e)}"><i style="background:${CD1_EL_DARK[b.e] || '#CBD5E1'}"></i>${es(b.label)} ${b.pct}%</span>`).join('');
}

/** 내 힘 강도 수치 요약(강한 편/유연한 편/균형 잡힌 편 · 점수) */
function cd1StrengthOf(sd) {
  const s = sd?.strength || {};
  const raw = s.score != null && Number.isFinite(Number(s.score)) ? Number(s.score) : Number(s.innerPct);
  const score = Math.max(0, Math.min(100, Math.round(Number.isFinite(raw) ? raw : 50)));
  return { key: s.key || '', score, tag: V174_STRENGTH_TAG[s.key] || '균형 잡힌 편' };
}

/** '나' 탭 최상단 다크 히어로 — 날 기둥·캐릭터 한 줄 + 16칸 기운 LED 바 + 내 힘 강도 */
function meHeroHtml(app) {
  const sd = app.sajuDetail || {};
  const r = app.self || {};
  const st = app.state.me || {};
  const day = (sd.pillars || []).find((p) => p.isDay) || {};
  const bars = sd.bars || [];
  const str = cd1StrengthOf(sd);
  const dayText = `${day.stem || ''}${day.branch || ''}`;
  return `<section class="cd1-hero cd1-hero-me" data-cd1hero="me">
    <div class="cd1-hero-label">${es(dayText)} · ${es(st.name || '나')} 님</div>
    <h2 class="cd1-hero-h">${es(r.character?.tag || '')}</h2>
    ${sd.dayPoint ? `<p class="cd1-hero-sub">${es(sd.dayPoint)}</p>` : ''}
    ${ledElementsHtml(bars)}
    <div class="cd1-hero-meta">
      <span class="cd1-hero-legend">${cd1ElLegend(bars)}</span>
      <span class="cd1-hero-strength" data-cd1strength="${es(str.key)}">내 힘 강도 <b>${es(str.tag)} ${str.score}</b></span>
    </div>
  </section>`;
}

/** '케미' 탭 최상단 다크 히어로 — 오늘 케미 점수(%) + 16칸 LED + 한 줄 */
function chemiHeroHtml(active) {
  const { person, pair, v, rank, score } = active;
  const daily = v?.daily || {};
  const rel = relationOf(person);
  const line = daily.head || pair?.todayBand?.line || '';
  return `<section class="cd1-hero cd1-hero-chemi" data-cd1hero="chemi">
    <div class="cd1-hero-label">오늘 ${es(person.name)} 님과 ${es(rel)}</div>
    <div class="cd1-hero-score"><span class="cd1-score-num" data-cd1score="${score}">${score}</span><small>%</small></div>
    ${ledScoreHtml(score, 'chemi')}
    <p class="cd1-hero-line">${es(line)}</p>
    <div class="cd1-hero-meta">
      <span class="cd1-hero-legend">기본 궁합 ${pair.score}점 · 오늘 ${rank}위</span>
      <span class="cd1-hero-strength">${es(pair?.todayBand?.label || '')}</span>
    </div>
  </section>`;
}

/** 1) 타고난 성향과 특징 — 100% 누적 비중 바 + 2×2 강조 카드 */
function traitsCardHtml(sd) {
  const src = sd.godBars || [];
  const counts = src.map((b) => Math.max(0, Number(b.n) || 0));
  const pcts = pct100Of(counts);
  const total = counts.reduce((a, b) => a + b, 0);
  const items = src.map((b, i) => ({
    group: b.group || '', label: b.label || b.group || '', n: counts[i], pct: pcts[i],
    color: V174_GROUP_COLOR[b.group] || '#0d9488',
  }));
  const maxN = Math.max(0, ...counts);
  const top = total > 0 && maxN > 0 ? items.find((x) => x.n === maxN) : null;
  const segs = items.filter((x) => x.n > 0 && x.pct > 0)
    .map((x) => `<div class="v174-seg" data-group="${es(x.group)}" data-pct="${x.pct}" style="flex:${x.pct};background:${x.color}">${x.pct}%</div>`).join('');
  const cards = items.map((x) => `<div class="v174-seg-item${x.n === maxN && maxN > 0 ? ' top' : ''}" data-group="${es(x.group)}" data-pct="${x.pct}">
      <div class="v174-seg-l"><i class="v174-dot" style="background:${x.color}"></i>${es(x.label)} (${es(x.group)})</div>
      <div class="v174-seg-r">${x.n}<small>${x.pct}%</small></div>
    </div>`).join('');
  const meta = top ? `${top.label} ${top.pct}% · 최다` : '균형';
  const aria = items.map((x) => `${x.label} ${x.pct}%`).join(', ');
  const zero = items.some((x) => x.n === 0);
  return `<section class="v17-card" data-v17traits data-v174traits>
    <div class="v17-sec-head"><div class="v17-sec-title">타고난 성향과 특징</div><div class="v17-sec-meta" data-v174top>${es(meta)}</div></div>
    <div class="v174-seg-bar" data-v174segbar role="img" aria-label="타고난 성향 비중: ${es(aria)}">${segs}</div>
    <div class="v174-seg-grid">${cards}</div>
    ${zero ? '<p class="v17-note v17-mt8">개수가 0인 갈래는 비중 막대에서 빠져요</p>' : ''}
  </section>`;
}

/** 2) 다섯 기운 분포 — SVG 도넛 + 범례·상태 배지 + 미니 요약 2칸 */
function elementsCardHtml(sd) {
  const src = sd.bars || [];
  const counts = src.map((b) => Math.max(0, Number(b.n) || 0));
  const pcts = pct100Of(counts);
  const total = counts.reduce((a, b) => a + b, 0);
  const maxN = Math.max(0, ...counts);
  const minN = Math.min(...(counts.length ? counts : [0]));
  const over = sd.overflowing || [];
  const topIdx = total > 0 && maxN > 0 ? counts.indexOf(maxN) : -1;
  const top = topIdx >= 0 ? { e: src[topIdx].e, label: src[topIdx].label, n: counts[topIdx], pct: pcts[topIdx], color: V174_EL_COLOR[src[topIdx].e] || '#64748b' } : null;
  const R = V174_DONUT_R;
  let acc = 0;
  const segs = src.map((b, i) => {
    if (!counts[i] || pcts[i] <= 0) return '';
    const d = donutArcD(acc, pcts[i]);
    acc += pcts[i];
    return `<path class="v174-donut-seg" data-el="${es(b.e)}" data-pct="${pcts[i]}" d="${d}" fill="none" stroke="${V174_EL_COLOR[b.e] || '#94a3b8'}" stroke-width="18" stroke-linecap="butt"/>`;
  }).join('');
  const centerText = top ? `${top.label} ${top.pct}%` : '—';
  const centerSize = centerText.length >= 7 ? 13 : centerText.length >= 6 ? 14 : 17;
  const rows = src.map((b, i) => {
    const miss = counts[i] === 0;
    const isOver = over.includes(b.e) && counts[i] > 0;
    const tag = miss ? ['t-miss', '비어 있음', 'miss'] : isOver ? ['t-over', '넘침', 'over'] : ['t-ok', '적당', 'ok'];
    return `<div class="v174-el-row" data-el="${es(b.e)}" data-n="${counts[i]}">
        <span class="v174-el-row-l"><i class="v174-dot" style="background:${V174_EL_COLOR[b.e] || '#94a3b8'}"></i>${es(b.label)} (${es(b.e)}) · ${counts[i]}</span>
        <span class="v174-el-tag ${tag[0]}" data-tag="${tag[2]}">${tag[1]}</span>
      </div>`;
  }).join('');
  const overLabels = src.filter((b, i) => over.includes(b.e) && counts[i] > 0).map((b) => b.label);
  const zeros = src.filter((b, i) => counts[i] === 0).map((b) => b.label);
  const underLabels = zeros.length ? zeros : (maxN > minN ? src.filter((b, i) => counts[i] === minN).map((b) => b.label) : []);
  const metaParts = [];
  if (overLabels.length) metaParts.push(`${overLabels.join('/')} 과다`);
  if (underLabels.length) metaParts.push(`${underLabels.join('/')} 부족`);
  const meta = metaParts.length ? metaParts.join(' · ') : '고르게 퍼짐';
  const fitBits = String(sd.geukguk?.fit || '').split(' · ').filter(Boolean);
  const aria = src.map((b, i) => `${b.label} ${pcts[i]}%`).join(', ');
  return `<section class="v17-card cd1-elcard" data-v17elements data-v174elements>
    <div class="v17-sec-head"><div class="v17-sec-title">다섯 기운 분포</div><div class="v17-sec-meta" data-v174elmeta>${es(meta)}</div></div>
    <div class="v174-el-wrap">
      <svg class="v174-donut" data-v174donut data-top-el="${top ? es(top.e) : ''}" data-top-pct="${top ? top.pct : 0}" width="132" height="132" viewBox="0 0 132 132" role="img" aria-label="다섯 기운 분포: ${es(aria)}">
        <circle cx="66" cy="66" r="${R}" fill="none" stroke="#e2e8f0" stroke-width="18"/>
        ${segs}
        <text x="66" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">가장 센 기운</text>
        <text class="v174-donut-v" x="66" y="84" text-anchor="middle" font-size="${centerSize}" font-weight="900" fill="${top ? top.color : '#64748b'}">${es(centerText)}</text>
      </svg>
      <div class="v174-el-summary">
        <div class="v174-mini"><b>채울 기운</b><span>${es(sd.yongsin?.label || '')}</span></div>
        <div class="v174-mini"><b>잘 맞는 방향</b><span>${es(fitBits[0] || sd.geukguk?.plain || '')}</span></div>
      </div>
    </div>
    <div class="v174-el-legend">${rows}</div>
  </section>`;
}

/** 대운 한 칸의 기운 가중치(0~1) — 신강/신약 방향의 십성 + 용신 오행 + 12운성으로 일관되게 계산 */
function daeunWeightOf(item, sd) {
  const yongEl = sd.yongsin?.element || '';
  const sk = sd.strength?.key || 'neutral';
  const favorSide = sk === 'weak' ? ['비겁', '인성'] : sk === 'strong' ? ['식상', '재성', '관성'] : null;
  const godScore = (god) => {
    const g = TEN_GOD_GROUP[god] || V174_KI_MAP[god] || '';
    if (!favorSide || !g) return 0.5;
    return favorSide.includes(g) ? 1 : 0;
  };
  const elAff = (el) => {
    if (!el || !yongEl) return 0.5;
    if (el === yongEl) return 1;
    if (GENERATES[el] === yongEl || GENERATES[yongEl] === el) return 0.5;
    return 0;
  };
  const stemEl = STEM_ELEMENT[STEMS.indexOf(item.stem)] || '';
  const branchEl = BRANCH_ELEMENT[BRANCHES.indexOf(item.branch)] || '';
  const fav = (godScore(item.stemGod) + godScore(item.branchGod)) / 2;
  const el = (elAff(stemEl) + elAff(branchEl)) / 2;
  const stage = Number.isFinite(V174_STAGE_SCORE[item.stage]) ? V174_STAGE_SCORE[item.stage] : 0.5;
  const w = 0.5 + 0.22 * (fav - 0.5) * 2 + 0.16 * (el - 0.5) * 2 + 0.12 * (stage - 0.5) * 2;
  return Math.max(0.08, Math.min(0.92, w));
}

/** 점들을 부드러운 3차 베지어 곡선으로 (Catmull-Rom) */
function smoothCurvePath(pts) {
  if (!pts || pts.length < 2) return '';
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

/** 3) 10년 큰 운 — 현재 대운 강조 카드 + 곡선 타임라인 SVG + `지금 여기` 핀 */
function daeunCardHtml(sd) {
  const cur = sd.daeun?.current || null;
  const list = sd.daeun?.list || [];
  const year = sd.year || {};
  const mon = sd.month || {};
  const monPillar = Array.isArray(mon.pillar) ? mon.pillar.join('') : (mon.pillar || '');
  const meta = cur ? `지금 ${cur.startAge}~${cur.endAge}세` : '';
  const nowBox = cur
    ? (() => {
      const hanja = `${stemHanjaOf(cur.stem)}${branchHanjaOf(cur.branch)}`;
      return `<div class="v174-now" data-v174now>
        <b>현재 대운 · ${cur.startAge}~${cur.endAge}세</b>
        <div class="v174-now-t">${es(cur.ganzhi || '')}${hanja ? `(${es(hanja)})` : ''} · ${es(godPlain(cur.stemGod))}</div>
        <p>${es(cur.tip || sd.strength?.desc || '')}</p>
      </div>`;
    })()
    : `<p class="v17-note">출생시간을 넣으면 10년 큰 운이 열려요</p><button type="button" class="v17-more" data-act="edit-me-time">출생시간 넣기 ›</button>`;

  let items = list.slice(0, 8);
  if (cur) {
    const ci = list.findIndex((x) => x.startAge === cur.startAge);
    if (ci >= 8) items = list.slice(Math.max(0, ci - 3), ci + 5);
  }
  let timeline = '';
  if (items.length >= 2) {
    const W = 330;
    const TOP = 26;
    const BASE = 70;
    const H = 88;
    const n = items.length;
    /* 엔진 가중치(0~1)를 보인 구간 안에서 0.18~0.90으로 펼쳐 곡선의 상·승·하가 눈에 보이게 */
    const rawW = items.map((it) => daeunWeightOf(it, sd));
    const loW = Math.min(...rawW);
    const hiW = Math.max(...rawW);
    const spread = (w) => (hiW - loW < 0.02 ? 0.55 : 0.18 + ((w - loW) / (hiW - loW)) * 0.72);
    const pts = items.map((it, i) => {
      const w = spread(rawW[i]);
      const x = ((i + 0.5) * W) / n;
      const y = Math.max(22, Math.min(BASE, BASE - w * (BASE - TOP)));
      return { ...it, w, x, y, cur: Boolean(cur && it.startAge === cur.startAge), past: Boolean(cur && it.startAge < cur.startAge) };
    });
    const line = smoothCurvePath(pts);
    const area = `${line} L ${pts[n - 1].x.toFixed(1)} ${BASE} L ${pts[0].x.toFixed(1)} ${BASE} Z`;
    const dots = pts.map((p) => {
      if (p.cur) return `<circle class="v174-tl-dot on" data-age="${p.startAge}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="7" fill="#0d9488" stroke="#ffffff" stroke-width="2.5"/>`;
      return `<circle class="v174-tl-dot" data-age="${p.startAge}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="${p.past ? '#94a3b8' : '#cbd5e1'}"/>`;
    }).join('');
    const curPt = pts.find((p) => p.cur);
    const pin = curPt
      ? (() => {
        const px = Math.max(2, Math.min(W - 46, curPt.x - 22));
        return `<g data-v174pin data-age="${curPt.startAge}">
          <rect x="${px.toFixed(1)}" y="1" width="44" height="14" rx="7" fill="#0f766e"/>
          <text x="${(px + 22).toFixed(1)}" y="11" text-anchor="middle" font-size="8.5" font-weight="800" fill="#ffffff">지금 여기</text>
        </g>`;
      })()
      : '';
    const ageRow = `<div class="v174-age-row">${pts.map((p) => `<div class="v174-age-c${p.cur ? ' on' : ''}" data-age="${p.startAge}"><div class="a">${p.startAge}~${p.endAge}</div><div class="g">${es(p.ganzhi || '')}</div></div>`).join('')}</div>`;
    const aria = pts.map((p) => `${p.startAge}~${p.endAge} ${p.ganzhi}${p.cur ? ' (지금)' : ''}`).join(', ');
    timeline = `<div class="v174-tl" data-v174timeline>
        <svg class="v174-tl-svg" viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="10년 큰 운 흐름: ${es(aria)}">
          <defs>
            <linearGradient id="v174daeungrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0d9488" stop-opacity="0.26"/>
              <stop offset="100%" stop-color="#0d9488" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          <line x1="10" y1="${BASE}" x2="${W - 10}" y2="${BASE}" stroke="#e2e8f0" stroke-width="1.2"/>
          <path class="v174-tl-area" d="${area}" fill="url(#v174daeungrad)"/>
          <path class="v174-tl-line" data-v174curve d="${line}" fill="none" stroke="#0d9488" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          ${dots}
          ${pin}
        </svg>
        ${ageRow}
      </div>`;
  }

  return `<section class="v17-card" data-v17daeun data-v174daeun>
    <div class="v17-sec-head"><div class="v17-sec-title">10년 큰 운</div><div class="v17-sec-meta">${es(meta)}</div></div>
    ${nowBox}
    ${timeline}
    <div class="v17-rows v17-mt">
      ${row(`올해 운세 · ${year.label || ''}`, clip(year.head || year.body || '', 90))}
      ${row('이달', `${monPillar} · ${godPlain(mon.stemGod) || ''}`)}
    </div>
  </section>`;
}

/* ── v18.1.0 — B안 「노드 연결 보드」 (사용자 최종 선택: reports/chemi-talk-saju-puri-mockups/B_node_board.png)
   · 헤더: `사주 풀이` + 블랙/네온 라임 필(일간·별칭, 엔진 값)
   · 4기둥 스트립: 위 천간(겉기운) / 아래 지지(속기운) · 오행 도트 2개 · `날 · 나` 기둥만 네온 라임
   · 노드 연결 보드: 지지(속기운) 관계마다 1행 — 합=mp-ok 실선 · 충=mp-warn 점선 · 형·해·파=mp-mid 점선
   · 다크 미니 링 `내 힘 강도`: conic-gradient 링 + 점수 + 동적 라벨 + 핵심 한 줄
   · 핵심 요약 칩(기운 강함·비어 있음·잘 맞는 방향) + 계산 기준 각주
   모든 값은 사주 엔진(sajuDetail) 계산값으로만 동적 렌더링된다. */
const V181_EL_DOT = { 목: '#65A30D', 화: '#F43F5E', 토: '#F59E0B', 금: '#64748B', 수: '#3B82F6' };
const V181_EL_DOT_CLASS = { 목: 'wood', 화: 'fire', 토: 'earth', 금: 'metal', 수: 'water' };
/* ── v18.3.0 — 1안 · 밝은 벤토 해독기 (reports/chemi-talk-myeongri-decoder-mockups/1_decoder_light.png)
   · 헤더: `사주 풀이 · 한눈에 해독` + 부제 `한자 8글자를 자연 이미지와 일상 말로 풀었어요` + 일주 필(정유)
   · ① 내 8글자 = 인생 시간표 4칸: 때·말년 / ★ 날·나(네온 라임) / 달·일 / 해·배경 × 천간(겉모습) · 지지(속마음)
     · 칸마다 오행 색 소프트 카드 · 자연 이미지 · 한글+한자 · 일상 말(2~5글자, 날 글자는 `나·촛불`)
   · ② 오행 순환(다크 카드): SVG 다섯 기운 순환 링(엔진 개수 · 가장 많은 기운 글로우 · 0은 점선 · 가장 강한 생 연결 라임 아크)
     + 라임 필 + 동적 제목 한 줄 + 비어 있는 기운 한 줄 풀이
   · ③ 내 사주 속 핵심 관계(한자 번역): 관계마다 合/沖/刑/害/破 배지 + `사(🐍) + 유(💎) = 자석처럼 붙음` + 기둥 태그 + 1~2문장 풀이
   · ④ 신강(身强)·신약(身弱)·중화(中和) = 내 배터리 잔량: 주도형/유연형/균형형 점수 필 + 2칸 비율 막대
   모든 값은 sajuDetail 엔진 계산값만 쓴다 (하드코딩 0). */
const V183_COLS = [
  { key: 'hour', head: '때·말년' },
  { key: 'day', head: '★ 날·나', me: true },
  { key: 'month', head: '달·일' },
  { key: 'year', head: '해·배경' },
];
const V183_EL_CLASS = { 목: 'wood', 화: 'fire', 토: 'earth', 금: 'metal', 수: 'water' };
const V183_RING = {
  목: { fill: '#064E3B', stroke: '#34D399', name: '#FFFFFF', cnt: '#6EE7B7' },
  화: { fill: '#881337', stroke: '#FF4D6D', name: '#FFFFFF', cnt: '#FDA4AF' },
  토: { fill: '#78350F', stroke: '#F59E0B', name: '#FFFFFF', cnt: '#FCD34D' },
  금: { fill: '#334155', stroke: '#CBD5E1', name: '#FFFFFF', cnt: '#E2E8F0' },
  수: { fill: '#0C4A6E', stroke: '#38BDF8', name: '#FFFFFF', cnt: '#7DD3FC' },
};

/** ① 8글자 해독 매트릭스 한 칸 — 오행 색 카드 · 자연 이미지 · 한글+한자 · 일상 말
 *  v18.4.0 — 8칸 모두 탭 가능: 바깥을 <button data-act="v184-cell">로 감싸 명리 해독 시트를 연다 (안쪽 v183-cell 모양 그대로) */
function v183CellHtml(kind, col, p) {
  const isMe = col.me ? ' me' : '';
  const kindName = kind === 'stem' ? '천간' : '지지';
  const plabel = PILLAR_LABEL[col.key] || col.head || '';
  if (!p) {
    return `<button type="button" class="v184-cell${isMe}" data-act="v184-cell" data-key="${col.key}" data-kind="${kind}" aria-label="${es(plabel)} ${kindName} 시간 모름 안내 보기">
      <div class="v183-cell is-empty${isMe}" data-v183cell="${col.key}-${kind}">
        <span class="v183-ico" aria-hidden="true">❔</span><span class="v183-ch">?</span><span class="v183-mean">시간 모름</span>
      </div>
    </button>`;
  }
  const isStem = kind === 'stem';
  const glyph = isStem ? p.stem : p.branch;
  const el = isStem ? p.stemElement : p.branchElement;
  const dec = isStem ? stemDecode(glyph, Boolean(col.me)) : branchDecode(glyph);
  const hanja = (isStem ? p.stemHanja : p.branchHanja) || dec.hanja;
  return `<button type="button" class="v184-cell${isMe}" data-act="v184-cell" data-key="${col.key}" data-kind="${kind}" aria-label="${es(plabel)} ${kindName} ${es(glyph)} 명리 해독 보기">
      <div class="v183-cell c-${V183_EL_CLASS[el] || 'earth'}${isMe}" data-v183cell="${col.key}-${kind}" data-el="${es(el)}" data-glyph="${es(glyph)}" data-ico="${es(dec.icon)}">
        <span class="v183-ico" aria-hidden="true">${es(dec.icon)}</span>
        <span class="v183-ch">${es(glyph)}${hanja ? `<small>${es(hanja)}</small>` : ''}</span>
        <span class="v183-mean">${es(dec.mean)}</span>
      </div>
    </button>`;
}

/** ② 오행 순환 SVG 링 — 다섯 기운 노드(개수) · 가장 많은 기운 글로우 · 0은 점선 · 가장 강한 생(키움) 연결 라임 아크 */
function v183RingSvg(cyc) {
  const cx = 58;
  const cy = 56;
  const R = 35;
  const pt = (deg, r = R) => {
    const rad = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  };
  let arcs = '';
  if (cyc.link) {
    const i = Math.max(0, EL_ORDER.indexOf(cyc.link.from));
    /* 노드 중심에서 중심까지 그어 두면, 노드 바깥으로 드러나는 호가 가장 길다 */
    const a1 = -90 + 72 * i;
    const a2 = -90 + 72 * (i + 1);
    const [x1, y1] = pt(a1);
    const [x2, y2] = pt(a2);
    const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    arcs = `<path class="v183-arc-glow" d="${d}" fill="none" stroke="#BFFF00" stroke-opacity=".26" stroke-width="6.5" stroke-linecap="round"/>`
      + `<path class="v183-arc" data-v183link="${cyc.link.from}>${cyc.link.to}" d="${d}" fill="none" stroke="#BFFF00" stroke-width="2.5" stroke-linecap="round"/>`;
  }
  const nodes = EL_ORDER.map((e, i) => {
    const [x, y] = pt(-90 + 72 * i);
    const c = V183_RING[e];
    const n = cyc.counts[e];
    const zero = n === 0;
    const dom = cyc.dominant.includes(e);
    const r = dom ? 15 : zero ? 11 : 12.5;
    const halo = dom ? `<circle class="v183-halo" r="${r + 4}" fill="none" stroke="${c.stroke}" stroke-opacity=".32" stroke-width="3"/>` : '';
    const ring = zero
      ? `<circle r="${r}" fill="#1E293B" stroke="${c.stroke}" stroke-opacity=".6" stroke-width="1" stroke-dasharray="2 2"/>`
      : `<circle r="${r}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="${dom ? 2 : 1.5}"/>`;
    return `<g class="v183-node${dom ? ' is-dom' : ''}${zero ? ' is-zero' : ''}" data-v183node="${e}" data-n="${n}" data-dom="${dom ? '1' : '0'}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})">
      ${halo}${ring}
      <text y="${dom ? -1.5 : -1}" fill="${zero ? '#94A3B8' : c.name}" font-size="${dom ? 8.5 : 8}" font-weight="800" text-anchor="middle">${EL_NAME[e]}</text>
      <text y="${dom ? 9 : 8}" fill="${c.cnt}" fill-opacity="${zero ? '.85' : '1'}" font-size="${dom ? 9 : 8}" font-weight="900" text-anchor="middle">${n}</text>
    </g>`;
  }).join('');
  return `<svg class="v183-ring" viewBox="0 0 116 110" width="112" height="106" aria-hidden="true">
      <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.5" stroke-dasharray="3 3"/>
      ${arcs}
      ${nodes}
      <text x="${cx}" y="59" fill="rgba(255,255,255,0.5)" font-size="7.5" font-weight="700" text-anchor="middle">생(키움)</text>
    </svg>`;
}

/** '나' 탭 사주 풀이 — 1안 · 밝은 벤토 해독기 (사주 풀이 · 한눈에 해독) */
function sajuDecoderCardHtml(sd, st) {
  const byKey = Object.fromEntries((sd.pillars || []).map((p) => [p.key, p]));
  const day = byKey.day || (sd.pillars || []).find((p) => p.isDay) || {};
  const dayBadge = `${day.stem || ''}${day.branch || ''}`;

  /* ① 8글자 해독 매트릭스 */
  const heads = V183_COLS.map((c) => `<div class="v183-phead${c.me ? ' me' : ''}">${es(c.head)}</div>`).join('');
  const stemRow = V183_COLS.map((c) => v183CellHtml('stem', c, byKey[c.key])).join('');
  const branchRow = V183_COLS.map((c) => v183CellHtml('branch', c, byKey[c.key])).join('');

  /* ② 오행 순환 — 엔진 elementCount(sd.bars) */
  const counts = {};
  EL_ORDER.forEach((e) => {
    const bar = (sd.bars || []).find((b) => b.e === e);
    counts[e] = Number(bar?.n) || 0;
  });
  const cyc = elementCycleDecode(counts, { preferEl: sd.weak?.e || '' });

  /* ③ 핵심 관계 해독 — 엔진 relations (지지·천간 모두) */
  const keyByLabel = Object.fromEntries(Object.entries(PILLAR_LABEL).map(([k, v]) => [v, k]));
  const relCards = [];
  (sd.relations || []).forEach((r) => {
    const ka = keyByLabel[r.a];
    const kb = keyByLabel[r.b];
    if (!ka || !kb) return;
    const isStem = r.kind === '천간';
    const pa = byKey[ka] || {};
    const pb = byKey[kb] || {};
    const gA = isStem ? pa.stem : pa.branch;
    const gB = isStem ? pb.stem : pb.branch;
    const eA = isStem ? pa.stemElement : pa.branchElement;
    const eB = isStem ? pb.stemElement : pb.branchElement;
    const iA = isStem ? stemDecode(gA).icon : branchDecode(gA).icon;
    const iB = isStem ? stemDecode(gB).icon : branchDecode(gB).icon;
    const dec = relationDecode(r.type, { glyph: gA, icon: iA, el: eA }, { glyph: gB, icon: iB, el: eB });
    if (!dec) return;
    const tag = `${isStem ? '겉모습 ' : ''}${PILLAR_SHORT[ka]}·${PILLAR_SHORT[kb]}`;
    relCards.push(`<div class="v183-rel" data-v183rel="${es(r.type)}" data-kind="${es(r.kind)}" data-tone="${dec.tone}">
        <div class="v183-rel-badge b-${dec.tone}"><span class="hj">${es(dec.hanja)}</span><span class="ko">${es(dec.ko)}</span></div>
        <div class="v183-rel-body">
          <div class="v183-rel-head"><span class="v183-rel-line">${es(dec.headline)}</span><span class="v183-rel-tag">${es(tag)}</span></div>
          <div class="v183-rel-desc">${es(dec.desc)}</div>
        </div>
      </div>`);
  });
  const relBody = relCards.length
    ? relCards.join('')
    : `<div class="v183-rel-empty" data-v183relempty><b>뚜렷한 충돌 없이 무난한 조합이에요</b><span>글자끼리 크게 부딪히거나 얽히는 데가 없어, 마음 편히 쓸 수 있는 사주예요.</span></div>`;

  /* ④ 신강(身强)·신약(身弱)·중화(中和) = 내 배터리 잔량 */
  const meter = strengthMeterDecode(sd.strength || {}, counts, sd.dayElement || '목');

  return `<section class="v17-card v183-saju" data-v17saju data-v183saju>
    <div class="v183-head">
      <div class="v183-head-tx">
        <div class="v183-title">사주 풀이 · 한눈에 해독</div>
        <div class="v183-sub">한자 8글자를 자연 이미지와 일상 말로 풀었어요</div>
      </div>
      ${dayBadge ? `<span class="v183-badge" data-v183badge>${es(dayBadge)}</span>` : ''}
    </div>
    <div class="v183-sechead">
      <span class="v183-sectitle">① 내 8글자 = 인생 시간표 4칸</span>
      <span class="v183-secsub">오른쪽(어릴 때) → 왼쪽(말년)</span>
    </div>
    <div class="v184-taprow" data-v184taprow>
      <span class="v184-tapchip" data-v184tapchip>칸을 눌러 자세히 보기 <i aria-hidden="true">›</i></span>${byKey.hour ? '' : '<span class="v184-tapchip is-ghost" data-v184tapchip-empty>? 시간 모름 칸도 눌러 안내 보기</span>'}
    </div>
    <div class="v183-matrix" data-v183matrix>
      <div class="v183-mhead"></div>${heads}
      <div class="v183-rowlbl">천간<br><span>겉모습</span></div>${stemRow}
      <div class="v183-rowlbl">지지<br><span>속마음</span></div>${branchRow}
    </div>
    ${pillarHubHtml(sd)}
    <div class="v183-cycle" data-v183cycle data-link="${cyc.link ? `${cyc.link.from}>${cyc.link.to}` : ''}" data-dominant="${cyc.dominant.join(',')}" data-zero="${cyc.zero.join(',')}">
      ${v183RingSvg(cyc)}
      <div class="v183-cycle-tx">
        <span class="v183-cycle-badge">② 오행 순환</span>
        <div class="v183-cycle-head" data-v183cyclehead>${es(cyc.headline)}</div>
        <div class="v183-cycle-take" data-v183cycletake>${es(cyc.takeaway)}</div>
      </div>
    </div>
    <div class="v183-relsec" data-v183relsec>
      <div class="v183-sechead"><span class="v183-sectitle">③ 내 사주 속 핵심 관계 (한자 번역)</span></div>
      <div class="v183-rels" data-v183rels>${relBody}</div>
    </div>
    <div class="v183-bal" data-v183balance data-key="${es(meter.key)}" data-score="${meter.score}">
      <div class="v183-bal-head"><span class="v183-bal-title">${es(meter.heading)}</span><span class="v183-bal-badge">${es(meter.badge)}</span></div>
      <div class="v183-bal-track"><i class="v183-bal-help" style="width:${meter.helpPct}%"></i><i class="v183-bal-drain" style="width:${meter.drainPct}%"></i></div>
      <div class="v183-bal-lbls"><span class="v183-bal-helpl">${es(meter.helpLabel)}</span><span class="v183-bal-drainl">${es(meter.drainLabel)}</span></div>
    </div>
    <p class="v17-note v17-mt v183-note">계산 기준 · ${es(calcBasis(st))}</p>
  </section>`;
}

/* ── v18.2.0 — 두 사람 사주 비교 「노드 연결 보드」 ──────────────────────
   v18.1.0 '나' 탭 B안(사주 풀이)의 토큰·구조를 두 사람(나 × 상대) 비교에 재사용한다.
   · 상단 스트립: 좌 `나` 기둥(네온 라임 #BFFF00 + 1.5px #0A0A0A 보더 강조) / 우 `상대 이름` 기둥(흰 벤토 + 1px #E2E8F0)
     · 위→아래: 오행 도트 2개(천간·지지) · 천간 한글+한자 · 점선 구분 · 지지 한글+한자
   · 노드 연결 행: 천간(겉기운) · 지지(속기운) · 기운(오행) 3행 — [나 · 정(불)] ━ [중앙 필] ━ [상대 · 무(흙)]
     · mp-ok(블랙+라임 실선) 끌어당김·합·살려줌 / mp-warn(코랄 점선) 부딪힘·충·누름
     · mp-mid(앰버 점선) 어긋남(형·해·파) / mp-calm(회색 실선) 무난·같은 기운
   · 다크 미니 링 `케미 점수`: #0A0A0A · 라운드 18 · 56px conic-gradient(#BFFF00 0 X% …) 링 + 점수
     + 관계 결 핵심 타이틀(`서로 살려주는 사주 결` 등) + 한 줄 요약
   모든 라벨·점수·관계는 analyzePair·saju(situationCombo) 엔진 계산값만 쓴다 (하드코딩 0). */
const V182_STEM_TONE = { 합: ['ok', '끌어당김'], 충: ['warn', '부딪힘'], 무관: ['calm', '무난'] };
const V182_BR_TONE = {
  육합: ['ok', '끌어당김'], 삼합: ['ok', '한 방향'], 반합: ['ok', '같은 방향'], 합: ['ok', '합'],
  충: ['warn', '부딪힘'], 형: ['mid', '어긋남'], 파: ['mid', '어긋남'], 해: ['mid', '어긋남'], 무관: ['calm', '무난'],
};
/** 천간(겉기운) 관계 → [톤, 중앙 필 문구] — 합=끌어당김(ok) · 충=부딪힘(warn) · 무관=무난(calm) */
export function pairStemTone(rel) {
  return V182_STEM_TONE[rel] || V182_STEM_TONE['무관'];
}
/** 지지(속기운) 관계 → [톤, 중앙 필 문구] — 합류=ok · 충=warn · 형·해·파=mid(어긋남) · 무관=calm(무난) */
export function pairBranchTone(rel) {
  return V182_BR_TONE[rel] || V182_BR_TONE['무관'];
}
/** 오행(기운) 관계 → [톤, 중앙 필 문구] — 생=ok(살려줌) · 극=warn(누름) · 비=calm(같은 기운) */
export function pairElementTone(elRel) {
  const t = elRel?.type || '비';
  const dir = elRel?.direction || '';
  if (t === '생') return ['ok', dir === 'theirsToMine' ? '나를 살려줌' : '내가 살려줌'];
  if (t === '극') return ['warn', dir === 'theirsToMine' ? '나를 누름' : '내가 누름'];
  if (t === '비') return ['calm', '같은 기운'];
  return ['calm', '무난'];
}

function v182PillarTile(who, lbl, p, isMe) {
  const q = p || {};
  const sEl = q.dayElement || '토';
  const bEl = q.dayBranchElement || '토';
  const stem = q.dayStem || '';
  const branch = q.dayBranch || '';
  const stemHj = stemHanjaOf(stem);
  const branchHj = branchHanjaOf(branch);
  return `<div class="v182-pillar${isMe ? ' me' : ''}" data-v182pillar="${who}">
      <div class="v182-p-lbl">${es(lbl)}</div>
      <div class="v182-dots">
        <span class="v182-dot d-${V181_EL_DOT_CLASS[sEl] || 'earth'}" data-v182dot="stem" data-el="${es(sEl)}" style="background:${V181_EL_DOT[sEl] || '#64748B'}"></span>
        <span class="v182-dot d-${V181_EL_DOT_CLASS[bEl] || 'earth'}" data-v182dot="branch" data-el="${es(bEl)}" style="background:${V181_EL_DOT[bEl] || '#64748B'}"></span>
      </div>
      <div class="v182-p-top"><span class="v182-p-ico" aria-hidden="true">${es(stemDecode(stem).icon)}</span><span class="v182-p-ch">${es(stem)}${stemHj ? `<span class="hj">${es(stemHj)}</span>` : ''}</span><span class="v182-p-mean" data-v182mean="stem">${es(stemDecode(stem).core)}</span></div>
      <div class="v182-p-bot"><span class="v182-p-ico" aria-hidden="true">${es(branchDecode(branch).icon)}</span><span class="v182-p-ch">${es(branch)}${branchHj ? `<span class="hj">${es(branchHj)}</span>` : ''}</span><span class="v182-p-mean" data-v182mean="branch">${es(branchDecode(branch).mean)}</span></div>
    </div>`;
}

/** 두 사람(나 × 상대) 사주 비교 — 기둥 스트립 · 노드 연결 행 3개 · 다크 미니 링 케미 점수
 *  opts: { context: 'sheet' | 'base', score: number, scoreLabel: string } */
export function pairNodeBoardHtml(me, other, pair, opts = {}) {
  const a = me || {};
  const b = other || {};
  const p = pair || {};
  const otherName = String(b.name || '').trim() || '상대';
  const meEl = elLab(a.dayElement);
  const otherEl = elLab(b.dayElement);
  const meBrEl = elLab(a.dayBranchElement);
  const otherBrEl = elLab(b.dayBranchElement);

  const stemRel = p.stemRelation || '무관';
  const brRel = p.branchRelation || '무관';
  const elRel = p.elementRelation || { type: '비', direction: 'same' };
  const [stemTone, stemWord] = pairStemTone(stemRel);
  const [brTone, brWord] = pairBranchTone(brRel);
  const [elToneCls, elWord] = pairElementTone(elRel);

  const nodeOf = (who, name, val, isMe) => `<div class="v182-node${isMe ? ' me' : ''}" data-v182node="${who}"><span class="v182-who">${es(name)}</span> · ${es(val)}</div>`;
  const connRow = (kind, leftVal, rightVal, tone, word, rel, extra = '') => `<div class="v182-conn" data-v182conn="${kind}" data-tone="${tone}" data-rel="${es(rel)}"${extra}>
      ${nodeOf('me', '나', leftVal, true)}
      <div class="v182-linewrap"><span class="v182-line ${tone}"></span><span class="v182-mid-pill mp-${tone}">${es(word)}</span></div>
      ${nodeOf('other', otherName, rightVal, false)}
    </div>`;

  const rows = [
    connRow('stem', `${a.dayStem || ''}(${meEl})`, `${b.dayStem || ''}(${otherEl})`, stemTone, stemWord, stemRel),
    connRow('branch', `${a.dayBranch || ''}(${meBrEl})`, `${b.dayBranch || ''}(${otherBrEl})`, brTone, brWord, brRel),
    connRow('el', meEl, otherEl, elToneCls, elWord, elRel.type || '비', ` data-dir="${es(elRel.direction || 'none')}"`),
  ].join('');

  /* 다크 미니 링 — 케미 점수(상황 시트: 오늘 케미 · 기본 궁합: 기본 점수) + 관계 결 타이틀 + 한 줄 요약 */
  const combo = situationCombo(p);
  const title = SIT_COMBO_TAG[combo] || '';
  const rawScore = opts.score != null ? Number(opts.score) : Number(p.todayScore ?? p.score);
  const score = Math.max(0, Math.min(100, Math.round(Number.isFinite(rawScore) ? rawScore : (Number(p.score) || 0))));
  const scoreLabel = opts.scoreLabel || '케미 점수';
  const elLine = p.elementLine || elementRelationText(a.dayElement, b.dayElement);
  const brLine = RELATION_PLAIN[brRel] || RELATION_PLAIN['무관'] || '';
  const summary = [elLine, brLine].filter(Boolean).join(' · ');

  return `<div class="v182-pair" data-v182pair data-v182ctx="${es(opts.context || 'sheet')}">
    <p class="v173-hint v182-hint" data-v173hint>천간 (위 글자·겉기운) · 지지 (아래 글자·속기운)</p>
    <div class="v182-strip" data-v182strip>
      <div class="v182-strip-label"><span>위: 천간(겉기운)</span><span>아래: 지지(속기운)</span></div>
      <div class="v182-strip-row">
        ${v182PillarTile('me', '나', a, true)}
        ${v182PillarTile('other', otherName, b, false)}
      </div>
    </div>
    <div class="v182-map-title">두 사람 사이 주고받는 힘 <span>직관 연결선</span></div>
    <div class="v182-board" data-v182board>${rows}</div>
    <div class="v182-power" data-v182power data-score="${score}" data-combo="${es(combo)}">
      <div class="v182-ring" data-v182ring style="background: conic-gradient(#BFFF00 0 ${score}%, rgba(255,255,255,.15) ${score}% 100%)"><div class="v182-ring-in"><span>${score}</span></div></div>
      <div class="v182-power-txt">
        <div class="v182-power-k">${es(scoreLabel)}</div>
        <h4>${es(title)}</h4>
        <p>${es(summary)}</p>
      </div>
    </div>
    ${opts.context === 'base' ? partnerPillarStripHtml(a, b) : ''}
  </div>`;
}

function meView(app) {
  const r = app.self || {};
  const sd = app.sajuDetail || {};
  const st = app.state.me || {};
  const day = (sd.pillars || []).find((p) => p.isDay) || {};
  const salCore = sd.sinsal?.core || [];
  const salSecond = sd.sinsal?.second || [];

  /* 시그니처 고유명사 · 쉬운 풀이 병기 (같은 이름표는 한 번만) */
  const seenSal = new Set();
  const salItems = [
    ...salCore.map((s) => ({ s, on: true })),
    ...salSecond.map((s) => ({ s, on: false })),
  ].map((x) => ({ ...x, label: salLabel(x.s.name) }))
    .filter((x) => { if (!x.label || seenSal.has(x.label)) return false; seenSal.add(x.label); return true; });
  const salChips = salItems.map((x) => `<span class="v17-s-chip${x.on ? ' hi' : ''}">${es(x.label)}</span>`).join('');

  /* 4기둥 — 때·날·달·해 기둥 (기둥을 누르면 그 자리 풀이 팝업) */
  const order = ['hour', 'day', 'month', 'year'];
  const byKey = Object.fromEntries((sd.pillars || []).map((p) => [p.key, p]));
  const pillarCells = order.map((k) => {
    const p = byKey[k];
    if (!p) {
      return `<button type="button" class="v17-pillar is-empty" data-act="pillar-sheet" data-key="${k}"><span class="v17-p-label">때 기둥</span><b class="v17-p-char">?</b><em class="v17-p-kor">시간 모름</em></button>`;
    }
    return `<button type="button" class="v17-pillar${p.isDay ? ' me' : ''}" data-act="pillar-sheet" data-key="${k}"><span class="v17-p-label">${es(p.label)}${p.isDay ? ' (나)' : ''}</span><b class="v17-p-char">${es(p.stemHanja)}${es(p.branchHanja)}</b><em class="v17-p-kor">${es(p.stem)}${es(p.branch)}</em></button>`;
  }).join('');

  /* 내 안의 4가지 성향 — 기둥별 성향 이름 */
  const pillarRows = ['year', 'month', 'day', 'hour'].map((k) => {
    const p = sd.panels?.[k];
    const names = p && !p.empty ? (p.rows || []).map((x) => x.name).filter(Boolean).join(' · ') : '시간 모름';
    return `<button type="button" class="v17-taprow" data-act="pillar-sheet" data-key="${k}"><b>${es(p && !p.empty ? p.label : '때 기둥')}</b><span>${es(names)}</span><i aria-hidden="true">›</i></button>`;
  }).join('');

  /* 다섯 기운 분포 — 잘 맞는 방향(fitBits)는 강점 카드·기운 요약에서 같이 쓴다 */
  const fitBits = String(sd.geukguk?.fit || '').split(' · ').filter(Boolean);

  /* 정체성 헤드라인용 날 기둥 */
  const dayHanja = `${day.stemHanja || ''}${day.branchHanja || ''}`;
  const birthLine = es(d.birthLabel(st));

  const radar = radarOf(sd);
  const topAxes = radar.axes.slice().sort((a, b) => b.n - a.n);
  const strongEl = sd.strong?.label ? `${sd.strong.label}` : '';
  const weakEl = sd.weak?.label ? `${sd.weak.label}` : '';

  const topbar = `<header class="v17-top">
    <h1 class="v17-top-t">${es(st.name || '나')}님 사주 리포트</h1>
    <button type="button" class="v17-topbtn v17-topbtn-gray" data-act="open-edit-me">정보 수정</button>
  </header>`;

  const identity = `<section class="v17-card cd1-id" data-v17id>
    <div class="v17-sec-head">
      <span class="v17-badge b-teal">${es(dayHanja)} · ${es(r.character?.nickname || '')}</span>
      <span class="v17-sec-meta">${birthLine}</span>
    </div>
    <p class="v17-me-bio">${es(r.character?.fact || '')}</p>
    <div class="v17-pillar-grid">${pillarCells}</div>
  </section>`;

  const radarCard = `<section class="v17-card" data-v17radar>
    <div class="v17-sec-head">
      <div class="v17-sec-title">5가지 기운 밸런스</div>
      <div class="v17-sec-meta">사주 진단 차트</div>
    </div>
    <div class="v17-radar-wrap">
      ${radarSvg(radar.axes)}
      <div class="v17-radar-legend">
        ${topAxes.map((a) => `<div class="v17-leg-row"><span>${es(a.label)}</span><b class="leg-${a.tone}">${a.n} · ${es(a.status)}</b></div>`).join('')}
      </div>
    </div>
    ${radar.diag ? `<div class="v17-diag"><b>한 줄 진단:</b> ${es(radar.diag)}</div>` : ''}
  </section>`;

  const sinsalCard = `<section class="v17-card" data-v17sinsal>
    <div class="v17-sec-head">
      <div class="v17-sec-title">타고난 특수 기운 (신살·귀인)</div>
      <div class="v17-sec-meta">핵심 ${salItems.length}개</div>
    </div>
    <div class="v17-chips">${salChips || '<span class="v17-s-chip">눈에 띄는 특징은 없어요</span>'}</div>
  </section>`;

  /* 핵심 강점 vs 주의점 — 실제 격의 잘 맞는 일·부족한 기운 풀이 */
  const strategyText = fitBits.length
    ? `${fitBits.slice(0, 3).join(' · ')} 쪽에서 제일 잘 먹혀요.`
    : (sd.geukguk?.desc || '');
  const cautionText = `${sd.weak?.text || ''}${sd.weak?.fills?.[0] ? ` ${sd.weak.fills[0]}부터 챙기세요.` : ''}`.trim();
  const fitFight = `<section class="v17-card" data-v17fitfight>
    <div class="v17-sec-head"><div class="v17-sec-title">핵심 강점 vs 주의점</div></div>
    <div class="v17-two-col">
      <div class="v17-col-card col-good"><div class="v17-col-h">💪 잘 먹히는 전략</div><div class="v17-col-t">${es(strategyText)}</div></div>
      <div class="v17-col-card col-bad"><div class="v17-col-h">⚠️ 조심할 패턴</div><div class="v17-col-t">${es(cautionText)}</div></div>
    </div>
  </section>`;

  const daystemCard = `<section class="v17-card" data-v17daystem>
    <div class="v17-sec-head"><div class="v17-sec-title">나를 뜻하는 글자</div><div class="v17-sec-meta">${es(strongEl ? `강한 기운 · ${strongEl}` : '')}</div></div>
    <div class="v17-rows">
      ${row('나를 뜻하는 글자', `${sd.stemHanja || ''} ${sd.stem || ''} · ${elLab(sd.dayElement)}`)}
      ${row('기운의 그림', `${sd.stemImage || ''}${sd.stemVerb ? ` — ${sd.stemVerb}` : ''}`)}
      ${row('겉으로 보이는 나', sd.dayPoint)}
      ${row('부족한 기운', weakEl ? `${weakEl} 기운` : '')}
    </div>
    ${r.innate ? `<p class="v17-p v17-mt">${es(r.innate)}</p>` : ''}
  </section>`;

  const traitsCard = traitsCardHtml(sd);

  const innerCard = `<section class="v17-card" data-v17inner>
    <div class="v17-sec-head"><div class="v17-sec-title">내 안의 4가지 성향</div><div class="v17-sec-meta">기둥을 누르면 풀이가 열려요</div></div>
    <div class="v17-taprows">${pillarRows}</div>
  </section>`;

  const elementsCard = elementsCardHtml(sd);

  const daeunCard = daeunCardHtml(sd);

  const sajuCard = sajuDecoderCardHtml(sd, st);

  /* v17.1.0 — 주제별 인생 리포트 4종 */
  const reps = lifeReports(app);
  const lifeMeta = Object.fromEntries(LIFE_META.map((m) => [m.key, m]));
  const lifeCard = `<section class="v17-card" data-v171life>
    <div class="v17-sec-head">
      <div class="v17-sec-title">주제별 인생 리포트</div>
      <div class="v17-sec-meta">사주로 푼 4가지 이야기</div>
    </div>
    <div class="v171-life">
      ${reps.map((x) => `<div class="v171-life-item" data-life="${x.key}">
        <div class="v171-life-head"><span aria-hidden="true">${lifeMeta[x.key]?.emoji || ''}</span><span class="v171-life-title">${es(lifeMeta[x.key]?.label || x.key)}</span></div>
        <div class="v171-life-headline">${es(x.headline)}</div>
        <p class="v171-life-body">${es(x.body)}</p>
        ${x.tags.length ? `<div class="v171-life-tags">${x.tags.map((tg) => `<span class="v17-s-chip">${es(tg)}</span>`).join('')}</div>` : ''}
      </div>`).join('')}
    </div>
  </section>`;

  /* v18.0.0 CD1 — 최상단 다크 히어로(기운 LED 바) → 다섯 기운·10년 큰 운 벤토 모듈 → 타고난 성향 → 사주 풀이 → 나머지 카드 */
  const heroCard = meHeroHtml(app);
  const bentoRow = `<div class="cd1-bento" data-cd1bento="me-giun">
    ${elementsCard}
    ${daeunCard}
  </div>`;

  return `${topbar}
    ${heroCard}
    ${identity}
    ${bentoRow}
    ${traitsCard}
    ${sajuCard}
    ${radarCard}
    ${sinsalCard}
    ${fitFight}
    ${lifeCard}
    ${daystemCard}
    ${innerCard}
    ${ctaRow('me')}
    <button type="button" class="v17-resetme" data-act="v15-reset-me">내 정보 지우고 다시 넣기</button>
    ${footnote}`;
}

/* ══════════════════════════════════════════════════════════
   케미 탭 — 오늘 인맥 순위 / 오늘 공략법 / 기본 궁합 리포트
   ══════════════════════════════════════════════════════════ */

function partnerFormHtml(app) {
  const dr = app.ui.draftPartner || {};
  const rel = RELATIONS.includes(dr.relation) ? dr.relation : '';
  const cal = 'solar';
  /* v15.1.1 — `상대 추가` 시트(#form-add-person, prefix np)와 겹치지 않는 전용 prefix.
     폼 안의 ID·data-target·data-seg·data-birth-field·data-leap-seg를 전부 v15np로 맞춘다 */
  const pf = 'v15np';
  return `<form id="form-v15-add-partner" class="v15-form" autocomplete="off" novalidate>
    <div class="v15-field">
      <label class="v15-label" for="${pf}-name"><span>상대 이름</span><em>선택 · 16자까지</em></label>
      <input class="v15-input" type="text" id="${pf}-name" placeholder="예: 지은" maxlength="16" autocomplete="off"/>
    </div>
    <div class="v15-field">
      <label class="v15-label" for="${pf}-relation"><span>관계</span><em>13종 · 말투가 여기서 갈려요</em></label>
      ${relationSelectHtml({ value: rel, act: 'relation-select', target: pf, id: `${pf}-relation`, cls: 'v15-select', placeholder: '관계를 골라 주세요' })}
    </div>
    <div class="v15-field" data-birth-field="${pf}">
      <div class="v15-label"><span data-cal-label>생년월일</span>
        <span class="v15-segsm" role="group" aria-label="양력 음력" data-seg="${pf}-cal">
          <button type="button" data-act="cal" data-target="${pf}" data-value="solar" class="on" aria-pressed="true">양력</button>
          <button type="button" data-act="cal" data-target="${pf}" data-value="lunar" aria-pressed="false">음력</button>
        </span>
      </div>
      <input class="v15-input" type="text" inputmode="numeric" autocomplete="off" id="${pf}-birth" placeholder="예: 1990.07.02" maxlength="10"/>
      <span class="v15-segsm" role="group" aria-label="평달 윤달" data-leap-seg="${pf}" hidden>
        <button type="button" data-act="leap" data-target="${pf}" data-value="0" class="on" aria-pressed="true">평달</button>
        <button type="button" data-act="leap" data-target="${pf}" data-value="1" aria-pressed="false">윤달</button>
      </span>
      <input type="hidden" id="${pf}-cal" value="${cal}"/>
      <input type="hidden" id="${pf}-leap" value="0"/>
      <p class="birth-note hidden" id="${pf}-cal-note" data-cal-note></p>
    </div>
    <div class="v15-field">
      <div class="v15-label"><span>출생시간</span><em>선택 · 모르면 비워도 돼요</em></div>
      <div class="v15-time">
        <span class="v15-segsm" role="group" aria-label="오전 오후" data-seg="${pf}-ampm">
          <button type="button" data-act="ampm" data-target="${pf}" data-value="AM" class="on" aria-pressed="true">오전</button>
          <button type="button" data-act="ampm" data-target="${pf}" data-value="PM" aria-pressed="false">오후</button>
        </span>
        <input class="v15-input" type="text" inputmode="numeric" autocomplete="off" id="${pf}-time" placeholder="예: 0930" maxlength="5"/>
        <button type="button" class="v15-ghost" data-act="time-none" data-target="${pf}">시간 모름</button>
      </div>
      <input type="hidden" id="${pf}-ampm" value="AM"/>
    </div>
    <div class="v15-field">
      <div class="v15-label"><span>성별</span><em>필수</em></div>
      <span class="v15-segsm v15-segsm-wide" role="group" aria-label="성별" data-seg="${pf}">
        <button type="button" data-act="gender" data-target="${pf}" data-value="F" aria-pressed="false">여성</button>
        <button type="button" data-act="gender" data-target="${pf}" data-value="M" aria-pressed="false">남성</button>
      </span>
      <input type="hidden" id="${pf}-gender" value=""/>
    </div>
    <button type="submit" class="v17-btn v17-btn-primary v17-btn-lg">케미 보기</button>
  </form>`;
}

/** 오늘 공략법의 한 줄 설명 — temp.line `… — ○○이에요.` 에서 ○○만 */
function tempHint(temp) {
  const s = String(temp?.line || '');
  const i = s.indexOf(' — ');
  return i >= 0 ? s.slice(i + 3).replace(/이에요\.?$/, '').replace(/\.$/, '').trim() : '';
}

/** 저장한 모든 사람의 오늘 케미를 계산해 내림차순으로 */
function rankingOf(app) {
  const people = app.people || [];
  if (!app.me || !people.length) return [];
  const rows = people.map((p) => {
    const pair = analyzePair(app.me, p, app.today);
    let v = null;
    try { v = pairView({ ...app, pair }); } catch (e) { v = null; }
    const diff = Number(pair.todayScore) - Number(pair.score);
    return {
      person: p,
      pair,
      v,
      score: Number(pair.todayScore) || 0,
      base: Number(pair.score) || 0,
      diff,
      tip: v?.daily?.head || pair.todayBand?.line || '',
    };
  });
  rows.sort((x, y) => y.score - x.score || y.base - x.base || String(x.person.name).localeCompare(String(y.person.name), 'ko'));
  rows.forEach((r, i) => { r.rank = i + 1; });
  return rows;
}

function deltaLabel(diff) {
  if (diff > 0) return { cls: 'up', text: `기본 +${diff}` };
  if (diff < 0) return { cls: 'down', text: `기본 ${diff}` };
  return { cls: 'same', text: '기본과 같음' };
}

function rankMedal(rank) {
  return rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : String(rank);
}

function pairScoreCard(pair, a, b) {
  const rows = pairSubScores(pair, a, b);
  return `<section class="v17-card" data-v17pairscore>
    <div class="v17-sec-head">
      <div class="v17-sec-title">궁합 항목 점수</div>
      <div class="v17-sec-meta">평생 기본 ${pair.score}점</div>
    </div>
    ${rows.map((r) => metricRow(r.label, r.score, r.color, '', true)).join('')}
  </section>`;
}

function chemiTodayHtml(app, ranked, active) {
  const { person, pair, v, rank, score, diff } = active;
  const now = app.todayDate || new Date();
  const meName = app.state.me?.name || '나';
  const rel = relationOf(person);
  const daily = v?.daily || {};
  const myScore = todayScore(app.me, app.today).score;
  const theirScore = todayScore(person, app.today).score;
  const d = deltaLabel(diff);
  const food = FOOD[person.lacking || person.dayElement] || '';
  const dateKey = `${now.getMonth() + 1}.${now.getDate()}`;

  const top = `<header class="v17-top">
    <h1 class="v17-top-t">오늘의 인맥 케미</h1>
    <button type="button" class="v17-topbtn" data-act="open-add">+ 사람 추가</button>
  </header>`;

  const rankCard = `<section class="v17-card" data-v17rank>
    <div class="v17-sec-head">
      <div class="v17-sec-title">오늘 나랑 잘 맞는 순위</div>
      <div class="v17-sec-meta">${dateKey} 기준</div>
    </div>
    ${ranked.map((r) => {
    const on = r.person.id === person.id;
    const dd = deltaLabel(r.diff);
    return `<button type="button" class="v17-rank-item${on ? ' active' : ''}" data-act="v15-pick" data-id="${es(r.person.id)}" aria-pressed="${on ? 'true' : 'false'}">
        <span class="v17-rank-no">${rankMedal(r.rank)}</span>
        <span class="v17-rank-info">
          <span class="v17-rank-name">${es(r.person.name)}<span>${es(relationOf(r.person))}</span></span>
          <span class="v17-rank-tip">${es(r.tip)}</span>
        </span>
        <span class="v17-rank-score"><b>${r.score}점</b><span class="${dd.cls}">${es(dd.text)}</span></span>
      </button>`;
  }).join('')}
  </section>`;

  const planCard = `<section class="v17-card" data-v17plan>
    <div class="v17-sec-head">
      <div class="v17-sec-title">${rank}위 · ${es(person.name)}님 오늘 공략법</div>
      <span class="v17-badge b-teal">${es(rel)} · ${score}점</span>
    </div>
    <div class="v17-vs-row">
      <div class="v17-vs-box">
        <div class="v17-vs-who">오늘 ${es(meName)}</div>
        <div class="v17-vs-stat">${myScore}점 · ${es(daily.tempA?.word || '')}</div>
        <div class="v17-vs-desc">${es(tempHint(daily.tempA))}</div>
      </div>
      <div class="v17-vs-box">
        <div class="v17-vs-who">오늘 ${es(person.name)}</div>
        <div class="v17-vs-stat">${theirScore}점 · ${es(daily.tempB?.word || '')}</div>
        <div class="v17-vs-desc">${es(tempHint(daily.tempB))}</div>
      </div>
    </div>
    <div class="v17-sec-title v17-sub-title">💬 오늘 바로 보내기 좋은 톡</div>
    <div class="v17-talk-box">
      <div class="v17-talk-text">“${es(daily.opener || '')}”</div>
      <button type="button" class="v17-copy-btn" data-act="copy-opener" data-text="${es(daily.opener || '')}">복사</button>
    </div>
    <div class="v17-pair-grid">
      <div class="v17-pair-box"><div class="v17-pair-k">🍽️ 같이 먹을 메뉴</div><div class="v17-pair-v">${es(food)}</div></div>
      <div class="v17-pair-box"><div class="v17-pair-k">🚶 추천 활동</div><div class="v17-pair-v">${es(daily.place || '')}</div></div>
    </div>
    <div class="v17-warn">🚫 오늘 피할 말: “${es(daily.avoidText || '')}”</div>
    ${daily.caution ? `<div class="v17-warn-why">→ ${es(daily.caution)}</div>` : ''}
  </section>`;

  const moreLink = `<button type="button" class="v17-more-link" data-act="v15-seg" data-seg="base"><span>평생 기본 궁합 리포트 전체 보기 (${pair.score}점)</span><span class="v17-chev" aria-hidden="true">›</span></button>`;

  const manage = `<button type="button" class="v17-useok" data-act="v15-pair-sheet">사람 · 관계 관리 (관계 바꾸기 · 수정 · 삭제) <span aria-hidden="true">›</span></button>`;

  /* v17.1.0 — 상황별 한 줄 처방 4종 (관계 톤 4가지 × 두 사람 사주 결 3가지)
     v17.2.0 — 상황별 케미 6종 2열 카드 그리드 + 클릭 상세 시트(data-act="v17-sit") */
  const sits = situationPrescriptions(app, person, pair);
  const sitCard = `<section class="v17-card" data-v172sits data-tone="${sits.tone}" data-combo="${sits.combo}">
    <div class="v17-sec-head">
      <div class="v17-sec-title">상황별 케미</div>
      <div class="v17-sec-meta">${es(sits.rel)} · ${es(sits.comboTag)}</div>
    </div>
    <div class="v172-sits">
      ${sits.rows.map((r) => `<div class="v172-sit" role="button" tabindex="0" data-act="v17-sit" data-sit="${r.key}" data-pid="${es(person.id)}" aria-label="${es(r.title)} 상황 자세히 보기">
        <div class="v172-sit-k"><i aria-hidden="true">${r.icon}</i><span>${es(r.title)}</span></div>
        <div class="v172-sit-t">${es(r.text)}</div>
        <span class="v172-sit-go" aria-hidden="true">›</span>
      </div>`).join('')}
    </div>
    <p class="v17-note v17-mt8">카드를 누르면 그 상황에 건넬 말과 바로 할 행동까지 열려요</p>
  </section>`;

  /* v18.0.0 CD1 — 최상단 다크 히어로(오늘 케미 % + 16칸 LED) → 상황별 케미 6종 → 순위 → 공략법
     v18.5.0 — 히어로 바로 아래 두 사람 명리 해독 묶음(기둥 보드 · 8글자 만남 핵심 3장 · 오늘의 삼각 역학) */
  const heroCard = chemiHeroHtml(active);
  const decoderWrap = chemiDecoderWrapHtml(app, active);

  return `${top}
    ${heroCard}
    ${decoderWrap}
    ${sitCard}
    ${rankCard}
    ${planCard}
    ${pairScoreCard(pair, app.me, person)}
    ${moreLink}
    ${ctaRow('todayChemi', person.id)}
    ${manage}
    ${footnote}`;
}

function chemiEmptyHtml(app) {
  const top = `<header class="v17-top">
    <h1 class="v17-top-t">오늘의 인맥 케미</h1>
    <button type="button" class="v17-topbtn" data-act="open-add">+ 사람 추가</button>
  </header>`;
  return `${top}
    <section class="v17-card" data-v17onboard>
      <div class="v17-sec-head">
        <div class="v17-sec-title">오늘 나랑 잘 맞는 순위</div>
        <div class="v17-sec-meta">아직 0명</div>
      </div>
      <p class="v17-onb-lead">상대 생일만 넣으면 오늘 우리 케미가 바로 열려요</p>
      <p class="v17-note v17-mb">관계는 13종 중에서 고르면 그 관계 말투로 문구가 바뀌어요. 시간은 몰라도 돼요.</p>
      ${partnerFormHtml(app)}
    </section>
    <button type="button" class="v17-useok" data-act="v15-pair-sheet">사람 · 관계 관리 <span aria-hidden="true">›</span></button>
    ${footnote}`;
}

function chemiBaseHtml(app, active) {
  const { person, pair, v } = active;
  const b = person;
  const a = app.me;
  const rel = relationOf(b);
  const { fitPoint, point, fightPoint, rem, voice, origin, meet, roleLine } = v || {};
  const tags = [
    `${a.dayStem}${elLab(a.dayElement)}`,
    `${b.dayStem}${elLab(b.dayElement)}`,
    elementRelationText(a.dayElement, b.dayElement),
    RELATION_PLAIN[pair.branchRelation] || pair.branchRelation,
  ].filter(Boolean);
  const saju = baseSajuRows(v);
  const fitText = fitPoint || point || '';
  const remRows = [
    ['피할 말', (rem?.mines || [])[0] || ''],
    ['건넬 말', rem?.opener || ''],
    ['기분 풀기', rem?.praise?.say || ''],
    ['어울리는 곳', rem?.place || ''],
  ].filter((x) => x[1]);
  const fill = (origin?.fill || []).filter(Boolean);
  const story = pairDayStory(app, v);
  const basicDeck = basicDeckOf(app, v, { topic: v?.daily?.topic });
  const detailDeck = detailDeckOf(app, v);
  const meName = app.state.me?.name || '나';

  const top = `<header class="v17-top">
    <h1 class="v17-top-t">평생 기본 궁합 리포트</h1>
    <button type="button" class="v17-topbtn" data-act="open-add">+ 사람 추가</button>
  </header>`;

  const hero = `<section class="v17-card v17-hero cd1-hero cd1-hero-base" data-v17base data-cd1hero="base">
    <div class="v17-sec-head">
      <span class="v17-badge b-teal">${es(meName)} × ${es(b.name)}</span>
      <span class="v17-sec-meta">${es(rel)} · 기본 궁합</span>
    </div>
    <div class="v17-hero-row">
      <div class="v17-score-big"><span class="v17-score-num">${pair.score}</span><small>점</small></div>
      <span class="v17-badge b-teal">${es(pair.band.label)}</span>
    </div>
    ${ledScoreHtml(pair.score, 'base')}
    <div class="v17-verdict">${es(pair.nickname || pair.band.label)}</div>
    <div class="v17-verdict-sub">${es(pair.band.line || '')}</div>
    <div class="v17-chips v17-mt">${tags.map((t) => `<span class="v17-s-chip">#${es(t)}</span>`).join('')}</div>
  </section>`;

  const usCard = `<section class="v17-card" data-v17us>
    <div class="v17-sec-head"><div class="v17-sec-title">우리 케미</div>${voice?.tag ? `<div class="v17-sec-meta">${es(voice.tag)}</div>` : ''}</div>
    <div class="v17-quote">${es(voice?.nickname || '')}</div>
    ${voice?.fact ? `<p class="v17-p v17-mt">${es(voice.fact)}</p>` : ''}
  </section>`;

  const fitFight = `<section class="v17-card" data-v17basefit>
    <div class="v17-sec-head"><div class="v17-sec-title">잘 맞는 점 · 부딪히는 점</div></div>
    <div class="v17-two-col">
      <div class="v17-col-card col-good"><div class="v17-col-h">잘 맞는 점</div><div class="v17-col-t">${es(clip(fitText, 90))}</div></div>
      <div class="v17-col-card col-bad"><div class="v17-col-h">부딪히는 점</div><div class="v17-col-t">${es(clip(fightPoint, 90))}</div></div>
    </div>
  </section>`;

  const remedy = `<section class="v17-card" data-v17remedy>
    <div class="v17-sec-head"><div class="v17-sec-title">실전 처방</div></div>
    <div class="v17-rows">${remRows.map(([k, val]) => row(k, val)).join('')}</div>
  </section>`;

  const sajuCard = `<section class="v17-card" data-v17basesaju>
    <div class="v17-sec-head"><div class="v17-sec-title">사주 풀이</div><div class="v17-sec-meta">${es(pairBadge(pair).label)} · ${es(meName)} × ${es(b.name)}</div></div>
    ${pairNodeBoardHtml(a, b, pair, { context: 'base', score: pair.score, scoreLabel: '기본 궁합 점수' })}
    <p class="v17-p v17-p-sm v17-mt">${es(saju.lead)}</p>
    <div class="v17-rows v17-mt">${saju.rows.map(([k, val]) => row(k, val)).join('')}</div>
    <div class="v17-sub-k v17-mt">두 사람 사이</div>
    <div class="v17-rows">
      ${roleLine && (roleLine.me || roleLine.other) ? row('관계 주도권', `나 · ${roleLine.me || ''} / ${b.name} · ${roleLine.other || ''}${roleLine.line ? ` — ${roleLine.line}` : ''}`) : ''}
      ${fill.length ? row('서로 채워주는 자리', fill.join(' ')) : ''}
      ${voice?.fact ? row('이 사이 한 가지', voice.fact) : ''}
    </div>
    ${meet?.line ? `<p class="v17-p v17-p-sm v17-mt">${es(meet.line)}</p>` : ''}
  </section>`;

  const scoreCard = `<section class="v17-card" data-v17basescore>
    <div class="v17-sec-head"><div class="v17-sec-title">점수 구성</div></div>
    <div class="v17-rows">
      ${row('천간 (위 글자·겉기운)', `${a.dayStem} · ${b.dayStem} → ${pair.stemLine || pair.stemRelation || ''}`)}
      ${row('지지 (아래 글자·속기운)', `${a.dayBranch} · ${b.dayBranch} → ${RELATION_PLAIN[pair.branchRelation] || pair.branchRelation || ''}`)}
      ${row('기운', pair.elementLine || '')}
      ${row('오늘 성향', `상대는 내게 ${godPlain(pair.tenGod || '')}`)}
    </div>
    <div class="v17-sub-k v17-mt">기운의 결 · 나 vs ${es(b.name)}</div>
    <div class="v17-twobars">${pairBaseBar(v)}</div>
    <p class="v17-note v17-mt">각 기운의 개수를 나와 ${es(b.name)} 순서로 나란히 비교했어요</p>
  </section>`;

  const tipsCard = `<section class="v17-card" data-v17basetips>
    <div class="v17-sec-head"><div class="v17-sec-title">오늘 일상팁 · 하루 4장면</div></div>
    <div class="v17-taprows">${basicDeck.map((x) => `<div class="v17-taprow"><b>${es(x.title)}</b><span>${es(x.sub || x.mid || '')}</span></div>`).join('')}</div>
    <div class="v17-sub-k v17-mt">${es(familyMetaOf(rel).heading || '둘 사이 속사정')} 6가지</div>
    <div class="v17-taprows">${detailDeck.map((x) => `<div class="v17-taprow"><b>${es(x.title)}</b><span>${es(x.teaser)}</span></div>`).join('')}</div>
  </section>`;

  const storyCard = `<section class="v17-card" data-v17basestory>
    <div class="v17-sec-head"><div class="v17-sec-title">오늘 둘 사이 하루 이야기</div></div>
    <p class="v17-p">${es(story)}</p>
  </section>`;

  const backLink = `<button type="button" class="v17-more-link" data-act="v15-seg" data-seg="today"><span>‹ 오늘 인맥 순위로 돌아가기</span><span class="v17-chev" aria-hidden="true">›</span></button>`;

  return `${top}
    ${hero}
    ${usCard}
    ${fitFight}
    ${remedy}
    ${pairScoreCard(pair, a, b)}
    ${sajuCard}
    ${scoreCard}
    ${tipsCard}
    ${storyCard}
    ${backLink}
    ${ctaRow('chemi', b.id)}
    ${footnote}`;
}

function pairBaseBar(v) {
  const { a, b } = v;
  const maxA = Math.max(1, ...ELS.map((e) => a.elementCount?.[e] || 0));
  const maxB = Math.max(1, ...ELS.map((e) => b.elementCount?.[e] || 0));
  const maxBoth = Math.max(maxA, maxB, 1);
  return ELS.map((e) => {
    const na = a.elementCount?.[e] || 0;
    const nb = b.elementCount?.[e] || 0;
    const col = GOD_LINE[e] || '#0d9488';
    return `<div class="v17-two-bar">
      <b>${es(elLab(e))}</b>
      <span class="v17-bar"><i style="width:${na ? Math.max(6, Math.round((na / maxBoth) * 100)) : 0}%;background:${col}"></i></span>
      <span class="v17-barn">${na}</span>
      <span class="v17-barn">${nb}</span>
      <span class="v17-bar v17-bar-soft"><i style="width:${nb ? Math.max(6, Math.round((nb / maxBoth) * 100)) : 0}%;background:${col};opacity:.45"></i></span>
    </div>`;
  }).join('');
}

function baseSajuRows(v) {
  const { pair, a, b } = v;
  const josa = (w, wf, wo) => {
    const s = String(w || '').trim();
    const c = s.charCodeAt(s.length - 1);
    const fin = c >= 0xac00 && c <= 0xd7a3 ? (c - 0xac00) % 28 : 0;
    if (wf === '으로' && fin === 8) return wo;
    return fin ? wf : wo;
  };
  const brWord = {
    육합: '서로 자연스럽게 끌리는 사이예요', 삼합: '같은 방향으로 힘이 확 모여요', 반합: '반쪽만 같은 방향을 봐요',
    합: '서로 묶이는 사이예요', 충: '정면으로 마주 서 부딪히는 사이예요', 형: '서로 예민해지는 사이예요',
    파: '슬그머니 어긋나기 쉬워요', 해: '속으로 상하기 쉬워요', 무관: '서로 부딪히는 데가 없어 호흡이 편해요',
  };
  return {
    lead: `${b.name}${josa(b.name, '은', '는')} 내게 '${godPlain(pair.tenGod || '')}'${josa(godPlain(pair.tenGod || ''), '으로', '로')} 들어와요. ${pair.elementLine || ''}.`,
    rows: [
      ['천간 (위 글자·겉기운)', `${a.dayStem} · ${b.dayStem} → ${pair.stemLine || pair.stemRelation || ''}`],
      ['지지 (아래 글자·속기운)', `${a.dayBranch} · ${b.dayBranch} → ${RELATION_PLAIN[pair.branchRelation] || pair.branchRelation || ''}`],
      ['기운', pair.elementLine || ''],
      ['오늘 성향', `${b.name}${josa(b.name, '은', '는')} 내게 ${godPlain(pair.tenGod || '')}`],
      ['기본 케미', `${pair.score}점 · ${pair.band.label}`],
    ].filter((x) => x[1]),
  };
}

/* ══════════════════════════════════════════════════════════
   v17.2.0 — 상세 시트 (오늘 테마 운세 · 케미 상황별 케미)
   · 하단은 `닫기` 버튼 하나만 · 복사 버튼은 시트 안 `이럴 때 건넬 말` 블록 안에
   · 값은 core/diversity.js 의 themeDetail · situationDetail 이 엔진으로 계산한 것만 쓴다
   ══════════════════════════════════════════════════════════ */

const sheetClose = '<button type="button" class="btn ghost mt8" data-act="close-sheet">닫기</button>';
const whyDeltaCls = (d) => (d > 0 ? 'up' : d < 0 ? 'dn' : 'zero');
const whyDeltaNum = (d) => (d > 0 ? `+${d}` : String(d));
const themeBgTint = (score) => (score >= 78 ? '#f0fdfa' : score >= 66 ? '#eff6ff' : score >= 56 ? '#fffbeb' : '#fff1f2');

/** 오늘 탭 — 테마 운세 상세 시트 (점수·상태 + 핵심 한 줄 → 왜 이 점수인지 → 해 볼 것 2 → 피할 것 → 잘 통하는 시간·팁) */
export function themeSheetHtml(app, themeKey) {
  const t = themeDetail(app, themeKey);
  if (!t) return '';
  /* v17.3.0 — 왜 이 점수인지 4갈래에 ±기여 미니 막대 바를 붙인다 (중앙 0축에서 오른쪽 +, 왼쪽 -) */
  const maxAbs = Math.max(1, ...t.why.rows.map((r) => Math.abs(r.delta)));
  const barOf = (r) => {
    const w = r.delta === 0 ? 0 : Math.max(8, Math.round((Math.abs(r.delta) / maxAbs) * 50));
    const side = r.delta < 0 ? 'right:50%' : 'left:50%';
    return `<div class="v173-dbar" data-v173bar data-delta="${r.delta}" aria-hidden="true"><i class="${whyDeltaCls(r.delta)}" style="${side};width:${w}%"></i></div>`;
  };
  return `<h2>${t.emoji} ${es(t.label)}</h2>
    <p class="sub">오늘의 테마 운세 · 6가지 주제로 따로 보기</p>
    <div class="v172-hero" style="--tc:${t.color};--tbg:${themeBgTint(t.score)}">
      <div class="v172-hero-top">
        <span class="v172-score">${t.score}<small>점</small></span>
        <span class="v172-badge">${es(t.state)}</span>
      </div>
      <div class="v172-bar"><i style="width:${Math.max(6, t.score)}%"></i></div>
      <p class="v172-line">${es(t.advice)}</p>
    </div>
    <div class="pd-b" data-v172why>
      <div class="pd-k">왜 이 점수인지</div>
      <p class="pd-p">${es(t.why.lead)}</p>
      <div class="v172-why">
        ${t.why.rows.map((r) => `<div class="v172-why-row" data-why="${r.key}">
          <div class="v172-why-head"><span class="v172-why-k">${es(r.k)}${r.kSub ? ` <em class="v173-ksub">${es(r.kSub)}</em>` : ''}</span><em class="v172-delta ${whyDeltaCls(r.delta)}">${whyDeltaNum(r.delta)}</em></div>
          ${barOf(r)}
          <div class="v172-why-t">${es(r.text)}</div>
        </div>`).join('')}
      </div>
      <div class="v172-sum">${es(t.why.sumText)}</div>
      ${t.why.clampNote ? `<p class="v172-note">${es(t.why.clampNote)}</p>` : ''}
      <p class="v172-note v173-hint-sheet">${es(PILLAR_HINT)}</p>
    </div>
    ${themeBasisBlockHtml(app, themeKey, t)}
    <div class="pd-b" data-v172do>
      <div class="pd-k">오늘 해 볼 것</div>
      <ul class="v172-do">${(t.do || []).map((x) => `<li>${es(x)}</li>`).join('')}</ul>
    </div>
    <div class="pd-b" data-v172avoid>
      <div class="pd-k">피할 것</div>
      <p class="v172-avoid">${es(t.avoid)}</p>
    </div>
    <div class="pd-b" data-v172time>
      <div class="pd-k">잘 통하는 시간 · 작은 팁</div>
      <div class="v172-time"><b>${es(t.timeRange)}</b><span>${es(t.timeLabel)}</span></div>
      <p class="pd-p">${es(t.timeText)}</p>
      <p class="pd-p v172-tip">${es(t.tip)}</p>
    </div>
    ${sheetClose}`;
}

/** 케미 탭 — 상황별 케미 상세 시트 (사주 결+오늘 점수 한 줄 → 왜 이런지 → 건넬 말+복사 → 피할 말·바로 할 행동) */
export function sitSheetHtml(app, person, pair, sitKey) {
  const s = situationDetail(app, person, pair, sitKey);
  if (!s) return '';
  /* v18.2.0 — `왜 이런지` 안의 두 사람 사주 비교를 B안 「노드 연결 보드」로 통일
     (기둥 스트립 · 노드 연결 행 3개 · 다크 미니 링 오늘 케미 점수). 값은 전부 엔진 계산값 */
  const me = app?.me || pair?.a || {};
  const other = { ...(person || pair?.b || {}), name: s.name };
  const todayScore = Number(s.todayScore) || Number(pair?.todayScore) || Number(pair?.score) || 0;
  return `<h2>${s.icon} ${es(s.title)}</h2>
    <p class="sub">${es(s.rel)} · ${es(s.name)}님 · 오늘의 케미</p>
    <p class="v172-sit-line" data-v172head>${es(s.headline)}</p>
    ${s.bandLine ? `<p class="v172-sit-sub">${es(s.bandLine)}</p>` : ''}
    ${sitBandHtml(other, pair)}
    <div class="pd-b" data-v172why>
      <div class="pd-k">왜 이런지</div>
      <p class="pd-p">${es(s.why.lead)}</p>
      <div class="v182-sitviz" data-v182viz>
        ${pairNodeBoardHtml(me, other, pair, { context: 'sheet', score: todayScore, scoreLabel: '오늘 케미 점수' })}
      </div>
      <div class="v172-why">
        ${s.why.rows.map((r) => `<div class="v172-why-row" data-why="${r.key}">
          <div class="v172-why-head"><span class="v172-why-k">${es(r.k)}</span></div>
          <div class="v172-why-t">${es(r.text)}</div>
        </div>`).join('')}
      </div>
    </div>
    <div class="pd-b" data-v172talk>
      <div class="pd-k">이럴 때 건넬 말</div>
      <div class="v17-talk-box">
        <div class="v17-talk-text">“${es(s.talk)}”</div>
        <button type="button" class="v17-copy-btn" data-act="copy-opener" data-kind="sit" data-text="${es(s.talk)}">복사</button>
      </div>
      <p class="v172-note">그대로 보내도 되고, 말투만 살짝 바꿔 보내도 좋아요.</p>
    </div>
    <div class="pd-b" data-v172act>
      <div class="pd-k">피할 말 · 바로 할 행동</div>
      <div class="pd-rows">
        <div class="pd-row"><span class="pd-rk">피할 말</span><span class="pd-rv">${es(s.avoid)}</span></div>
        <div class="pd-row"><span class="pd-rk">바로 할 행동</span><span class="pd-rv">${es(s.act)}</span></div>
      </div>
    </div>
    ${sheetClose}`;
}

function chemiView(app) {
  const seg = app.ui.chemiSeg === 'base' ? 'base' : 'today';
  const people = app.people || [];
  if (!people.length) return chemiEmptyHtml(app);
  const ranked = rankingOf(app);
  if (!ranked.length) return chemiEmptyHtml(app);
  const curId = app.state.lastPair?.bId || '';
  const active = ranked.find((r) => r.person.id === curId) || ranked[0];
  if (seg === 'base') return chemiBaseHtml(app, active);
  return chemiTodayHtml(app, ranked, active);
}

/* ══════════════════════════════════════════════════════════
   케미 — 상대·관계 바꾸기 시트
   ══════════════════════════════════════════════════════════ */

export function sheetPairManagerHtml(app) {
  const people = app.people || [];
  const curId = app.state.lastPair?.bId || '';
  const rows = people.map((p) => {
    const score = app.scores?.[p.id]?.score;
    const on = p.id === curId;
    return `<div class="v15-pm-row${on ? ' on' : ''}" data-pm-id="${es(p.id)}">
      <button type="button" class="v15-pm-pick" data-act="v15-pick-person" data-id="${es(p.id)}" aria-label="${es(p.name)} 케미 보기">
        <span class="v15-ava" style="background:${EL_BG[p.dayElement] || '#eef2f1'}">${es(d.initials(p.name))}</span>
        <span class="v15-pinfo"><b>${es(p.name)}${on ? ' · 보고 있는 중' : ''}</b><span>${es(d.birthLabel(p.raw || p))} · 오늘 ${score ?? '–'}점</span></span>
        <span class="v15-pm-go" aria-hidden="true">›</span>
      </button>
      <div class="v15-pm-tools">
        ${relationSelectHtml({ value: relationOf(p), act: 'rel-change', idData: es(p.id), cls: 'v15-select v15-select-sm', aria: `${p.name} 관계 바꾸기` })}
        <button type="button" class="v15-iconbtn" data-act="open-edit-person" data-id="${es(p.id)}">수정</button>
        <button type="button" class="v15-iconbtn danger" data-act="v15-remove-person" data-id="${es(p.id)}">삭제</button>
      </div>
    </div>`;
  }).join('');
  return `<h2>상대·관계 바꾸기</h2>
    <p class="sub">보고 싶은 사람을 고르거나, 새 사람을 추가해요. 관계는 13종 중에서 고르면 말투가 바뀌어요.</p>
    <div class="v15-pm-list">${rows || '<p class="v17-note">아직 저장한 사람이 없어요. 아래에서 새 사람을 추가해 주세요.</p>'}</div>
    <div class="v17-cta-row v17-mt">
      <button type="button" class="v17-btn v17-btn-primary" data-act="open-add">+ 새 사람 추가</button>
      <button type="button" class="v17-btn v17-btn-light" data-act="close-sheet">닫기</button>
    </div>`;
}

/* ══════════════════════════════════════════════════════════
   화면 한 벌
   ══════════════════════════════════════════════════════════ */

/* v18.0.0 CD1 — 상단 브랜드 줄: `케미토크` + 라임 도트 (모의 시안 그대로) */
function brandRow() {
  return `<div class="cd1-brandrow"><span class="cd1-brand">케미토크<span class="cd1-dot" aria-hidden="true"></span></span></div>`;
}

export function renderV15(app) {
  if (!app.state?.me?.birth) return onboardingView();
  const tab = ['me', 'today', 'chemi'].includes(app.tab) ? app.tab : 'today';
  const body = tab === 'today' ? todayView(app) : tab === 'me' ? meView(app) : chemiView(app);
  return `<div class="v15-phone cd1-phone"><div class="v15-scroll" id="v15-scroll"><main class="v15-main v15-${tab}" data-v15tab="${tab}"><div class="cd1-head">${brandRow()}${tabbar(tab)}</div>${body}</main></div></div>`;
}

export function mountV15() {
  /* v15 — 스크롤·펼침 상태는 main.js render() 후처리가 맡는다 (여기서 할 일 없음) */
}
