/**
 * chemi-talk v18.4.0 — 「명리 1장 해독 시트」(바텀 시트) + 「4기둥 한눈 요약」
 *
 *  · '나' 탭 사주 해독기 8칸(4기둥 × 천간·지지)을 누르면 열리는 시트. 8칸 미니 탭으로 시트를 닫지 않고 연달아 본다.
 *  · 시트 4단 (값은 전부 sajuDetail 엔진 · 표준 명리 표 — 하드코딩 0):
 *      ① 이 자리의 의미 — 기둥 위치(해·배경/연주 · 달·일/월주 · 날·나/일주 · 때·말년/시주) × 천간(겉모습·말투·태도) / 지지(속마음·현실·환경)
 *      ② 글자 원형 — 자연 이미지(아이콘) · 한글+한자 · 오행 · 음양 · 일상 뜻풀이
 *      ③ 나(일간)와의 관계 — 십성(十星) 쉽게 풀기 · 일간(날·천간)은 `나 자신(일간) · 사주의 기준점`
 *      ④ 이 자리에 놓였을 때의 해석 — 자리 × 글자 × 십성(또는 일간) 3줄
 *  · 디자인: CD1(벤토 × 키네틱, #F5F7FA / #0A0A0A / #BFFF00) · 하단 `닫기` 단독 버튼(#0A0A0A + #BFFF00)
 *  · 시 미상(때 기둥 빈 칸)도 눌러서 왜 비었는지 가벼운 안내를 본다.
 */
import { decodeCell, cellTabs, pillarDigest } from '../content/myeongriDecoder.js';
import * as d from './dom.js';

const es = (t) => d.esc(t);

const EL_HANJA = { 목: '木', 화: '火', 토: '土', 금: '金', 수: '水' };
const YY_HANJA = { 양: '陽', 음: '陰' };
const EL_CLASS = { 목: 'wood', 화: 'fire', 토: 'earth', 금: 'metal', 수: 'water' };

const SEC_TITLES = {
  1: '① 이 자리의 의미',
  2: '② 글자 원형',
  3: '③ 나(일간)와의 관계 — 십성(十星) 쉽게 풀기',
  4: '④ 이 자리에 놓였을 때의 해석',
};

/** 8칸 미니 탭 — 지금 보고 있는 칸만 #0A0A0A + #BFFF00 */
function tabsHtml(sd, key, kind) {
  const tabs = cellTabs(sd);
  const btns = tabs.map((t) => {
    const on = t.key === key && t.kind === kind;
    const cls = `v184-tab${on ? ' on' : ''}${t.key === 'day' ? ' me' : ''}${t.empty ? ' is-empty' : ''}`;
    const col = `${t.key === 'day' ? '★' : ''}${t.pos.short} ${t.kindName}`;
    return `<button type="button" class="${cls}" role="tab" aria-selected="${on ? 'true' : 'false'}" data-act="v184-cell" data-key="${t.key}" data-kind="${t.kind}" data-v184tab="${t.id}">`
      + `<span class="v184-tab-top">${es(col)}</span><b class="v184-tab-ch">${es(t.glyph)}</b></button>`;
  }).join('');
  return `<div class="v184-tabs" data-v184tabs role="tablist" aria-label="8글자 해독 빠른 이동">${btns}</div>`;
}

function originHtml(c) {
  const s2 = c.sec2;
  const elHj = EL_HANJA[s2.el] || '';
  const yyHj = YY_HANJA[s2.yy] || '';
  return `<div class="v184-origin" data-v184origin data-el="${es(s2.el)}" data-yy="${es(s2.yy)}">
      <span class="v184-origin-ico" aria-hidden="true">${es(s2.icon)}</span>
      <span class="v184-origin-ch"><b>${es(s2.glyph)}</b><em>${es(s2.hanja)}</em></span>
      <span class="v184-origin-tags">
        <span class="v184-tag t-el">오행 · ${es(s2.el)}(${es(elHj)}) ${es(s2.elName)}</span>
        <span class="v184-tag t-yy">음양 · ${es(s2.yy)}(${es(yyHj)})</span>
        <span class="v184-tag t-mean">뜻 · ${es(s2.mean)}</span>
      </span>
    </div>
    <p class="v184-nature" data-v184nature>${es(s2.nature)}</p>
    <p class="v184-p">${es(s2.trait)}</p>
    <p class="v184-p">${es(s2.desc)}</p>`;
}

function godHtml(c) {
  const s3 = c.sec3;
  let badge = '';
  let sub = '';
  let title = '';
  let tag = '';
  if (s3.kind === 'self') {
    badge = '일간';
    sub = '나';
    title = '나 자신 · 사주의 기준점';
    tag = '사주의 모든 관계가 이 글자에서 시작해요';
  } else {
    badge = s3.god || '';
    sub = s3.godHanja || '';
    title = s3.plain || '';
    tag = '일상 말로 이렇게 읽어요';
  }
  return `<div class="v184-god" data-v184god="${es(s3.kind === 'self' ? '일간' : (s3.god || ''))}">
      <span class="v184-god-badge"><b>${es(badge)}</b><small>${es(sub)}</small></span>
      <span class="v184-god-txt"><b data-v184godtitle>${es(title)}</b><em>${es(tag)}</em></span>
    </div>
    <p class="v184-p" data-v184godbody>${es(s3.body)}</p>
    <p class="v184-note" data-v184godnote>${es(s3.note)}</p>`;
}

