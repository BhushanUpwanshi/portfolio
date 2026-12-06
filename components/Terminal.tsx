'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type Line = { html: string; delay: number };

// Illustration only: the figures come from the resume.
const SCRIPT: Line[] = [
  { html: '<span class="p">$</span> qa-kit generate-tests --from-work-item', delay: 550 },
  { html: '<span class="v">›</span> <span class="dim">agents · skills · hooks · model: DeepSeek</span>', delay: 300 },
  { html: '<span class="v">›</span> reading description, AC, comments, linked PRs', delay: 380 },
  { html: '<span class="v">›</span> pulling context from RAG portal + database', delay: 380 },
  { html: '<span class="ok">✓</span> test cases attached to the work item', delay: 450 },
  { html: '', delay: 120 },
  { html: '<span class="p">$</span> npm run regression', delay: 450 },
  { html: '<span class="ok">✓</span> UI 3,000+ · API 15,000+ · Kafka events verified', delay: 300 },
  { html: '<span class="b">Finished in 40m</span> <span class="dim">(was 2h on Selenium)</span>', delay: 450 },
  { html: '', delay: 120 },
  { html: '<span class="p">$</span> rag-portal eval --dataset ground-truth', delay: 450 },
  { html: '<span class="y">●</span> accuracy 70–80% · faithfulness · context recall', delay: 300 },
  { html: '<span class="ok">✓</span> used by ~80% of the QA team', delay: 300 },
];

export default function Terminal() {
  const [shown, setShown] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const play = useCallback(() => {
    clearTimeout(timer.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setShown(SCRIPT.length); return; }
    setShown(0);
    let i = 0;
    const next = () => {
      i += 1;
      setShown(i);
      if (i < SCRIPT.length) timer.current = setTimeout(next, SCRIPT[i - 1].delay);
    };
    timer.current = setTimeout(next, 350);
  }, []);

  useEffect(() => { play(); return () => clearTimeout(timer.current); }, [play]);

  const html = SCRIPT.slice(0, shown).map(l => l.html + '\n').join('') + '<span class="caret"></span>';

  return (
    <div className="terminal" aria-label="Animated terminal: the agentic QA kit writing test cases, a regression run, and a RAG evaluation">
      <div className="term-bar">
        <i /><i /><i />
        <span className="mono">bhushan@bfhl: ~/qa</span>
        <button className="replay mono" type="button" onClick={play}>replay</button>
      </div>
      {/* static markup from SCRIPT above, never user input */}
      <pre className="term-body mono" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
