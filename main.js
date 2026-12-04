(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- terminal ----
  const lines = [
    ['<span class="p">$</span> claude "write test cases for this work item"', 550],
    ['<span class="v">›</span> <span class="dim">qa-kit: agents · skills · hooks</span>', 300],
    ['<span class="v">›</span> reading description, AC, comments, linked PRs', 380],
    ['<span class="v">›</span> pulling context from RAG portal + database', 380],
    ['<span class="ok">✓</span> test cases attached to the work item', 450],
    ['', 120],
    ['<span class="p">$</span> npm run regression', 450],
    ['<span class="ok">✓</span> UI 3,000+ · API 15,000+ · Kafka events verified', 300],
    ['<span class="b">Finished in 40m</span> <span class="dim">(was 2h on Selenium)</span>', 450],
    ['', 120],
    ['<span class="p">$</span> rag-portal eval --dataset ground-truth', 450],
    ['<span class="y">●</span> accuracy 70–80% · faithfulness · context recall', 300],
    ['<span class="ok">✓</span> used by ~80% of the QA team', 300],
  ];
  const term = document.getElementById('term');
  if (term) {
    if (reduce) {
      term.innerHTML = lines.map(l => l[0]).join('\n') + '\n<span class="caret"></span>';
    } else {
      let i = 0, html = '';
      const next = () => {
        if (i >= lines.length) { term.innerHTML = html + '<span class="caret"></span>'; return; }
        html += lines[i][0] + '\n';
        term.innerHTML = html + '<span class="caret"></span>';
        setTimeout(next, lines[i++][1]);
      };
      setTimeout(next, 400);
    }
  }

  // ---- counters ----
  const fmt = (n, sep) => sep ? n.toLocaleString('en-US') : String(n);
  const runCount = el => {
    const to = +el.dataset.to, sep = !!el.dataset.sep;
    if (reduce) { el.textContent = fmt(to, sep); return; }
    const dur = 1400, t0 = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 3))), sep);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  // ---- reveal on scroll ----
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('.count').forEach(runCount);
      io.unobserve(e.target);
    });
  }, { threshold: 0.18 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ---- active nav link ----
  const links = [...document.querySelectorAll('.nav nav a[href^="#"]')];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();

// ---- certificate lightbox ----
(() => {
  const lb = document.getElementById('lightbox'), img = document.getElementById('lb-img');
  if (!lb || !lb.showModal) return;
  document.querySelectorAll('.cert').forEach(btn => btn.addEventListener('click', () => {
    img.src = btn.dataset.src; img.alt = btn.dataset.alt; lb.showModal();
  }));
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
})();

// ---- ^..^ ----
(() => {
  console.log('%c^..^  hi there, fellow inspector of consoles.\n      Email me: shanupb9@gmail.com', 'color:#e3b341;font:14px monospace');
  const cat = document.querySelector('.logo .cat');
  if (!cat) return;
  // the cat blinks now and then
  setInterval(() => { cat.textContent = '^--^'; setTimeout(() => { cat.textContent = '^..^'; }, 180); }, 4200);
})();

// ---- copy email ----
document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = 'copied ✓'; btn.classList.add('done'); }
  catch { btn.textContent = 'select it ↑'; }
  setTimeout(() => { btn.textContent = 'copy'; btn.classList.remove('done'); }, 1800);
}));
