'use client';

import { useEffect, useRef, useState } from 'react';
import { NAV, SITE } from '@/lib/content';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const progress = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  // shadow under the header + reading progress bar
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 8);
      if (progress.current) progress.current.style.width = `${h > 0 ? (y / h) * 100 : 0}%`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // highlight the nav link for the section in the middle of the screen
  useEffect(() => {
    const spy = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive('#' + e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  // close the mobile menu on Escape or a click outside it
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!navRef.current?.contains(t) && !menuRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, [open]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* private mode */ }
  };

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`} id="header">
      <div className="progress" ref={progress} aria-hidden="true" />
      <div className="wrap header-inner">
        <a href="#top" className="brand">
          <span className="mark mono" aria-hidden="true">^..^</span>
          <span className="brand-name">Bhushan Upwanshi <small>SDET</small></span>
        </a>

        <nav className={`main-nav${open ? ' open' : ''}`} id="main-nav" aria-label="Main" ref={navRef}>
          {NAV.map(l => (
            <a key={l.href} href={l.href} className={active === l.href ? 'active' : undefined} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#contact" className="nav-only-mobile" onClick={() => setOpen(false)}>Contact</a>
        </nav>

        <div className="header-actions">
          <button className="icon-btn" id="theme-toggle" type="button" aria-label="Switch between light and dark" onClick={toggleTheme}>
            <svg className="sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            <svg className="moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z" /></svg>
          </button>
          <a className="btn small ghost hide-sm" href={SITE.resume} target="_blank" rel="noopener">Resume</a>
          <a className="btn small primary hide-sm" href="#contact">Let&apos;s talk</a>
          <button
            className="icon-btn menu-toggle" id="menu-toggle" type="button" ref={menuRef}
            aria-label="Open menu" aria-expanded={open} aria-controls="main-nav"
            onClick={() => setOpen(o => !o)}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
