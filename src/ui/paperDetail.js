/**
 * 종이 상세 시트 (v12.1) — 100dvh 다섯 장에서는 한 줄만 보이던 풀이를
 * 카드를 눌렀을 때 종이 한 장 위에 펼친다.
 *
 * 원칙
 *  · 계산은 core/ 가 이미 끝낸 값만 쓴다. 여기서 새로 만들거나 추측하지 않는다.
 *  · 문장은 해요체 한 줄에 한 행동. 사건 예언·사람 단정 없음.
 *  · 화면에 개발 용어(localStorage·JSON·payload 같은 것) 0건.
 *  · 마크업은 종이 토큰(.pd-*)만 쓴다 — 시트 껍데기는 #sheet-root 가 종이 옷을 입힌다.
 */
import { ELEMENT_LABEL, elementRelationText, GENERATES, CONTROLS } from '../core/saju.js';
import { FOOD } from '../content/todayHub.js';
import { talkOf } from '../core/scoring.js';
import { CALM, DAY_CHECK } from '../content/trust.js';
import { SITUATIONS } from '../content/archetype.js';
import { pairView } from './views.js';
import { safe } from './feed.js';
import * as d from './dom.js';

const es = (t) => d.esc(safe(t));
const elLab = (e) => ELEMENT_LABEL[e] || e || '';
const EL_LINE = { 목: '#65a30d', 화: '#ef4444', 토: '#d97706', 금: '#a8a29e', 수: '#38bdf8' };

/* ── 조각 ─────────────────────────────────────────────── */

const block = (label, inner, style = '') => `<div class="pd-b"${style ? ` style="${style}"` : ''}>`
  + (label ? `<div class="pd-k">${es(label)}</div>` : '')
  + inner + '</div>';

const v = (t, cls = '') => `<div class="pd-v${cls ? ` ${cls}` : ''}">${es(t)}</div>`;
const p = (t, dim = false) => (t ? `<p class="pd-p${dim ? ' dim' : ''}">${es(t)}</p>` : '');
const q = (t) => (t ? `<p class="pd-q">“${es(t)}”</p>` : '');
const rows = (items) => {
  const list = (items || []).filter((x) => x && x[0] && x[1]);
  if (!list.length) return '';
  return `<div class="pd-rows">${list.map(([k, val]) => `<div class="pd-row"><span class="pd-rk">${es(k)}</span><span class="pd-rv">${es(val)}</span></div>`).join('')}</div>`;
};
const list = (items) => {
  const l = (items || []).filter(Boolean);
  return l.length ? `<ul class="pd-list">${l.map((t) => `<li>${es(t)}</li>`).join('')}</ul>` : '';
};
const tags = (items) => {
  const l = (items || []).filter(Boolean);
  return l.length ? `<div class="pd-tags">${l.map((t) => `<span class="pt-chip">${es(t)}</span>`).join('')}</div>` : '';
};
const hand = (t) => (t ? `<span class="pd-hand">${es(t)}</span>` : '');
const action = (label, act, attrs = '') => `<button type="button" class="btn ghost" data-act="${act}" ${attrs}>${es(label)}</button>`;
/* 버튼이 하나도 없으면 빈 줄을 남기지 않는다 (v14.2.0) */
const acts = (btns) => {
  const list = (btns || []).filter(Boolean);
  return list.length ? `<div class="pd-actions">${list.join('')}</div>` : '';
};
const close = '<button type="button" class="btn ghost mt8" data-act="close-sheet">닫기</button>';

const bars = (items) => {
  const max = Math.max(1, ...items.map((x) => x.n));
  return `<div class="pd-bars">${items.map((x) => `<div class="pd-bar"><b>${es(x.k)}</b>`
    + `<i style="width:${x.n ? Math.round(8 + (x.n / max) * 68) : 4}px;background:${x.n ? (x.color || '#a8a29e') : '#d6d3d1'}"></i>`
    + `<span>${x.n}${x.note ? ` · ${es(x.note)}` : ''}</span></div>`).join('')}</div>`;
};

const decMark = (code) => ({ O: '○', X: '×', '△': '△' }[code] || code || '');

/* 오늘 허브에서 항목 하나 꺼내기 — 없으면 빈 객체 */
const item = (h, ch, k) => (h?.chapters || []).find((c) => c.key === ch)?.items?.find((i) => i.key === k) || {};

/* ── 사주 풀이 문구 도우미 (v14.2.0) ─────────────────────────
   팝업 본문 안에 '왜 이 풀이가 나왔는지'를 내 사주·오늘 일진의 실제 값으로 1~2문장 적는다.
   새로운 계산은 하지 않고 core/ 가 이미 낸 값만 쓴다. */
const whyBlock = (text) => (text ? block('사주 풀이', p(text), 'background:#f7fbf2') : '');
const whyLine = (text) => (text ? `<p class="pd-why"><b>사주로 보면</b> ${es(text)}</p>` : '');
const supporterEl = (el) => Object.keys(GENERATES).find((k) => GENERATES[k] === el) || '';
const presserEl = (el) => Object.keys(CONTROLS).find((k) => CONTROLS[k] === el) || '';
const elCount = (sd, e) => Number((sd?.bars || []).find((b) => b.e === e)?.n ?? 0);
/* 받침에 따라 조사를 고른다 — '무진와', '국물를' 같은 어색한 글자가 나오지 않게 */
const hasFinal = (w) => {
  const s = String(w || '').trim();
  if (!s) return false;
  const c = s.charCodeAt(s.length - 1);
  if (c < 0xac00 || c > 0xd7a3) return false;
  return (c - 0xac00) % 28 !== 0;
};
const josa = (w, withFinal, withoutFinal) => `${w}${hasFinal(w) ? withFinal : withoutFinal}`;

/* ══════════════════════════════════════════════════════════
   오늘
   ══════════════════════════════════════════════════════════ */

function todayEnergy(app) {
  const h = app.todayHub;
  const f = app.todayFortune || {};
  const sd = app.sajuDetail;
  const t = app.today;
  const dec = h.summary.decision || {};
  const day = (sd.pillars || []).find((x) => x.isDay) || {};
  const why = `오늘 일진 ${t?.stem || ''}${t?.branch || ''}일의 ${elLab(t?.stemElement)} 기운이 내 일간 ${sd.stem}(${elLab(sd.dayElement)})에게 '${f.relationLabel || ''}'으로 오는 날이에요. 여기에 내 일주 ${josa(`${day.stem || ''}${day.branch || ''}`, '과', '와')} 오늘 지지 ${t?.branch || ''}의 '${f.branchRel || ''}' 관계를 더해 ${h.score}점과 '${dec.label || ''}' 결정이 나왔어요.`;
  return `<h2>오늘의 기운</h2>
    <p class="sub">${es(h.dateLabel)} · ${es(h.iljinLabel)} · ${es(h.elementLabel || `${elLab(t?.stemElement)} 기운`)}</p>
    ${hand(`${h.tierWord} · ${h.score}점 · ${decMark(dec.code)} ${dec.label || ''}`)}
    ${block('오늘 한 줄', v(h.summary.headline || h.summary.line) + p(h.summary.line) + p(f.elementLine, true))}
    ${block('오늘의 기운이 하는 일', v(`${elLab(t?.stemElement)} · ${t?.stem || ''}${t?.branch || ''}일`)
    + p(f.elementImage)
    + p(`위 글자 ${t?.stem}(${elLab(t?.stemElement)})는 그날의 겉, 아래 글자 ${t?.branch}(${elLab(t?.branchElement)})는 속이에요. 오늘은 이 두 글자가 내 판(${day.stem || ''}${day.branch || ''})과 어떻게 만나는지로 봤어요.`))
    }
    ${block('이번 주에서 오늘', p(item(h, 'day', 'week').body))}
    ${block('오늘 결정', v(`${decMark(dec.code)} ${dec.label}`) + p(dec.why))}
    ${whyBlock(why)}
    ${block('점수 읽는 법', p(CALM.score))}
    ${block('계산에 쓴 값', rows([
    ['오늘 일진', `${t?.stem || ''}${t?.branch || ''}일 · ${elLab(t?.stemElement)}/${elLab(t?.branchElement)}`],
    ['내 일간', `${sd.stem}(${sd.stemHanja}) · ${elLab(sd.dayElement)}`],
    ['내 일주', `${day.stem || ''}${day.branch || ''}일`],
    ['일간 관계', f.relationLabel || ''],
    ['지지 관계', `${f.branchRel || ''} ${f.branchLine || ''}`.trim()],
  ]))}
    ${acts([action('시간대별 운세', 'open-flow-sheet')])}
    ${close}`;
}

