/**
 * '사주 근거' 시트 — 카드마다 '왜 이렇게 나왔는지'를 만세력 값으로만 설명한다.
 * 지면(100dvh)은 접힌 채로 두고, 근거는 눌렀을 때 이 시트에서 펼친다.
 * 원칙: 계산에 실제로 쓴 값만 적는다. 화면에 없는 추측·예언은 쓰지 않는다.
 */
import { ELEMENT_LABEL, elementRelationText, PILLAR_SHORT, godPlain, godGroupPlain } from '../core/saju.js';
import { RELATION_PLAIN } from '../content/sajuReport.js';
import { stagePlainOf } from '../content/sajuAdvanced.js';
import * as d from './dom.js';

const el = (e) => ELEMENT_LABEL[e] || e || '';
const esc = (t) => d.esc(String(t == null ? '' : t));

function rowsHtml(rows) {
  return `<div class="brows why-rows">${rows
    .filter((r) => r && r.v)
    .map((r) => `<div class="brow"><span class="br-k">${esc(r.k)}</span><span class="br-v">${esc(r.v)}</span></div>`)
    .join('')}</div>`;
}

/** 내 원국 기본값 — 모든 카드가 공유하는 계산 근거 */
function baseRows(app) {
  const sd = app.sajuDetail;
  const rows = [];
  if (!sd) return rows;
  const day = sd.pillars.find((p) => p.isDay);
  if (day) {
    rows.push({ k: '나를 뜻하는 글자', v: `${day.stem}(${day.stemHanja}) · ${el(day.stemElement)}` });
    rows.push({ k: '내 날 기둥', v: `${day.stem}${day.branch}일 · 아래 글자 ${day.branch}(${day.branchHanja}) ${el(day.branchElement)}` });
  }
  const pillarsText = sd.pillars
    .slice()
    .reverse()
    .map((p) => `${PILLAR_SHORT[p.key] || p.label} ${p.stem}${p.branch}`)
    .join(' · ');
  rows.push({ k: '네 기둥', v: sd.hasHour ? pillarsText : `${pillarsText} (시간 미상 — 때 기둥 없음)` });
  /* 강약·격 — 십성 분포(내 편 vs 바깥)와 같은 자리에서 세어 모순이 없게 적는다 */
  const st = sd.strength || {};
  const split = st.innerPct != null ? `내 편 ${st.inner} · 바깥 ${st.outer}` : '';
  rows.push({ k: '강약·격', v: `${st.plain}${st.label ? ` (${st.label})` : ''} · ${sd.geukguk.name}${split ? ` · ${split}` : ''}` });
  const dist = sd.bars.map((b) => `${b.label} ${b.n}`).join(' · ');
  rows.push({ k: '기운 개수', v: dist });
  const gods = [...sd.godBars].sort((a, b) => b.n - a.n).slice(0, 2).map((g) => `${g.label} ${g.pct}%`).join(' · ');
  rows.push({ k: '성향 분포', v: `${gods}${st.innerPct != null ? ` · 내 편(내 힘+배움) ${st.innerPct}% : 바깥(표현·돈·규칙) ${st.outerPct}%` : ''} (기준: 나를 뜻하는 글자 ${sd.stem})` });
  /* 엔진 값과 분포가 어긋나 강약·격을 분포 쪽으로 맞췄을 때는 그 이유를 남긴다 */
  if (sd.strength?.adjusted) {
    rows.push({ k: '강약을 이렇게 본 까닭', v: `성향 분포가 내 편 ${st.inner} · 바깥 ${st.outer}라서 '${st.plain}' 쪽으로 맞췄어요.` });
  }
  if (sd.geukguk?.adjusted) {
    rows.push({ k: '격을 다시 잡은 까닭', v: `기운이 한쪽으로 쏠린 사주가 아니라서 ${sd.geukguk.basis || '월지 본기로 다시 잡았어요'}` });
  }
  const rel = (sd.relations || []).map((r) => r.text).join(' · ');
  rows.push({ k: '기둥 사이', v: rel || '서로 부딪히거나 붙는 조합이 없어요' });
  if (sd.yongsin?.element) rows.push({ k: '살리는 기운', v: `${el(sd.yongsin.element)} — ${sd.yongsin.why || ''}`.trim() });
  return rows;
}

/** 오늘 일진 근거 */
function todayRows(app) {
  const t = app.today;
  const s = app.self;
  const rows = [];
  if (!t) return rows;
  rows.push({ k: '오늘의 기운', v: `${t.stem}${t.branch}일 · 위 ${t.stem}(${el(t.stemElement)}) · 아래 ${t.branch}(${el(t.branchElement)})` });
  if (s?.balance) rows.push({ k: '오늘 컨디션', v: `${s.balance.label || ''} ${s.balance.tip || ''}`.trim() });
  const relLabel = app.todayHub?.summary?.decision;
  if (relLabel) rows.push({ k: '오늘 결정 신호', v: `${relLabel.code} ${relLabel.label} — ${relLabel.why}` });
  return rows;
}

