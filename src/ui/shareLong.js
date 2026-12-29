/**
 * v12.5 롱 이미지 — 지면 다섯 장(내 사주 · 케미)을 종이 톤 한 장에 세로로 길게 담는다
 *
 *  · 점신처럼 '저장하기' 한 번에 전체 내용이 한 장으로 내려받히게 (4:5 요약 카드 대신)
 *  · 톤은 지면(.pt-*) 그대로: 종이 바탕 · 흰 종이 카드 · 잉크 3px 테두리 · 기울임 ·
 *    테이프 · 빨간 도장 · 스티커 · 파란 펜 손글씨 · 오행 파스텔 색면
 *  · 카드 높이는 그릴 때와 같은 코드로 먼저 재고(measure) 전체 높이를 잡은 뒤 다시 그린다.
 *    그래서 문장이 길어도 글자 겹침·카드 밖 넘침·중간 잘림이 없다.
 *  · 맨 아래에 chemitalk.kr 워터마크
 */

import { godPlain } from '../core/saju.js';

const W = 1080;
const PAD = 56;
const GAP = 22; /* 카드 사이 */
const CARD_R = 26;
const CARD_PAD_X = 32;
const CARD_PAD_Y = 28;
const BORDER = 3;

const F = {
  sans: "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', BlinkMacSystemFont, sans-serif",
  hand: "'Gaegu', 'Noto Sans KR', -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif",
};

const C = {
  paper: '#f3efe4',
  card: '#fffefa',
  ink: '#292524',
  muted: '#57534e',
  faint: '#8a8378',
  wood: '#65a30d',
  woodBg: '#dcfce7',
  fire: '#ef4444',
  fireInk: '#b91c1c',
  fireBg: '#fee2e2',
  earth: '#d97706',
  earthBg: '#fef3c7',
  metalBg: '#f5f5f4',
  water: '#38bdf8',
  waterInk: '#1d4ed8',
  waterBg: '#dbeafe',
  pen: '#2563eb',
  stamp: '#dc2626',
  tape: 'rgba(254, 249, 195, .9)',
  track: '#e6dfd0',
  fluoro: '#bbf7d0',
};

const EL_LINE = { 목: '#65a30d', 화: '#ef4444', 토: '#d97706', 금: '#a8a29e', 수: '#38bdf8' };
const EL_INK = { 목: '#4d7c0f', 화: '#b91c1c', 토: '#b45309', 금: '#78716c', 수: '#1d4ed8' };
const EL_BG = { 목: C.woodBg, 화: C.fireBg, 토: C.earthBg, 금: C.metalBg, 수: C.waterBg };
const ELS = ['목', '화', '토', '금', '수'];
const EL_NAME = { 목: '나무', 화: '불', 토: '흙', 금: '쇠', 수: '물' };
const EL_HANJA = { 목: '木', 화: '火', 토: '土', 금: '金', 수: '水' };
const DEC_MARK = { O: '○', X: '×', '△': '△' };

/* ── 글자 폭 재기 — 글자 폭은 캐시하고, 줄마다 실제 measureText로 한 번 더 확인한다 ── */
const widthCache = new Map();

function charW(ctx, ch) {
  const key = `${ctx.font}|${ch}`;
  let w = widthCache.get(key);
  if (w === undefined) {
    w = ctx.measureText(ch).width;
    widthCache.set(key, w);
  }
  return w;
}

function strW(ctx, str) {
  let total = 0;
  for (const ch of String(str)) total += charW(ctx, ch);
  return total;
}

function wrapText(ctx, text, maxWidth) {
  const out = [];
  String(text == null ? '' : text).split('\n').forEach((para) => {
    const chars = Array.from(para);
    if (!chars.length) return;
    let line = '';
    let width = 0;
    let lastSpace = -1;
    for (const ch of chars) {
      const cw = charW(ctx, ch);
      if (width + cw > maxWidth && line) {
        /* 띄어쓰기 지점이 가까우면 그 자리에서 끊는다 (keep-all 느낌) */
        if (lastSpace > 0 && line.length - lastSpace < 16) {
          out.push(line.slice(0, lastSpace).trimEnd());
          line = line.slice(lastSpace + 1) + ch;
          width = strW(ctx, line);
        } else {
          out.push(line.trimEnd());
          line = ch === ' ' ? '' : ch;
          width = strW(ctx, line);
        }
        lastSpace = -1;
      } else {
        line += ch;
        width += cw;
        if (ch === ' ') lastSpace = line.length - 1;
      }
    }
    if (line.trim()) out.push(line.trimEnd());
  });
  return out.length ? out : [''];
}

/** 캐시 폭과 실제 폭의 미세한 차이로 카드 밖으로 넘치지 않게 마지막으로 한 번 더 자른다 */
function safeLines(ctx, lines, maxWidth) {
  const out = [];
  lines.forEach((line) => {
    let cur = line;
    while (ctx.measureText(cur).width > maxWidth && cur.length > 1) {
      let cut = cur.length - 1;
      while (cut > 1 && ctx.measureText(cur.slice(0, cut)).width > maxWidth) cut -= 1;
      out.push(cur.slice(0, cut));
      cur = cur.slice(cut).trimStart();
    }
    out.push(cur);
  });
  return out;
}

function setFont(ctx, size, weight, family) {
  ctx.font = `${weight} ${size}px ${family || F.sans}`;
}

/* ── 도형 ─────────────────────────────────────────────── */

function rr(ctx, x, y, w, h, r) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function hairline(ctx, x1, y, x2, color = 'rgba(41,37,36,.16)', width = 2) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
  ctx.restore();
}

/** 손글씨 — 파란 펜 */
function penText(ctx, text, x, y, size = 32, align = 'left', rotate = 0) {
  setFont(ctx, size, 400, F.hand);
  ctx.save();
  ctx.fillStyle = C.pen;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  if (rotate) {
    ctx.translate(x, y);
    ctx.rotate((rotate * Math.PI) / 180);
    ctx.fillText(String(text), 0, 0);
  } else {
    ctx.fillText(String(text), x, y);
  }
  ctx.restore();
}

/** 테이프 — 카드 위쪽에 살짝 비스듬히 붙인다 */
function drawTape(ctx, x, y, rotate = -6) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rotate * Math.PI) / 180);
  ctx.fillStyle = C.tape;
  ctx.fillRect(-80, -21, 160, 42);
  ctx.strokeStyle = 'rgba(41,37,36,.22)';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 6]);
  ctx.beginPath();
  ctx.moveTo(-80, -21);
  ctx.lineTo(-80, 21);
  ctx.moveTo(80, -21);
  ctx.lineTo(80, 21);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

/** 빨간 도장 — 기울여서 카드 위에 찍는다 */
function drawStamp(ctx, text, x, y, size = 38, rotate = -10) {
  setFont(ctx, size, 800, F.sans);
  const w = ctx.measureText(String(text)).width + size * 1.1;
  const h = size * 1.7;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rotate * Math.PI) / 180);
  ctx.globalAlpha = 0.92;
  ctx.strokeStyle = C.stamp;
  ctx.fillStyle = C.stamp;
  ctx.lineWidth = 4;
  rr(ctx, -w / 2, -h / 2, w, h, 12);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(text), 0, 2);
  ctx.restore();
}