function todayAreas(app) {
  const f = app.todayFortune || {};
  const h = app.todayHub;
  const sd = app.sajuDetail;
  const t = app.today || {};
  const pts = f.points || [];
  return `<h2>분야별 운세</h2>
    <p class="sub">${es(h.dateLabel)} · ${es(f.tierLabel || h.tierWord)} · ${h.score}점</p>
    ${hand(f.tip || '한 줄씩 읽으면 오늘 쓸 게 보여요')}
    ${pts.map((x) => block(x.k, p(x.v))).join('')}
    ${f.branchLine ? block('아래 글자가 말하는 것', p(f.branchLine)) : ''}
    ${block('오늘 카드 한 장에 담긴 말', p(h.amulet), 'background:#fef3c7')}
    ${whyBlock(`오늘 일진 ${t.stem || ''}${t.branch || ''}일의 ${elLab(t.stemElement)} 기운이 내 일간 ${sd.stem}(${elLab(sd.dayElement)})에게 '${f.relationLabel || ''}'으로 닿는 날이에요. 일·돈·사람 세 갈래 풀이도 이 관계를 기준으로 골랐어요.`)}
    ${close}`;
}

function todayCaution(app) {
  const h = app.todayHub;
  const f = app.todayFortune || {};
  const checks = item(h, 'night', 'checks').checks || [];
  const dec = h.summary.decision || {};
  const sw = app.self?.balance;
  const level = dec.code === 'X' ? 'bad' : 'caution';
  const sd = app.sajuDetail;
  const t = app.today || {};
  return `<h2>오늘 조심할 것</h2>
    <p class="sub">${es(h.dateLabel)} · ${es(dec.label)} 쪽으로 기운 날</p>
    ${hand('이 하나만 피하면 하루가 편해져요')}
    ${block('피할 실수', v(h.summary.mistake) + p(`오늘은 '${dec.label || ''}' 쪽이라, 평소보다 말과 판단이 앞서기 쉬워요.`), 'background:#fee2e2')}
    ${block('몸이 먼저 보내는 신호', v(sw?.label || '') + p(sw?.tip || h.summary.line))}
    ${block('오늘 덜어낼 것', list([f.lucky?.avoid, ...(app.dailyWellbeing?.avoid || [])]))}
    ${block('그래도 급하면 이렇게', list(DAY_CHECK[level]))}
    ${whyBlock(`오늘 일진 ${t.stem || ''}${t.branch || ''}일이 내 일간 ${sd.stem}(${elLab(sd.dayElement)})에게 '${f.relationLabel || ''}'으로 와서 '${dec.label || ''}' 신호가 떴어요.${sw?.label ? ` 내 컨디션 기준(${sw.label})도 같이 봤어요.` : ''} 그래서 평소보다 말과 판단이 앞서기 쉬운 쪽을 조심할 것으로 골랐어요.`)}
    ${checks.length ? block('오늘 챙길 것', checks.map((c) => `<button class="chk${app.checks?.[c.id] ? ' on' : ''}" data-act="check-item" data-check="${c.id}"><span class="box" aria-hidden="true"></span><span class="tx">${es(c.text)}</span></button>`).join('')) : ''}
    ${block('범위를 좁혀 두면', p(CALM.calendar, true))}
    ${acts([action('오늘의 기운', 'detail', 'data-key="today-energy"')])}
    ${close}`;
}

function todayLucky(app) {
  const h = app.todayHub;
  const f = app.todayFortune || {};
  const l = f.lucky || {};
  const bite = item(h, 'night', 'bite');
  const sd = app.sajuDetail || {};
  const t = app.today || {};
  const me = app.me || {};
  const luckyElRaw = GENERATES[t.stemElement] || '';
  const luckyEl = elLab(luckyElRaw);
  const myEl = elLab(sd.dayElement);
  const weakRaw = sd.weak?.e || me.lacking || '';
  const strongRaw = sd.strong?.e || me.dominant || '';
  const weakN = elCount(sd, weakRaw);
  const lackRaw = me.lacking || weakRaw;
  const lackN = elCount(sd, lackRaw);
  const food = FOOD[lackRaw] || '';
  const rel = f.relationLabel || '';
  const iljin = `${t.stem || ''}${t.branch || ''}`;
  const tStemEl = elLab(t.stemElement);
  const tBranchEl = elLab(t.branchElement);
  /* 오늘 기운(일진)이 낳아주는 기운이 오늘의 색·방향·장소 — 내 판의 빈 자리와 겹치는지도 같이 본다 */
  const luckyBalance = weakRaw === luckyElRaw
    ? `마침 내 판에서 ${luckyEl} 기운이 ${weakN}개로 가장 적어 비어 있는 자리인데, 오늘 이 기운을 같이 채워 줄 수 있어요.`
    : strongRaw === luckyElRaw
      ? `내 판에는 ${luckyEl} 기운이 넘치는 편이라, 옷 한 조각처럼 작게만 곁들이는 게 좋아요.`
      : `내 일간 ${sd.stem}(${myEl})에게 오늘 기운이 '${rel}'으로 오는 날이라, 이 기운을 작게 곁들이면 한결 수월해요.`;
  return `<h2>행운 3종</h2>
    <p class="sub">오늘 손에 쥐면 좋은 색·방향·장소·시간</p>
    ${hand('크게 바꾸지 않아도, 하나만 바꿔보세요')}
    ${block('색', v(l.color || '–')
    + `<div class="pd-tags"><span class="pt-chip" style="background:${l.colorHex || '#fffefa'}">오늘의 색</span></div>`
    + p('가방·지갑·입는 옷 한 조각이면 충분해요.')
    + whyLine(`오늘 천간 ${t.stem || ''} — ${josa(tStemEl, '이', '가')} 낳아주는 ${luckyEl} 기운에서 오늘의 색을 골랐어요. ${luckyBalance}`))}
    ${block('방향', v(l.direction || '–')
    + p('앉는 자리나 걷는 코스를 그쪽으로 잡아보세요.')
    + whyLine(`오늘 천간 ${t.stem || ''} — ${josa(tStemEl, '이', '가')} 낳아주는 ${luckyEl} 기운을 따라 고른 방향이 ${josa(l.direction || '', '이에요', '예요')}. 내 일간 ${sd.stem}(${myEl})에게 오늘 일진 ${iljin}일이 '${rel}'으로 오니, 자리나 걷는 길을 그쪽으로 잡으면 기운을 부드럽게 받아요.`))}
    ${block('장소', v(l.place || '–')
    + p('커피 한 잔을 들고 앉을 곳을 여기로 정해두면 좋아요.')
    + whyLine(`오늘 일진 ${iljin}일의 ${tStemEl}·${tBranchEl} 기운이 낳아주는 ${luckyEl} 쪽 자리라 ${josa(l.place || '', '을', '를')} 오늘의 장소로 골랐어요. ${luckyBalance}`))}
    ${block('시간', v(h.golden || '–')
    + p(item(h, 'day', 'golden').body)
    + whyLine(`오늘 천간 ${t.stem || ''}(${tStemEl})의 기운이 제일 또렷하게 도는 시간대가 ${josa(h.golden || '', '이에요', '예요')}. 내 일간 ${sd.stem}(${myEl})에게 오늘 기운이 '${rel}'으로 오는 날이라, 이때 제일 중요한 일 하나를 놓으면 힘이 덜 들어요.`))}
    ${bite.body ? block('기분 풀리는 한 입', p(bite.body) + tags((bite.chips || []).map((c) => `${c.k} ${c.v}`))
    + whyLine(`내 판에서 ${elLab(lackRaw)} 기운이 ${lackN}개로 가장 적어서, 그 자리를 채워 줄 ${josa(food, '을', '를')} 오늘의 한 입으로 골랐어요. 오늘 일진 ${iljin}일이 '${rel}'으로 오는 날이라, 몸부터 편하게 만들어 두면 하루가 덜 힘들어요.`)) : ''}
    ${acts([action('오늘의 기운', 'detail', 'data-key="today-energy"')])}
    ${close}`;
}

function todayQuote(app) {
  const h = app.todayHub;
  const checks = item(h, 'night', 'checks').checks || [];
  const f = app.todayFortune || {};
  const sd = app.sajuDetail || {};
  const t = app.today || {};
  return `<h2>오늘의 한마디</h2>
    <p class="sub">${es(h.dateLabel)} · 하루 한 번 떠올리면 되는 한 줄</p>
    ${block('오늘의 부적', v(h.amulet, 'lg') + p('아침에 한 번, 잠들기 전에 한 번 떠올려 보세요.'), 'background:#fef3c7')}
    ${block('그래서 오늘', p(h.summary.headline || h.summary.line))}
    ${block('비울 것 하나', p(item(h, 'night', 'empty').body))}
    ${block('은근히 들어오는 기회', p(item(h, 'night', 'chance').body))}
    ${block('잠들기 전에 털고 갈 생각', p(item(h, 'night', 'night').body))}
    ${checks.length ? block('오늘 하나만 챙긴다면', list(checks.map((c) => c.text))) : ''}
    ${whyBlock(`오늘의 한마디는 오늘 일진 ${t.stem || ''}${t.branch || ''}일이 내 일간 ${sd.stem}(${elLab(sd.dayElement)})에게 '${f.relationLabel || ''}'으로 오는 날을 보고 골랐어요. 오늘 조심할 쪽이 '${f.lucky?.avoid || ''}'라서, 그 반대쪽을 부적으로 남긴 거예요.`)}
    ${acts([action('처방 전체 보기', 'open-prescription')])}
    ${close}`;
}

