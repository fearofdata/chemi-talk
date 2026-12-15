/**
 * 벤토 그리드 지면 (v11.6) — 오늘 · 내 사주 · 케미 · 달력
 *
 * 원칙
 *  · 카드가 한 화면(390×844)에 스크롤 없이 다 들어온다. 그리드 높이는 화면 높이에서 계산한다.
 *  · 카드를 누르면 그리드 아래에 상세가 딱 하나 펼쳐지고, 다른 카드를 누르면 교체된다.
 *  · 카드 요약과 상세 문구는 서로 다른 문장을 쓴다(같은 말 두 번 금지).
 *  · 로직·데이터·계산은 core/ 그대로 쓴다 — 여기서는 껍데기만 벤토로 바꾼다.
 */
import { pick } from '../core/scoring.js';
import { ELEMENT_LABEL } from '../core/saju.js';
import { CALM, DAY_CHECK } from '../content/trust.js';
import { SITUATIONS } from '../content/archetype.js';
import {
  topbar, tabbar, clip, clip2, safe, vPillars, vBars, legendHtml, monthGrid,
} from './feed.js';
import { pairView, renderHome } from './views.js';
import * as d from './dom.js';

const es = (t) => d.esc(safe(t));
const elLabel = (e) => ELEMENT_LABEL[e] || e || '';
const decMark = (code) => ({ O: '○', X: '×', '△': '△' }[code] || code || '');

/* 오행 색면 — 두 겹 그라데이션. 흰 글자가 안전하게 읽히는 채도로만 쓴다 */
const EL_FACE = {
  목: ['#4e8f5b', '#2f6040'],
  화: ['#d9482f', '#9e2c1c'],
  토: ['#b8862e', '#87601a'],
  금: ['#8a9099', '#5b626b'],
  수: ['#3a5c86', '#22395a'],
};
const faceVars = (el) => {
  const f = EL_FACE[el] || EL_FACE.수;
  return `--c1:${f[0]};--c2:${f[1]}`;
};

/* ── 조각 ───────────────────────────────────────────────── */

const ROWS = (items) => {
  const list = (items || []).filter((x) => x && x.v);
  if (!list.length) return '';
  return `<div class="bn-rows">${list.map((x) => `<div class="bn-row"><span class="bn-rk">${es(x.k)}</span><span class="bn-rv">${es(x.v)}</span></div>`).join('')}</div>`;
};
const PARA = (t) => (t ? `<p class="bn-p">${es(t)}</p>` : '');
const BTN = (label, act, extra = '') => `<button type="button" class="bn-btn" data-act="${act}" ${extra}>${es(label)}</button>`;
const DH = (t) => (t ? `<p class="bn-dh">${es(t)}</p>` : '');

/** 카드 한 장 — area(그리드 자리) · tone(색) · label(라벨) · big(큰 글) · sub(한 줄) */
function card({ area, key, tone, label, mid = '', big = '', sub = '', style = '', cls = '', glyph = 'plus', aria = '' }) {
  return `<button type="button" class="bn-card ${tone} ${cls}" style="grid-area:${area};${style}" data-act="bento" data-bento="${key}" aria-expanded="false" aria-controls="bn-d-${key}"${aria ? ` aria-label="${d.esc(aria)}"` : ''}>
    <span class="bn-k">${es(label)}</span>
    ${mid ? `<span class="bn-mid">${es(mid)}</span>` : ''}
    ${big ? `<span class="bn-big">${big}</span>` : ''}
    ${sub ? `<span class="bn-s">${es(sub)}</span>` : ''}
    <span class="bn-tap ${glyph === 'arrow' ? 'arrow' : 'plus'}" aria-hidden="true">${glyph === 'arrow' ? '↗' : '＋'}</span>
  </button>`;
}

/** 상세 한 장 — 그리드 아래에 하나만 열린다 */
function detail(key, label, bodyHtml) {
  return `<section class="bn-detail" id="bn-d-${key}" data-bento-detail="${key}" hidden>
    <div class="bn-d-in">
      <p class="bn-d-k">${es(label)}</p>
      ${bodyHtml}
      <button type="button" class="bn-close" data-act="bento-close" aria-label="상세 접기">접기</button>
    </div>
  </section>`;
}

