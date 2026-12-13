/** 4:5 케미 영수증 / 금지어 경고장 — 실제 PNG 생성 (1080 × 1350) */
const W = 1080;
const H = 1350;
const PAD = 76;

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
  const chars = Array.from(String(text));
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

export function drawShareCard(canvas, data) {
  const ctx = canvas.getContext('2d');
  canvas.width = W;
  canvas.height = H;
  const font = "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', sans-serif";

  // 배경
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W - 80, 60, 20, W - 80, 60, 620);
  glow.addColorStop(0, 'rgba(255,90,94,0.20)');
  glow.addColorStop(0.55, 'rgba(255,90,94,0.06)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  const glow2 = ctx.createRadialGradient(60, H - 40, 20, 60, H - 40, 560);
  glow2.addColorStop(0, 'rgba(124,92,255,0.14)');
  glow2.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // 브랜드
  ctx.fillStyle = '#191F28';
  ctx.font = `800 30px ${font}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  roundRect(ctx, PAD, 74, 34, 34, 12);
  const bg = ctx.createLinearGradient(PAD, 74, PAD + 34, 108);
  bg.addColorStop(0, '#FF7A7D');
  bg.addColorStop(1, '#7C5CFF');
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 22px ${font}`;
  ctx.textAlign = 'center';
  ctx.fillText('♥', PAD + 17, 99);
  ctx.fillStyle = '#191F28';
  ctx.font = `800 30px ${font}`;
  ctx.textAlign = 'left';
  ctx.fillText('케미톡', PAD + 50, 100);

  ctx.fillStyle = '#8B95A1';
  ctx.font = `600 22px ${font}`;
  ctx.textAlign = 'right';
  ctx.fillText(data.dateLabel || '', W - PAD, 100);

  // 두 사람
  ctx.textAlign = 'left';
  ctx.fillStyle = '#4E5968';
  ctx.font = `600 30px ${font}`;
  ctx.fillText(`${data.nameA}  ×  ${data.nameB}`, PAD, 190);

  // 별명
  ctx.fillStyle = '#191F28';
  ctx.font = `800 72px ${font}`;
  const nickLines = wrapText(ctx, data.nickname, W - PAD * 2, 2);
  drawLines(ctx, nickLines, PAD, 290, 86);
  let cursorY = 290 + nickLines.length * 86;

  ctx.fillStyle = '#8B95A1';
  ctx.font = `600 28px ${font}`;
  ctx.fillText(data.tag || '', PAD, cursorY + 2);
  cursorY += 44;

  // 점수
  const ringX = PAD + 96;
  const ringY = cursorY + 150;
  ctx.beginPath();
  ctx.arc(ringX, ringY, 92, 0, Math.PI * 2);
  ctx.strokeStyle = '#F0F2F5';
  ctx.lineWidth = 16;
  ctx.stroke();
  const grad = ctx.createLinearGradient(ringX - 92, ringY - 92, ringX + 92, ringY + 92);
  grad.addColorStop(0, '#FF8A8D');
  grad.addColorStop(1, '#7C5CFF');
  ctx.beginPath();
  ctx.arc(ringX, ringY, 92, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (data.score / 100));
  ctx.strokeStyle = grad;
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.fillStyle = '#191F28';
  ctx.font = `800 62px ${font}`;
  ctx.textAlign = 'center';
  ctx.fillText(String(data.score), ringX, ringY + 12);
  ctx.fillStyle = '#8B95A1';
  ctx.font = `700 20px ${font}`;
  ctx.fillText('/ 100', ringX, ringY + 44);
  ctx.textAlign = 'left';

  // 점수 옆 텍스트
  ctx.fillStyle = '#191F28';
  ctx.font = `800 40px ${font}`;
  ctx.fillText(data.bandLabel || '', PAD + 220, ringY - 24);
  ctx.fillStyle = '#4E5968';
  ctx.font = `600 27px ${font}`;
  const bandLines = wrapText(ctx, data.bandLine || '', W - PAD - (PAD + 220), 3);
  drawLines(ctx, bandLines, PAD + 220, ringY + 20, 38);

  // 팩트폭행
  cursorY = ringY + 130;
  ctx.fillStyle = '#191F28';
  ctx.font = `700 36px ${font}`;
  const factLines = wrapText(ctx, data.fact, W - PAD * 2, 4);
  drawLines(ctx, factLines, PAD, cursorY + 44, 52);
  cursorY += 44 + factLines.length * 52 + 26;

  // 금지어 경고장
  const boxH = 236;
  roundRect(ctx, PAD, cursorY, W - PAD * 2, boxH, 28);
  ctx.fillStyle = '#FFF4F4';
  ctx.fill();
  ctx.fillStyle = '#D93B40';
  ctx.font = `800 26px ${font}`;
  ctx.fillText('이 말은 하지 마', PAD + 34, cursorY + 54);
  ctx.fillStyle = '#4E5968';
  ctx.font = `600 31px ${font}`;
  const banLines = wrapText(ctx, data.ban || '', W - PAD * 2 - 68, 3);
  drawLines(ctx, banLines, PAD + 34, cursorY + 106, 44);

  // 푸터
  ctx.strokeStyle = '#EDF0F3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, H - 132);
  ctx.lineTo(W - PAD, H - 132);
  ctx.stroke();
  ctx.fillStyle = '#8B95A1';
  ctx.font = `600 23px ${font}`;
  const weightLine = `${data.weights.badge || '사주 기본 리포트'}${data.modeLabel ? ` · ${data.modeLabel}` : ''}`;
  ctx.fillText(weightLine, PAD, H - 84);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#B0B8C1';
  ctx.font = `700 22px ${font}`;
  ctx.fillText('chemitalk', W - PAD, H - 84);
  ctx.textAlign = 'left';
}