function todayPeople(app) {
  const h = app.todayHub;
  const f = app.todayFortune || {};
  const sd = app.sajuDetail || {};
  const t = app.today || {};
  const talk = item(h, 'people', 'talk');
  const match = item(h, 'people', 'people-match');
  const attract = item(h, 'people', 'attract').rows || [];
  const handle = item(h, 'people', 'handle');
  const words = item(h, 'people', 'words');
  const gap = item(h, 'people', 'gap');
  const links = (match.links || []).map((l) => `<button class="chk" data-act="open-person" data-id="${d.esc(l.id)}"><span class="box" aria-hidden="true"></span><span class="tx">${es(l.name)} · ${l.score}점 · ${es(l.line)}</span></button>`).join('');
  return `<h2>사람 만날 때</h2>
    <p class="sub">${es(h.dateLabel)} · 오늘 톡과 만남에 쓰는 말</p>
    ${hand('오늘은 이 말투가 잘 먹혀요')}
    ${block('오늘 잘 먹히는 말투', p(talk.body))}
    ${block('잘 붙는 사람 · 피할 사람', p(match.body) + links + (match.empty ? p(match.empty, true) : ''))}
    ${attract.length ? block('사람이 끌리는 자리', rows(attract.map((r) => [r.k, r.v]))) : ''}
    ${block('누가 건드려도 넘기는 법', p(handle.body))}
    ${block('입 밖에 내지 말 말', p(words.body), 'background:#fee2e2')}
    ${gap.body ? block('겉과 속이 다른 이유', p(gap.body), 'background:#dbeafe') : ''}
    ${whyBlock(`내 일간 ${sd.stem}(${elLab(sd.dayElement)})을 낳아주는 기운은 ${elLab(supporterEl(sd.dayElement))}, 누르는 기운은 ${josa(elLab(presserEl(sd.dayElement)), '이에요', '예요')}. 오늘 일진 ${t.stem || ''}${t.branch || ''}일이 '${f.relationLabel || ''}'으로 오는 날이라, 그 기운을 가진 사람이 평소보다 잘 붙거나 말이 엇갈리기 쉽게 봤어요.`)}
    ${acts([action('오늘의 기운', 'detail', 'data-key="today-energy"')])}
    ${close}`;
}

function todayBody(app) {
  const w = app.dailyWellbeing;
  const h = app.todayHub;
  const f = app.todayFortune || {};
  const sd = app.sajuDetail || {};
  const t = app.today || {};
  if (!w) {
    return `<h2>오늘 컨디션</h2>
      <p class="sub">${es(h.dateLabel)} · 체질 안내</p>
      ${block('지금도 볼 수 있는 것', v(h.summary.line) + p('출생시간을 넣으면 오늘 컨디션 패턴까지 맞춰 드려요.'))}
      ${whyBlock(`출생시간이 없어서 연·월·일 세 기둥과 오늘 일진만으로 봤어요. 내 일간 ${sd.stem || ''}(${elLab(sd.dayElement)})에게 오늘 ${t.stem || ''}${t.branch || ''}일이 '${f.relationLabel || ''}'으로 오는 것까지 반영했어요.`)}
      ${acts([action('출생시간 넣기', 'edit-me-time'), action('오늘의 기운', 'detail', 'data-key="today-energy"')])}
      ${close}`;
  }
  const cond = w.today?.condition || {};
  const meals = w.meals || [];
  const eat = w.eat || [];
  return `<h2>오늘 컨디션</h2>
    <p class="sub">${es(w.label)} 체질 · ${es(cond.label || '오늘 컨디션')}</p>
    ${hand('오늘은 몸이 먼저예요 — 하나만 챙겨도 달라요')}
    ${block('오늘 상태', v(cond.line || w.today?.line || '') + p(w.body))}
    ${whyBlock(`내 판에서 ${w.from === 'yongsin' ? '살리는 기운' : '비어 있는 기운'}인 ${josa(elLab(w.element), '을', '를')} 체질 기준으로 잡았어요. 오늘 일진 ${t.stem || ''}${t.branch || ''}일의 ${elLab(t.stemElement)} 기운이 내 일간 ${sd.stem || ''}(${elLab(sd.dayElement)})에게 '${f.relationLabel || ''}'으로 오고, 컨디션은 '${w.today?.condition?.label || ''}' 쪽이라 둘을 겹쳐 오늘 끼니와 컨디션을 골랐어요.`)}
    ${meals.length ? block('오늘 끼니', meals.map((m) => `<div class="pd-row"><span class="pd-rk">${es(m.when)}</span><span class="pd-rv">${es(m.menu || m.base)}${m.extra && !String(m.menu || '').includes(m.extra) ? ` — ${es(m.extra)}` : ''}</span></div>`).join('')) : ''}
    ${block('오늘 입에', list(eat.map((x) => `${x.name || x}${x.why ? ` — ${x.why}` : ''}`)) )}
    ${block('잠', p(w.sleep))}
    ${block('움직임', p(w.workout || (w.activity || [])[0] || ''))}
    ${block('덜어낼 것', list(w.avoid || []), 'background:#fee2e2')}
    ${block('오늘 챙길 색·방위·장소', p(h.golden || '') + p(item(h, 'night', 'bite').body, true))}
    ${acts([action('행운 3종', 'detail', 'data-key="today-lucky"')])}
    ${close}`;
}

function todayWork(app) {
  const h = app.todayHub;
  const f = app.todayFortune || {};
  const sd = app.sajuDetail || {};
  const t = app.today || {};
  const it = (k) => item(h, 'work', k);
  const cards = ['worktime', 'money', 'focus', 'distract'].map((k) => it(k)).filter((x) => x.body);
  return `<h2>일하고 돈 쓸 때</h2>
    <p class="sub">${es(h.dateLabel)} · 오늘 걸리는 것들</p>
    ${hand('일 하나만 골라 끝까지')}
    ${cards.map((x) => block(x.title, p(x.body))).join('')}
    ${whyBlock(`오늘 일진 ${t.stem || ''}${t.branch || ''}일이 내 일간 ${sd.stem}(${elLab(sd.dayElement)})에게 '${f.relationLabel || ''}'으로 오는 날이에요. 내 판의 ${sd.strong?.label || ''} 기운이 넘치고 ${josa(sd.weak?.label || '', '이', '가')} 비어 있는 것까지 겹쳐 일·지갑·집중·딴길 네 갈래를 골랐어요.`)}
    ${block('오늘 바로 할 것', v(h.summary.move, 'lg'), 'background:#dcfce7')}
    ${acts([action('오늘의 기운', 'detail', 'data-key="today-energy"')])}
    ${close}`;
}

/* ══════════════════════════════════════════════════════════
   내 사주
   ══════════════════════════════════════════════════════════ */

function meIlju(app) {
  const sd = app.sajuDetail;
  const r = app.self;
  const day = (sd.pillars || []).find((x) => x.isDay) || {};
  const panel = sd.panels?.day || {};
  const story = (sd.story?.pillars || []).find((x) => x.key === 'day') || {};
  const sinsal = sd.sinsalStory?.groups?.find((g) => g.key === 'day');
  const sal = sinsal ? [...(sinsal.core || []), ...(sinsal.secondary || [])] : [];
  const hidden = (panel.hidden || []).map((x) => `${x.tag || '속마음'} — ${x.god || ''}(${elLab(x.element)})`);
  return `<h2>내 일주</h2>
    <p class="sub">${es(day.stem)}${es(day.branch)}일주 · ${es(sd.dayPoint)} · ${es(r.character.nickname)}</p>
    ${hand(`나를 뜻하는 자리 · ${day.stemHanja || ''}${day.branchHanja || ''}`)}
    ${block('한 줄로', v(sd.dayPoint, 'lg') + p(r.character.tag) + p(r.innate))}
    ${story.headline ? block(`${story.label || '일주'} · ${story.field || ''}`, v(story.headline) + p(story.body) + p(story.clause, true)) : ''}
    ${panel.lead ? block(`${panel.label || '일주'}를 읽는 법`, p(panel.lead) + p(panel.stageText, true)) : ''}
    ${(panel.rows || []).map((row) => block(`${row.tag} — ${row.name}`, v(row.plain) + p(row.desc) + p(row.read))).join('')}
    ${hidden.length ? block('이 자리의 속마음', list(hidden)) : ''}
    ${panel.stagePlain ? block('12운성', v(panel.stage || '') + p(panel.stagePlain)) : ''}
    ${story.hidden ? block('겉과 속', p(story.hidden), 'background:#dbeafe') : ''}
    ${sal.length ? block('이 자리에 앉은 신살', sal.map((s) => `<div class="tgh"><span class="tghk">${s.good ? '도움' : '조심'}</span><span class="tghm"><b>${es(s.name)}</b><span>${es(s.plain || '')}</span></span></div><p class="pd-p dim" style="margin:2px 0 6px 0">${es(s.at || s.desc || '')}</p>`).join('')) : ''}
    ${whyBlock(`일주는 태어난 날의 간지(${day.stem}${day.branch})로, 사주에서 나를 뜻하는 자리예요. 일간 ${sd.stem}(${elLab(sd.dayElement)}), 아래 글자 ${day.branch}(${elLab(day.branchElement)}) 기운이 만나 '${sd.dayPoint}' 쪽으로 읽히고, ${sd.strength?.plain || ''}·${sd.geukguk?.name || ''}까지 겹친 풀이에요.`)}
    ${acts([action('일간 자세히', 'detail', 'data-key="me-daystem"')])}
    ${close}`;
}

