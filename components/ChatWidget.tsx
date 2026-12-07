'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { SITE } from '@/lib/content';

type Msg = { role: 'user' | 'model'; text: string; error?: boolean };

const SUGGESTIONS = [
  'What AI work has Bhushan done?',
  'How did the Playwright migration go?',
  'What is playwright-standalone?',
  'How do I contact Bhushan?',
];

// Turns emails and links in a reply into anchors. The reply is rendered as text,
// never as HTML, so nothing the model writes can inject markup.
const LINK = /([\w.+-]+@[\w-]+\.[\w.]+|https?:\/\/[^\s)]+|(?:github\.com|linkedin\.com|npmjs\.com)\/[^\s),]+)/g;
function Linkified({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const v = m[0].replace(/[.,]$/, '');
    const i = m.index ?? 0;
    parts.push(text.slice(last, i));
    const isMail = v.includes('@') && !v.startsWith('http');
    const href = isMail ? `mailto:${v}` : v.startsWith('http') ? v : `https://${v}`;
    parts.push(<a key={i} href={href} {...(isMail ? {} : { target: '_blank', rel: 'noopener' })}>{v}</a>);
    last = i + v.length;
  }
  parts.push(text.slice(last));
  return <>{parts.map((p, i) => <Fragment key={i}>{p}</Fragment>)}</>;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState('');
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const fab = useRef<HTMLButtonElement>(null);
  // Anonymous per-page-load id so one visit's questions group together in tracing
  const session = useRef('');

  useEffect(() => { if (open) field.current?.focus(); }, [open]);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [msgs, busy]);

  const close = () => { setOpen(false); requestAnimationFrame(() => fab.current?.focus()); };

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text || busy) return;
    const history = msgs.filter(m => !m.error).slice(-8).map(({ role, text }) => ({ role, text }));
    setMsgs(m => [...m, { role: 'user', text }]);
    setInput('');
    setBusy(true);
    let reply: Msg;
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history, sessionId: (session.current ||= crypto.randomUUID()) }),
      });
      const data = await r.json().catch(() => ({}));
      reply = r.ok && data.reply
        ? { role: 'model', text: data.reply }
        : { role: 'model', error: true, text: `${data.error || 'Something went wrong.'} You can also email ${SITE.email}.` };
    } catch {
      reply = { role: 'model', error: true, text: `I couldn't reach the assistant. Please email ${SITE.email}.` };
    }
    setMsgs(m => [...m, reply]);
    setBusy(false);
    field.current?.focus();
  };

  return (
    <>
      <button className="chat-fab" ref={fab} type="button" aria-expanded={open} aria-controls="chat-panel" onClick={() => setOpen(true)}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" d="M4 5h16v11H9l-5 4z" /></svg>
        <span>Ask about Bhushan</span>
      </button>
      <section
        className="chat-panel" id="chat-panel" role="dialog" aria-label="Ask about Bhushan" hidden={!open}
        onKeyDown={e => { if (e.key === 'Escape') close(); }}
      >
        <header className="chat-head">
          <div>
            <b>Ask about Bhushan</b>
            <small>An AI assistant that knows my work can give you a briefing about me. For more information, email me at {SITE.email}.</small>
          </div>
          <button className="chat-x" type="button" aria-label="Close chat" onClick={close}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </header>
        <div className="chat-log" ref={log} aria-live="polite">
          <p className="msg bot">Hi. Ask me about Bhushan&apos;s work, projects or skills.</p>
          {msgs.length === 0 && (
            <div className="chat-suggest">
              {SUGGESTIONS.map(s => <button key={s} type="button" onClick={() => send(s)}>{s}</button>)}
            </div>
          )}
          {msgs.map((m, i) => (
            <p key={i} className={`msg ${m.role === 'user' ? 'user' : 'bot'}${m.error ? ' err' : ''}`}>
              {m.role === 'user' ? m.text : <Linkified text={m.text} />}
            </p>
          ))}
          {busy && <p className="msg bot typing">Thinking…</p>}
        </div>
        <form className="chat-form" onSubmit={e => { e.preventDefault(); send(input); }}>
          <input
            ref={field} type="text" maxLength={500} autoComplete="off" placeholder="Type a question"
            aria-label="Your question" required value={input} onChange={e => setInput(e.target.value)}
          />
          <button type="submit" aria-label="Send" disabled={busy}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 20l18-8L3 4v6l12 2-12 2z" /></svg>
          </button>
        </form>
      </section>
    </>
  );
}
