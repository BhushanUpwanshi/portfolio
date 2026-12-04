(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- theme toggle ---------- */
  const root = document.documentElement;
  const themeBtn = $('#theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ---------- mobile menu ---------- */
  const nav = $('#main-nav'), menuBtn = $('#menu-toggle');
  const closeMenu = () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('a', nav).forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', e => { if (!nav.contains(e.target) && !menuBtn.contains(e.target)) closeMenu(); });
  }

  /* ---------- header shadow + reading progress ---------- */
  const header = $('#header'), bar = $('#progress');
  const onScroll = () => {
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('scrolled', y > 8);
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- terminal ---------- */
  const term = $('#term');
  const script = [
    ['<span class="p">$</span> qa-kit generate-tests --from-work-item', 550],
    ['<span class="v">›</span> <span class="dim">agents · skills · hooks · model: DeepSeek</span>', 300],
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
  let termRun = 0;
  const play = () => {
    if (!term) return;
    const run = ++termRun;
    if (reduce) { term.innerHTML = script.map(l => l[0]).join('\n') + '\n<span class="caret"></span>'; return; }
    let i = 0, html = '';
    term.innerHTML = '<span class="caret"></span>';
    const next = () => {
      if (run !== termRun) return;
      if (i >= script.length) { term.innerHTML = html + '<span class="caret"></span>'; return; }
      html += script[i][0] + '\n';
      term.innerHTML = html + '<span class="caret"></span>';
      setTimeout(next, script[i++][1]);
    };
    setTimeout(next, 350);
  };
  play();
  const replay = $('#replay'); if (replay) replay.addEventListener('click', play);

  /* ---------- work: scroll-linked stories ---------- */
  const tabs = $$('.work-tabs button');
  const panels = tabs.map(t => document.getElementById(t.dataset.target));
  const tabRow = $('.work-tabs');
  const played = new WeakSet();
  const animatePanel = p => {
    if (!p || played.has(p)) return;
    played.add(p);
    requestAnimationFrame(() => requestAnimationFrame(() => $$('.fill, .ring', p).forEach(el => el.classList.add('anim'))));
  };
  const setActive = idx => {
    tabs.forEach((t, i) => {
      const on = i === idx;
      t.classList.toggle('on', on);
      if (on) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
      panels[i].classList.toggle('on', on);
    });
    animatePanel(panels[idx]);
    // on phones the tab row scrolls sideways: keep the active one in view
    if (tabRow.scrollWidth > tabRow.clientWidth) {
      const t = tabs[idx];
      tabRow.scrollTo({ left: t.offsetLeft - (tabRow.clientWidth - t.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  // whichever story crosses the middle band of the screen is the active one
  const storySpy = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) setActive(panels.indexOf(e.target));
  }), { rootMargin: '-40% 0px -55% 0px' });
  panels.forEach(p => storySpy.observe(p));
  tabs.forEach((t, i) => t.addEventListener('click', () => {
    const headerH = $('#header').offsetHeight;
    const rowH = getComputedStyle(tabRow).position === 'sticky' && innerWidth <= 960 ? tabRow.offsetHeight : 0;
    const y = panels[i].getBoundingClientRect().top + scrollY - headerH - rowH - 20;
    scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- counters + reveal ---------- */
  const fmt = (n, sep) => sep ? n.toLocaleString('en-US') : String(n);
  const runCount = el => {
    const to = +el.dataset.to, sep = !!el.dataset.sep;
    if (reduce) { el.textContent = fmt(to, sep); return; }
    const t0 = performance.now(), dur = 1300;
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 3))), sep);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('.count', e.target).forEach(runCount);
    io.unobserve(e.target);
  }), { threshold: 0.15 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- active nav link ---------- */
  const links = $$('.main-nav a[href^="#"]');
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* ---------- certificate lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lb-img');
  if (lb && lb.showModal) {
    $$('.cert').forEach(btn => btn.addEventListener('click', () => {
      lbImg.src = btn.dataset.src; lbImg.alt = btn.dataset.alt; lb.showModal();
    }));
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  }

  /* ---------- copy buttons ---------- */
  $$('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    const label = btn.classList.contains('copy') ? btn : (btn.querySelector('.copy-hint') || btn);
    const old = label.textContent;
    try { await navigator.clipboard.writeText(btn.dataset.copy); label.textContent = 'copied ✓'; btn.classList.add('done'); }
    catch (e) { label.textContent = 'press Ctrl+C'; }
    setTimeout(() => { label.textContent = old; btn.classList.remove('done'); }, 1600);
  }));

  /* ---------- footer: year + Pune clock ---------- */
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
  const clock = $('#clock');
  const tickClock = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).format(new Date());
  };
  tickClock(); setInterval(tickClock, 30000);

  /* ---------- chat assistant ---------- */
  const fab = $('#chat-fab'), panel = $('#chat-panel');
  if (fab && panel) {
    const log = $('#chat-log'), form = $('#chat-form'), input = $('#chat-input');
    const sendBtn = $('button[type="submit"]', form), suggest = $('#chat-suggest');
    const history = [];
    let busy = false;

    const openChat = () => { panel.hidden = false; fab.setAttribute('aria-expanded', 'true'); input.focus(); };
    const closeChat = () => { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); fab.focus(); };
    fab.addEventListener('click', openChat);
    $('#chat-close').addEventListener('click', closeChat);
    panel.addEventListener('keydown', e => { if (e.key === 'Escape') closeChat(); });

    // text only, with emails and links made clickable (no innerHTML from the model)
    const addMsg = (text, cls) => {
      const p = document.createElement('p');
      p.className = 'msg ' + cls;
      const re = /([\w.+-]+@[\w-]+\.[\w.]+|https?:\/\/[^\s)]+|(?:github\.com|linkedin\.com|npmjs\.com)\/[^\s),]+)/g;
      let last = 0, m;
      while ((m = re.exec(text))) {
        p.append(text.slice(last, m.index));
        const a = document.createElement('a');
        const v = m[0].replace(/[.,]$/, '');
        a.textContent = v;
        a.href = v.includes('@') && !v.startsWith('http') ? 'mailto:' + v : (v.startsWith('http') ? v : 'https://' + v);
        if (!a.href.startsWith('mailto:')) { a.target = '_blank'; a.rel = 'noopener'; }
        p.append(a);
        last = m.index + v.length;
      }
      p.append(text.slice(last));
      log.append(p);
      log.scrollTop = log.scrollHeight;
      return p;
    };

    const send = async text => {
      text = text.trim();
      if (!text || busy) return;
      busy = true; sendBtn.disabled = true;
      if (suggest) suggest.remove();
      addMsg(text, 'user');
      input.value = '';
      const typing = addMsg('Thinking…', 'bot typing');
      try {
        const r = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, history: history.slice(-8) }),
        });
        const data = await r.json().catch(() => ({}));
        typing.remove();
        if (r.ok && data.reply) {
          addMsg(data.reply, 'bot');
          history.push({ role: 'user', text }, { role: 'model', text: data.reply });
        } else if (r.status === 404 || r.status === 405 || r.status === 501) {
          addMsg("The assistant only runs on the live site. Meanwhile, you can email shanupb9@gmail.com.", 'bot err');
        } else {
          addMsg((data.error || 'Something went wrong.') + ' You can also email shanupb9@gmail.com.', 'bot err');
        }
      } catch (e) {
        typing.remove();
        addMsg(location.protocol === 'file:'
          ? 'The assistant only runs on the live site. Meanwhile, you can email shanupb9@gmail.com.'
          : "I couldn't reach the assistant. Please email shanupb9@gmail.com.", 'bot err');
      }
      busy = false; sendBtn.disabled = false; input.focus();
    };

    form.addEventListener('submit', e => { e.preventDefault(); send(input.value); });
    if (suggest) $$('button', suggest).forEach(b => b.addEventListener('click', () => send(b.textContent)));
  }

  console.log('%c^..^  hi there, fellow inspector of consoles.\n      Email me: shanupb9@gmail.com', 'color:#0f5f73;font:14px monospace');
})();