/** 계산 기준 한 줄 — 지면 배지와 시트가 같은 값을 쓴다 */
export function calcBasis(me = {}) {
  const cal = me.cal === 'lunar' ? (me.leap ? '음력 윤달' : '음력') : '양력';
  const time = me.time ? '출생시간 반영' : '출생시간 미상';
  return `${cal} · 24절기 기준 · ${time}`;
}

/** 카드별 '왜 이렇게 나왔나요?' — 시트와 스크롤 섹션이 같은 값을 쓴다 */
export function evidenceRows(app, key = 'today-1') {
  const sd = app.sajuDetail;
  const me = app.state.me || {};
  const t = app.today;
  const pair = app.pair;
  const extra = [];

  switch (key) {
    case 'today-1':
      extra.push({
        k: '지수 계산',
        v: `오늘 위 글자 ${t?.stem}(${el(t?.stemElement)})와 나를 뜻하는 글자 ${sd?.stem}(${el(sd?.dayElement)})의 관계를 먼저 보고, 내 아래 글자 ${sd?.pillars?.find((p) => p.isDay)?.branch}와 오늘 아래 글자 ${t?.branch}가 서로 낳거나 누르거나 부딪히는지 더했어요.`,
      });
      break;
    case 'today-2':
      extra.push({
        k: '왜 이 실수',
        v: `오늘 기운이 ${app.todayHub?.summary?.decision?.label || ''} 쪽이라, 평소보다 ${t?.stemElement === sd?.dayElement ? '같은 습관이 그대로' : '말과 판단이 앞서기 쉬운'} 날로 봤어요.`,
      });
      break;
    case 'today-3':
      extra.push({ k: '골든타임 계산', v: `오늘 위 글자 기운이 ${el(t?.stemElement)}이라, 그 기운이 도는 시간대(${app.todayHub?.golden || ''})를 골랐어요.` });
      break;
    case 'today-4': {
      const w = app.dailyWellbeing;
      extra.push({ k: '체질 기준', v: w ? `내 사주에서 ${w.from === 'yongsin' ? '살리는 기운' : '비어 있는 기운'}인 ${el(w.element)}을 체질 기준으로 잡았어요.` : '' });
      if (w?.today?.relation?.label) extra.push({ k: '오늘 컨디션의 근거', v: `오늘 기운과 나를 뜻하는 글자의 관계가 ${w.today.relation.label}이라 컨디션을 그쪽으로 봤어요.` });
      break;
    }
    case 'today-5':
      extra.push({ k: '네 챕터', v: '오늘 지수와 오늘 기운으로 하루·일과 돈·사람·밤 네 갈래를 나눠 담았어요.' });
      break;
    case 'me-1':
      extra.push({ k: '날 기둥이 뭔가요', v: '태어난 날의 두 글자예요. 사주에서 나를 뜻하는 자리라, 성격·속도를 이 자리에서 먼저 봐요.' });
      break;
    case 'me-2':
      extra.push({ k: '절기', v: '월은 달력이 아니라 절기(입춘·경칩 같은 24절기)로 나눠요. 그래서 생일이 같아도 절기 앞뒤면 달이 달라져요.' });
      extra.push({ k: '시간', v: me.time ? `태어난 시각 ${me.time} 그대로 계산했어요.` : '시간을 몰라 세 기둥으로 봤어요. 시간을 넣으면 때 기둥과 말년 자리가 채워져요.' });
      extra.push({ k: '다른 앱과 다를 때', v: '진태양시(지역 경도) 보정을 하지 않고, 태어난 시각 그대로 계산해요. 같은 생일인데 결과가 다르면 이 두 가지를 먼저 비교해 보세요.' });
      break;
    case 'me-3': {
      const lines = ['year', 'month', 'day', 'hour']
        .map((k) => sd?.panels?.[k])
        .filter((p) => p && !p.empty)
        .map((p) => `${PILLAR_SHORT[p.key] || p.label} ${p.rows.map((r) => r.name).filter(Boolean).join('·')}${p.stage ? ` / ${stagePlainOf(p.stage)}` : ''}`);
      extra.push({ k: '자리별 성향', v: lines.join(' | ') });
      break;
    }
    case 'me-4':
      extra.push({ k: '넘침·부족', v: `가장 많은 기운 ${sd?.strong?.label}, 가장 적은 기운 ${sd?.weak?.label}로 봤어요.` });
      break;
    case 'me-5':
    case 'me-6': {
      const g = app.me?.godCount || {};
      extra.push({ k: '일·재물 기준', v: `성향 분포에서 돈 ${g.재성 || 0}개 · 규칙 ${g.관성 || 0}개 · 표현 ${g.식상 || 0}개를 먼저 봤어요.` });
      extra.push({ k: '연애·사람 기준', v: `${me.gender === 'M' ? '남성은 돈 쪽 기운' : '여성은 규칙 쪽 기운'}을 배우자 자리로 보고, 표현·배움 개수를 함께 봤어요.` });
      break;
    }
    case 'me-7': {
      const cur = sd?.daeun?.current;
      extra.push({ k: '지금 큰 운', v: cur ? `${cur.ganzhi} · ${godPlain(cur.stemGod)} · ${cur.startAge}살부터` : '큰 운 정보가 없어 올해·이달만 봤어요' });
      extra.push({ k: '올해', v: `${sd?.year?.label || ''} ${(sd?.year?.pillar || []).join('')} · ${godPlain(sd?.year?.stemGod) || ''}`.trim() });
      extra.push({ k: '이달', v: `${sd?.month?.label || ''} ${(sd?.month?.pillar || []).join('')} · ${godPlain(sd?.month?.stemGod) || ''}`.trim() });
      break;
    }
    default:
      break;
  }

  /* 케미 카드 근거 */
  if (key.startsWith('chemi') && pair) {
    const { a, b } = pair;
    const rel = pair.elementRelation;
    /* 생·극은 방향이 있다 — 상대가 내게 오는 날은 주어를 상대로 바꾼다 */
    const relArrow = rel.direction === 'theirsToMine' ? ' (상대가 내게)' : rel.direction === 'mineToTheirs' ? ' (내가 상대에게)' : '';
    const relText = rel.type === '비'
      ? `${el(a.dayElement)}·${el(b.dayElement)} 같은 기운`
      : `${elementRelationText(a.dayElement, b.dayElement)}${relArrow}`;
    extra.push({ k: '두 사람', v: `나 ${a.dayStem}${a.dayElement} · ${b.name} ${b.dayStem}${b.dayElement}` });
    extra.push({ k: '기운 관계', v: relText });
    extra.push({ k: '아래 글자 관계', v: `${a.dayBranch} · ${b.dayBranch} → ${RELATION_PLAIN[pair.branchRelation] || pair.branchRelation}` });
    extra.push({ k: '나를 뜻하는 글자 관계', v: `${a.dayStem} · ${b.dayStem} → ${pair.stemRelation === '합' ? '서로 묶이는 사이' : pair.stemRelation === '충' ? '정면으로 부딪히는 사이' : '부딪히지 않는 사이'} (상대는 내게 ${godPlain(pair.tenGod)})` });
    extra.push({ k: '케미 점수', v: `${pair.score}점 · 기운·아래 글자 관계·나를 뜻하는 글자 관계·성향을 더해 계산했어요` });
    if (key === 'chemi-3' && pair.today) {
      extra.push({ k: '오늘 점수', v: `${pair.todayScore}점 — 두 사람이 오늘 기운과 얼마나 붙는지를 더했어요` });
    }
    if (key === 'chemi-5') {
      extra.push({ k: '부딪히는 근거', v: `아래 글자 ${RELATION_PLAIN[pair.branchRelation] || pair.branchRelation}${pair.stemRelation === '충' ? ' · 위 글자 충' : ''}${rel.type === '극' ? ' · 기운이 서로 누르는 관계' : ''}에서 나온 지점이에요` });
    }
    extra.push({ k: '기준', v: pair.how.label });
  }

  return {
    lead: key.startsWith('chemi')
      ? '두 사람의 나를 뜻하는 글자·아래 글자·기운이 만나는 방식으로 계산했어요.'
      : '내 네 기둥과 오늘 기운이 만나는 방식으로 계산했어요.',
    rows: [...baseRows(app), ...todayRows(app), ...extra].filter((r) => r && r.v),
    basis: calcBasis(me),
  };
}

/** 카드별 '왜 이렇게 나왔나요?' 시트 */
export function evidenceSheetHtml(app, key = 'today-1') {
  const { lead, rows, basis } = evidenceRows(app, key);
  return `<h2>사주 근거</h2>
    <p class="sub">왜 이렇게 나왔나요? — 화면에 쓴 값만 모았어요.</p>
    <p class="why-lead">${esc(lead)}</p>
    ${rowsHtml(rows)}
    <p class="why-note">계산 기준 — ${esc(basis)}. 사건을 예언하지 않고, 오늘 어떻게 쓰면 좋을지만 봅니다.</p>
    <button class="btn ghost mt16" data-act="close-sheet">닫기</button>`;
}