/** 노란 스티커 — 카드 모서리에 붙인다 */
function drawSticker(ctx, text, x, y, rotate = 7) {
  setFont(ctx, 30, 800, F.sans);
  const w = ctx.measureText(String(text)).width + 44;
  const h = 54;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rotate * Math.PI) / 180);
  ctx.fillStyle = '#fef9c3';
  ctx.strokeStyle = C.ink;
  ctx.lineWidth = 3;
  rr(ctx, -w / 2, -h / 2, w, h, 27);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(text), 0, 2);
  ctx.restore();
}

/* ── 대운·올해·이달 그리기 ─────────────── */

class Flow {
  constructor(ctx, { x, y, w, measure }) {
    this.ctx = ctx;
    this.x = x;
    this.y0 = y;
    this.w = w;
    this.measure = measure;
    this.y = 0;
  }

  _drawLines(lines, { x = this.x, color = C.ink, lh, align = 'left', width = this.w }) {
    const ctx = this.ctx;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    const left = align === 'right' ? x + width : x;
    lines.forEach((line, i) => {
      ctx.fillText(line, left, this.y0 + this.y + Math.round(lh * 0.78) + i * lh);
    });
  }

  text(str, o = {}) {
    const raw = String(str == null ? '' : str);
    const mt = o.mt || 0;
    if (mt) this.y += mt;
    if (!raw.trim()) return this;
    const size = o.size || 32;
    const lh = o.lh || Math.round(size * 1.5);
    const width = o.w || this.w;
    setFont(this.ctx, size, o.weight || 400, o.family);
    const lines = safeLines(this.ctx, wrapText(this.ctx, raw, width), width);
    if (!this.measure) {
      this._drawLines(lines, { color: o.color || C.ink, lh, align: o.align || 'left', width, x: o.x == null ? this.x : o.x });
    }
    this.y += lines.length * lh + (o.mb || 0);
    return this;
  }

  /** 작은 라벨 — 지면 .pt-lab */
  lab(str, color = C.wood) {
    return this.text(str, { size: 24, weight: 800, lh: 34, color, mb: 4 });
  }

  /** 큰 제목 — 지면 .pt-big */
  big(str, o = {}) {
    return this.text(str, { size: o.size || 40, weight: 900, lh: Math.round((o.size || 40) * 1.36), color: o.color || C.ink, mt: o.mt, mb: o.mb });
  }

  /** 설명 — 지면 .pt-sub */
  sub(str, o = {}) {
    return this.text(str, { size: o.size || 30, weight: 400, lh: Math.round((o.size || 30) * 1.5), color: o.color || C.muted, mt: o.mt, mb: o.mb });
  }

  /** 손글씨 한 줄 */
  hand(str, o = {}) {
    if (!String(str || '').trim()) return this;
    const size = o.size || 32;
    const lh = Math.round(size * 1.5);
    if (o.mt) this.y += o.mt;
    if (!String(str || '').trim()) return this;
    setFont(this.ctx, size, 400, F.hand);
    const lines = safeLines(this.ctx, wrapText(this.ctx, str, this.w), this.w);
    if (!this.measure) {
      const ctx = this.ctx;
      ctx.fillStyle = o.color || C.pen;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      lines.forEach((line, i) => ctx.fillText(line, this.x, this.y0 + this.y + Math.round(lh * 0.76) + i * lh));
    }
    this.y += lines.length * lh + (o.mb || 0);
    return this;
  }

  /** 점수 — 큰 숫자 + 단위 */
  score(num, o = {}) {
    const size = o.size || 108;
    const color = o.color || C.ink;
    const mt = o.mt || 0;
    this.y += mt;
    setFont(this.ctx, size, 900, F.sans);
    const numText = String(num == null ? '-' : num);
    const numW = this.ctx.measureText(numText).width;
    setFont(this.ctx, Math.round(size * 0.32), 800, F.sans);
    const unitW = this.ctx.measureText(o.unit || '점').width;
    const h = Math.round(size * 1.08);
    if (!this.measure) {
      const ctx = this.ctx;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = color;
      setFont(ctx, size, 900, F.sans);
      ctx.fillText(numText, this.x, this.y0 + this.y + Math.round(size * 0.82));
      ctx.fillStyle = C.muted;
      setFont(ctx, Math.round(size * 0.32), 800, F.sans);
      ctx.fillText(o.unit || '점', this.x + numW + 4, this.y0 + this.y + Math.round(size * 0.82));
    }
    this.y += h;
    if (o.label) this.text(o.label, { size: 24, weight: 800, lh: 34, color: C.muted, mb: o.mb || 0 });
    void unitW;
    return this;
  }

