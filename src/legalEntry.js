/**
 * 약관·방침 모달 — 정적 SEO 가이드 페이지용 (v14.0.1)
 *
 * 정적 페이지(/today/ · /couple/ · /work/ · /friend/)에는 앱 번들이 없어서,
 * 하단 `개인정보처리방침 · 이용약관 · 문의처`를 여기서 같은 종이 톤 모달로 연다.
 * 문구는 src/content/legal.js 한 벌만 쓰고, 색·글꼴은 paper.css를 그대로 입는다.
 */
import { LEGAL, legalBodyHtml } from './content/legal.js';

let overlay = null;
let opener = null;

function ensure() {
  if (overlay) return overlay;
  overlay = document.createElement('div');
  overlay.className = 'leg-wrap';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.hidden = true;
  overlay.innerHTML = `<div class="leg-back" data-legal-close></div>
    <div class="leg-sheet pt-grain">
      <button type="button" class="leg-x" data-legal-close aria-label="닫기">×</button>
      <p class="leg-kicker">SAJU-CHEMI · 종이 한 장</p>
      <h2 class="leg-title"></h2>
      <div class="leg-content"></div>
      <button type="button" class="leg-done" data-legal-close>닫기</button>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', (e) => {
    if (e.target.closest('[data-legal-close]')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay && !overlay.hidden) close();
  });
  return overlay;
}

export function openLegal(kind) {
  const doc = LEGAL[kind];
  if (!doc) return;
  const node = ensure();
  node.querySelector('.leg-title').textContent = doc.title;
  node.querySelector('.leg-content').innerHTML = legalBodyHtml(kind);
  node.hidden = false;
  node.classList.add('on');
  document.body.classList.add('leg-open');
  opener = document.activeElement;
  node.querySelector('.leg-x').focus({ preventScroll: true });
}

export function close() {
  if (!overlay) return;
  overlay.hidden = true;
  overlay.classList.remove('on');
  document.body.classList.remove('leg-open');
  if (opener && document.contains(opener)) {
    try { opener.focus({ preventScroll: true }); } catch (e) { /* noop */ }
  }
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-legal]');
  if (!link) return;
  e.preventDefault();
  openLegal(link.dataset.legal);
});

window.__chemilegal = { open: openLegal, close };
