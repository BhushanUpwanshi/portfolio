'use client';

import { useEffect } from 'react';

const fmt = (n: number, sep: boolean) => (sep ? n.toLocaleString('en-US') : String(n));

function countUp(el: HTMLElement, reduce: boolean) {
  const to = Number(el.dataset.to);
  const sep = Boolean(el.dataset.sep);
  if (reduce) { el.textContent = fmt(to, sep); return; }
  const t0 = performance.now();
  const dur = 1300;
  const tick = (now: number) => {
    const p = Math.min(1, (now - t0) / dur);
    el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 3))), sep);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// One observer for the whole page: fades in every .reveal block once and runs any
// .count numbers inside it. Sections stay server-rendered; only this runs in the browser.
export default function RevealObserver() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      el.classList.add('in');
      el.querySelectorAll<HTMLElement>('.count').forEach(c => countUp(c, reduce));
      io.unobserve(el);
    }), { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
