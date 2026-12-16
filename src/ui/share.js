/**
 * 오늘의 부적 카드 — PNG 생성 (1080 × 1350, 4:5)
 *  · 스토리에 그대로 올리는 하루짜리 카드 한 장
 *  · 내 사주·케미 '전체 저장'은 ui/shareLong.js가 지면 다섯 장을 세로로 길게 담는다 (v12.5)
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
  surface: '#faf9f6',
};

function rule(ctx, y, color = C.ink, width = 2, x1 = PAD, x2 = W - PAD) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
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

function footer(ctx, left = '', right = 'SAJU-CHEMI', bottom = H - 86) {
  rule(ctx, bottom - 46, C.hair, 2);
  ctx.fillStyle = C.ink3;
  ctx.font = `500 22px ${SANS}`;
  ctx.textAlign = 'left';
  const txt = wrapText(ctx, left, W - PAD * 2 - 220, 2);
  drawLines(ctx, txt, PAD, bottom, 30);
  ctx.textAlign = 'right';
  ctx.fillStyle = C.ink4;
  ctx.font = `600 22px ${MONO}`;
  ctx.fillText(right, W - PAD, bottom);
  ctx.textAlign = 'left';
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
