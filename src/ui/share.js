/**
 * 공유 카드 3종 — 실제 PNG 생성 (1080 × 1350, 4:5)
 * 팔레트: 웜 크림 종이 바탕 · 먹색 글자 · 파스텔 금색 포인트
 */
const W = 1080;
const H = 1350;
const PAD = 76;
const FONT = "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', sans-serif";

const C = {
  bg: '#f5f2eb',
  card: '#fbf9f4',
  line: '#e4dfd3',
  ink: '#1f1e1b',
  ink2: '#57534a',
  ink3: '#8a8377',
  ink4: '#b3aa9b',
  gold: '#f6edd6',
  goldLine: '#e6cc86',
  goldInk: '#8a6d2f',
  rose: '#fae8e6',
  roseLine: '#e7b5ae',
  roseInk: '#a8514a',
  dark: '#23211c',
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth, maxLines = 99) {
  const chars = Array.from(String(text || ''));
  const lines = [];
  let line = '';
  for (const ch of chars) {
    const test = line + ch;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = ch;
      if (lines.length === maxLines) break;
    } else {
      line = test;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  if (lines.length === maxLines) lines[maxLines - 1] = lines[maxLines - 1].replace(/.$/, '…');
  return lines;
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

function brand(ctx, dateLabel = '') {
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.beginPath();
  ctx.arc(PAD + 17, 92, 16, 0, Math.PI * 2);
  ctx.fillStyle = C.goldLine;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(PAD + 17, 92, 8, 0, Math.PI * 2);
  ctx.fillStyle = C.card;
  ctx.fill();
  ctx.fillStyle = C.ink;
  ctx.font = `800 30px ${FONT}`;
  ctx.fillText('오늘의 사주', PAD + 48, 102);
  if (dateLabel) {
    ctx.fillStyle = C.ink3;
    ctx.font = `600 22px ${FONT}`;
    ctx.textAlign = 'right';
    ctx.fillText(dateLabel, W - PAD, 100);
    ctx.textAlign = 'left';
  }
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, 140);
  ctx.lineTo(W - PAD, 140);
  ctx.stroke();
}

function footer(ctx, left = '', right = '오늘의 사주') {
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, H - 132);
  ctx.lineTo(W - PAD, H - 132);
  ctx.stroke();
  ctx.fillStyle = C.ink3;
  ctx.font = `600 22px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText(left, PAD, H - 84);
  ctx.textAlign = 'right';
  ctx.fillStyle = C.ink4;
  ctx.font = `700 21px ${FONT}`;
  ctx.fillText(right, W - PAD, H - 84);
  ctx.textAlign = 'left';
}

function seal(ctx, x, y, r, score, caption) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = C.goldLine;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = C.dark;
  ctx.textAlign = 'center';
  ctx.font = `800 ${Math.round(r * 0.86)}px ${FONT}`;
  ctx.fillText(String(score), x, y + r * 0.3);
  ctx.fillStyle = C.ink3;
  ctx.font = `700 ${Math.round(r * 0.26)}px ${FONT}`;
  ctx.fillText(caption, x, y + r * 0.72);
  ctx.textAlign = 'left';
}

/* 두 사람 케미 카드 */
export function drawShareCard(canvas, data) {
  const ctx = canvas.getContext('2d');
  base(ctx);
  brand(ctx, data.dateLabel);

  ctx.fillStyle = C.ink2;
  ctx.font = `600 28px ${FONT}`;
  ctx.fillText(`${data.nameA}  ×  ${data.nameB}`, PAD, 200);

  ctx.fillStyle = C.ink;
  ctx.font = `800 74px ${FONT}`;
  const nickLines = wrapText(ctx, data.nickname, W - PAD * 2, 2);
  drawLines(ctx, nickLines, PAD, 300, 88);
  let y = 300 + nickLines.length * 88;

  ctx.fillStyle = C.ink3;
  ctx.font = `600 28px ${FONT}`;
  ctx.fillText(data.tag || '', PAD, y - 20);
  y += 10;

  // 점수 씰 + 한 줄
  const sealY = y + 150;
  seal(ctx, PAD + 96, sealY, 92, data.score, '케미');
  ctx.fillStyle = C.ink;
  ctx.font = `800 40px ${FONT}`;
  ctx.fillText(data.bandLabel || '', PAD + 226, sealY - 20);
  ctx.fillStyle = C.ink2;
  ctx.font = `600 26px ${FONT}`;
  const bandLines = wrapText(ctx, data.bandLine || '', W - PAD - (PAD + 226), 3);
  drawLines(ctx, bandLines, PAD + 226, sealY + 22, 37);

  // 팩트 한 줄 (내용 길이에 맞춰 높이 조정)
  y = sealY + 120;
  ctx.font = `700 33px ${FONT}`;
  const factLines = wrapText(ctx, data.fact, W - PAD * 2 - 68, 4);
  const factH = Math.max(190, 104 + factLines.length * 46 + 34);
  roundRect(ctx, PAD, y, W - PAD * 2, factH, 28);
  ctx.fillStyle = C.card;
  ctx.fill();
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = C.ink3;
  ctx.font = `700 21px ${FONT}`;
  ctx.fillText('이 사이, 한 줄로 말하면', PAD + 34, y + 54);
  ctx.fillStyle = C.ink;
  ctx.font = `700 33px ${FONT}`;
  drawLines(ctx, factLines, PAD + 34, y + 104, 46);
  y += factH + 22;

  // 금지 한마디 (내용 길이에 맞춰 높이 조정)
  ctx.font = `600 30px ${FONT}`;
  const banLines = wrapText(ctx, data.ban || '', W - PAD * 2 - 68, 3);
  const banH = Math.max(170, 112 + banLines.length * 43 + 30);
  roundRect(ctx, PAD, y, W - PAD * 2, banH, 28);
  ctx.fillStyle = C.rose;
  ctx.fill();
  ctx.strokeStyle = C.roseLine;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = C.roseInk;
  ctx.font = `800 24px ${FONT}`;
  ctx.fillText('이 말은 하지 마', PAD + 34, y + 56);
  ctx.fillStyle = C.ink;
  ctx.font = `600 30px ${FONT}`;
  drawLines(ctx, banLines, PAD + 34, y + 106, 43);

  footer(ctx, data.label || '사주로 본 케미');
}

/* 내 사주 카드 */
export function drawSelfCard(canvas, data) {
  const ctx = canvas.getContext('2d');
  base(ctx);
  brand(ctx, data.dateLabel);

  ctx.fillStyle = C.ink2;
  ctx.font = `700 26px ${FONT}`;
  ctx.fillText(`${data.name} · ${data.reportLabel || '내 사주'}`, PAD, 196);

  ctx.fillStyle = C.ink;
  ctx.font = `800 58px ${FONT}`;
  const nickLines = wrapText(ctx, data.nickname, W - PAD * 2, 2);
  drawLines(ctx, nickLines, PAD, 272, 66);
  let y = 272 + (nickLines.length - 1) * 66;

  ctx.fillStyle = C.ink3;
  ctx.font = `600 26px ${FONT}`;
  ctx.fillText(data.tag || '', PAD, y + 48);
  if (data.label) {
    ctx.font = `700 21px ${FONT}`;
    const lw = ctx.measureText(data.label).width + 34;
    roundRect(ctx, W - PAD - lw, y + 22, lw, 38, 19);
    ctx.fillStyle = C.gold;
    ctx.fill();
    ctx.fillStyle = C.goldInk;
    ctx.textAlign = 'center';
    ctx.fillText(data.label, W - PAD - lw / 2, y + 48);
    ctx.textAlign = 'left';
  }

  // 타고난 기질
  y += 92;
  if (data.innate) {
    ctx.fillStyle = C.ink3;
    ctx.font = `700 20px ${FONT}`;
    ctx.fillText('타고난 결', PAD, y);
    ctx.fillStyle = C.ink2;
    ctx.font = `600 26px ${FONT}`;
    const innateLines = wrapText(ctx, data.innate, W - PAD * 2, 3);
    drawLines(ctx, innateLines, PAD, y + 40, 36);
    y += 40 + innateLines.length * 36 + 24;
  }

  // 세 줄 카드
  (data.cards || []).slice(0, 3).forEach((c) => {
    ctx.fillStyle = C.goldLine;
    ctx.fillRect(PAD, y + 6, 6, 20);
    ctx.fillStyle = C.ink3;
    ctx.font = `700 21px ${FONT}`;
    ctx.fillText(c.title, PAD + 24, y + 22);
    ctx.fillStyle = C.ink;
    ctx.font = `600 26px ${FONT}`;
    const lines = wrapText(ctx, c.body || '', W - PAD * 2 - 24, 2);
    drawLines(ctx, lines, PAD + 24, y + 58, 34);
    y += 34 + lines.length * 34 + 26;
  });

  // 오늘 컨디션
  y += 6;
  roundRect(ctx, PAD, y, W - PAD * 2, 150, 26);
  ctx.fillStyle = C.gold;
  ctx.fill();
  ctx.strokeStyle = C.goldLine;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = C.goldInk;
  ctx.font = `800 21px ${FONT}`;
  ctx.fillText(`오늘 컨디션 · ${data.balanceLabel || ''}`, PAD + 30, y + 44);
  ctx.fillStyle = C.ink;
  ctx.font = `600 25px ${FONT}`;
  const tipLines = wrapText(ctx, data.balanceTip || '', W - PAD * 2 - 60, 2);
  drawLines(ctx, tipLines, PAD + 30, y + 82, 33);

  ctx.textAlign = 'center';
  ctx.fillStyle = C.ink4;
  ctx.font = `600 22px ${FONT}`;
  ctx.fillText(data.caption || '내 사주 전체 결과는 오늘의 사주에서', W / 2, Math.min(y + 200, H - 168));
  ctx.textAlign = 'left';

  footer(ctx, data.modeLabel || '사주로 본 내 결');
}

/* 오늘의 부적 카드 */
export function drawTodayCard(canvas, data) {
  const ctx = canvas.getContext('2d');
  base(ctx);
  brand(ctx, data.dateLabel);

  ctx.fillStyle = C.ink2;
  ctx.font = `700 27px ${FONT}`;
  ctx.fillText(`${data.name} · 오늘의 부적`, PAD, 200);
  ctx.fillStyle = C.ink;
  ctx.font = `800 34px ${FONT}`;
  ctx.fillText(data.iljinLabel || '', PAD, 250);

  if (data.decision) {
    ctx.font = `800 23px ${FONT}`;
    const dtxt = `오늘 결정 · ${data.decision.code} · ${data.decision.label}`;
    const dw = ctx.measureText(dtxt).width + 40;
    roundRect(ctx, PAD, 282, dw, 48, 24);
    ctx.fillStyle = C.gold;
    ctx.fill();
    ctx.fillStyle = C.goldInk;
    ctx.textAlign = 'center';
    ctx.fillText(dtxt, PAD + dw / 2, 314);
    ctx.textAlign = 'left';
  }

  // 부적 한 줄
  ctx.fillStyle = C.ink;
  ctx.font = `800 60px ${FONT}`;
  const lineLines = wrapText(ctx, data.amulet || '', W - PAD * 2, 3);
  drawLines(ctx, lineLines, PAD, 420, 80);
  let y = 420 + (lineLines.length - 1) * 80;

  y += 60;
  ctx.strokeStyle = C.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, y);
  ctx.lineTo(W - PAD, y);
  ctx.stroke();

  y += 56;
  ctx.fillStyle = C.ink3;
  ctx.font = `700 21px ${FONT}`;
  ctx.fillText('오늘 한 줄', PAD, y);
  y += 48;
  ctx.fillStyle = C.ink2;
  ctx.font = `600 32px ${FONT}`;
  const headLines = wrapText(ctx, data.headline || '', W - PAD * 2, 4);
  drawLines(ctx, headLines, PAD, y, 45);
  y += (headLines.length - 1) * 45;

  const ringY = Math.min(y + 190, 900);
  seal(ctx, PAD + 96, ringY, 88, data.score || 0, '오늘 지수');
  ctx.fillStyle = C.ink;
  ctx.font = `800 40px ${FONT}`;
  ctx.fillText(`오늘 지수 · ${data.tierWord || ''}`, PAD + 220, ringY - 6);
  ctx.fillStyle = C.ink3;
  ctx.font = `600 24px ${FONT}`;
  ctx.fillText('내 사주와 오늘 날짜로 계산한 값', PAD + 220, ringY + 40);

  // 피할 실수 / 먹히는 한 수
  const boxY = H - 320;
  const boxW = (W - PAD * 2 - 20) / 2;
  [
    { label: '피할 실수', value: data.mistake, bg: C.rose, fg: C.roseInk },
    { label: '먹히는 한 수', value: data.move, bg: C.gold, fg: C.goldInk },
  ].forEach((b, i) => {
    const x = PAD + i * (boxW + 20);
    roundRect(ctx, x, boxY, boxW, 148, 24);
    ctx.fillStyle = b.bg;
    ctx.fill();
    ctx.strokeStyle = i === 0 ? C.roseLine : C.goldLine;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = b.fg;
    ctx.font = `800 20px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.fillText(b.label, x + 28, boxY + 44);
    ctx.fillStyle = C.ink;
    ctx.font = `700 26px ${FONT}`;
    const lines = wrapText(ctx, b.value || '', boxW - 56, 2);
    drawLines(ctx, lines, x + 28, boxY + 88, 35);
  });

  footer(ctx, '오늘 하루 부적 · 매일 새로 바뀜');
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