function meDaystem(app) {
  const sd = app.sajuDetail;
  const day = (sd.pillars || []).find((x) => x.isDay) || {};
  const stem = sd.stem;
  const stemHtml = `<div class="pd-v lg"><span style="font-size:26px">${es(sd.stemHanja || '')}</span> ${es(stem)} · ${es(elLab(sd.dayElement))}</div>`;
  return `<h2>일간 ${es(stem)}</h2>
    <p class="sub">${es(sd.stemImage || '')} · ${es(sd.stemVerb || '')} 사람</p>
    ${hand('사주에서 나 자신을 뜻하는 글자')}
    ${block('일간', stemHtml + p(`${sd.stemImage ? `${sd.stemImage}처럼 ` : ''}${sd.stemVerb || ''} 쪽으로 삶이 흐르는 사람이라는 뜻이에요.`))}
    ${block('겉으로 보이는 나', v(sd.dayPoint) + p(sd.dayElementLabel || elLab(sd.dayElement)))}
    ${block('가까운 사람에게 보이는 나', p(app.self.character.fact))}
    ${block('일간이 만드는 생활', rows([
    ['나를 살리는 기운', `${sd.yongsin?.label || ''} — ${(sd.yongsin?.how || [])[0] || ''}`],
    ['비어 있는 기운', `${sd.weak?.label || ''} — ${sd.weak?.text || ''}`],
    ['강한 기운', `${sd.strong?.label || ''} — ${sd.strong?.text || ''}`],
    ['격', `${sd.geukguk?.name || ''} · ${sd.geukguk?.plain || ''}`],
  ]))}
    ${block('오늘 이 글자가 받는 기운', p(`${app.todayHub?.summary?.line || ''}`))}
    ${whyBlock(`일간 ${josa(sd.stem, '은', '는')} 태어난 날의 천간으로, 내가 타고난 ${elLab(sd.dayElement)} 기운을 대표해요. 내 판에서 ${elLab(sd.dayElement)} 기운이 ${sd.strength?.plain || ''} 쪽이고 살리는 기운이 ${josa(sd.yongsin?.label || elLab(sd.yongsin?.element), '이라서', '라서')} 이 성향 풀이가 나왔어요.`)}
    ${acts([action('오행과 성향', 'detail', 'data-key="me-element"')])}
    ${close}`;
}

function meNickname(app) {
  const sd = app.sajuDetail;
  const r = app.self;
  const sum = sd.story?.summary || {};
  return `<h2>내 별명</h2>
    <p class="sub">${es(r.character.nickname)} · ${es(r.character.tag)}</p>
    ${hand('사주 네 기둥을 겹쳐서 붙인 이름이에요')}
    ${block('한 줄로 보는 나', v(r.character.nickname, 'lg') + p(r.character.tag) + p(r.innate))}
    ${block('가까운 사람에게 보이는 나', p(r.character.fact))}
    ${sum.headline ? block(`네 기둥 한 줄 · ${sum.title || ''}`, v(sum.headline) + list(sum.paragraphs || [])) : ''}
    ${block('이 별명이 나온 자리', rows([
    ['일주', `${sd.pillars.find((x) => x.isDay)?.stemHanja || ''}${sd.pillars.find((x) => x.isDay)?.branchHanja || ''} · ${sd.dayPoint}`],
    ['일간', `${sd.stem} · ${elLab(sd.dayElement)}`],
    ['격', `${sd.geukguk?.name || ''} · ${sd.geukguk?.plain || ''}`],
    ['강약', sd.strength?.plain || ''],
  ]))}
    ${whyBlock(`별명은 네 기둥을 겹쳐 붙인 이름이에요. 일주 ${sd.pillars.find((x) => x.isDay)?.stem || ''}${sd.pillars.find((x) => x.isDay)?.branch || ''}, 일간 ${sd.stem}(${elLab(sd.dayElement)}), 격 ${sd.geukguk?.name || ''}, 강약 ${sd.strength?.plain || ''} — 이 네 가지를 합쳐서 '${r.character.nickname}'이라는 별명이 붙었어요.`)}
    ${acts([action('일주 자세히', 'detail', 'data-key="me-ilju"')])}
    ${close}`;
}

function meElement(app) {
  const sd = app.sajuDetail;
  const max = Math.max(1, ...(sd.bars || []).map((b) => b.n));
  const barHtml = bars((sd.bars || []).map((b) => ({
    k: b.label,
    n: b.n,
    color: EL_LINE[b.e],
    /* 같은 개수면 같은 표기 — 넘침/부족 모두 개수 기준 */
    note: (sd.emptyEls || []).includes(b.e) && b.n <= 1 ? '부족' : ((sd.overflowing || []).includes(b.e) ? '넘침' : ''),
  })));
  const life = sd.strong?.life || {};
  const wlife = sd.weak?.life || {};
  return `<h2>오행과 성향</h2>
    <p class="sub">${es(sd.strength?.plain || '')}${sd.strength?.innerPct != null ? ` · 내 편 ${sd.strength.innerPct}%` : (sd.strength?.score != null ? ` · 균형 ${sd.strength.score}점` : '')}</p>
    ${hand(`가장 많은 기운 ${(sd.overflowing || []).map((e) => elLab(e)).join('·') || sd.strong?.label || ''} · 가장 적은 기운 ${(sd.emptyEls || []).map((e) => elLab(e)).join('·') || sd.weak?.label || ''}`)}
    ${block('오행 분포', barHtml + p(`다섯 기운을 세어 봤어요. 한쪽이 많으면 그쪽으로 삶이 기울고, 비어 있으면 그 자리에서 먼저 지쳐요.`, true))}
    ${block('십성 분포', bars((sd.godBars || []).map((g) => ({ k: g.label, n: g.n, color: '#d97706', note: `${g.pct}%` })))
    + p(`${(sd.godBars || []).slice().sort((a, b) => b.n - a.n).slice(0, 2).map((g) => `${g.label} ${g.pct}%`).join(' · ')}가 앞서요. 이 기운이 오늘 쓰는 방식까지 정해요.`, true))}
    ${block('넘치는 기운 — ' + (sd.strong?.label || ''), v(sd.strong?.label || '') + p(sd.strong?.text)
    + rows([['성격', life.personality], ['일할 때', life.work], ['몸', life.condition], ['사람 사이', life.relation]]), 'background:#fee2e2')}
    ${block('비어 있는 기운 — ' + (sd.weak?.label || ''), v(sd.weak?.label || '') + p(sd.weak?.text)
    + rows([['성격', wlife.personality], ['일할 때', wlife.work], ['몸', wlife.condition], ['사람 사이', wlife.relation]]), 'background:#dbeafe')}
    ${(sd.weak?.also || []).length ? block('겹쳐 비는 자리', v((sd.weak.also || []).join(' · ')) + p('이 자리까지 같이 비면 컨디션이 먼저 흔들려요.')) : ''}
    ${block('채우는 법', list(sd.weak?.fills || []) + p('큰 결심보다 매일 반복되는 작은 동작이 빈칸을 채워요.', true))}
    ${block('기둥 사이 관계', list((sd.relations || []).map((r) => `${r.type} — ${r.text}`)) + p('합은 서로 붙는 자리, 충은 부딪히는 자리예요. 좋고 나쁨이 아니라 쓰는 방식이 달라요.', true))}
    ${sd.gongmangStory?.desc ? block('공망 — 비워둔 자리', p(sd.gongmangStory.desc) + p(sd.gongmangStory.metaphor, true) + list(sd.gongmangStory.how || [])) : ''}
    ${whyBlock(`오행 개수는 네 기둥 여덟 글자에서 ${(sd.bars || []).map((b) => `${b.label} ${b.n}`).join(' · ')} — 이렇게 셌어요. 가장 많은 ${josa(sd.strong?.label || '', '이', '가')} 넘치는 쪽, 가장 적은 ${josa(sd.weak?.label || '', '이', '가')} 빈 자리로 보고${sd.strength?.innerPct != null ? ` 내 편 ${sd.strength.innerPct}% 대 바깥 ${sd.strength.outerPct}%까지 더해` : ''} 성향을 읽었어요.`)}
    ${acts([action('성격·강점', 'detail', 'data-key="me-strong"')])}
    ${close}`;
}