function pageShell(app, tab, { title, sub, chips = '' }, gridCls, cards, details, openKey) {
  const open = openKey || '';
  return `${topbar(app, { meta: false })}
  <main class="bento" data-bento-page="${tab}" data-open="${d.esc(open)}">
    <div class="bn-head">
      <div class="bn-head-l">
        <h1 class="bn-h1">${es(title)}</h1>
        <p class="bn-sub">${es(sub)}</p>
      </div>
      ${chips ? `<div class="bn-chips">${chips}</div>` : ''}
    </div>
    <div class="bn-grid ${gridCls}">
      ${cards}
    </div>
    <div class="bn-details">${details}</div>
  </main>
  ${tabbar(tab)}`;
}

const CHIP = (label, act, extra = '') => `<button type="button" class="bn-chip" data-act="${act}" ${extra}>${es(label)}</button>`;

/* ── 오늘 ───────────────────────────────────────────────── */

export function renderTodayBento(app) {
  const h = app.todayHub;
  const sd = app.sajuDetail;
  const w = app.dailyWellbeing;
  if (!app.me || !h || !sd) return renderHome(app);

  const dcs = h.summary.decision || {};
  const item = (c, k) => (h.chapters || []).find((x) => x.key === c)?.items?.find((i) => i.key === k) || {};
  const timeRows = (item('day', 'time').rows || []).map((r) => ({ k: r.k, v: r.v }));
  /* 항목은 body 한 줄이거나 rows 여러 줄이다 — 카드에도 상세에도 같은 값이 오게 한 곳에서 뽑는다 */
  const line = (it) => it.body || (it.rows || []).map((r) => `${r.k} ${r.v}`).join(' · ') || '';
  /* 카드 한 줄은 첫 문장만 — 잘린 말줄임표가 카드에 남지 않게 */
  const firstLine = (t) => { const s = String(t || '').trim(); const m = s.match(/^[^.!?]*[.!?]/); return m ? m[0] : s; };
  const checks = item('night', 'checks').checks || [];
  const el = app.today.stemElement || sd.dayElement || '수';
  const focus = item('work', 'focus');
  const peopleMatch = item('people', 'people-match');
  const week = item('day', 'week');
  const words = item('people', 'words');
  const talk = item('people', 'talk');
  const handle = item('people', 'handle');
  const tomorrow = item('day', 'tomorrow');

  const cards = [
    card({
      area: 'score',
      key: 'score',
      tone: 'c-lime',
      label: '오늘 점수',
      mid: clip2(h.summary.line, 58),
      big: `<b data-count="${h.score}">${h.score}</b><i>점</i>`,
      sub: `${h.tierWord} · ${h.iljinLabel}`,
      cls: 'tall',
    }),
    card({
      area: 'one',
      key: 'one',
      tone: 'c-lav',
      label: '오늘 한 줄',
      big: `<span class="bn-q">${es(clip2(h.summary.headline, 90) || h.summary.line)}</span>`,
      sub: `${decMark(dcs.code)} ${dcs.label}`,
    }),
    card({
      area: 'act',
      key: 'act',
      tone: 'c-ink',
      label: '바로 할 것',
      big: `<span class="bn-q">${es(h.summary.move)}</span>`,
      sub: '하나만 하면 돼요',
    }),
    card({
      area: 'energy',
      key: 'energy',
      tone: 'c-el',
      style: faceVars(el),
      label: '오늘 기운',
      big: `<span class="bn-face">${es(elLabel(el))} 기운</span>`,
      sub: firstLine(line(week)),
    }),
    w
      ? card({
        area: 'body',
        key: 'body',
        tone: 'c-tint',
        label: '오늘 몸',
        big: `<span class="bn-face">${es(w.label)} 체질</span>`,
        sub: clip(w.today?.condition?.line, 30),
      })
      : card({
        area: 'body',
        key: 'body',
        tone: 'c-white',
        label: '오늘 몸',
        big: '<span class="bn-face">체질 보기</span>',
        sub: '시간을 넣으면 더 맞춰져요',
        glyph: 'arrow',
      }),
    card({
      area: 'amulet',
      key: 'amulet',
      tone: 'c-white',
      label: '한 줄 부적',
      big: `<span class="bn-q">${es(h.amulet)}</span>`,
      sub: '오늘 이 한 줄만',
      glyph: 'arrow',
    }),
  ].join('');

  const details = [
    detail('score', '오늘 점수', [
      PARA(`오늘 지수는 내 원국과 오늘 날짜가 만나는 방식으로 계산했어요. ${h.tierWord} 쪽으로 기운 날이에요.`),
      ROWS([
        { k: '일진', v: `${h.iljinLabel} · ${h.elementLabel}` },
        { k: '결정', v: `${decMark(dcs.code)} ${dcs.label}` },
      ]),
      PARA(dcs.why),
      `<p class="bn-note">${es(CALM.score)}</p>`,
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="today-1"')}${BTN('처방 전체 보기', 'open-prescription')}</div>`,
    ].join('')),

    detail('one', '오늘 한 줄', [
      PARA('하루를 오전·오후·밤으로 나눠서 봤어요. 지금 어느 쪽인지부터 보세요.'),
      DH('오전 · 오후 · 밤'),
      ROWS(timeRows),
      PARA(tomorrow.body),
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="today-2"')}${BTN('오늘 카드 저장', 'open-today-share')}</div>`,
    ].join('')),

    detail('act', '바로 할 것', [
      PARA('오늘은 이 한 가지만 하면 돼요. 나머지는 내일로 넘겨도 돼요.'),
      ROWS([
        { k: '피할 실수', v: h.summary.mistake },
        { k: '누가 건드려도 넘기는 법', v: line(handle) },
      ]),
      checks.length
        ? `<p class="bn-dh">오늘 해치울 작은 것</p>
          <div class="bn-checks" data-hub-checklist>
            ${checks.map((c) => {
    const on = Boolean(app.checks?.[c.id]);
    return `<button type="button" class="chk ${on ? 'on' : ''}" data-act="check-item" data-check="${c.id}" aria-pressed="${on ? 'true' : 'false'}"><span class="box" aria-hidden="true"></span><span class="tx">${es(c.text)}</span></button>`;
  }).join('')}
          </div>`
        : '',
      `<div class="bn-act">${BTN('처방 전체 보기', 'open-prescription')}${BTN('사주 근거', 'open-why', 'data-why="today-3"')}</div>`,
    ].join('')),

    detail('energy', '오늘 기운', [
      PARA(line(focus)),
      ROWS([
        { k: '잘 붙는 사람', v: line(peopleMatch) },
        { k: '골든타임', v: h.golden },
        { k: '오늘의 일진', v: `${h.iljinLabel} · ${h.elementLabel}` },
      ]),
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="today-3"')}</div>`,
    ].join('')),

    detail('body', w ? '오늘 몸' : '오늘 몸', w
      ? [
        PARA(w.body),
        ROWS([
          ...(w.meals || []).slice(0, 3).map((m) => ({ k: m.when, v: m.menu })),
          { k: '움직임', v: w.workout || (w.activity || [])[0] },
          { k: '잠', v: w.sleep },
          { k: '덜어낼 것', v: (w.avoid || []).join(' · ') || w.eat },
        ]),
        `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="today-4"')}</div>`,
      ].join('')
      : [PARA('출생시간까지 넣으면 오늘 몸의 리듬을 더 맞춰 드려요.'), `<div class="bn-act">${BTN('출생시간 넣기', 'edit-me-time')}</div>`].join('')),

    detail('amulet', '한 줄 부적', [
      PARA('오늘 이 한 줄을 하루 한 번 떠올려 보세요. 그걸로 충분해요.'),
      ROWS([
        { k: '입 밖에 내지 말 말', v: line(words) },
        { k: '오늘 잘 먹히는 톡', v: line(talk) },
      ]),
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="today-5"')}</div>`,
    ].join('')),
  ].join('');

  return pageShell(
    app,
    'today',
    { title: '오늘의 사주', sub: `${h.dateLabel} · ${h.iljinLabel}`, chips: CHIP('내 사주', 'go-me') + CHIP('처방', 'open-prescription') },
    'g-today',
    cards,
    details,
    app.ui.bentoOpen?.today,
  );
}

