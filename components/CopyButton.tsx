'use client';

import { useState } from 'react';

/** `variant="inline"` is the small "copy" pill; `variant="command"` shows the text with a copy hint. */
export default function CopyButton({ text, variant = 'inline', children }: { text: string; variant?: 'inline' | 'command'; children?: React.ReactNode }) {
  const [label, setLabel] = useState<string | null>(null);

  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setLabel('copied ✓'); }
    catch { setLabel('press Ctrl+C'); }
    setTimeout(() => setLabel(null), 1600);
  };

  if (variant === 'command') {
    return (
      <button className={`btn ghost-light mono${label ? ' done' : ''}`} type="button" onClick={copy}>
        {children} <span className="copy-hint">{label ?? 'copy'}</span>
      </button>
    );
  }
  return (
    <button className={`copy mono${label ? ' done' : ''}`} type="button" onClick={copy}>{label ?? 'copy'}</button>
  );
}