function meStrong(app) {
  const sd = app.sajuDetail;
  const areas = Object.fromEntries((sd.areas || []).map((a) => [a.key, a]));
  const life = sd.strong?.life || {};
  return `<h2>성격 · 강점</h2>
    <p class="sub">${es(sd.geukguk?.name || '')} · ${es(sd.strength?.plain || '')}</p>
    ${hand('내 힘이 어디서 세게 나오는지')}
    ${block('강점 한 줄', v(sd.geukguk?.plain || '') + p(sd.geukguk?.desc) + p(sd.geukguk?.basis, true))}
    ${block('넘치는 기운이 만드는 것', v(sd.strong?.label || '') + p(sd.strong?.text)
    + rows([['성격', life.personality], ['일할 때', life.work], ['몸', life.condition], ['사람 사이', life.relation]]), 'background:#dcfce7')}
    ${block('먹히는 일', v(sd.geukguk?.fit || ''))}
    ${['work', 'money', 'love', 'people'].map((k) => {
    const a = areas[k];
    return a ? block(`${a.title} — ${a.head}`, p(a.body) + p(a.tip, true)) : '';
  }).join('')}
    ${block('강약 점수', `<div class="pd-num">${sd.strength?.score ?? 50}<i>점</i></div>` + p(sd.strength?.desc))}
    ${whyBlock(`격 ${josa(sd.geukguk?.name || '', '은', '는')} 월지 본기로 잡았고, 강약 점수 ${sd.strength?.score ?? '–'}점이 ${sd.strength?.plain || ''} 쪽이에요. 넘치는 기운 ${josa(sd.strong?.label || '', '과', '와')} 십성 분포에서 앞선 ${sd.godTopLabel || ''} 쪽을 합쳐 이 강점 풀이가 나왔어요.`)}
    ${acts([action('채울 기운', 'detail', 'data-key="me-fill"')])}
    ${close}`;
}

function meWeak(app) {
  const sd = app.sajuDetail;
  const life = sd.weak?.life || {};
  return `<h2>약점 · 조심할 점</h2>
    <p class="sub">${es(sd.weak?.label || '')} 기운이 비어 있는 자리 · 일주 성질과는 다른 층이에요</p>
    ${hand('약점이 아니라, 채워야 할 자리예요')}
    ${block('비어 있는 기운', v(`${sd.weak?.label || ''}이 비면 — ${sd.weak?.text || ''}`) + p(`일주(${sd.stem}${(sd.pillars || []).find((x) => x.isDay)?.branch || ''})는 ${sd.dayPoint} 쪽인데, ${sd.weak?.label || ''} 자리가 비어서 그 힘이 약해지는 거예요. 둘은 다른 층이라 같이 봐야 해요.`), 'background:#fee2e2')}
    ${block('생활에서 이렇게 나와요', rows([['성격', life.personality], ['일할 때', life.work], ['몸', life.condition], ['사람 사이', life.relation]]))}
    ${block('채우는 법', list(sd.weak?.fills || []))}
    ${(sd.weak?.also || []).length ? block('겹쳐 비는 자리', v((sd.weak.also || []).join(' · '))) : ''}
    ${block('오늘 미리 막는 법', p(app.self?.balance?.tip || '') + p(CALM.score, true))}
    ${whyBlock(`네 기둥에서 ${sd.weak?.label || ''} 기운이 ${elCount(sd, sd.weak?.e)}개로 가장 적어 빈 자리로 봤어요. 일간 ${sd.stem}(${elLab(sd.dayElement)})에게 ${josa(sd.weak?.label || '', '이', '가')} 약해지는 쪽이라 이 조심할 점 풀이가 붙었어요.`)}
    ${acts([action('오늘 조심할 것', 'detail', 'data-key="today-caution"')])}
    ${close}`;
}

function meFit(app) {
  const sd = app.sajuDetail;
  const areas = Object.fromEntries((sd.areas || []).map((a) => [a.key, a]));
  const fit = String(sd.geukguk?.fit || '').split(' · ').filter(Boolean);
  return `<h2>잘 맞는 일</h2>
    <p class="sub">${es(sd.geukguk?.name || '')} · 내 이름을 걸 수 있는 자리</p>
    ${hand('시키는 일보다 내가 정한 일')}
    ${block('맞는 자리', v(fit[0] || sd.geukguk?.plain || '') + tags(fit.slice(1)) + p(sd.geukguk?.desc))}
    ${areas.work ? block(areas.work.title, v(areas.work.head) + p(areas.work.body) + p(areas.work.tip, true)) : ''}
    ${areas.money ? block(areas.money.title, v(areas.money.head) + p(areas.money.body) + p(areas.money.tip, true)) : ''}
    ${block('일할 때 조심할 것', p(areas.work?.tip || '') + p(sd.strength?.desc, true))}
    ${whyBlock(`십성 분포에서 ${sd.godTopLabel || ''} 쪽이 앞서고 격이 ${sd.geukguk?.name || ''}(${sd.geukguk?.plain || ''})이에요. 그 기운을 쓰는 자리를 '잘 맞는 일'로 골랐어요.`)}
    ${acts([action('성격·강점', 'detail', 'data-key="me-strong"')])}
    ${close}`;
}

function meFill(app) {
  const sd = app.sajuDetail;
  const y = sd.yongsin || {};
  return `<h2>채울 기운</h2>
    <p class="sub">${es(y.label || '')} · ${es(elLab(y.element))}</p>
    ${hand('모자란 걸 억지로 채우지 말고, 생활에 섞어요')}
    ${block('왜 이 기운인가', v(y.label || '') + p(y.why))}
    ${block('생활에서 채우는 법', list(y.how || []))}
    ${(y.stems || []).length ? block('이 기운의 글자', tags(y.stems.map((s) => `${s}`)) + p('이름·색·소재를 고를 때 이쪽을 먼저 보세요.', true)) : ''}
    ${block('비어 있는 기운과 같이 보면', v(sd.weak?.label || '') + p(sd.weak?.text) + list(sd.weak?.fills || [])
    + (y.element && sd.weak?.e && y.element !== sd.weak.e
      ? p(`비어 있는 기운은 ${sd.weak.label}, 지금 나를 살리는 순서는 ${elLab(y.element)}이에요. 채울 때는 ${elLab(y.element)}부터, 부족한 자리는 생활 습관으로 같이 메워요.`, true)
      : ''), 'background:#dbeafe')}
    ${block('오늘 바로', p(`오늘은 ${(y.how || [])[0] || '작은 하나'}부터 해보세요. 하루에 하나면 충분해요.`), 'background:#fef3c7')}
    ${whyBlock(`내 판에서 ${josa(sd.strong?.label || '', '이', '가')} 넘치고 ${josa(sd.weak?.label || '', '이', '가')} 비어 ${sd.strength?.plain || ''}으로 봤어요. 그래서 지금 나를 살리는 기운을 ${y.label || elLab(y.element)}으로 잡았어요.`)}
    ${acts([action('오행과 성향', 'detail', 'data-key="me-element"')])}
    ${close}`;
}

function meDaeun(app) {
  const sd = app.sajuDetail;
  const cur = sd.daeun?.current;
  const next = sd.daeun?.next;
  const list_ = sd.daeun?.list || [];
  return `<h2>10년 대운</h2>
    <p class="sub">${cur ? `${cur.ganzhi} · ${cur.stemGod} · ${cur.startAge}–${cur.endAge}살` : '대운을 보려면 출생시간이 필요해요'}</p>
    ${hand(cur ? cur.tip : '시간을 넣으면 10년 대운이 열려요')}
    ${cur ? block(`지금 10년 · ${cur.startAge}–${cur.endAge}살`, v(`${cur.ganzhi} ${cur.stemGod} 대운`) + p(cur.tip)
    + rows([['천간', `${cur.stem} · ${cur.stemGod}`], ['지지', `${cur.branch} · ${cur.branchGod || ''}`], ['12운성', cur.stage || ''], ['신살', (cur.sal || []).join(' · ') || '없음']]), 'background:#dcfce7') : ''}
    ${next ? block(`다음 10년 · ${next.startAge}–${next.endAge}살`, v(`${next.ganzhi} ${next.stemGod} 대운`) + p(next.tip)) : ''}
    ${block('10년마다 자리가 바뀌어요', list_.map((x) => `<div class="pd-row"><span class="pd-rk">${x.startAge}–${x.endAge}살</span><span class="pd-rv">${es(x.ganzhi)} · ${es(x.stemGod)}${x.tip ? ` — ${es(x.tip)}` : ''}</span></div>`).join(''))}
    ${block('대운 읽는 법', p('10년은 큰 방향이에요. 그 안에서 올해·이달이 실제 하루를 정해요. 그래서 대운이 좋아도 오늘을 대충 넘기면 체감이 안 나요.', true))}
    ${whyBlock(cur
    ? `대운은 태어난 달을 기준으로 10년마다 바뀌는 큰 자리예요. 지금은 ${cur.ganzhi}(${cur.stemGod}) 대운이 내 일간 ${sd.stem}(${elLab(sd.dayElement)})에게 '${cur.stemGod}' 자리로 오는 10년이라 이렇게 풀이했어요.`
    : `대운은 출생시간까지 있어야 열려요. 지금은 올해·이달 운세만 내 일간 ${sd.stem}(${elLab(sd.dayElement)}) 기준으로 봤어요.`)}
    ${acts([action('올해·이달 운세', 'detail', 'data-key="me-year"')])}
    ${close}`;
}