/* ── 내 사주 ─────────────────────────────────────────────── */

const PILL_ORDER = ['year', 'month', 'day', 'hour'];

export function renderMeBento(app) {
  const sd = app.sajuDetail;
  const r = app.self;
  if (!app.me || !sd || !r) return renderHome(app);

  const day = sd.pillars.find((p) => p.isDay) || {};
  const byKey = Object.fromEntries(sd.pillars.map((p) => [p.key, p]));
  const pills = PILL_ORDER.map((k) => {
    const p = byKey[k];
    if (!p) return '<span class="bn-pil is-empty"><b>?</b><i>시</i></span>';
    return `<span class="bn-pil ${k === 'day' ? 'is-day' : ''}"><b>${es(p.stemHanja)}${es(p.branchHanja)}</b><i>${es(p.label.replace('주', ''))}</i></span>`;
  }).join('');
  const areas = Object.fromEntries((sd.areas || []).map((a) => [a.key, a]));
  const cur = sd.daeun?.current;
  const next = sd.daeun?.next;
  const year = sd.year || {};
  const month = sd.month || {};

  const cards = [
    card({
      area: 'pillars',
      key: 'pillars',
      tone: 'c-el',
      style: faceVars(sd.dayElement),
      label: '사주 네 기둥',
      mid: sd.geukguk.plain,
      big: `<span class="bn-pils">${pills}</span>`,
      sub: `${day.stem || ''}${day.branch || ''} 일주 · ${sd.geukguk.name}`,
      cls: 'wide',
    }),
    card({
      area: 'score',
      key: 'score',
      tone: 'c-lime',
      label: '기질 점수',
      big: `<b data-count="${sd.strength.score ?? 50}">${sd.strength.score ?? 50}</b><i>점</i>`,
      sub: sd.strength.plain,
    }),
    card({
      area: 'nature',
      key: 'nature',
      tone: 'c-lav',
      label: '핵심 성향',
      big: `<span class="bn-q">${es(r.character.nickname)}</span>`,
      sub: r.character.tag,
    }),
    card({
      area: 'strong',
      key: 'strong',
      tone: 'c-ink',
      label: '강점 · 먹히는 자리',
      big: `<span class="bn-q">${es(areas.work?.head || sd.geukguk.plain)}</span>`,
      sub: `맞는 일 · ${(sd.geukguk.fit || '').split(' · ')[0]}`,
    }),
    card({
      area: 'weak',
      key: 'weak',
      tone: 'c-el',
      style: faceVars(sd.weak.e),
      label: '약점 · 조심할 점',
      big: `<span class="bn-q">${es(sd.weak.text)}</span>`,
      sub: (sd.weak.fills || []).slice(0, 2).join(' · '),
    }),
    card({
      area: 'flow',
      key: 'flow',
      tone: 'c-white',
      label: '올해 · 흐름',
      big: `<span class="bn-q">${es(year.label || '올해 흐름')}</span>`,
      sub: clip(year.head, 30),
      glyph: 'arrow',
    }),
  ].join('');

  const details = [
    detail('pillars', '사주 네 기둥', [
      PARA('빨간 칸이 나를 뜻하는 일주예요. 칸을 누르면 그 자리 이야기가 열려요.'),
      `<div class="bn-visual">${vPillars(sd.pillars, sd.hasHour)}</div>`,
      ROWS(PILL_ORDER.map((k) => {
        const p = (sd.story?.pillars || []).find((x) => x.key === k);
        return p ? { k: p.label, v: p.headline } : null;
      })),
      `<div class="bn-act">${BTN('기둥 자세히', 'ilju-detail')}${BTN('사주 근거', 'open-why', 'data-why="me-2"')}</div>`,
    ].join('')),

    detail('score', '기질 점수', [
      PARA(sd.strength.desc),
      `<div class="bn-visual">${vBars({ bars: sd.bars })}</div>`,
      ROWS([
        { k: '넘치는 기운', v: `${sd.strong.label} — ${sd.strong.text}` },
        { k: '비어 있는 기운', v: `${sd.weak.label} — ${sd.weak.text}` },
      ]),
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="me-4"')}</div>`,
    ].join('')),

    detail('nature', '핵심 성향', [
      PARA(r.innate),
      PARA(r.character.fact),
      ROWS([
        { k: '일주', v: `${day.stem || ''}${day.branch || ''} — ${clip(sd.panels?.day?.rows?.[0]?.read || sd.dayPoint, 40)}` },
        { k: '겉과 속', v: clip((sd.story?.pillars || []).find((x) => x.key === 'day')?.hidden || '', 44) },
      ]),
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="me-1"')}</div>`,
    ].join('')),

    detail('strong', '강점 · 먹히는 자리', [
      PARA(sd.geukguk.desc),
      ROWS([
        { k: '맞는 일', v: sd.geukguk.fit },
        { k: '일할 때', v: areas.work?.tip },
        { k: '돈 쓸 때', v: areas.money?.tip },
        { k: '사람 사이', v: areas.people?.tip },
      ]),
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="me-5"')}</div>`,
    ].join('')),

    detail('weak', '약점 · 조심할 점', [
      PARA(`비어 있는 ${sd.weak.label} 기운은 채워야 편해져요. 그 자리가 흐려질 때 이런 일이 생겨요.`),
      ROWS([
        { k: '컨디션', v: sd.weak.life?.condition },
        { k: '사람 사이', v: sd.weak.life?.relation },
        { k: '일할 때', v: sd.weak.life?.work },
        { k: '채우는 법', v: (sd.weak.fills || []).join(' · ') },
      ]),
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="me-6"')}</div>`,
    ].join('')),

    detail('flow', '올해 · 흐름', [
      PARA(cur?.tip || year.head),
      ROWS([
        { k: '지금 10년', v: cur ? `${cur.ganzhi} · ${cur.stemGod} · ${cur.startAge}–${cur.endAge}살` : '' },
        { k: '올해', v: `${year.label || ''} — ${year.body || ''}`.trim() },
        { k: '이달', v: `${month.label || ''} — ${month.body || ''}`.trim() },
        { k: '다음 10년', v: next ? `${next.ganzhi} · ${next.stemGod} · ${next.startAge}살부터` : '' },
      ]),
      PARA(year.caution ? `조심할 것 — ${year.caution}` : ''),
      `<div class="bn-act">${BTN('내 사주 카드 저장', 'open-self-share')}${BTN('사주 근거', 'open-why', 'data-why="me-7"')}</div>`,
    ].join('')),
  ].join('');

  return pageShell(
    app,
    'me',
    { title: '내 사주', sub: `${app.state.me.name} · ${d.birthLabel(app.state.me)}`, chips: CHIP('오늘', 'go-today') + CHIP('케미', 'go-chemi') },
    'g-me',
    cards,
    details,
    app.ui.bentoOpen?.me,
  );
}

