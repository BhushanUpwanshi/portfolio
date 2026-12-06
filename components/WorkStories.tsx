'use client';

import { useEffect, useRef, useState } from 'react';
import { WORK_TABS } from '@/lib/content';

/**
 * Scroll-linked case studies: all four stories sit one after another, and the tab
 * on the left follows whichever story is in the middle of the screen. Clicking a
 * tab scrolls to its story. Bars and rings animate the first time a story is active.
 */
export default function WorkStories({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const tabRow = useRef<HTMLElement>(null);
  const panels = useRef<HTMLElement[]>([]);
  const played = useRef(new Set<number>());

  useEffect(() => {
    panels.current = WORK_TABS.map(t => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const spy = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(panels.current.indexOf(e.target as HTMLElement)); }),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    panels.current.forEach(p => spy.observe(p));
    return () => spy.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    panels.current.forEach((p, i) => p.classList.toggle('on', i === active));
    const panel = panels.current[active];
    if (panel && !played.current.has(active)) {
      played.current.add(active);
      requestAnimationFrame(() => requestAnimationFrame(() =>
        panel.querySelectorAll('.fill, .ring').forEach(el => el.classList.add('anim'))));
    }
    // on phones the tab row scrolls sideways: keep the active tab in view
    const row = tabRow.current;
    if (row && row.scrollWidth > row.clientWidth) {
      const t = row.children[active] as HTMLElement | undefined;
      if (t) row.scrollTo({ left: t.offsetLeft - (row.clientWidth - t.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
  }, [active]);

  const jump = (i: number) => {
    const row = tabRow.current;
    const headerH = document.getElementById('header')?.offsetHeight ?? 0;
    const rowH = row && window.innerWidth <= 960 && getComputedStyle(row).position === 'sticky' ? row.offsetHeight : 0;
    const panel = panels.current[i];
    if (!panel) return;
    const y = panel.getBoundingClientRect().top + window.scrollY - headerH - rowH - 20;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="work-explorer reveal">
      <nav className="work-tabs" aria-label="Selected work" ref={tabRow}>
        {WORK_TABS.map((t, i) => (
          <button
            key={t.id} type="button" className={`${t.accent}${i === active ? ' on' : ''}`}
            aria-current={i === active ? 'true' : undefined} onClick={() => jump(i)}
          >
            <span className="mono n">{t.n}</span><span className="t">{t.title}</span><span className="s">{t.sub}</span>
          </button>
        ))}
      </nav>
      <div className="work-panels">{children}</div>
    </div>
  );
}