function meYear(app) {
  const sd = app.sajuDetail;
  const y = sd.year || {};
  const m = sd.month || {};
  const chips = (app.yearChips || []).slice(0, 12);
  return `<h2>${es(y.label || '올해')} 운세</h2>
    <p class="sub">${es(y.pillar || '')} ${es(y.stemGod || '')} · 이달 ${es(m.pillar || '')} ${es(m.stemGod || '')}</p>
    ${hand('올해 운 안에서 이달을 봐요')}
    ${block(`올해 · ${y.label || ''}`, v(y.head) + p(y.body)
    + rows([['기둥', `${y.pillar || ''} ${y.stemGod || ''}`], ['기운', elLab(y.element)], ['기회', y.chance], ['조심', y.caution], ['아래 글자', y.branchLine]]))}
    ${block(`이달 · ${m.label || ''}`, v(m.head) + p(m.body)
    + rows([['기둥', `${m.pillar || ''} ${m.stemGod || ''}`], ['기회', m.chance], ['조심', m.caution], ['아래 글자', m.branchLine]]), 'background:#fef3c7')}
    ${chips.length ? block('12달 한눈에', `<div class="ychips">${chips.map((c) => `<button class="ychip ${c.level}" data-act="detail" data-key="cal-month" data-arg="${c.month}"><b>${c.month}월</b><span>${es(c.word)}</span><span>${es(c.pillar)} · ${es(c.stemGod)}</span></button>`).join('')}</div>` + p('달을 누르면 그 달 이야기를 더 볼 수 있어요.', true)) : ''}
    ${whyBlock(`올해 기둥 ${y.pillar || ''}(${y.stemGod || ''})의 ${elLab(y.element)} 기운과 이달 기둥 ${m.pillar || ''}의 ${m.stemGod || ''} 기운이 내 일간 ${sd.stem}(${elLab(sd.dayElement)})에게 오는 십성으로 봤어요.${sd.daeun?.current ? ` 지금 ${sd.daeun.current.ganzhi} ${sd.daeun.current.stemGod} 대운 위에 올린 한 해예요.` : ''}`)}
    ${acts([action('10년 대운', 'detail', 'data-key="me-daeun"')])}
    ${close}`;
}

function meBasic(app) {
  const me = app.state.me || {};
  const sd = app.sajuDetail;
  return `<h2>내 정보</h2>
    <p class="sub">${es(me.name || '나')} · ${es(d.birthLabel(me))}</p>
    ${hand('이 정보 하나로 오늘·사주·케미가 다 계산돼요')}
    ${block('저장된 값', rows([
    ['이름', me.name || '나'],
    ['생년월일', d.birthLabel(me)],
    ['출생시간', me.time || '모름 (세 기둥으로 계산)'],
    ['성별', me.gender === 'M' ? '남성' : '여성'],
    ['달력', me.cal === 'lunar' ? (me.leap ? '음력 윤달' : '음력') : '양력'],
  ]))}
    ${block('이 값으로 나온 것', rows([
    ['일주', `${sd.pillars.find((x) => x.isDay)?.stemHanja || ''}${sd.pillars.find((x) => x.isDay)?.branchHanja || ''} · ${sd.dayPoint}`],
    ['격', sd.geukguk?.name || ''],
    ['지금 대운', sd.daeun?.current ? `${sd.daeun.current.ganzhi} ${sd.daeun.current.stemGod}` : '시간을 넣으면 열려요'],
    ['오늘 점수', `${app.todayHub?.score ?? '–'}점`],
  ]))}
    ${block('바꾸면', p('오늘 운세부터 케미까지 다시 계산돼요. 저장은 이 기기에만 남아요.', true))}
    ${whyBlock(`저장된 생년월일${me.time ? '과 출생시간' : ''}을 24절기 기준으로 나눠 네 기둥을 세우고, 그 위에 오늘 일진을 겹쳐 오늘 점수 ${app.todayHub?.score ?? '–'}점이 나왔어요.`)}
    ${acts([action('정보 수정', 'open-edit-me'), action('출생시간 넣기', 'edit-me-time')])}
    ${close}`;
}

/* ══════════════════════════════════════════════════════════
   케미
   ══════════════════════════════════════════════════════════ */

function pair(app) {
  if (!app.pair) return null;
  return pairView(app);
}

function chemiUs(app) {
  const s = pair(app);
  if (!s) return '';
  const { pair: pr, a, b, rel, meta, voice, origin, meet, roleLine } = s;
  return `<h2>우리 케미</h2>
    <p class="sub">나 × ${es(b.name)} · ${es(rel)} · ${pr.score}점 ${es(pr.band.label)}</p>
    ${hand(voice.nickname)}
    ${block('이 사이를 한 마디로', v(voice.nickname, 'lg') + p(voice.tag) + q(pr.band.line))}
    ${block('두 사람', rows([
    ['나', `${a.dayStem}${a.dayBranch}일 · ${elLab(a.dayElement)}`],
    [`${b.name}`, `${b.dayStem}${b.dayBranch}일 · ${elLab(b.dayElement)}`],
    ['일간', pr.stemLine || pr.stemRelation || ''],
    ['일지', pr.branchRelation || ''],
    ['오행', `${elLab(a.dayElement)} · ${elLab(b.dayElement)}`],
  ]))}
    ${meet?.line ? block('사주로 본 두 사람', v(meet.title) + p(meet.line) + p(meet.tip, true)) : ''}
    ${block('관계 주도권', v(`나 · ${roleLine?.me || ''} / ${b.name} · ${roleLine?.other || ''}`) + p(roleLine?.line))}
    ${block('일할 때', p(origin?.work?.a) + p(origin?.work?.b) + p(`부딪히는 지점 — ${origin?.work?.diff || ''}`, true))}
    ${block('사석에서', p(origin?.life?.a) + p(origin?.life?.b)
    + rows([['서운한 날', origin?.life?.diff], ['편해지는 법', origin?.life?.comfort]]))}
    ${(origin?.fill || []).length ? block('서로 채워주는 자리', list(origin.fill)) : ''}
    ${block('이 사이 한 가지', p(voice.fact))}
    ${whyBlock(`나 ${a.dayStem}(${elLab(a.dayElement)}) 쪽 오행과 ${b.name} ${b.dayStem}(${elLab(b.dayElement)}) 쪽 오행이 ${josa(pr.elementLine || '', '으로', '로')} 만나고, 일지 ${josa(`${a.dayBranch}·${b.dayBranch}`, '이', '가')} '${pr.branchRelation || ''}', 일간이 '${pr.stemRelation || ''}'이에요. 이 셋과 상대가 내게 주는 십성 ${josa(pr.tenGod || '', '을', '를')} 합쳐 케미 ${pr.score}점(${pr.band.label || ''})과 ${josa(voice.nickname || '', '이라는', '라는')} 한 마디가 나왔어요.`)}
    ${acts([action('점수 구성', 'detail', 'data-key="chemi-score"')])}
    ${close}`;
}

function chemiScore(app) {
  const s = pair(app);
  if (!s) return '';
  const { pair: pr, a, b } = s;
  const t = app.today || {};
  const el = pr.elementRelation || {};
  /* 생·극은 방향이 있다 — 상대가 내게 오는 날은 주어를 상대로 바꾼다 */
  const elArrow = el.direction === 'theirsToMine' ? ' (상대가 내게)' : el.direction === 'mineToTheirs' ? ' (내가 상대에게)' : '';
  const elText = el.type === '비'
    ? `${elLab(a.dayElement)}·${elLab(b.dayElement)} 같은 기운`
    : `${elementRelationText(a.dayElement, b.dayElement)}${elArrow}`;
  return `<h2>점수 구성</h2>
    <p class="sub">${pr.score}점 · ${es(pr.band.label)} · ${es(pr.how.label)}</p>
    ${hand(`오늘 ${pr.todayScore}점 · ${pr.todayBand?.label || ''}`)}
    ${block('총점', `<div class="pd-num">${pr.score}<i>점</i></div>` + p(pr.band.line) + p(GLOSS[pairGlossKey(pr)] || '', true))}
    ${block('무엇을 더했나', rows([
    ['일간', `${a.dayStem} · ${b.dayStem} → ${pr.stemLine || pr.stemRelation || ''}`],
    ['일지', `${a.dayBranch} · ${b.dayBranch} → ${pr.branchRelation || ''}`],
    ['오행', elText],
    ['십성', `상대는 내게 ${pr.tenGod || ''}`],
    ['기본 궁합', `${pr.score}점 · ${pr.band.label}`],
    ['오늘', `${pr.todayScore}점 · ${pr.todayBand?.label || ''} (하루 기운이 붙은 값)`],
  ]))}
    ${block('이 점수를 읽는 법', p('점수가 낮다고 안 맞는 사이가 아니에요. 손이 더 가는 사이일 뿐이에요. 오늘 점수는 하루 기운이 붙어서 매일 달라져요.', true))}
    ${(pr.chips || []).length ? block('계산에 쓴 표', tags((pr.chips || []).map((c) => String(c).replace(/^#/, '').replace(/_/g, ' ')))) : ''}
    ${whyBlock(`케미 점수는 오행의 생극(${pr.elementLine || ''}), 일지 '${pr.branchRelation || ''}', 일간 '${pr.stemRelation || ''}', 상대가 내게 주는 십성 ${josa(pr.tenGod || '', '을', '를')} 더해 ${pr.score}점이 됐어요. 오늘 점수 ${pr.todayScore}점은 여기에 오늘 일진 ${t.stem || ''}${t.branch || ''}일 기운이 두 사람에게 얼마나 붙는지를 더한 값이에요.`)}
    ${acts([action('잘 맞는 점', 'detail', 'data-key="chemi-fit"')])}
    ${close}`;
}