/* ── 케미 ───────────────────────────────────────────────── */

export function renderChemiBento(app) {
  const v = pairView(app);
  const {
    pair, a, b, rel, meta, sit, voice, fightPoint, point, bans, cheats, together,
    fightBans, fightCheats, fightAfter, closerPoint, closerCheats, roleLine, origin, meet,
    golden, mode, day, rem, praiseLine,
  } = v;
  const situations = meta.situations || SITUATIONS;
  const sitLabel = situations.find((s) => s.key === sit)?.label || '';

  const elA = a.dayElement;
  const elB = b.dayElement;
  const fA = EL_FACE[elA] || EL_FACE.수;
  const fB = EL_FACE[elB] || EL_FACE.수;

  const modeBody = mode === 'work'
    ? ROWS([
      { k: '일할 때', v: clip(origin.work.a, 58) },
      { k: `${b.name} 쪽`, v: clip(origin.work.b, 58) },
      { k: '부딪히는 지점', v: clip(origin.work.diff, 44) },
    ])
    : ROWS([
      { k: '사석에서', v: clip(origin.life.a, 52) },
      { k: `${b.name} 쪽`, v: clip(origin.life.b, 52) },
      { k: '서운한 날', v: clip(origin.life.diff, 44) },
      { k: '편해지는 법', v: clip(origin.life.comfort, 40) },
    ]);

  const cards = [
    card({
      area: 'alias',
      key: 'alias',
      tone: 'c-duo',
      style: `--c1:${fA[0]};--c2:${fB[0]};--d1:${fA[1]};--d2:${fB[1]}`,
      label: meta.kicker,
      mid: voice.tag,
      big: `<span class="bn-nick">${es(voice.nickname)}</span>
        <span class="bn-tags on-face"><span class="bn-tag">나 · ${es(elLabel(elA))}</span><span class="bn-tag">${es(b.name)} · ${es(elLabel(elB))}</span></span>`,
      sub: `오늘 둘 케미 ${pair.todayScore}점`,
      cls: 'tall',
    }),
    card({
      area: 'index',
      key: 'index',
      tone: 'c-lime',
      label: '케미 지수',
      big: `<b data-count="${pair.score}">${pair.score}</b><i>점</i>`,
      sub: pair.band.label,
    }),
    card({
      area: 'topic',
      key: 'topic',
      tone: 'c-lav',
      label: '오늘의 대화 주제',
      big: `<span class="bn-q">${es(clip(day.talk.topic, 40))}</span>`,
      sub: golden ? `골든타임 ${golden}` : clip(day.talk.place, 26),
    }),
    card({
      area: 'fit',
      key: 'fit',
      tone: 'c-ink',
      label: '잘 맞는 것',
      big: `<span class="bn-q">${es(point)}</span>`,
      sub: together,
    }),
    card({
      area: 'clash',
      key: 'clash',
      tone: 'c-el',
      style: faceVars(elB),
      label: '부딪히는 것',
      big: `<span class="bn-q">${es(fightPoint)}</span>`,
      sub: `일지 ${pair.branchRelation} · 조율법 있어요`,
    }),
    card({
      area: 'closer',
      key: 'closer',
      tone: 'c-white',
      label: '친해지는 법',
      big: `<span class="bn-q">${es(closerCheats[0] || closerPoint)}</span>`,
      sub: '오늘 바로 쓸 한마디',
      glyph: 'arrow',
    }),
  ].join('');

  const details = [
    detail('alias', `두 사람 · ${meta.kicker}`, [
      PARA(meet.line),
      ROWS([
        { k: '나', v: `${a.name} · ${a.dayStem}${a.dayBranch} 일주 · ${elLabel(elA)}` },
        { k: b.name, v: `${b.dayStem}${b.dayBranch} 일주 · ${elLabel(elB)}` },
        { k: '이 사이의 요령', v: meet.tip },
        { k: '채워주는 자리', v: (origin.fill || []).slice(0, 2).join(' · ') },
        { k: '관계 주도권', v: `나 · ${roleLine.me} / ${b.name} · ${roleLine.other}` },
      ]),
      PARA(clip(roleLine.line, 70)),
      DH('일할 때 · 사석에서'),
      `<div class="sit" role="tablist" aria-label="보는 방식">
        ${[['work', '일할 때'], ['life', '사석에서']].map(([k, l]) => `<button type="button" data-act="pair-mode" data-key="${k}" class="${mode === k ? 'on' : ''}" role="tab" aria-selected="${mode === k}">${l}</button>`).join('')}
      </div>
      ${modeBody}`,
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="chemi-2"')}</div>`,
    ].join('')),

    detail('index', '케미 지수', [
      PARA(pair.band.line),
      ROWS([
        { k: '총점', v: `${pair.score}점 · ${pair.band.label}` },
        { k: '오늘 케미', v: `${pair.todayScore}점 · ${pair.todayBand?.label || ''}` },
        { k: '계산 범위', v: pair.how?.label },
        { k: '일간 관계', v: `${a.dayStem} · ${b.dayStem} → 상대는 내게 ${pair.tenGod}` },
      ]),
      PARA(pair.todayBand?.line),
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="chemi-3"')}${BTN('포스터 저장', 'open-share')}</div>`,
    ].join('')),

    detail('topic', '오늘의 대화 주제', [
      PARA('이 주제로 먼저 말을 걸면 오늘 대화가 잘 풀려요.'),
      ROWS([
        { k: '어울리는 자리', v: clip(day.talk.place, 44) },
        ...(golden ? [{ k: '골든타임', v: golden }] : []),
        { k: '둘 사이', v: clip(day.between.bonds, 60) },
        { k: '오늘은 아낄 말', v: clip(day.between.avoid, 52) },
      ]),
      day.verdict === 'caution' ? `<p class="bn-note">${es(CALM.pair)}</p>` : '',
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="chemi-3"')}</div>`,
    ].join('')),

    detail('fit', '잘 맞는 것', [
      PARA(closerPoint),
      DH(`${sitLabel}에 맞는 결`),
      ROWS([
        { k: '같이 하면 좋은 것', v: together },
        { k: '이렇게 말하면 통해요', v: cheats[0] },
        { k: '한 번 더', v: cheats[1] },
        { k: '오늘은 아껴둘 말', v: bans[0] },
      ]),
      `<div class="sit" role="tablist" aria-label="상황 고르기">
        ${situations.map((s) => `<button type="button" data-act="situation" data-key="${s.key}" class="${sit === s.key ? 'on' : ''}" role="tab" aria-selected="${sit === s.key}">${es(s.label)}</button>`).join('')}
      </div>`,
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="chemi-4"')}</div>`,
    ].join('')),

    detail('clash', '부딪히는 것', [
      PARA(day.between.advice),
      ROWS([
        { k: '이 말은 금지', v: fightBans[0] },
        { k: '한 번 더', v: fightBans[1] },
        { k: '조율법', v: fightCheats[0] },
        { k: '한 번 더', v: fightCheats[1] },
        { k: '정리한 다음', v: fightAfter },
      ]),
      `<p class="bn-note">${es(CALM.friction)}</p>`,
      `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="chemi-5"')}</div>`,
    ].join('')),

    detail('closer', '친해지는 법', [
      PARA('오늘 이 사이를 한 칸 앞으로 옮기는 말들이에요.'),
      ROWS([
        { k: '한 번 더', v: closerCheats[1] },
        { k: '내가 보는 쪽', v: clip(voice.lens.myLens, 60) },
        { k: `${b.name} 눈에 비친 나`, v: clip(voice.lens.theirLens, 60) },
        { k: '이 말로 옮기면', v: clip(voice.lens.translated, 54) },
        { k: '오늘 기분 풀리는 말', v: praiseLine },
      ]),
      `<div class="bn-say"><p>${es(rem.opener)}</p><button type="button" class="bn-btn" data-act="copy-first" data-text="${es(rem.opener)}">복사</button></div>`,
      `<div class="bn-act">${BTN('포스터 저장', 'open-share')}${BTN('케미 요약 복사', 'copy-chemi')}${BTN('다음 사람', 'next-person')}${BTN('새 사람', 'open-add')}${BTN('초대장', 'open-invite')}</div>`,
    ].join('')),
  ].join('');

  const chips = CHIP('상대 바꾸기', 'close-pair')
    + CHIP('정보 수정', 'open-edit-person', `data-id="${b.id}"`)
    + CHIP('포스터', 'open-share');

  return pageShell(
    app,
    'chemi',
    { title: '오늘의 케미', sub: `${d.todayLabel(app.todayDate)} · ${rel}`, chips },
    'g-chemi',
    cards,
    details,
    app.ui.bentoOpen?.chemi,
  );
}

