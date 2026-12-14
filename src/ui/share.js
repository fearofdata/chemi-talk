/**
 * 공유 카드 3종 — 실제 PNG 생성 (1080 × 1350, 4:5)
 * 매거진 표지: 흰 지면 · 잉크 블랙 · 헤어라인 · 세리프 헤드라인 · 액센트 1색
 * 그라데이션·둥근 모서리·그림자 없음
 */
const W = 1080;
const H = 1350;
const PAD = 76;

const SERIF = "'Noto Serif KR', 'Noto Serif CJK KR', 'Nanum Myeongjo', serif";
const SANS = "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', sans-serif";
const MONO = "'Archivo', 'Helvetica Neue', Arial, sans-serif";

const C = {
  bg: '#ffffff',
  ink: '#141310',
  ink2: '#3b3831',
  ink3: '#6e6a61',
  ink4: '#9a958b',
  hair: 'rgba(20,19,16,0.15)',
  hair2: '#ddd6c9',
  accent: '#c93a2e',
  surface: '#fafaf9',
};

function rule(ctx, y, color = C.ink, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(PAD, y);
  ctx.lineTo(W - PAD, y);
  ctx.stroke();
}

function wrapText(ctx, text, maxWidth, maxLines = 99) {
  const words = String(text || '').split(/(\s+)/).filter((s) => s !== '');
  const lines = [];
  let line = '';
  const pushLong = (token) => {
    let rest = token;
    while (ctx.measureText(rest).width > maxWidth && rest.length > 1) {
      let cut = rest.length;
      while (cut > 1 && ctx.measureText(rest.slice(0, cut)).width > maxWidth) cut -= 1;
      lines.push(rest.slice(0, cut));
      rest = rest.slice(cut);
    }
    return rest;
  };
  for (const w of words) {
    const test = line + w;
    if (line && ctx.measureText(test).width > maxWidth) {
      lines.push(line.trimEnd());
      line = /^\s+$/.test(w) ? '' : pushLong(w.trimStart());
    } else {
      line = test;
    }
  }
  if (line.trim()) lines.push(line.trimEnd());
  if (lines.length <= maxLines) return lines;
  const out = lines.slice(0, maxLines);
  out[maxLines - 1] = out[maxLines - 1].replace(/.$/, '…');
  return out;
}

function drawLines(ctx, lines, x, y, lh) {
  lines.forEach((l, i) => ctx.fillText(l, x, y + lh * i));
}

function base(ctx) {
  ctx.canvas.width = W;
  ctx.canvas.height = H;
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
}

function masthead(ctx, dateLabel = '', issue = 'VOL.12') {
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = C.accent;
  ctx.fillRect(PAD, 78, 12, 12);
  ctx.fillStyle = C.ink;
  ctx.font = `700 34px ${MONO}`;
  ctx.fillText('SAJU-CHEMI', PAD + 26, 92);
  ctx.textAlign = 'right';
  ctx.fillStyle = C.ink3;
  ctx.font = `500 22px ${MONO}`;
  ctx.fillText(`${issue}${dateLabel ? ` · ${dateLabel}` : ''}`, W - PAD, 90);
  ctx.textAlign = 'left';
  rule(ctx, 122, C.ink, 2);
}

function footer(ctx, left = '', right = 'SAJU-CHEMI') {
  rule(ctx, H - 128, C.hair, 2);
  ctx.fillStyle = C.ink3;
  ctx.font = `500 22px ${SANS}`;
  ctx.textAlign = 'left';
  const txt = wrapText(ctx, left, W - PAD * 2 - 220, 2);
  drawLines(ctx, txt, PAD, H - 86, 30);
  ctx.textAlign = 'right';
  ctx.fillStyle = C.ink4;
  ctx.font = `600 22px ${MONO}`;
  ctx.fillText(right, W - PAD, H - 86);
  ctx.textAlign = 'left';
}

function metaRow(ctx, y, label, value) {
  ctx.textAlign = 'left';
  ctx.fillStyle = C.ink3;
  ctx.font = `500 20px ${MONO}`;
  ctx.fillText(label, PAD, y);
  ctx.fillStyle = C.ink;
  ctx.font = `500 30px ${SANS}`;
  ctx.fillText(value, PAD + 230, y);
  rule(ctx, y + 24, C.hair, 1);
}