function sec(n, inner) {
  return `<div class="pd-b v184-sec" data-v184sec="${n}"><div class="pd-k">${es(SEC_TITLES[n])}</div>${inner}</div>`;
}

/** 명리 1장 해독 시트 HTML — key: year|month|day|hour · kind: stem|branch */
export function pillarDecodeSheetHtml(app, key, kind) {
  const sd = app?.sajuDetail;
  if (!sd) return '';
  const c = decodeCell(sd, key, kind);
  if (!c) return '';
  const head = c.empty
    ? `<h2 data-v184title>${es(c.pos.name)} · 시간 모름</h2>`
    : `<h2 data-v184title>${es(c.title)}</h2>`;
  const sub = `<p class="sub" data-v184sub>${es(c.sub)}</p>`;
  const body = c.empty
    ? `<div class="v184-sheet" data-v184sheet data-key="${c.key}" data-kind="${c.kind}" data-empty="1" data-glyph="" data-god="">`
      + sec(1, `<div class="v184-role"><span class="v184-role-pill">${es(c.sec1.pill)}</span><span class="v184-role-stage">${es(c.sec1.role)}</span></div>`
        + c.sec1.lines.map((x) => `<p class="v184-p">${es(x)}</p>`).join(''))
      + sec(2, c.sec2.lines.map((x) => `<p class="v184-p">${es(x)}</p>`).join(''))
      + sec(3, `<div class="v184-god" data-v184god="none"><span class="v184-god-badge"><b>?</b><small></small></span>`
        + `<span class="v184-god-txt"><b data-v184godtitle>${es(c.sec3.head)}</b><em>때 기둥은 태어난 시를 알아야 열려요</em></span></div>`
        + `<p class="v184-p" data-v184godbody>${es(c.sec3.body)}</p>`)
      + sec(4, c.sec4.lines.map((x) => `<p class="v184-p">${es(x)}</p>`).join(''))
      + `</div>`
    : `<div class="v184-sheet" data-v184sheet data-key="${c.key}" data-kind="${c.kind}" data-glyph="${es(c.glyph)}" data-god="${es(c.isDayStem ? '일간' : (c.god || ''))}" data-daystem="${c.isDayStem ? '1' : '0'}">`
      + sec(1, `<div class="v184-role"><span class="v184-role-pill">${es(c.sec1.pill)}</span><span class="v184-role-stage">${es(c.sec1.role)}</span></div>`
        + c.sec1.lines.map((x) => `<p class="v184-p">${es(x)}</p>`).join(''))
      + sec(2, originHtml(c))
      + sec(3, godHtml(c))
      + sec(4, `<div class="v184-lines" data-v184lines>${c.sec4.lines.map((x) => `<p class="v184-p">${es(x)}</p>`).join('')}</div>`)
      + `</div>`;
  return `${head}${sub}${tabsHtml(sd, key, kind)}${body}
    <button type="button" class="btn ghost mt8" data-act="close-sheet">닫기</button>`;
}

/** 4기둥 한눈 요약 — `① 내 8글자` 표 아래 · `② 오행 순환` 위 · 해 → 달 → 날 → 때 4줄 */
export function pillarHubHtml(sd) {
  const rows = pillarDigest(sd);
  const items = rows.map((r) => {
    if (r.empty) {
      return `<button type="button" class="v184-hubrow is-empty" data-act="v184-cell" data-key="${r.key}" data-kind="stem" data-v184row="${r.key}" data-empty="1">`
        + `<span class="v184-hubtop"><b class="v184-hubname">${es(r.name)}</b><span class="v184-hubstage">${es(r.hub)}</span>`
        + `<span class="v184-hubchips"><span class="v184-hubchip is-empty" data-v184chip="none">? 시간 모름</span></span>`
        + `<i class="v184-hubgo" aria-hidden="true">›</i></span>`
        + `<span class="v184-hubsum">${es(r.summary)}</span></button>`;
    }
    return `<button type="button" class="v184-hubrow${r.isDay ? ' me' : ''}" data-act="v184-cell" data-key="${r.key}" data-kind="stem" data-v184row="${r.key}" data-stemgod="${es(r.stemGod || '')}" data-branchgod="${es(r.branchGod || '')}">`
      + `<span class="v184-hubtop"><b class="v184-hubname">${es(r.name)}</b><span class="v184-hubstage">${es(r.hub)}</span>`
      + `<span class="v184-hubchips"><span class="v184-hubchip" data-v184chip="stem"><i aria-hidden="true">${es(r.stemIcon)}</i>${es(r.stem)}</span>`
      + `<span class="v184-hubchip" data-v184chip="branch"><i aria-hidden="true">${es(r.branchIcon)}</i>${es(r.branch)}</span></span>`
      + `<i class="v184-hubgo" aria-hidden="true">›</i></span>`
      + `<span class="v184-hubsum">${es(r.summary)}</span></button>`;
  }).join('');
  return `<div class="v184-hub" data-v184hub>
      <div class="v184-hubhead" data-v184hubhead><span class="v184-hubtitle">4기둥 한눈 요약</span><span class="v184-hubsub">해 → 때 · 누르면 명리 해독</span></div>
      <div class="v184-hubrows" data-v184hubrows>${items}</div>
    </div>`;
}

export { EL_CLASS as V184_EL_CLASS };