/* ── 달력 ───────────────────────────────────────────────── */

export function renderCalendarBento(app) {
  if (!app.me) return renderHome(app);
  const cal = app.calendar;
  const sel = app.calendarDay;
  const chips = `<span class="bn-nav">
      <button type="button" class="bn-mini" data-act="month-prev" aria-label="이전 달">‹</button>
      <button type="button" class="bn-mini" data-act="month-next" aria-label="다음 달">›</button>
      <button type="button" class="bn-mini" data-act="year-sheet">12달</button>
    </span>`;

  const monthCard = `<div class="bn-card c-white bn-cal" data-area="month">
    <div class="bn-cal-top">
      <span class="bn-k">이달 달력</span>
      <button type="button" class="bn-mini bn-cal-more" data-act="bento" data-bento="month" aria-expanded="false" aria-controls="bn-d-month">이달 흐름 ↗</button>
    </div>
    ${cal ? `${legendHtml()}<div class="bn-calgrid">${monthGrid(cal, sel, { cls: 'compact' })}</div>` : '<p class="bn-p">생일을 넣으면 하루하루 흐름이 열려요.</p>'}
  </div>`;

  const dayCard = `
    <button type="button" class="bn-card c-lime bn-day" id="cal-day" data-bento="day" data-act="bento" aria-expanded="false" aria-controls="bn-d-day" style="grid-area:day">
      ${dayCardInner(sel)}
      <span class="bn-tap" aria-hidden="true">＋</span>
    </button>`;

  const details = [
    detail('month', '이달 흐름', [
      PARA(cal?.monthLine),
      ROWS([
        { k: '좋은 날', v: `${cal?.good || 0}일` },
        { k: '조심할 날', v: `${cal?.caution || 0}일` },
        { k: '날짜 읽는 법', v: '좋은 날은 금색, 조심할 날은 빨간 칸이에요' },
      ]),
      `<div class="bn-act">${BTN('12달 보기', 'year-sheet')}${BTN('사주 근거', 'open-why', 'data-why="today-1"')}</div>`,
    ].join('')),

    detail('day', sel ? `${sel.month}월 ${sel.day}일 하루` : '고른 날 하루', dayDetailInner(app, sel)),
  ].join('');

  return pageShell(
    app,
    'calendar',
    { title: '달력', sub: cal ? `${cal.label} · 좋은 날 ${cal.good}일` : '좋은 날 · 조심할 날', chips },
    'g-cal',
    `${monthCard}${dayCard}`,
    details,
    app.ui.bentoOpen?.calendar,
  );
}