/* 두 사람 케미 표지 */
export function drawShareCard(canvas, data) {
  const ctx = canvas.getContext('2d');
  base(ctx);
  masthead(ctx, data.dateLabel, 'SAJU-CHEMI TALK');

  ctx.fillStyle = C.ink3;
  ctx.font = `500 24px ${MONO}`;
  ctx.fillText(`${data.nameA}  ×  ${data.nameB}`, PAD, 196);

  // 커버 헤드라인 — 케미 별명이 가장 큰 요소
  ctx.fillStyle = C.ink;
  ctx.font = `700 100px ${SERIF}`;
  const nickLines = wrapText(ctx, data.nickname, W - PAD * 2, 3);
  drawLines(ctx, nickLines, PAD, 330, 116);
  let y = 330 + (nickLines.length - 1) * 116;

  ctx.fillStyle = C.ink3;
  ctx.font = `400 36px ${SANS}`;
  ctx.fillText(data.tag || '', PAD, y + 66);

  // 점수 — 큰 숫자 하나
  y += 132;
  ctx.fillStyle = C.accent;
  ctx.font = `700 200px ${MONO}`;
  ctx.fillText(String(data.score), PAD - 4, y + 168);
  const scoreW = ctx.measureText(String(data.score)).width;

  ctx.fillStyle = C.ink3;
  ctx.font = `500 22px ${MONO}`;
  ctx.fillText('케미 지수', PAD + 4, y + 214);

  ctx.fillStyle = C.ink;
  ctx.font = `700 44px ${SANS}`;
  ctx.fillText(data.bandLabel || '', PAD + scoreW + 44, y + 96);
  ctx.fillStyle = C.ink2;
  ctx.font = `400 29px ${SANS}`;
  const bandLines = wrapText(ctx, data.bandLine || '', W - PAD - (PAD + scoreW + 44), 3);
  drawLines(ctx, bandLines, PAD + scoreW + 44, y + 146, 42);

  // 아래 블록은 지면 아랫도리에 붙인다 — 남는 여백은 가운데로
  ctx.fillStyle = C.ink;
  ctx.font = `400 36px ${SANS}`;
  const factLines = wrapText(ctx, data.fact, W - PAD * 2, 3);
  ctx.font = `400 31px ${SANS}`;
  const banLines = wrapText(ctx, data.ban || '', W - PAD * 2, 2);
  const factH = 46 + factLines.length * 48;
  const banH = 40 + banLines.length * 42;
  let by = H - 128 - 46 - (factH + 60 + banH);
  rule(ctx, by - 30, C.ink, 2);

  ctx.fillStyle = C.ink3;
  ctx.font = `500 20px ${MONO}`;
  ctx.fillText('이 사이, 한 줄로 말하면', PAD, by);
  by += 48;
  ctx.fillStyle = C.ink;
  ctx.font = `400 36px ${SANS}`;
  drawLines(ctx, factLines, PAD, by, 48);
  by += (factLines.length - 1) * 48 + 62;

  ctx.fillStyle = C.accent;
  ctx.font = `500 20px ${MONO}`;
  ctx.fillText('이 말은 하지 마', PAD, by);
  by += 44;
  ctx.fillStyle = C.ink2;
  ctx.font = `400 31px ${SANS}`;
  drawLines(ctx, banLines, PAD, by, 42);

  footer(ctx, data.label || '사주로 본 케미', 'SAJU-CHEMI TALK');
}

/* 내 사주 카드 */
export function drawSelfCard(canvas, data) {
  const ctx = canvas.getContext('2d');
  base(ctx);
  masthead(ctx, data.dateLabel, 'SAJU-CHEMI ME');

  ctx.fillStyle = C.ink3;
  ctx.font = `500 24px ${MONO}`;
  ctx.fillText(`${data.name} · 내 사주`, PAD, 196);

  ctx.fillStyle = C.ink;
  ctx.font = `700 78px ${SERIF}`;
  const nickLines = wrapText(ctx, data.nickname, W - PAD * 2, 2);
  drawLines(ctx, nickLines, PAD, 300, 92);
  let y = 300 + (nickLines.length - 1) * 92;

  ctx.fillStyle = C.ink3;
  ctx.font = `400 30px ${SANS}`;
  ctx.fillText(data.tag || '', PAD, y + 54);
  if (data.label) {
    ctx.fillStyle = C.accent;
    ctx.font = `500 22px ${MONO}`;
    ctx.textAlign = 'right';
    ctx.fillText(data.label, W - PAD, y + 50);
    ctx.textAlign = 'left';
  }

  y += 96;
  rule(ctx, y, C.ink, 2);
  y += 54;

  if (data.innate) {
    ctx.fillStyle = C.ink3;
    ctx.font = `500 20px ${MONO}`;
    ctx.fillText('타고난 결', PAD, y);
    ctx.fillStyle = C.ink2;
    ctx.font = `400 28px ${SANS}`;
    const innateLines = wrapText(ctx, data.innate, W - PAD * 2, 3);
    drawLines(ctx, innateLines, PAD, y + 42, 38);
    y += 42 + innateLines.length * 38 + 34;
  }

  (data.cards || []).slice(0, 3).forEach((c) => {
    ctx.fillStyle = C.accent;
    ctx.fillRect(PAD, y - 4, 6, 20);
    ctx.fillStyle = C.ink3;
    ctx.font = `500 20px ${MONO}`;
    ctx.fillText(c.title, PAD + 20, y + 12);
    ctx.fillStyle = C.ink;
    ctx.font = `400 30px ${SANS}`;
    const lines = wrapText(ctx, c.body || '', W - PAD * 2 - 20, 2);
    drawLines(ctx, lines, PAD + 20, y + 54, 38);
    y += 54 + lines.length * 38 + 18;
    rule(ctx, y - 8, C.hair, 1);
  });

  y += 18;
  ctx.fillStyle = C.accent;
  ctx.font = `500 20px ${MONO}`;
  ctx.fillText(`오늘 컨디션 · ${data.balanceLabel || ''}`, PAD, y + 10);
  ctx.fillStyle = C.ink2;
  ctx.font = `400 28px ${SANS}`;
  const tipLines = wrapText(ctx, data.balanceTip || '', W - PAD * 2, 2);
  drawLines(ctx, tipLines, PAD, y + 52, 38);

  footer(ctx, data.caption || '내 사주 전체 결과는 CHEMI에서', 'SAJU-CHEMI ME');
}