export function drawSelfCard(canvas, data) {
  const ctx = canvas.getContext('2d');
  canvas.width = W;
  canvas.height = H;
  const font = "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', sans-serif";

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W - 80, 60, 20, W - 80, 60, 620);
  glow.addColorStop(0, 'rgba(255,90,94,0.20)');
  glow.addColorStop(0.55, 'rgba(255,90,94,0.06)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  const glow2 = ctx.createRadialGradient(60, H - 40, 20, 60, H - 40, 560);
  glow2.addColorStop(0, 'rgba(124,92,255,0.14)');
  glow2.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // 브랜드
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  roundRect(ctx, PAD, 74, 34, 34, 12);
  const bg = ctx.createLinearGradient(PAD, 74, PAD + 34, 108);
  bg.addColorStop(0, '#FF7A7D');
  bg.addColorStop(1, '#7C5CFF');
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 22px ${font}`;
  ctx.textAlign = 'center';
  ctx.fillText('♥', PAD + 17, 99);
  ctx.fillStyle = '#191F28';
  ctx.font = `800 30px ${font}`;
  ctx.textAlign = 'left';
  ctx.fillText('케미톡', PAD + 50, 100);

  ctx.fillStyle = '#8B95A1';
  ctx.font = `600 22px ${font}`;
  ctx.textAlign = 'right';
  ctx.fillText(data.dateLabel || '', W - PAD, 100);

  // 이름 + 리포트 성격
  ctx.textAlign = 'left';
  ctx.fillStyle = '#4E5968';
  ctx.font = `700 27px ${font}`;
  ctx.fillText(`${data.name} · ${data.reportLabel || '내 사주 × MBTI'}`, PAD, 190);

  // 캐릭터 별명
  ctx.fillStyle = '#191F28';
  ctx.font = `800 56px ${font}`;
  const nickLines = wrapText(ctx, data.nickname, W - PAD * 2, 2);
  drawLines(ctx, nickLines, PAD, 262, 64);
  const cursorY = 262 + (nickLines.length - 1) * 64;

  // 태그 + 핵심 결 칩
  ctx.fillStyle = '#8B95A1';
  ctx.font = `600 26px ${font}`;
  ctx.textAlign = 'left';
  ctx.fillText(data.tag || '', PAD, cursorY + 52);
  if (data.label) {
    ctx.font = `700 21px ${font}`;
    const lw = ctx.measureText(data.label).width + 34;
    roundRect(ctx, W - PAD - lw, cursorY + 26, lw, 38, 19);
    ctx.fillStyle = '#FFF0F0';
    ctx.fill();
    ctx.fillStyle = '#E0474B';
    ctx.textAlign = 'center';
    ctx.fillText(data.label, W - PAD - lw / 2, cursorY + 52);
    ctx.textAlign = 'left';
  }

  // 팩트폭행 박스
  const factTop = cursorY + 78;
  ctx.font = `600 28px ${font}`;
  const factLines = wrapText(ctx, data.fact, W - PAD * 2 - 64, 2);
  const factH = 44 + factLines.length * 44;
  roundRect(ctx, PAD, factTop, W - PAD * 2, factH, 26);
  ctx.fillStyle = '#F7F8FA';
  ctx.fill();
  ctx.fillStyle = '#191F28';
  drawLines(ctx, factLines, PAD + 32, factTop + 40, 44);

  // 타고난 기질
  let y = factTop + factH + 34;
  if (data.innate) {
    ctx.fillStyle = '#8B95A1';
    ctx.font = `700 20px ${font}`;
    ctx.fillText('타고난 기질', PAD, y + 18);
    ctx.fillStyle = '#4E5968';
    ctx.font = `600 25px ${font}`;
    const innateLines = wrapText(ctx, data.innate, W - PAD * 2, 2);
    drawLines(ctx, innateLines, PAD, y + 54, 33);
    y += 54 + innateLines.length * 33 + 20;
  }

  // 관계 4줄
  (data.cards || []).slice(0, 4).forEach((c) => {
    roundRect(ctx, PAD, y + 4, 6, 22, 3);
    ctx.fillStyle = '#FF5A5E';
    ctx.fill();
    ctx.fillStyle = '#8B95A1';
    ctx.font = `700 21px ${font}`;
    ctx.fillText(c.title, PAD + 26, y + 22);
    ctx.fillStyle = '#191F28';
    ctx.font = `600 26px ${font}`;
    const lines = wrapText(ctx, c.body || '', W - PAD * 2 - 26, 2);
    drawLines(ctx, lines, PAD + 26, y + 56, 34);
    y += 30 + lines.length * 34 + 24;
  });

  // 오늘 컨디션
  y += 14;
  roundRect(ctx, PAD, y, W - PAD * 2, 136, 26);
  ctx.fillStyle = '#F7F4FF';
  ctx.fill();
  ctx.fillStyle = '#6244E0';
  ctx.font = `800 21px ${font}`;
  ctx.fillText(`오늘 컨디션 · ${data.balanceLabel || ''}`, PAD + 30, y + 40);
  ctx.fillStyle = '#3B2A82';
  ctx.font = `600 25px ${font}`;
  const tipLines = wrapText(ctx, data.balanceTip || '', W - PAD * 2 - 60, 2);
  drawLines(ctx, tipLines, PAD + 30, y + 76, 32);

  // MBTI 해금 예고 박스 (사주 기본 카드)
  let capY = y + 178;
  let showCaption = true;
  if (data.extra) {
    const top = y + 150;
    const boxH = Math.min(74 + data.extra.lines.length * 28 + 30, (H - 170) - top);
    if (boxH >= 100) {
      ctx.save();
      ctx.setLineDash([9, 9]);
      roundRect(ctx, PAD, top, W - PAD * 2, boxH, 24);
      ctx.strokeStyle = '#FFC9CB';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#C2414A';
      ctx.font = `800 21px ${font}`;
      ctx.fillText(data.extra.title, PAD + 30, top + 40);
      ctx.fillStyle = '#6B7280';
      ctx.font = `600 23px ${font}`;
      data.extra.lines.forEach((l, i) => ctx.fillText(l, PAD + 30, top + 76 + i * 28));
      showCaption = false;
    }
  }

  // 하단 캡션
  if (showCaption) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#B0B8C1';
    ctx.font = `600 22px ${font}`;
    ctx.fillText(data.caption || '내 사주 × MBTI 전체 결과는 케미톡에서', W / 2, Math.min(capY, H - 160));
    ctx.textAlign = 'left';
  }

  // 푸터
  ctx.strokeStyle = '#EDF0F3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, H - 132);
  ctx.lineTo(W - PAD, H - 132);
  ctx.stroke();
  ctx.fillStyle = '#8B95A1';
  ctx.font = `600 23px ${font}`;
  const selfWeightLine = `${data.weights.badge || '사주 기본 리포트'}${data.modeLabel ? ` · ${data.modeLabel}` : ''}`;
  ctx.fillText(selfWeightLine, PAD, H - 84);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#B0B8C1';
  ctx.font = `700 22px ${font}`;
  ctx.fillText('chemitalk', W - PAD, H - 84);
  ctx.textAlign = 'left';
}

export function drawTodayCard(canvas, data) {
  const ctx = canvas.getContext('2d');
  canvas.width = W;
  canvas.height = H;
  const font = "'Pretendard Variable', Pretendard, -apple-system, 'Apple SD Gothic Neo', sans-serif";

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W - 70, 40, 20, W - 70, 40, 640);
  glow.addColorStop(0, 'rgba(255,90,94,0.22)');
  glow.addColorStop(0.55, 'rgba(255,90,94,0.06)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  const glow2 = ctx.createRadialGradient(60, H - 30, 20, 60, H - 30, 580);
  glow2.addColorStop(0, 'rgba(124,92,255,0.16)');
  glow2.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // 브랜드
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  roundRect(ctx, PAD, 74, 34, 34, 12);
  const bg = ctx.createLinearGradient(PAD, 74, PAD + 34, 108);
  bg.addColorStop(0, '#FF7A7D');
  bg.addColorStop(1, '#7C5CFF');
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 22px ${font}`;
  ctx.textAlign = 'center';
  ctx.fillText('♥', PAD + 17, 99);
  ctx.fillStyle = '#191F28';
  ctx.font = `800 30px ${font}`;
  ctx.textAlign = 'left';
  ctx.fillText('케미톡', PAD + 50, 100);

  ctx.fillStyle = '#8B95A1';
  ctx.font = `600 22px ${font}`;
  ctx.textAlign = 'right';
  ctx.fillText(data.dateLabel || '', W - PAD, 100);

  // 이름 + 오늘 일진
  ctx.textAlign = 'left';
  ctx.fillStyle = '#4E5968';
  ctx.font = `700 28px ${font}`;
  ctx.fillText(`${data.name} · 오늘의 부적`, PAD, 196);
  ctx.fillStyle = '#191F28';
  ctx.font = `800 34px ${font}`;
  ctx.fillText(data.iljinLabel || '', PAD, 246);

  // 오늘 결정 신호
  if (data.decision) {
    ctx.font = `800 24px ${font}`;
    const dtxt = `오늘 결정 · ${data.decision.code} · ${data.decision.label}`;
    const dw = ctx.measureText(dtxt).width + 40;
    roundRect(ctx, PAD, 276, dw, 48, 24);
    ctx.fillStyle = '#FFF0F0';
    ctx.fill();
    ctx.fillStyle = '#D93B40';
    ctx.textAlign = 'center';
    ctx.fillText(dtxt, PAD + dw / 2, 308);
    ctx.textAlign = 'left';
  }

  // 부적 한 줄
  ctx.fillStyle = '#191F28';
  ctx.font = `800 62px ${font}`;
  const lineLines = wrapText(ctx, data.amulet || '', W - PAD * 2, 3);
  drawLines(ctx, lineLines, PAD, 412, 82);
  let y = 412 + (lineLines.length - 1) * 82;

  // 구분선
  y += 56;
  ctx.strokeStyle = '#EDF0F3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, y);
  ctx.lineTo(W - PAD, y);
  ctx.stroke();

  // 오늘 한 줄
  y += 56;
  ctx.fillStyle = '#8B95A1';
  ctx.font = `700 22px ${font}`;
  ctx.fillText('오늘 한 줄', PAD, y);
  y += 50;
  ctx.fillStyle = '#4E5968';
  ctx.font = `600 33px ${font}`;
  const headLines = wrapText(ctx, data.headline || '', W - PAD * 2, 4);
  drawLines(ctx, headLines, PAD, y, 46);
  y += (headLines.length - 1) * 46;

  // 점수 링
  const ringX = PAD + 100;
  const ringY = Math.min(y + 200, 870);
  ctx.beginPath();
  ctx.arc(ringX, ringY, 92, 0, Math.PI * 2);
  ctx.strokeStyle = '#F0F2F5';
  ctx.lineWidth = 16;
  ctx.stroke();
  const grad = ctx.createLinearGradient(ringX - 92, ringY - 92, ringX + 92, ringY + 92);
  grad.addColorStop(0, '#FF8A8D');
  grad.addColorStop(1, '#7C5CFF');
  ctx.beginPath();
  ctx.arc(ringX, ringY, 92, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ((data.score || 0) / 100));
  ctx.strokeStyle = grad;
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.fillStyle = '#191F28';
  ctx.font = `800 62px ${font}`;
  ctx.textAlign = 'center';
  ctx.fillText(String(data.score || 0), ringX, ringY + 12);
  ctx.fillStyle = '#8B95A1';
  ctx.font = `700 20px ${font}`;
  ctx.fillText('/ 100', ringX, ringY + 44);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#191F28';
  ctx.font = `800 42px ${font}`;
  ctx.fillText(`오늘 지수 · ${data.tierWord || ''}`, PAD + 230, ringY - 6);
  ctx.fillStyle = '#8B95A1';
  ctx.font = `600 26px ${font}`;
  ctx.fillText('내 사주와 오늘 날짜로 계산한 값이에요', PAD + 230, ringY + 42);

  // 피할 실수 / 먹히는 한 수
  const boxY = H - 320;
  const boxW = (W - PAD * 2 - 20) / 2;
  [
    { label: '피할 실수', value: data.mistake, bg: '#FFF6F6', fg: '#C2414A' },
    { label: '먹히는 한 수', value: data.move, bg: '#F5F2FF', fg: '#6244E0' },
  ].forEach((b, i) => {
    const x = PAD + i * (boxW + 20);
    roundRect(ctx, x, boxY, boxW, 148, 24);
    ctx.fillStyle = b.bg;
    ctx.fill();
    ctx.fillStyle = b.fg;
    ctx.font = `800 21px ${font}`;
    ctx.textAlign = 'left';
    ctx.fillText(b.label, x + 28, boxY + 44);
    ctx.fillStyle = '#191F28';
    ctx.font = `700 27px ${font}`;
    const lines = wrapText(ctx, b.value || '', boxW - 56, 2);
    drawLines(ctx, lines, x + 28, boxY + 88, 36);
  });

  // 푸터
  ctx.strokeStyle = '#EDF0F3';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(PAD, H - 132);
  ctx.lineTo(W - PAD, H - 132);
  ctx.stroke();
  ctx.fillStyle = '#8B95A1';
  ctx.font = `600 23px ${font}`;
  ctx.fillText('오늘 하루 부적 · 매일 새로 바뀜', PAD, H - 84);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#B0B8C1';
  ctx.font = `700 22px ${font}`;
  ctx.fillText('chemitalk', W - PAD, H - 84);
  ctx.textAlign = 'left';
}

export function cardDataUrl(canvas) {
  return canvas.toDataURL('image/png');
}

export function downloadCanvas(canvas, filename) {
  return new Promise((resolve) => {
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'chemi-receipt.png';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { document.body.removeChild(a); }, 100);
    resolve(url);
  });
}
