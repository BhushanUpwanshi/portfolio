'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { AWARDS } from '@/lib/content';

export default function Awards() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<{ src: string; alt: string } | null>(null);

  const open = (src: string, alt: string) => {
    setView({ src, alt });
    dialog.current?.showModal();
  };

  return (
    <>
      <div className="awards">
        {AWARDS.map(a => (
          <article className="award reveal" key={a.title}>
            <button className="cert" type="button" aria-label={`View ${a.title} certificate`} onClick={() => open(a.img, a.alt)}>
              <Image src={a.img} alt={`${a.title} certificate`} width={1051} height={751} sizes="(max-width: 640px) 100vw, 50vw" />
              <span className="zoom">View certificate</span>
            </button>
            <div className="award-body">
              <div className="award-top"><b>{a.title}</b><span className="date mono">{a.date}</span></div>
              <span className="org">Bajaj Finserv Health</span>
              {a.reason && <p>{a.reason}</p>}
              {a.quote && <><blockquote>{a.quote}</blockquote><p className="cite">from the certificate</p></>}
            </div>
          </article>
        ))}
      </div>
      <dialog className="lightbox" ref={dialog} onClick={e => { if (e.target === dialog.current) dialog.current?.close(); }}>
        <form method="dialog"><button className="lb-close" aria-label="Close">×</button></form>
        {view && <Image src={view.src} alt={view.alt} width={1051} height={751} sizes="94vw" />}
      </dialog>
    </>
  );
}