/* 오늘의 부적 카드 */
export function drawTodayCard(canvas, data) {
  const ctx = canvas.getContext('2d');
  base(ctx);
  masthead(ctx, data.dateLabel, 'SAJU-CHEMI TODAY');

  ctx.fillStyle = C.ink3;
  ctx.font = `500 24px ${MONO}`;
  ctx.fillText(`${data.name} · 오늘의 부적`, PAD, 196);
  ctx.fillStyle = C.ink;
  ctx.font = `700 38px ${SANS}`;
  ctx.fillText(data.iljinLabel || '', PAD, 250);

  if (data.decision) {
    ctx.fillStyle = C.accent;
    ctx.font = `500 24px ${MONO}`;
    ctx.fillText(`오늘 결정 · ${data.decision.code} · ${data.decision.label}`, PAD, 292);
  }

  // 부적 한 줄 — 세리프 헤드라인
  ctx.fillStyle = C.ink;
  ctx.font = `700 64px ${SERIF}`;
  const lineLines = wrapText(ctx, data.amulet || '', W - PAD * 2, 2);
  drawLines(ctx, lineLines, PAD, 410, 80);
  let y = 410 + (lineLines.length - 1) * 80;

  y += 60;
  rule(ctx, y, C.ink, 2);
  y += 54;

  ctx.fillStyle = C.ink3;
  ctx.font = `500 20px ${MONO}`;
  ctx.fillText('오늘 한 줄', PAD, y);
  y += 44;
  ctx.fillStyle = C.ink2;
  ctx.font = `400 32px ${SANS}`;
  const headLines = wrapText(ctx, data.headline || '', W - PAD * 2, 3);
  drawLines(ctx, headLines, PAD, y, 44);
  y += (headLines.length - 1) * 44 + 56;

  // 오늘 지수
  ctx.fillStyle = C.accent;
  ctx.font = `700 118px ${MONO}`;
  ctx.fillText(String(data.score || 0), PAD - 4, y + 100);
  const sw = ctx.measureText(String(data.score || 0)).width;
  ctx.fillStyle = C.ink3;
  ctx.font = `500 20px ${MONO}`;
  ctx.fillText('오늘 지수', PAD + 2, y + 136);
  ctx.fillStyle = C.ink;
  ctx.font = `700 38px ${SANS}`;
  ctx.fillText(data.tierWord || '', PAD + sw + 40, y + 66);
  ctx.fillStyle = C.ink3;
  ctx.font = `400 26px ${SANS}`;
  ctx.fillText('내 사주와 오늘 날짜로 계산한 값', PAD + sw + 40, y + 108);

  // 피할 실수 / 먹히는 한 수 — 헤어라인 두 칸
  const boxY = Math.min(y + 190, H - 320);
  rule(ctx, boxY, C.hair, 2);
  const half = (W - PAD * 2) / 2;
  ctx.strokeStyle = C.hair;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(PAD + half, boxY + 16);
  ctx.lineTo(PAD + half, Math.min(boxY + 150, H - 140));
  ctx.stroke();
  [
    { label: '피할 실수', value: data.mistake, x: PAD, ac: true },
    { label: '먹히는 한 수', value: data.move, x: PAD + half + 24, ac: false },
  ].forEach((b) => {
    ctx.textAlign = 'left';
    ctx.fillStyle = b.ac ? C.accent : C.ink3;
    ctx.font = `500 20px ${MONO}`;
    ctx.fillText(b.label, b.x, boxY + 50);
    ctx.fillStyle = C.ink;
    ctx.font = `400 30px ${SANS}`;
    const lines = wrapText(ctx, b.value || '', half - 40, 3);
    drawLines(ctx, lines, b.x, boxY + 100, 40);
  });

  footer(ctx, '오늘 하루 부적 · 매일 새로 바뀜', 'SAJU-CHEMI TODAY');
}

export function cardDataUrl(canvas) {
  return canvas.toDataURL('image/png');
}

export function downloadCanvas(canvas, filename) {
  return new Promise((resolve) => {
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'chemi-card.png';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { document.body.removeChild(a); }, 100);
    resolve(url);
  });
}