/** 날짜 칸 안쪽 — 날짜를 누를 때마다 갈아끼운다 */
export function dayCardInner(sel) {
  if (!sel) return '<span class="bn-k">고른 날</span><span class="bn-big"><span class="bn-q">날짜를 눌러 보세요</span></span>';
  const red = sel.level === 'bad' || sel.level === 'caution';
  return `<span class="bn-k">${sel.month}월 ${sel.day}일 · 하루 점수</span>
    <span class="bn-mid">${es(sel.relLine)}</span>
    <span class="bn-big"><b data-count="${sel.score}">${sel.score}</b><i>점</i><em class="bn-word">${es(sel.levelWord)}</em></span>
    <span class="bn-s">${es(sel.line)}</span>
    <span class="bn-tags"><span class="bn-tag">${es(sel.iljinLabel)}</span><span class="bn-tag">${decMark(sel.decision.code)} ${es(sel.decision.label)}</span>${red ? '<span class="bn-tag care">조심할 날</span>' : '<span class="bn-tag good">좋은 날</span>'}</span>`;
}

export function dayDetailInner(app, sel) {
  if (!sel) return PARA('달력에서 날짜를 하나 눌러 보세요. 그날 하루를 여기서 풀어 드려요.');
  const red = sel.level === 'bad' || sel.level === 'caution';
  const check = red ? pick(DAY_CHECK[sel.level === 'bad' ? 'bad' : 'caution'], `${sel.date}|check`) : '';
  return [
    PARA(sel.decision?.why || sel.relLine),
    ROWS([
      { k: '일진', v: `${sel.iljinLabel} · ${sel.elementLabel} 기운` },
      { k: '결정', v: `${decMark(sel.decision.code)} ${sel.decision.label}` },
      red ? { k: '이날 챙길 것', v: check } : null,
    ]),
    red ? `<p class="bn-note">${es(CALM.calendar)}</p>` : '',
    `<div class="bn-act">${BTN('사주 근거', 'open-why', 'data-why="today-1"')}${BTN('12달 보기', 'year-sheet')}</div>`,
  ].join('');
}

