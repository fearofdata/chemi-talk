/**
 * 공유 카드 — 실제 PNG 생성
 *  · 케미 풀 포스터: 폭 1080 고정, 높이는 내용에 맞춰 늘어나는 롱 포스터(잘림·겹침 없음)
 *  · 내 사주 카드 · 오늘의 부적: 1080 × 1350 (4:5)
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

/* ─────────────────────────── 케미 풀 포스터 ─────────────────────────── */

/**
 * 케미 탭 일곱 장의 내용을 한 장에 모은 롱 포스터.
 * 먼저 블록마다 높이를 재고(measure) → 전체 높이를 캔버스에 잡은 뒤 → 한 번에 그린다.
 * 그래서 내용이 많아도 잘리거나 겹치지 않고, 포스터 높이가 따라 늘어난다.
 */
export function drawChemiPoster(canvas, data) {
  const ctx = canvas.getContext('2d');
  const CW = W - PAD * 2;
  const TOP = 122; /* 마스트헤드 아래 */
  const BOT = 96; /* 꼬리말 여백 */

  const blocks = [];
  const add = (h, draw) => { if (h > 0) blocks.push({ h, draw }); };

  /* 글 한 덩이 — 폰트·줄높이·색만 다르게 */
  const textBlock = (str, opt = {}) => {
    const font = opt.font || `400 32px ${SANS}`;
    const lh = opt.lh || Math.round((opt.size || 32) * 1.55);
    ctx.font = font;
    const lines = wrapText(ctx, str || '', opt.max || CW, opt.maxLines || 6);
    if (!lines.length) return;
    const padTop = opt.padTop || 0;
    const padBottom = opt.padBottom || 0;
    add(padTop + lines.length * lh + padBottom, (y) => {
      ctx.font = font;
      ctx.fillStyle = opt.color || C.ink2;
      ctx.textAlign = 'left';
      ctx.fillText('', PAD, y); /* textAlign 초기화 */
      drawLines(ctx, lines, PAD, y + padTop + Math.round(lh * 0.74), lh);
    });
  };

  /* 작은 라벨(모노 대문자 느낌) */
  const labelBlock = (str, opt = {}) => {
    if (!str) return;
    const h = opt.h || 34;
    add(h, (y) => {
      ctx.font = opt.font || `600 21px ${MONO}`;
      ctx.fillStyle = opt.color || C.accent;
      ctx.textAlign = 'left';
      ctx.fillText(str, PAD, y + h - 10);
    });
  };

  /* 장 머리 — 헤어라인 + 번호 + 제목 */
  const sectionHead = (no, title, sub) => {
    const gapTop = no === '01' ? 44 : 62;
    add(gapTop + 46 + (sub ? 34 : 0), (y) => {
      const baseY = y + gapTop;
      rule(ctx, baseY - 18, C.ink, 2);
      ctx.textAlign = 'left';
      ctx.fillStyle = C.accent;
      ctx.font = `600 22px ${MONO}`;
      ctx.fillText(no, PAD, baseY + 30);
      ctx.fillStyle = C.ink;
      ctx.font = `700 30px ${SERIF}`;
      ctx.fillText(title, PAD + 60, baseY + 30);
      if (sub) {
        ctx.fillStyle = C.ink4;
        ctx.font = `500 20px ${MONO}`;
        ctx.textAlign = 'right';
        ctx.fillText(sub, W - PAD, baseY + 30);
        ctx.textAlign = 'left';
      }
    });
  };

  /* 이름 · 일주 두 칸 */
  const duoBlock = () => {
    const h = 208;
    add(h, (y) => {
      const half = CW / 2;
      const card = (p, x, ac) => {
        ctx.textAlign = 'left';
        ctx.fillStyle = C.ink3;
        ctx.font = `500 20px ${MONO}`;
        ctx.fillText(p.name, x, y + 24);
        ctx.fillStyle = ac ? C.accent : C.ink;
        ctx.font = `700 64px ${SERIF}`;
        ctx.fillText(p.hanja || '', x, y + 96);
        ctx.fillStyle = C.ink;
        ctx.font = `600 30px ${SANS}`;
        ctx.fillText(`${p.ko}${p.animal ? ` · ${p.animal}띠` : ''}`, x, y + 140);
        ctx.fillStyle = C.ink4;
        ctx.font = `400 24px ${SANS}`;
        ctx.fillText(p.element || '', x, y + 178);
      };
      card(data.a, PAD, true);
      ctx.strokeStyle = C.hair;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(PAD + half, y + 2);
      ctx.lineTo(PAD + half, y + h - 14);
      ctx.stroke();
      card(data.b, PAD + half + 36, false);
    });
  };

  /* 큰 케미 지수 — 숫자 + 등급 + 한 줄 */
  const scoreBlock = () => {
    ctx.font = `700 190px ${MONO}`;
    const scoreW = ctx.measureText(String(data.score)).width;
    ctx.font = `400 27px ${SANS}`;
    const bandLines = wrapText(ctx, data.bandLine || '', CW - scoreW - 60, 5);
    const h = Math.max(230, 40 + bandLines.length * 40 + 40);
    add(h, (y) => {
      ctx.textAlign = 'left';
      ctx.fillStyle = C.accent;
      ctx.font = `700 190px ${MONO}`;
      ctx.fillText(String(data.score), PAD - 4, y + 168);
      ctx.fillStyle = C.ink4;
      ctx.font = `500 22px ${MONO}`;
      ctx.fillText('케미 지수', PAD + 4, y + 208);
      const x = PAD + scoreW + 48;
      ctx.fillStyle = C.ink;
      ctx.font = `700 44px ${SANS}`;
      ctx.fillText(data.bandLabel || '', x, y + 96);
      ctx.fillStyle = C.ink2;
      ctx.font = `400 27px ${SANS}`;
      drawLines(ctx, bandLines, x, y + 146, 40);
    });
  };

  /* 라벨 + 본문 한 덩이 (여러 줄) */
  const labeled = (label, str, opt = {}) => {
    if (!label && !str) return;
    if (label) textBlock(label, { font: `600 21px ${MONO}`, lh: 32, color: opt.labelColor || C.accent, padTop: opt.padTop == null ? 18 : opt.padTop });
    if (str) textBlock(str, { font: opt.font || `400 30px ${SANS}`, lh: opt.lh || 44, color: opt.color || C.ink2, padBottom: opt.padBottom || 6 });
  };

  /* 키·값 줄 (헤어라인 있는 목록) */
  const rowsBlock = (rows) => {
    const list = (rows || []).filter((r) => r && r.v);
    if (!list.length) return;
    const lh = 40;
    const measured = list.map((r) => {
      ctx.font = `400 27px ${SANS}`;
      const lines = wrapText(ctx, r.v, CW - 210, 3);
      return { ...r, lines };
    });
    const h = measured.reduce((a, r) => a + 18 + r.lines.length * lh + 16, 0);
    add(h, (y) => {
      let yy = y;
      measured.forEach((r) => {
        rule(ctx, yy, C.hair, 1);
        ctx.textAlign = 'left';
        ctx.fillStyle = C.ink4;
        ctx.font = `500 20px ${MONO}`;
        ctx.fillText(r.k, PAD, yy + 34);
        ctx.fillStyle = C.ink2;
        ctx.font = `400 27px ${SANS}`;
        drawLines(ctx, r.lines, PAD + 196, yy + 34, lh);
        yy += 18 + r.lines.length * lh + 16;
      });
    });
  };

  /* 번호 붙은 처방 네 줄 */
  const rxBlock = (rows) => {
    const list = (rows || []).filter((r) => r && r.v);
    if (!list.length) return;
    const lh = 42;
    const measured = list.map((r) => {
      ctx.font = `400 30px ${SANS}`;
      return { ...r, lines: wrapText(ctx, r.v, CW - 240, 4) };
    });
    const h = measured.reduce((a, r) => a + 26 + r.lines.length * lh + 20, 0);
    add(h, (y) => {
      let yy = y;
      measured.forEach((r) => {
        rule(ctx, yy, C.hair, 1);
        ctx.textAlign = 'left';
        ctx.fillStyle = C.accent;
        ctx.font = `700 26px ${MONO}`;
        ctx.fillText(r.k, PAD, yy + 40);
        ctx.fillStyle = C.ink3;
        ctx.font = `500 20px ${SANS}`;
        ctx.fillText(r.s || '', PAD, yy + 72);
        ctx.fillStyle = C.ink;
        ctx.font = `400 30px ${SANS}`;
        drawLines(ctx, r.lines, PAD + 220, yy + 40, lh);
        yy += 26 + r.lines.length * lh + 20;
      });
    });
  };

  /* ── 지면 조립 ───────────────────────────────────────────── */

  /* 표지 */
  textBlock(`${data.kicker || ''}${data.howLabel ? ` · ${data.howLabel}` : ''}`, {
    font: `600 22px ${MONO}`, lh: 34, color: C.ink3, padTop: 40,
  });
  textBlock(data.nickname, { font: `700 84px ${SERIF}`, lh: 100, color: C.ink, maxLines: 3, padTop: 14 });
  textBlock(data.tag, { font: `400 32px ${SANS}`, lh: 46, color: C.ink3, padTop: 8, padBottom: 10 });
  duoBlock();
  scoreBlock();
  labeled('오늘 둘의 케미', `${data.todayScore}점 · ${data.todayBandLabel}`, { labelColor: C.accent });

  sectionHead('01', '사주로 본 두 사람', '');
  textBlock(data.meetTitle, { font: `700 40px ${SERIF}`, lh: 54, color: C.ink, maxLines: 2, padTop: 22 });
  textBlock(data.meetLine, { font: `400 30px ${SANS}`, lh: 44, color: C.ink2, padTop: 8 });
  labeled('이 사이의 요령', data.meetTip, { padTop: 20 });
  (data.fill || []).slice(0, 2).forEach((t, i) => labeled(i === 0 ? '채워주는 자리' : '', t, { padTop: i === 0 ? 20 : 8, labelColor: C.ink4 }));
  sectionHead('02', '오늘 둘의 케미', data.dateLabel);
  textBlock(data.todayHead, { font: `700 40px ${SERIF}`, lh: 54, color: C.ink, maxLines: 2, padTop: 22 });
  textBlock(data.todayLine, { font: `400 30px ${SANS}`, lh: 44, color: C.ink2, padTop: 8 });
  rowsBlock([
    { k: '둘 사이', v: data.todayBonds },
    { k: '대화 주제', v: data.todayTopic },
    { k: '골든타임', v: data.todayPlace },
  ]);
  sectionHead('03', '잘 맞는 점', data.situationLabel);
  textBlock(data.fitHead, { font: `700 40px ${SERIF}`, lh: 54, color: C.ink, maxLines: 2, padTop: 22 });
  labeled('같이 하면 좋은 것', data.fitTogether, { padTop: 18 });
  labeled('이렇게 말하면 통해요', null, { padTop: 20 });
  (data.fitCheats || []).forEach((t) => textBlock(`— ${t}`, { font: `400 30px ${SANS}`, lh: 44, color: C.ink2, padBottom: 2 }));
  (data.fitBans || []).forEach((t) => labeled('오늘은 아껴둘 말', t, { padTop: 18 }));

  sectionHead('04', '부딪히는 점', '');
  textBlock(data.clashHead, { font: `700 40px ${SERIF}`, lh: 54, color: C.ink, maxLines: 2, padTop: 22 });
  textBlock(data.clashLine, { font: `400 30px ${SANS}`, lh: 44, color: C.ink2, padTop: 8 });
  labeled('이 말은 금지', null, { padTop: 20 });
  (data.clashBans || []).forEach((t) => textBlock(`— ${t}`, { font: `400 30px ${SANS}`, lh: 44, color: C.ink2, padBottom: 2 }));
  labeled('조율법', null, { padTop: 20 });
  (data.clashCheats || []).forEach((t) => textBlock(`— ${t}`, { font: `400 30px ${SANS}`, lh: 44, color: C.ink2, padBottom: 2 }));

  sectionHead('05', '서로를 보는 시선', 'BOTH LENSES');
  labeled('내가 보는 쪽', data.lensMy, { padTop: 22, color: C.ink });
  labeled('저쪽 눈에 비친 나', data.lensTheir, { padTop: 20 });
  labeled('이 말로 옮기면', data.lensTranslated, { padTop: 20, color: C.ink });

  sectionHead('06', '실전 처방', '오늘 쓸 네 가지');
  rxBlock(data.rx);

  /* ── 높이 확정 → 캔버스 크기 → 그리기 ── */
  const bodyH = blocks.reduce((a, b) => a + b.h, 0);
  const totalH = TOP + bodyH + BOT + 120;

  canvas.width = W;
  canvas.height = totalH;
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, totalH);

  masthead(ctx, data.dateLabel, 'SAJU-CHEMI TALK');
  let y = TOP + 8;
  blocks.forEach((b) => {
    b.draw(y);
    y += b.h;
  });
  footer(ctx, `${data.a.name} × ${data.b.name} · ${data.kicker} · 재미로 보는 콘텐츠예요`, 'SAJU-CHEMI TALK', totalH - 86);
  return totalH;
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