  /** 칩 — 지면 .pt-chip (테두리 알약). 문자열 또는 { t, on }
   *  한 줄에 다 안 들어가는 긴 문장은 알약 안에서 줄바꿈한다 (카드 밖으로 넘치지 않게) */
  chips(items, o = {}) {
    const list = (items || [])
      .map((it) => (it && typeof it === 'object' ? { t: String(it.t == null ? '' : it.t), on: Boolean(it.on) } : { t: String(it == null ? '' : it), on: false }))
      .filter((it) => it.t);
    if (!list.length) return this;
    const size = o.size || 25;
    const padX = 17;
    const chipH = Math.round(size * 2);
    const gapX = 12;
    const gapY = 12;
    const lh = Math.round(size * 1.5);
    setFont(this.ctx, size, 800, F.sans);
    const rows = [];
    let row = [];
    let rowW = 0;
    const flush = () => {
      if (row.length) rows.push({ pills: row });
      row = [];
      rowW = 0;
    };
    list.forEach((c) => {
      const cw = strW(this.ctx, c.t) + padX * 2;
      if (cw > this.w) {
        /* 알약 하나가 폭을 넘으면 문장 칸으로 — 줄바꿔 알약 안에 담는다 */
        flush();
        setFont(this.ctx, size, 800, F.sans);
        const lines = safeLines(this.ctx, wrapText(this.ctx, c.t, this.w - padX * 2), this.w - padX * 2);
        rows.push({ block: { lines } });
        return;
      }
      if (row.length && rowW + cw > this.w) {
        rows.push({ pills: row });
        row = [];
        rowW = 0;
      }
      row.push({ ...c, w: cw });
      rowW += cw + gapX;
    });
    flush();
    if (o.mt) this.y += o.mt;
    let total = 0;
    rows.forEach((r) => {
      total += r.block ? r.block.lines.length * lh + 24 : chipH;
      total += gapY;
    });
    if (total) total -= gapY;
    if (!this.measure) {
      const ctx = this.ctx;
      let cursor = 0;
      rows.forEach((r) => {
        const y = this.y0 + this.y + cursor;
        if (r.block) {
          const h = r.block.lines.length * lh + 24;
          ctx.fillStyle = C.card;
          ctx.strokeStyle = C.ink;
          ctx.lineWidth = 2.5;
          rr(ctx, this.x, y, this.w, h, 20);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = C.ink;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'alphabetic';
          setFont(ctx, size, 800, F.sans);
          r.block.lines.forEach((line, i) => ctx.fillText(line, this.x + padX, y + 12 + Math.round(lh * 0.78) + i * lh));
          cursor += h + gapY;
          return;
        }
        let x = this.x;
        r.pills.forEach((c) => {
          ctx.fillStyle = c.on ? C.ink : C.card;
          ctx.strokeStyle = C.ink;
          ctx.lineWidth = 2.5;
          rr(ctx, x, y, c.w, chipH, chipH / 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = c.on ? '#fff' : C.ink;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `${800} ${size}px ${F.sans}`;
          ctx.fillText(c.t, x + c.w / 2, y + chipH / 2 + 1);
          x += c.w + gapX;
        });
        cursor += chipH + gapY;
      });
    }
    this.y += total + (o.mb || 0);
    return this;
  }

  /** 키 · 값 줄 */
  rows(list, o = {}) {
    const items = (list || []).filter((r) => r && r.v);
    if (!items.length) return this;
    const keyW = o.keyW || 168;
    const valueW = this.w - keyW;
    items.forEach((r, i) => {
      if (o.divider !== false) {
        if (i) {
          if (!this.measure) hairline(this.ctx, this.x, this.y0 + this.y, this.x + this.w, 'rgba(41,37,36,.14)', 2);
          this.y += 20;
        }
      }
      setFont(this.ctx, 30, 400, F.sans);
      const lines = safeLines(this.ctx, wrapText(this.ctx, r.v, valueW), valueW);
      const lineH = 44;
      const h = Math.max(46, lines.length * lineH);
      if (!this.measure) {
        this.ctx.fillStyle = C.faint;
        setFont(this.ctx, 24, 800, F.sans);
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'alphabetic';
        this.ctx.fillText(String(r.k), this.x, this.y0 + this.y + 32);
        this.ctx.fillStyle = C.ink;
        setFont(this.ctx, 30, 400, F.sans);
        lines.forEach((line, j) => this.ctx.fillText(line, this.x + keyW, this.y0 + this.y + 32 + j * lineH));
      }
      this.y += h + 16;
    });
    return this;
  }

  /** 글머리 목록 — '— ' 또는 번호 */
  list(items, o = {}) {
    const list = (items || []).filter(Boolean);
    if (!list.length) return this;
    const mark = o.mark || '—';
    list.forEach((t) => {
      const markW = o.markW || 46;
      const textW = this.w - markW;
      setFont(this.ctx, o.size || 30, 400, F.sans);
      const lines = safeLines(this.ctx, wrapText(this.ctx, t, textW), textW);
      const lh = o.lh || Math.round((o.size || 30) * 1.5);
      if (!this.measure) {
        this.ctx.fillStyle = C.wood;
        setFont(this.ctx, o.size || 30, 800, F.sans);
        this.ctx.textAlign = 'left';
        this.ctx.textBaseline = 'alphabetic';
        this.ctx.fillText(mark, this.x, this.y0 + this.y + Math.round(lh * 0.78));
        this.ctx.fillStyle = C.ink;
        setFont(this.ctx, o.size || 30, 400, F.sans);
        lines.forEach((line, i) => this.ctx.fillText(line, this.x + markW, this.y0 + this.y + Math.round(lh * 0.78) + i * lh));
      }
      this.y += lines.length * lh + (o.gap == null ? 12 : o.gap);
    });
    return this;
  }

  /** 오행 막대 */
  bars(list, o = {}) {
    const items = (list || []).filter(Boolean);
    if (!items.length) return this;
    const max = Math.max(1, ...items.map((b) => b.n || 0));
    const labelW = 70;
    const countW = 46;
    const noteW = items.some((b) => b.note) ? 250 : 0;
    const trackX = this.x + labelW;
    const trackW = this.w - labelW - countW - noteW - 28;
    const rowH = 62;
    items.forEach((b, i) => {
      const y = this.y0 + this.y + i * rowH;
      const color = b.n ? EL_LINE[b.e] || C.wood : '#d6d3d1';
      if (!this.measure) {
        const ctx = this.ctx;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = C.ink;
        setFont(ctx, 28, 800, F.sans);
        ctx.fillText(b.label, this.x, y + rowH / 2 + 1);
        ctx.fillStyle = C.track;
        rr(ctx, trackX, y + rowH / 2 - 13, trackW, 26, 13);
        ctx.fill();
        if (b.n) {
          const fw = Math.max(26, Math.round((b.n / max) * trackW));
          ctx.fillStyle = color;
          rr(ctx, trackX, y + rowH / 2 - 13, fw, 26, 13);
          ctx.fill();
          ctx.strokeStyle = 'rgba(41,37,36,.35)';
          ctx.lineWidth = 1.5;
          rr(ctx, trackX, y + rowH / 2 - 13, fw, 26, 13);
          ctx.stroke();
        }
        ctx.fillStyle = b.n ? C.ink : C.faint;
        setFont(ctx, 28, 800, F.sans);
        ctx.fillText(String(b.n), trackX + trackW + 12, y + rowH / 2 + 1);
        if (b.note) penText(ctx, b.note, trackX + trackW + countW + 8, y + rowH / 2 + 10, 28);
      }
    });
    this.y += items.length * rowH;
    return this;
  }

  /** 사주 여덟 글자 — 시 · 일 · 월 · 년 네 칸 */
  pillars(cells, o = {}) {
    const list = (cells || []).filter(Boolean);
    if (!list.length) return this;
    const gap = 14;
    const boxW = (this.w - gap * (list.length - 1)) / list.length;
    const boxH = o.height || 196;
    if (o.mt) this.y += o.mt;
    if (!this.measure) {
      const ctx = this.ctx;
      list.forEach((c, i) => {
        const x = this.x + i * (boxW + gap);
        const y = this.y0 + this.y;
        ctx.fillStyle = c.isDay ? C.woodBg : C.card;
        ctx.strokeStyle = C.ink;
        ctx.lineWidth = 2.5;
        rr(ctx, x, y, boxW, boxH, 18);
        ctx.fill();
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = C.faint;
        setFont(ctx, 23, 800, F.sans);
        ctx.fillText(c.empty ? '때 기둥' : c.label, x + boxW / 2, y + 34);
        ctx.fillStyle = c.empty ? C.faint : C.ink;
        setFont(ctx, c.empty ? 46 : 58, 900, F.sans);
        ctx.fillText(c.empty ? '?' : c.hanja, x + boxW / 2, y + boxH / 2 + 4);
        ctx.fillStyle = C.muted;
        setFont(ctx, 23, 700, F.sans);
        ctx.fillText(c.empty ? '시간 모름' : c.ganji, x + boxW / 2, y + boxH - 58);
        ctx.fillStyle = C.wood;
        setFont(ctx, 22, 800, F.sans);
        ctx.fillText(c.empty ? '' : c.god || '', x + boxW / 2, y + boxH - 24);
      });
    }
    this.y += boxH + (o.mb || 0);
    return this;
  }

  /** 두 사람 오행 비교 — 나는 왼쪽에서, 상대는 오른쪽에서 차오른다 */
  duoBars(aCount, bCount, o = {}) {
    const max = Math.max(1, ...ELS.map((e) => Math.max(aCount?.[e] || 0, bCount?.[e] || 0)));
    const rowH = 108;
    if (o.mt) this.y += o.mt;
    const labelW = 128;
    const numW = 54;
    const trackW = this.w - labelW - numW * 2 - 20;
    ELS.forEach((e, i) => {
      const y = this.y0 + this.y + i * rowH;
      const na = aCount?.[e] || 0;
      const nb = bCount?.[e] || 0;
      if (!this.measure) {
        const ctx = this.ctx;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = C.ink;
        setFont(ctx, 28, 800, F.sans);
        ctx.fillText(`${EL_NAME[e] || e}`, this.x, y + 34);
        ctx.fillStyle = C.faint;
        setFont(ctx, 22, 800, F.sans);
        ctx.fillText(`${EL_HANJA[e] || ''}`, this.x + 92, y + 34);
        const baseX = this.x + labelW;
        const barH = 24;
        const trackY = y + 22;
        /* 나 — 왼쪽에서 */
        ctx.fillStyle = C.track;
        rr(ctx, baseX, trackY, trackW, barH, barH / 2);
        ctx.fill();
        if (na) {
          ctx.fillStyle = EL_LINE[e] || C.wood;
          rr(ctx, baseX, trackY, Math.max(24, (na / max) * trackW), barH, barH / 2);
          ctx.fill();
        }
        /* 상대 — 오른쪽에서 */
        ctx.fillStyle = C.track;
        rr(ctx, baseX, trackY + 36, trackW, barH, barH / 2);
        ctx.fill();
        if (nb) {
          ctx.fillStyle = EL_LINE[e] || C.wood;
          ctx.globalAlpha = 0.42;
          rr(ctx, baseX, trackY + 36, Math.max(24, (nb / max) * trackW), barH, barH / 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        ctx.fillStyle = C.muted;
        setFont(ctx, 24, 800, F.sans);
        ctx.fillText(String(na), baseX + trackW + 10, trackY + barH / 2);
        ctx.fillText(String(nb), baseX + trackW + 10, trackY + 36 + barH / 2);
      }
    });
    this.y += ELS.length * rowH + (o.mb || 0);
    return this;
  }
}

/* ── 카드 ─────────────────────────────────────────────── */

function makeCard(ctx, spec, body) {
  const x = spec.x == null ? PAD : spec.x;
  const w = spec.w == null ? W - PAD * 2 : spec.w;
  const innerW = w - CARD_PAD_X * 2;
  const m = new Flow(ctx, { x: x + CARD_PAD_X, y: 0, w: innerW, measure: true });
  body(m);
  const padBottom = CARD_PAD_Y + (spec.stamp ? 86 : 0);
  const h = CARD_PAD_Y + m.y + padBottom;
  const bg = spec.bg || C.card;
  return {
    h: h + (spec.tilt ? 8 : 0),
    draw(y) {
      const ctx2 = ctx;
      ctx2.save();
      if (spec.tilt) {
        const cx = x + w / 2;
        const cy = y + h / 2;
        ctx2.translate(cx, cy);
        ctx2.rotate((spec.tilt * Math.PI) / 180);
        ctx2.translate(-cx, -cy);
      }
      /* 그림자 → 종이 카드 → 잉크 테두리 */
      ctx2.fillStyle = 'rgba(41,37,36,.10)';
      rr(ctx2, x + 5, y + 7, w, h, CARD_R);
      ctx2.fill();
      ctx2.fillStyle = bg;
      rr(ctx2, x, y, w, h, CARD_R);
      ctx2.fill();
      ctx2.strokeStyle = C.ink;
      ctx2.lineWidth = BORDER;
      rr(ctx2, x + BORDER / 2, y + BORDER / 2, w - BORDER, h - BORDER, CARD_R - BORDER / 2);
      ctx2.stroke();

      const f = new Flow(ctx2, { x: x + CARD_PAD_X, y: y + CARD_PAD_Y, w: innerW, measure: false });
      body(f);
      if (spec.tape) drawTape(ctx2, x + 96, y + 2, -7);
      if (spec.stamp) drawStamp(ctx2, spec.stamp, x + w - 158, y + h - 62, 34, -9);
      if (spec.sticker) drawSticker(ctx2, spec.sticker, x + w - 150, y + 10, 7);
      ctx2.restore();
    },
  };
}

/* ── 머리글 · 꼬리말 · 장 제목 ─────────────────────────── */

/* 저장 이미지 4종 — 탭마다 한 장씩 따로 만든다 */
const HEAD_LABEL = {
  today: '오늘 전체',
  me: '내 사주 전체',
  todayChemi: '오늘 케미 전체',
  chemi: '케미궁합 전체',
};
const HEAD_HAND = {
  today: '오늘 하루만 모아 한 장에',
  me: '생일 하나로 본 내 사주, 네 갈래 그대로',
  todayChemi: '오늘 둘 사이만 한 장에',
  chemi: '두 사람 사이, 본질만 한 장에',
};
const PAIR_KINDS = ['chemi', 'todayChemi'];

function headChips(kind, data) {
  if (kind === 'today' || kind === 'me') return [...(data.chips || []), data.modeLabel].filter(Boolean);
  if (kind === 'todayChemi') return [data.relLabel, `오늘 ${data.todayScore}점`].filter(Boolean);
  return [data.relLabel, `기본 궁합 ${data.score}점`].filter(Boolean);
}

function makeHeader(ctx, data, kind) {
  const x = PAD;
  const w = W - PAD * 2;
  const m = new Flow(ctx, { x, y: 0, w, measure: true });
  const pairKind = PAIR_KINDS.includes(kind);
  const build = (f) => {
    f.text('SAJU-CHEMI', { size: 28, weight: 900, lh: 38, color: C.ink });
    f.text(data.dateLabel, { size: 26, weight: 700, lh: 36, color: C.faint, align: 'right', mt: -38 });
    f.text(HEAD_LABEL[kind] || HEAD_LABEL.chemi, { size: 30, weight: 800, lh: 42, color: C.wood, mt: 6 });
    f.big(data.nickname, { size: 74, mt: 10, mb: 4 });
    if (pairKind) {
      f.text(`나 × ${data.b.name}`, { size: 44, weight: 900, lh: 58, color: C.ink, mt: 4 });
    }
    f.sub(pairKind ? `${data.kicker} · ${data.tag}` : data.tag, { size: 32, mt: 6 });
    f.chips(headChips(kind, data), { size: 25, mt: 16 });
    f.hand(HEAD_HAND[kind] || HEAD_HAND.chemi, { size: 32, mt: 18 });
  };
  build(m);
  const h = m.y;
  return {
    h: h + 26,
    draw(y) {
      const f = new Flow(ctx, { x, y, w, measure: false });
      build(f);
      hairline(ctx, PAD, y + h + 12, W - PAD, C.ink, 3);
    },
  };
}

function makeSection(ctx, no, title, sub) {
  const h = 118;
  return {
    h,
    draw(y) {
      const yy = y + 44;
      hairline(ctx, PAD, yy - 16, W - PAD, C.ink, 3);
      setFont(ctx, 26, 800, F.sans);
      ctx.fillStyle = C.wood;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(no, PAD, yy + 32);
      setFont(ctx, 42, 900, F.sans);
      ctx.fillStyle = C.ink;
      ctx.fillText(title, PAD + 74, yy + 34);
      if (sub) {
        setFont(ctx, 26, 700, F.sans);
        ctx.fillStyle = C.faint;
        ctx.textAlign = 'right';
        ctx.fillText(sub, W - PAD, yy + 32);
        ctx.textAlign = 'left';
      }
    },
  };
}

function makeFooter(ctx, caption, watermark) {
  const h = 176;
  return {
    h,
    draw(y) {
      hairline(ctx, PAD, y + 34, W - PAD, 'rgba(41,37,36,.25)', 2);
      setFont(ctx, 34, 800, F.sans);
      ctx.fillStyle = C.ink;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(watermark, W / 2, y + 96);
      setFont(ctx, 24, 400, F.sans);
      ctx.fillStyle = C.faint;
      ctx.fillText(caption, W / 2, y + 136);
      ctx.textAlign = 'left';
    },
  };
}

/* ── 종이 질감 ────────────────────────────────────────── */

function paperGrain(ctx, w, h) {
  const tile = document.createElement('canvas');
  tile.width = 160;
  tile.height = 160;
  const tc = tile.getContext('2d');
  const img = tc.createImageData(160, 160);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 90 + Math.round(Math.random() * 120);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = Math.round(Math.random() * 26);
  }
  tc.putImageData(img, 0, 0);
  const pattern = ctx.createPattern(tile, 'repeat');
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = pattern;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}

/* ── 조립 ─────────────────────────────────────────────── */

function renderBlocks(canvas, blocks) {
  const totalH = blocks.reduce((a, b) => a + b.h, 0) + 24;
  canvas.width = W;
  canvas.height = totalH;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = C.paper;
  ctx.fillRect(0, 0, W, totalH);
  let y = 24;
  blocks.forEach((b) => {
    b.draw(y);
    y += b.h;
  });
  paperGrain(ctx, W, totalH);
  return totalH;
}

function pushBlk(list, blk, gap = GAP) {
  if (!blk) return;
  if (list.length) list[list.length - 1].h += gap;
  list.push({ h: blk.h, draw: blk.draw });
}

/** 카드 안 작은 항목 — 굵은 소제목 한 줄 + 설명 (v12.5.1 상세 보강용) */
function miniBlock(f, title, body, color = C.ink, size = 28) {
  if (!body) return;
  if (title) f.text(title, { size, weight: 800, lh: Math.round(size * 1.4), color, mb: 2 });
  f.sub(body, { size, mt: 0, mb: 14 });
}

/* ── 오늘 롱 이미지 ───────────────────────────────────── */

/** 오늘 한 장에 — 오늘 탭 내용만 (today_{name}.png) */
export function drawTodayLong(canvas, data) {
  if (!data) return 0;
  const ctx = canvas.getContext('2d');
  const blocks = [];
  const t = data.today;

  blocks.push(makeHeader(ctx, data, 'today'));

  /* 01 · 오늘 */
  blocks.push(makeSection(ctx, '01', '오늘', `${t.iljinLabel} · ${data.dateLabel}`));
  pushBlk(blocks, makeCard(ctx, { bg: EL_BG[t.element] || C.woodBg, tape: true, tilt: -0.6 }, (f) => {
    f.lab(`오늘의 기운 · ${t.elementLabel}의 날`, EL_INK[t.element] || C.wood);
    f.score(t.score, { label: '오늘 지수', color: C.ink });
    f.big(t.line, { size: 42, mt: 6 });
    f.chips([t.tierWord, `${DEC_MARK[t.decision?.code] || ''} ${t.decision?.label || ''}`.trim()]);
    if (t.headline) miniBlock(f, '그래서 오늘', t.headline, EL_INK[t.element] || C.wood, 30);
    f.hand(t.amulet, { mt: 12 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.earthBg, tilt: 0.4 }, (f) => {
    f.lab('행운 3종', C.earth);
    f.rows([
      { k: '색', v: [t.lucky.color, t.luckyDetail?.color].filter(Boolean).join(' — ') },
      { k: '방향', v: [t.lucky.direction, t.luckyDetail?.direction].filter(Boolean).join(' — ') },
      { k: '장소', v: [t.lucky.place, t.luckyDetail?.place].filter(Boolean).join(' — ') },
      { k: '시간', v: [t.golden, t.luckyDetail?.time].filter(Boolean).join(' — ') },
    ]);
    if (t.bite?.body) {
      f.lab('기분 풀리는 한 입', C.earth);
      f.sub(t.bite.body, { size: 28, mt: 2 });
    }
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab('분야별 운세');
    f.rows(t.points.map((p) => ({ k: p.k, v: p.v })));
  }));
  if ((t.work || []).length) {
    pushBlk(blocks, makeCard(ctx, { bg: C.card, tilt: 0.3 }, (f) => {
      f.lab('일 · 돈', C.wood);
      t.work.forEach((x) => miniBlock(f, x.title, x.body));
    }));
  }
  if (t.people?.talk || t.people?.handle || t.people?.words) {
    pushBlk(blocks, makeCard(ctx, { bg: C.waterBg, tilt: -0.3 }, (f) => {
      f.lab('사람 만날 때', C.waterInk);
      miniBlock(f, '오늘 잘 먹히는 말투', t.people.talk);
      miniBlock(f, '누가 건드려도 넘기는 법', t.people.handle);
      miniBlock(f, '삼갈 말', t.people.words, C.fireInk);
    }));
  }
  pushBlk(blocks, makeCard(ctx, { bg: C.fireBg, tilt: 0.5, stamp: '주의' }, (f) => {
    f.lab('오늘 조심할 것', C.fireInk);
    f.text(t.mistake, { size: 34, weight: 800, lh: 50 });
    f.sub(t.move, { size: 30, mt: 10 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.card, tilt: 0.3 }, (f) => {
    f.lab('오늘 컨디션', C.wood);
    const wb = t.wellbeing;
    if (wb) {
      f.text(`${wb.label} 체질 · ${wb.condLabel}`, { size: 30, weight: 800, lh: 42, mb: 2 });
      f.sub(wb.condLine, { size: 28, mt: 2, mb: 6 });
      if (wb.body) f.sub(wb.body, { size: 28, mb: 12 });
      if ((wb.meals || []).length) {
        f.text('오늘 끼니', { size: 28, weight: 800, lh: 38, color: C.wood, mb: 2 });
        f.rows(wb.meals.map((m) => ({ k: m.when, v: m.menu })), { divider: false });
      }
      if ((wb.eat || []).length) {
        f.text('오늘 입에', { size: 28, weight: 800, lh: 38, color: C.wood, mt: 4, mb: 4 });
        f.list(wb.eat.map((x) => `${x.name}${x.why ? ` — ${x.why}` : ''}`), { mark: '·', markW: 28, size: 28, gap: 8 });
      }
      miniBlock(f, '잠', wb.sleep);
      miniBlock(f, '움직임', wb.workout);
      if ((wb.avoid || []).length) {
        f.text('덜어낼 것', { size: 28, weight: 800, lh: 38, color: C.fireInk, mb: 4 });
        f.list(wb.avoid, { mark: '·', markW: 28, size: 28, gap: 8 });
      }
    } else {
      f.sub(t.wellbeingNote, { size: 28 });
    }
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.woodBg, tilt: -0.4 }, (f) => {
    f.lab('챙길 것', C.wood);
    f.list(t.checks, { mark: '□', markW: 44, size: 30, gap: 10 });
  }));
  if (t.night?.empty || t.night?.chance || t.night?.night) {
    pushBlk(blocks, makeCard(ctx, { bg: C.card, tilt: 0.4 }, (f) => {
      f.lab('자기 전에 정리', C.waterInk);
      miniBlock(f, '비울 것 하나', t.night.empty);
      miniBlock(f, '은근히 들어오는 기회', t.night.chance);
      miniBlock(f, '잠들기 전에 털고 갈 생각', t.night.night);
    }));
  }

  blocks.push(makeFooter(ctx, data.caption, 'chemitalk.kr'));
  return renderBlocks(canvas, blocks);
}

/* ── 내 사주 롱 이미지 ────────────────────────────────── */

/** 내 사주 한 장에 — 내사주 탭 내용만 (saju_{name}.png) */
export function drawSajuLong(canvas, data) {
  if (!data) return 0;
  const ctx = canvas.getContext('2d');
  const blocks = [];

  blocks.push(makeHeader(ctx, data, 'me'));

  /* 01 · 내 일주 */
  blocks.push(makeSection(ctx, '01', '내 날 기둥', data.ilju.hasHour ? '출생시간 반영' : '시간 모름'));
  pushBlk(blocks, makeCard(ctx, { bg: C.woodBg, tape: true, tilt: -0.7 }, (f) => {
    f.lab('날 기둥');
    f.text(data.ilju.hanja, { size: 104, weight: 900, lh: 124, color: C.ink });
    f.big(data.ilju.ko, { size: 42, mt: 2 });
    f.sub(data.ilju.dayPoint, { size: 30, mt: 4 });
    f.chips(data.ilju.tags);
    f.hand(data.ilju.geukgukPlain, { mt: 16 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab('나를 뜻하는 글자 · 별명');
    f.big(`${data.ilju.stem} ${data.ilju.stemHanja}`, { size: 40 });
    f.sub(`${data.ilju.stemElement} · ${data.ilju.stemImage}`, { size: 30, mt: 2 });
    f.big(data.ilju.nickname, { size: 40, mt: 18 });
    f.sub(data.ilju.tag, { size: 30, mt: 2 });
    f.sub(data.ilju.fact, { size: 30, mt: 10 });
    f.lab('타고난 결', C.earth);
    f.text(data.ilju.innate, { size: 32, lh: 48, mb: 4 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab(`사주 여덟 글자${data.ilju.hasHour ? '' : ' · 때 기둥 비어 있음'}`);
    f.pillars(data.ilju.cells, { mt: 6 });
    f.sub(data.ilju.geukgukBasis || data.ilju.geukgukDesc, { size: 26, mt: 14 });
  }));

  /* 02 · 오행과 성향 */
  const el = data.element;
  blocks.push(makeSection(ctx, '02', '기운과 성향', el.innerPct != null ? `내 편 ${el.innerPct}%` : el.strengthLabel));
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab('다섯 기운 분포');
    f.bars(el.bars.map((b) => ({
      ...b,
      note: (el.emptyEls || []).includes(b.e) && b.n <= 1 ? '비어 있어요' : (el.overflowing || []).includes(b.e) ? '넘치는 기운!' : '',
    })), { mt: 6 });
    f.hand(`${el.strengthLabel} · ${el.godTopLabel}`, { mt: 10 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.woodBg, tilt: -0.4 }, (f) => {
    f.lab('성격 · 강점');
    f.big(el.strong.text, { size: 38 });
    f.sub(el.strongLife?.personality, { size: 30, mt: 10 });
    f.hand(el.strongLife?.relation, { mt: 12 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.fireBg, tilt: 0.4 }, (f) => {
    f.lab('약점 · 조심', C.fireInk);
    f.big(`${el.weak.label}이 비면 — ${el.weak.text}`, { size: 38 });
    f.sub(el.weakLife?.work, { size: 30, mt: 10 });
    f.lab('채우는 법', C.fireInk);
    f.list(el.weak.fills, { mark: '·', markW: 28, size: 28, gap: 8 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.earthBg }, (f) => {
    f.lab('잘 맞는 일', C.earth);
    f.list(el.fit, { mark: '·', markW: 28, size: 30 });
    f.sub(el.strengthDesc, { size: 28, mt: 10 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.waterBg }, (f) => {
    f.lab('채울 기운', C.waterInk);
    f.big(el.yongsin.label, { size: 40 });
    f.sub(el.yongsin.why, { size: 30, mt: 6 });
    f.list(el.yongsin.how, { mark: '·', markW: 28, size: 30, gap: 8 });
  }));

  /* 03 · 일 · 재물 · 연애 · 대인 */
  blocks.push(makeSection(ctx, '03', '일 · 재물 · 연애 · 대인', '분야별로 깊게'));
  const AREA_BG = { work: C.woodBg, money: C.earthBg, love: C.fireBg, people: C.waterBg };
  const AREA_INK = { work: C.wood, money: C.earth, love: C.fireInk, people: C.waterInk };
  (data.areas || []).forEach((a, i) => {
    pushBlk(blocks, makeCard(ctx, { bg: AREA_BG[a.key] || C.card, tilt: i % 2 ? 0.4 : -0.4 }, (f) => {
      f.lab(a.title, AREA_INK[a.key] || C.wood);
      f.big(a.head, { size: 38 });
      f.sub(a.body, { size: 30, mt: 8 });
      f.hand(a.tip, { mt: 14 });
    }));
  });

  /* 04 · 대운과 올해 · 이달 */
  const fl = data.flow;
  blocks.push(makeSection(ctx, '04', '큰 운과 올해', fl.year?.label || ''));
  pushBlk(blocks, makeCard(ctx, { bg: C.woodBg, tape: true, tilt: -0.5 }, (f) => {
    const cur = fl.daeun;
    f.lab(cur ? `지금 큰 운 · ${cur.startAge}~${cur.endAge}세` : '큰 운');
    if (cur) {
      f.text(cur.ganzhi || '', { size: 76, weight: 900, lh: 92, color: C.ink });
      f.big(`${godPlain(cur.stemGod)} 큰 운`, { size: 40, mt: 2 });
      f.sub(cur.tip || '', { size: 30, mt: 4 });
    } else {
      f.big('태어난 시간을 넣으면 10년 단위 큰 운도 열려요', { size: 34 });
    }
    if (fl.daeunStart != null) f.hand(`큰 운 시작 ${fl.daeunStart}세`, { mt: 12 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab('10년 큰 운');
    f.chips((fl.daeunList || []).map((x) => ({
      t: `${x.startAge}~${x.endAge} ${x.ganzhi || ''}`.trim(),
      on: Boolean(fl.daeun && x.startAge === fl.daeun.startAge),
    })));
    f.sub('검은 칩이 지금 큰 운이에요', { size: 26, mt: 12 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.earthBg, tilt: 0.4 }, (f) => {
    f.lab(`올해 운세 · ${fl.year?.label || ''}`, C.earth);
    f.big(fl.year?.head || '', { size: 40 });
    f.sub(fl.year?.body || '', { size: 30, mt: 8 });
    f.chips([godPlain(fl.year?.stemGod || '')].filter(Boolean), { mt: 10 });
    if (fl.year?.chance) f.hand(`기회 — ${fl.year.chance}`, { mt: 12 });
    if (fl.year?.caution) f.sub(`조심 — ${fl.year.caution}`, { size: 28, mt: 8 });
    f.sub(fl.year?.branchLine, { size: 28, mt: 8 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.waterBg, tilt: -0.4 }, (f) => {
    f.lab(`이달 운세 · ${fl.month?.label || ''}`, C.waterInk);
    f.big(fl.month?.head || '', { size: 40 });
    f.sub(fl.month?.body || '', { size: 30, mt: 8 });
    f.chips([godPlain(fl.month?.stemGod || '')].filter(Boolean), { mt: 10 });
    if (fl.month?.chance) f.hand(`기회 — ${fl.month.chance}`, { mt: 12 });
    if (fl.month?.caution) f.sub(`조심 — ${fl.month.caution}`, { size: 28, mt: 8 });
    f.sub(fl.month?.branchLine, { size: 28, mt: 8 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab(`이달의 좋은 날 · ${fl.cal?.label || ''}`);
    f.big(fl.cal?.goodDays?.length ? fl.cal.goodDays.slice(0, 12).join(' · ') + '일' : '이번 달은 눈에 띄게 좋은 날이 적어요', { size: 34 });
    f.sub(`좋은 날 ${fl.cal?.goodDays?.length || 0}개 · 조심할 날 ${fl.cal?.careCount || 0}개`, { size: 28, mt: 8 });
  }));

  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab('계산 기준');
    f.sub(data.meLine, { size: 28 });
    f.sub(`${data.modeLabel} · 생일로 세운 네 기둥이에요`, { size: 26, mt: 6 });
  }));
  blocks.push(makeFooter(ctx, data.caption, 'chemitalk.kr'));

  return renderBlocks(canvas, blocks);
}

/* ── 오늘 케미 롱 이미지 ─────────────────────────────── */

/** 오늘 케미 한 장에 — 오늘케미 탭 내용만, 고른 관계 문구 그대로 (today_chemi_{a}_{b}.png) */
export function drawTodayChemiLong(canvas, data) {
  if (!data) return 0;
  const ctx = canvas.getContext('2d');
  const blocks = [];
  const t = data.today;

  blocks.push(makeHeader(ctx, data, 'todayChemi'));

  /* 01 · 오늘 케미 */
  blocks.push(makeSection(ctx, '01', '오늘 케미', `${data.relLabel} · ${data.dateLabel}`));
  pushBlk(blocks, makeCard(ctx, { bg: C.waterBg, tape: true, tilt: -0.6, sticker: '오늘!' }, (f) => {
    f.lab(`${data.relLabel} 오늘 케미 지수`, C.waterInk);
    f.score(data.todayScore, { color: C.ink });
    f.chips([data.todayBandLabel], { mt: 4 });
    f.big(t.head, { size: 42, mt: 8 });
  }));
  if (t.line || t.tip) {
    pushBlk(blocks, makeCard(ctx, { bg: C.card, tilt: 0.3 }, (f) => {
      f.lab(`오늘 ${data.b.name} 컨디션`, C.wood);
      if (t.line) f.text(t.line, { size: 32, weight: 800, lh: 46 });
      if (t.tip) f.sub(t.tip, { size: 28, mt: 6 });
    }));
  }
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab('오늘 둘 사이');
    f.rows([
      { k: '둘 사이', v: t.bonds },
      { k: '대화 주제', v: t.topic ? `“${t.topic}”` : '' },
      { k: '골든타임', v: t.golden },
    ]);
  }));
  if ((data.topics || []).length) {
    pushBlk(blocks, makeCard(ctx, { bg: C.earthBg, tilt: -0.3 }, (f) => {
      f.lab('오늘 던지기 좋은 주제', C.earth);
      f.list(data.topics, { mark: '·', markW: 28, size: 30, gap: 8 });
    }));
  }
  const actions = [t.action1, t.action2].filter(Boolean).filter((x, i, arr) => arr.indexOf(x) === i);
  if (actions.length) {
    pushBlk(blocks, makeCard(ctx, { bg: C.woodBg, tilt: -0.3 }, (f) => {
      f.lab('오늘 추천 행동', C.wood);
      actions.forEach((a, i) => {
        f.text(`추천 행동 ${i + 1}`, { size: 24, weight: 800, lh: 34, color: C.wood, mt: i ? 8 : 0, mb: 2 });
        f.text(a, { size: 30, lh: 46, mb: 6 });
      });
    }));
  }
  const placeLine = t.remPlace && t.place && t.place !== t.remPlace
    ? `${t.remPlace} / 대화는 ${t.place}`
    : (t.remPlace || t.place || '');
  if (t.remAction || placeLine) {
    pushBlk(blocks, makeCard(ctx, { bg: C.earthBg, tilt: 0.3 }, (f) => {
      f.lab('오늘 해볼 것 · 어울리는 곳', C.earth);
      f.rows([
        { k: '해볼 것', v: t.remAction },
        { k: '어울리는 곳', v: placeLine },
      ]);
    }));
  }
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab('오늘 둘의 기운');
    f.sub(t.advice, { size: 30 });
    if (t.avoid) {
      f.lab('오늘 조심할 것', C.fireInk);
      f.sub(`피할 것 — ${t.avoid}`, { size: 28, mt: 2 });
    }
  }));
  if (data.talk && (data.talk.a || data.talk.b || data.talk.say)) {
    pushBlk(blocks, makeCard(ctx, { bg: C.waterBg, tilt: -0.4 }, (f) => {
      f.lab('이렇게 말해보세요', C.waterInk);
      if (data.talk.say) f.big(`“${data.talk.say}”`, { size: 36 });
      if (data.talk.lead) f.sub(data.talk.lead, { size: 26, mt: 10 });
      f.rows([
        { k: '나', v: data.talk.a },
        { k: data.b.name, v: data.talk.b },
      ], { divider: false });
    }));
  }

  blocks.push(makeFooter(ctx, data.caption, 'chemitalk.kr'));
  return renderBlocks(canvas, blocks);
}

/* ── 케미궁합 롱 이미지 ───────────────────────────────── */

/** 케미궁합 한 장에 — 케미궁합 탭 내용만 (chemi_{a}_{b}.png) */
export function drawChemiLong(canvas, data) {
  if (!data) return 0;
  const ctx = canvas.getContext('2d');
  const blocks = [];

  blocks.push(makeHeader(ctx, data, 'chemi'));

  /* 01 · 기본 궁합 */
  blocks.push(makeSection(ctx, '01', '기본 궁합', data.howLabel));
  pushBlk(blocks, makeCard(ctx, { bg: C.fluo, tape: true, tilt: -0.5, stamp: data.score >= 80 ? '케미 인증' : null }, (f) => {
    f.lab('기본 궁합');
    f.score(data.score, { label: data.bandLabel, color: C.ink });
    f.big(data.bandLine, { size: 38, mt: 6 });
    f.chips([data.howBadge || data.howLabel].filter(Boolean));
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab('점수 구성');
    f.rows([
      { k: '나를 뜻하는 글자', v: `${data.dayStem.a} · ${data.dayStem.b} → ${data.stemLine}` },
      { k: '아래 글자', v: `${data.dayBranch.a} · ${data.dayBranch.b} → ${data.branchRelation}` },
      { k: '관계', v: data.relLabel },
      { k: '주도권', v: data.roleLine?.line || '' },
    ]);
    f.hand(`나 ${data.a.ko} · ${data.b.name} ${data.b.ko}`, { mt: 14 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab(`기운 비교 · 나 vs ${data.b.name}`);
    f.sub(`위 진한 막대가 ${data.a.name}, 아래 연한 막대가 ${data.b.name}`, { size: 26, mb: 4 });
    f.duoBars(data.els.a, data.els.b, { mt: 14 });
    f.chips(ELS.map((e) => `${e} ${data.els.a?.[e] || 0} : ${data.els.b?.[e] || 0}`), { size: 22, mt: 6 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.earthBg, tilt: 0.4 }, (f) => {
    f.lab('사주로 본 두 사람', C.earth);
    f.big(data.meet.title, { size: 40 });
    f.sub(data.meet.line, { size: 30, mt: 8 });
    if (data.meet.tip) f.hand(`요령 — ${data.meet.tip}`, { mt: 14 });
    if (data.fill.length) {
      f.lab('비어 있는 칸', C.earth);
      f.list(data.fill, { mark: '·', markW: 28, size: 30 });
    }
  }));

  /* 02 · 잘 맞는 점 */
  blocks.push(makeSection(ctx, '02', '잘 맞는 점', data.situationLabel || ''));
  pushBlk(blocks, makeCard(ctx, { bg: C.woodBg, tape: true, tilt: -0.5 }, (f) => {
    f.lab('잘 맞는 점');
    f.big(data.fit.point || data.fit.fitPoint, { size: 40 });
    if (data.fit.closer) f.sub(data.fit.closer, { size: 30, mt: 10 });
    if (data.fit.together) f.hand(`같이 하면 — ${String(data.fit.together).split(' — ')[0]}`, { mt: 14 });
  }));
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab('이렇게 말하면 통해요');
    f.list(data.fit.cheats, { mark: '—', markW: 46, size: 30 });
  }));
  if ((data.fit.bans || []).length) {
    pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
      f.lab('오늘은 아껴둘 말', C.fireInk);
      f.list(data.fit.bans, { mark: '—', markW: 46, size: 30 });
    }));
  }

  /* 03 · 부딪히는 점 */
  blocks.push(makeSection(ctx, '03', '부딪히는 점', ''));
  pushBlk(blocks, makeCard(ctx, { bg: C.fireBg, tape: true, tilt: 0.5, stamp: '주의' }, (f) => {
    f.lab('부딪히는 점', C.fireInk);
    f.big(data.clash.point, { size: 40 });
    if (data.clash.after) f.hand(`정리한 다음 — ${data.clash.after}`, { mt: 14 });
  }));
  if ((data.clash.bans || []).length) {
    pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
      f.lab('피할 말', C.fireInk);
      f.list(data.clash.bans, { mark: '✕', markW: 46, size: 30 });
    }));
  }
  if ((data.clash.cheats || []).length) {
    pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
      f.lab('조율법');
      f.list(data.clash.cheats, { mark: '—', markW: 46, size: 30 });
    }));
  }
  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab('서로를 보는 시선');
    f.big('내가 보는 쪽', { size: 32 });
    f.sub(data.clash.myLens, { size: 30, mt: 2 });
    f.big(`${data.b.name} 눈에 비친 나`, { size: 32, mt: 16 });
    f.sub(data.clash.theirLens, { size: 30, mt: 2 });
    f.hand(`이 말로 옮기면 — ${data.clash.translated}`, { mt: 16 });
  }));

  /* 04 · 실전 처방 */
  blocks.push(makeSection(ctx, '04', '실전 처방', '오늘 쓸 네 가지'));
  data.rx.forEach((r, i) => {
    pushBlk(blocks, makeCard(ctx, { bg: i % 2 ? C.earthBg : C.woodBg, tilt: i % 2 ? 0.4 : -0.4 }, (f) => {
      f.text(r.k, { size: 30, weight: 900, lh: 40, color: C.wood });
      f.big(r.t, { size: 38, mt: 2 });
      f.lab(r.s, C.muted);
      f.text(r.v, { size: 32, lh: 48, mt: 6 });
    }));
  });

  pushBlk(blocks, makeCard(ctx, { bg: C.card }, (f) => {
    f.lab('두 사람');
    f.sub(`나 ${data.a.ko} · ${data.b.name} ${data.b.ko} (${data.relLabel})`, { size: 28 });
    f.sub(`기본 궁합 ${data.score}점 · ${data.howLabel}`, { size: 26, mt: 6 });
  }));
  blocks.push(makeFooter(ctx, data.caption, 'chemitalk.kr'));

  return renderBlocks(canvas, blocks);
}

/** 저장 버튼을 누를 때 손글씨 폰트까지 확실히 불러온 뒤 그린다 */
export async function warmShareFonts() {
  if (!document.fonts || !document.fonts.load) return;
  const specs = [
    '400 32px Gaegu',
    '700 32px Gaegu',
    '400 30px Pretendard',
    '700 30px Pretendard',
    '800 30px Pretendard',
    '900 40px Pretendard',
  ];
  try {
    await Promise.all(specs.map((s) => document.fonts.load(s).catch(() => null)));
  } catch (e) { /* 폰트가 없으면 시스템 글꼴로 그린다 */ }
}