/* 점수대별 한 줄 — 총점 카드가 늘 같은 말을 하지 않게 */
const GLOSS = {
  high: '편한 만큼 서로를 당연하게 여기지 않는 게 오래 가는 비결이에요.',
  low: '부딪히는 자리가 있어도, 말을 고르면 같은 내용이 다르게 들려요.',
};
function pairGlossKey(pr) {
  if (pr.score >= 80) return 'high';
  if (pr.score < pr.band.min) return 'low';
  return '';
}

function chemiFit(app) {
  const s = pair(app);
  if (!s) return '';
  const { b, point, fitPoint, together, cheats, bans, meta } = s;
  const sits = meta?.situations || SITUATIONS;
  const blocks = s.sitBlocks || sits.map((x) => ({ ...x, point: '', doTogether: '', cheats: [] }));
  return `<h2>잘 맞는 점</h2>
    <p class="sub">나 × ${es(b.name)} · ${es(s.rel)} · 지금은 '${es((sits.find((x) => x.key === s.sit) || {}).label || '')}' 기준</p>
    ${hand('같이 있을 때 살아나는 쪽')}
    ${block('이 사이가 잘 맞는 지점', v(fitPoint || point))}
    ${block('같이 하면 좋은 것', p(together))}
    ${block('이렇게 말하면 통해요', list(cheats))}
    ${bans?.length ? block('오늘은 아껴둘 말', list(bans.slice(0, 1)), 'background:#fee2e2') : ''}
    ${blocks.map((sit) => {
    const inner = v(sit.point)
      + p(`같이 — ${sit.doTogether || ''}`)
      + list(sit.cheats || []);
    return block(`${sit.label}일 때`, inner);
  }).join('')}
    ${whyBlock(`나 ${s.a.dayStem}(${elLab(s.a.dayElement)}) 쪽과 ${b.name} ${b.dayStem}(${elLab(b.dayElement)}) 쪽의 일간 관계가 '${s.pair.stemRelation || ''}'이고 오행이 ${josa(s.pair.elementLine || '', '이라', '라')}, 이 사이가 편해지는 지점을 그 결에서 골랐어요. 지금 기준은 '${(sits.find((x) => x.key === s.sit) || {}).label || ''}' 상황이에요.`)}
    ${acts([action('부딪히는 점', 'detail', 'data-key="chemi-fight"'), action('대화 방식', 'detail', 'data-key="chemi-talk"')])}
    ${close}`;
}

function chemiFight(app) {
  const s = pair(app);
  if (!s) return '';
  const { b, fightPoint, fightBans, fightCheats, fightAfter, day } = s;
  const sit = (s.meta?.situations || SITUATIONS).find((x) => x.key === 'fight');
  return `<h2>부딪히는 점</h2>
    <p class="sub">나 × ${es(b.name)} · ${es(sit?.label || '')} 기준</p>
    ${hand('부딪히는 지점이 있단 뜻이지, 안 맞는 사인은 아니에요')}
    ${block('어디서 부딪히나', v(fightPoint), 'background:#fee2e2')}
    ${block('이 말은 금지', list(fightBans))}
    ${block('조율법', list(fightCheats))}
    ${fightAfter ? block('정리한 다음', p(fightAfter)) : ''}
    ${day?.between?.advice ? block('오늘 둘 사이 조언', p(day.between.advice)) : ''}
    ${block('범위를 좁혀 두면', p(CALM.friction, true))}
    ${whyBlock(`두 사람 일지 ${josa(`${s.a.dayBranch}·${b.dayBranch}`, '이', '가')} '${s.pair.branchRelation || ''}'이고 일간 ${s.a.dayStem}·${b.dayStem}의 관계는 '${s.pair.stemRelation || ''}'이에요. 오행도 ${josa(s.pair.elementLine || '', '이라', '라')}, 이 어긋나는 자리에서 부딪히는 점을 뽑았어요.`)}
    ${acts([action('잘 맞는 점', 'detail', 'data-key="chemi-fit"')])}
    ${close}`;
}

function chemiTalk(app) {
  const s = pair(app);
  if (!s) return '';
  const { b, voice, day } = s;
  const lens = voice.lens || {};
  return `<h2>대화 방식</h2>
    <p class="sub">나 × ${es(b.name)} · ${es(voice.nickname)}</p>
    ${hand('같은 말도 이 사이에선 이렇게 들려요')}
    ${block('내가 보는 것', p(lens.myLens))}
    ${block(`${b.name}이(가) 보는 것`, p(lens.theirLens))}
    ${block('통역하면', v(lens.translated, 'lg'), 'background:#fef3c7')}
    ${lens.experiment ? block('한 번 해볼 실험', p(lens.experiment), 'background:#dcfce7') : ''}
    ${day?.talk?.topic ? block('오늘의 대화 주제', q(day.talk.topic) + p(`어울리는 곳 — ${day.talk.place || ''}`, true)) : ''}
    ${day?.talk?.mood ? block('오늘 이 사이 공기', p(day.talk.mood)) : ''}
    ${block('이 사이 한 가지', p(voice.fact))}
    ${whyBlock(`두 사람 일간 ${s.a.dayStem}·${b.dayStem} 사이에서 나오는 십성 '${s.pair.tenGod || ''}'과 일지 '${s.pair.branchRelation || ''}'을 말투 차이로 옮겼어요. 그래서 같은 말도 이 사이에선 다르게 들려요.`)}
    ${acts([action('잘 맞는 점', 'detail', 'data-key="chemi-fit"'), action('부딪히는 점', 'detail', 'data-key="chemi-fight"')])}
    ${close}`;
}

function chemiTogether(app) {
  const s = pair(app);
  if (!s) return '';
  const { b, together, cheats, closerCheats, closerPoint, origin } = s;
  return `<h2>함께하면 좋은 일</h2>
    <p class="sub">나 × ${es(b.name)} · 이 사이가 살아나는 자리</p>
    ${hand('같이 할 게 정해지면 관계가 편해져요')}
    ${block('같이 하면 좋은 것', v(together))}
    ${block('이렇게 말하면 통해요', list(cheats))}
    ${closerPoint ? block('더 가까워지고 싶을 때', v(closerPoint) + list(closerCheats)) : ''}
    ${(origin?.fill || []).length ? block('서로 채워주는 자리', list(origin.fill)) : ''}
    ${block('어울리는 곳', p(s.rem?.place || '') + p(`피할 것 — ${s.rem?.avoid || ''}`, true))}
    ${whyBlock(`두 사람 오행이 ${josa(s.pair.elementLine || '', '이고', '고')} 일지가 '${s.pair.branchRelation || ''}'이라, 같이 있을 때 서로 채워지는 자리를 그 관계에서 골랐어요. 내 일간 ${s.a.dayStem}(${elLab(s.a.dayElement)}) 쪽과 ${b.name} ${b.dayStem}(${elLab(b.dayElement)}) 쪽의 빈 기운까지 같이 봤어요.`)}
    ${acts([action('오늘의 우리', 'detail', 'data-key="chemi-today"'), action('잘 맞는 점', 'detail', 'data-key="chemi-fit"')])}
    ${close}`;
}

function chemiToday(app) {
  const s = pair(app);
  if (!s) return '';
  const { pair: pr, b, day, golden, rem, daily } = s;
  const t = app.today || {};
  const between = day?.between || {};
  const state = day?.state || {};
  const talk = day?.talk || {};
  return `<h2>오늘의 우리</h2>
    <p class="sub">${es(b.name)} × 나 · ${es(d.todayLabel(app.todayDate))} · ${pr.todayScore}점</p>
    ${hand(golden ? `골든타임 ${golden}` : state.tip || '')}
    ${block('오늘 둘 사이', `<div class="pd-num">${pr.todayScore}<i>점</i></div>` + v(between.head || '') + p(daily?.bondsText || between.bonds), 'background:#dbeafe')}
    ${block('오늘 이 사람 컨디션', p(daily?.stateLine || state.line) + p(daily?.stateTip || state.tip, true))}
    ${block('오늘 조심할 것', p(daily?.caution || between.advice) + p(`피할 것 — ${daily?.avoidText || between.avoid || ''}`, true), 'background:#fee2e2')}
    ${talk.topic ? block('오늘의 대화 주제', q(talk.topic)) : ''}
    ${block('오늘 실전 처방', list([rem?.mines?.[0] ? `피할 말 — ${rem.mines[0]}` : '', rem?.opener ? `건넬 말 — ${rem.opener}` : '', rem?.action ? `해볼 것 — ${rem.action}` : ''])
    + (rem?.place ? p(`어울리는 곳 — ${rem.place}${talk.place && talk.place !== rem.place ? ` / 대화는 ${talk.place}` : ''}`, true) : ''))}
    ${pr.todayScore < 60 ? block('범위를 좁혀 두면', p(CALM.pair, true)) : ''}
    ${whyBlock(`오늘 일진 ${t.stem || ''}${t.branch || ''}일의 ${elLab(t.stemElement)} 기운이 내 일주 ${josa(`${s.a.dayStem}${s.a.dayBranch}`, '과', '와')} ${b.name}의 ${b.dayStem}${b.dayBranch}에 각각 닿는 방식을 더해 오늘 점수 ${pr.todayScore}점이 나왔어요. 기본 궁합 ${pr.score}점에 오늘 하루 기운을 얹은 값이에요.`)}
    ${acts([action('오늘 대화 주제 더', 'detail', 'data-key="chemi-topics"')])}
    ${close}`;
}

function chemiAction2(app) {
  const s = pair(app);
  if (!s) return '';
  const { b, cheats, action2, together, day, rem, point, fitPoint } = s;
  const second = action2 || together || '';
  const verdict = day?.verdict || 'mixed';
  const tone = verdict === 'caution' ? '오늘은 한 번 더 두고 하는 쪽이 좋아요.' : verdict === 'smooth' ? '오늘은 바로 해봐도 잘 붙어요.' : '오늘은 짧게 한 번만 해보세요.';
  return `<h2>오늘 챙길 점</h2>
    <p class="sub">나 × ${es(b.name)} · ${es(s.rel)} · 오늘 챙길 점</p>
    ${hand('말보다 행동 하나가 오늘을 바꿔요')}
    ${block('오늘 챙길 점', v(second || '짧게 한 번 안부를 나눠 보세요'))}
    ${block('왜 이걸 챙기나', p(fitPoint || point))}
    ${block('오늘 이렇게 하면', p(`${tone} ${rem?.action ? `같이 해볼 것 — ${rem.action}` : ''}`.trim()))}
    ${block('다음에 또 쓸 수 있게', p(`오늘 반응이 어땠는지 한 줄만 남겨 보세요. ${es(b.name)} 쪽이 편해하는 지점이 보이면 그게 이 사이의 규칙이 돼요.`), 'background:#fef3c7')}
    ${whyBlock(`기본 궁합 ${s.pair.score}점에 오늘 일진 기운을 더해 오늘 점수 ${s.pair.todayScore}점이 나왔어요. 두 사람 오행이 ${josa(s.pair.elementLine || '', '이라', '라')}, 오늘 챙길 점도 그 결에서 골랐어요.`)}
    ${acts([action('잘 맞는 점', 'detail', 'data-key="chemi-fit"'), action('오늘의 우리', 'detail', 'data-key="chemi-today"')])}
    ${close}`;
}

function chemiTopics(app) {
  const s = pair(app);
  if (!s) return '';
  const t = app.today || {};
  const out = [];
  const seen = new Set();
  const push = (label, t) => { if (t && !seen.has(t)) { seen.add(t); out.push(`<div class="pd-row"><span class="pd-rk">${es(label)}</span><span class="pd-rv">${es(t)}</span></div>`); } };
  push('오늘', s.day?.talk?.topic || '');
  (s.daily?.topics || []).forEach((t, i) => push(`주제 ${i + 1}`, t));
  return `<h2>대화 주제</h2>
    <p class="sub">나 × ${es(s.b.name)} · ${es(s.rel)} · 오늘 꺼내기 좋은 말</p>
    ${hand('질문 하나면 대화가 풀려요')}
    ${out.length ? `<div class="pd-rows">${out.join('')}</div>` : block('아직 주제가 없어요', p('사람을 한 명 더 넣으면 대화 주제가 열려요.'))}
    ${block('오늘의 이 한 마디', q(s.day?.talk?.topic || s.point || ''))}
    ${whyBlock(`오늘 일진 ${t.stem || ''}${t.branch || ''}일의 ${elLab(t.stemElement)} 기운이 두 사람 오행(${s.pair.elementLine || ''}) 위에 얹힌 날이라, 그 기운에 맞춰 꺼내기 좋은 주제를 골랐어요.`)}
    ${acts([action('오늘의 우리', 'detail', 'data-key="chemi-today"')])}
    ${close}`;
}

/* ══════════════════════════════════════════════════════════
   달력
   ══════════════════════════════════════════════════════════ */

function calDay(app) {
  const sel = app.calendarDay;
  if (!sel) return '';
  const sd = app.sajuDetail || {};
  const red = sel.level === 'bad' || sel.level === 'caution';
  const check = red ? (DAY_CHECK[sel.level === 'bad' ? 'bad' : 'caution'] || [])[0] : '';
  return `<h2>${sel.month}월 ${sel.day}일</h2>
    <p class="sub">${es(sel.iljinLabel)} · ${es(sel.levelWord)} · ${sel.score}점</p>
    ${hand(sel.decision?.label || '')}
    ${block('이날 하루', v(sel.line) + p(sel.relLine), red ? 'background:#fee2e2' : 'background:#fef3c7')}
    ${block('이날 결정', v(`${decMark(sel.decision?.code)} ${sel.decision?.label || ''}`) + p(`계산은 일진 ${sel.iljin?.stem || ''}${sel.iljin?.branch || ''}일과 내 일주가 만나는 방식으로 했어요.`, true))}
    ${red ? block('이날 챙길 것', list(DAY_CHECK[sel.level === 'bad' ? 'bad' : 'caution']) + p(CALM.calendar, true)) : block('이날 쓰면 좋은 것', p('좋은 날은 미뤄둔 일을 꺼내기 좋아요. 확답은 그날 안에 하는 쪽이 잘 붙어요.'))}
    ${whyBlock(`이날 일진 ${sel.iljin?.stem || ''}${sel.iljin?.branch || ''}일의 ${elLab(sel.iljin?.stemElement)} 기운이 내 일간 ${sd.stem || ''}(${elLab(sd.dayElement)})에게 어떻게 닿는지와 내 일지와의 '${sel.branchRel || ''}' 관계를 더해 ${sel.score}점으로 봤어요.`)}
    ${acts([action('12달 보기', 'year-sheet')])}
    ${close}`;
}

/* 달력 달 칸 */
function calMonth(app, month) {
  const sd = app.sajuDetail || {};
  const chips = app.yearChips || [];
  const mNo = Number(month) || app.calendar?.month || (app.todayDate.getMonth() + 1);
  const c = chips.find((x) => x.month === mNo);
  const y = app.ui.month?.y ?? app.todayDate.getFullYear();
  if (!c) return '';
  return `<h2>${y}년 ${c.month}월</h2>
    <p class="sub">${es(c.pillar)} ${es(c.stemGod)} · ${es(c.word)} · ${c.score}점</p>
    ${hand(c.level === 'good' ? '미뤄둔 걸 꺼내기 좋은 달' : '한 박자 두고 가는 달')}
    ${block('이달 운세', v(`${c.word} — ${c.pillar} ${c.stemGod}`) + p(c.level === 'good'
    ? '새로 시작하는 쪽이 잘 붙어요. 사람 만나는 자리도 이 달이 좋아요.'
    : '크게 벌이기보다 지키는 쪽이 편해요. 확답은 하루 두고 하는 게 안전해요.'))}
    ${block('이달 계산', rows([['달 기둥', `${c.pillar} ${c.stemGod}`], ['점수', `${c.score}점`], ['평가', c.word]]))}
    ${whyBlock(`이달 기둥 ${c.pillar}(${c.stemGod})이 내 일간 ${sd.stem}(${elLab(sd.dayElement)})에게 오는 십성과 점수를 합쳐 ${c.score}점으로 봤어요.${sd.daeun?.current ? ` 지금 ${sd.daeun.current.ganzhi} ${sd.daeun.current.stemGod} 대운 위에 올린 한 달이에요.` : ''}`)}
    ${acts([action('이 달 달력 열기', 'jump-month', `data-month="${c.month}"`), action('12달 보기', 'year-sheet')])}
    ${close}`;
}

/* ══════════════════════════════════════════════════════════ */

const VIEWS = {
  'today-energy': todayEnergy,
  'today-areas': todayAreas,
  'today-caution': todayCaution,
  'today-lucky': todayLucky,
  'today-quote': todayQuote,
  'today-people': todayPeople,
  'today-work': todayWork,
  'today-body': todayBody,
  'me-ilju': meIlju,
  'me-daystem': meDaystem,
  'me-nickname': meNickname,
  'me-element': meElement,
  'me-strong': meStrong,
  'me-weak': meWeak,
  'me-fit': meFit,
  'me-fill': meFill,
  'me-daeun': meDaeun,
  'me-year': meYear,
  'me-basic': meBasic,
  'chemi-us': chemiUs,
  'chemi-score': chemiScore,
  'chemi-fit': chemiFit,
  'chemi-fight': chemiFight,
  'chemi-talk': chemiTalk,
  'chemi-together': chemiTogether,
  'chemi-today': chemiToday,
  'chemi-action2': chemiAction2,
  'chemi-topics': chemiTopics,
  'cal-month': calMonth,
};

/** 카드를 눌렀을 때 열리는 종이 상세 시트의 내용 */
export function paperDetailHtml(app, key, arg = '') {
  if (key === 'cal-day') return calDay(app, arg);  const fn = VIEWS[key];
  if (!fn) return '';
  return fn(app, arg);
}

