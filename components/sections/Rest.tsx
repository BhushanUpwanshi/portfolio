import Image from 'next/image';
import Awards from '@/components/Awards';
import CopyButton from '@/components/CopyButton';
import PuneClock from '@/components/PuneClock';
import { NAV, NEXT_UP, SITE, SKILLS, TIMELINE } from '@/lib/content';

export function AwardsSection() {
  return (
    <section id="awards" className="band band-soft">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="kicker">Recognition</p>
          <h2>The work got noticed</h2>
        </div>
        <Awards />
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="kicker">Toolbox</p>
          <h2>Skills</h2>
        </div>
        <div className="skill-groups">
          {SKILLS.map(g => (
            <div className={`reveal ${g.accent}`} key={g.group}>
              <h4>{g.group}</h4>
              <p>{g.items.map(i => <span key={i}>{i}</span>)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" className="band band-soft">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="kicker">Career</p>
          <h2>From mechanical engineering to test architecture</h2>
        </div>
        <ol className="timeline">
          {TIMELINE.map(t => (
            <li className="reveal" key={t.title}><span className="when mono">{t.when}</span><b>{t.title}</b><p>{t.text}</p></li>
          ))}
          <li className="reveal next">
            <span className="when mono">next up<span className="caret" /></span>
            <b className="mono">$ git checkout -b what-comes-next</b>
            <p>Already on the bench:</p>
            <ul className="wip">
              {NEXT_UP.map(n => <li key={n}><span className="status mono">building</span> {n}</li>)}
            </ul>
            <p className="teaser">The bigger next step is a team where frameworks like these matter. <a href="#contact">Could that be yours? →</a></p>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="contact reveal">
          <div className="contact-copy">
            <p className="kicker">Contact</p>
            <h2>Hiring an SDET? Let&apos;s talk.</h2>
            <p className="contact-lead">I&apos;m looking for a team where test frameworks get built like real software. Email or call, whichever suits you.</p>
            <div className="line-row">
              <a className="email mono" href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <CopyButton text={SITE.email} />
            </div>
            <div className="line-row">
              <a className="phone mono" href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a>
              <CopyButton text={SITE.phone} />
            </div>
            <dl className="quick">
              <div><dt>Role</dt><dd>SDET · test automation</dd></div>
              <div><dt>Based in</dt><dd>Pune, India</dd></div>
              <div><dt>Open to</dt><dd>Roles across India and remote</dd></div>
            </dl>
            <div className="cta">
              <a className="btn primary" href={`mailto:${SITE.email}`}>Email me</a>
              <a className="btn ghost" href={SITE.resume} target="_blank" rel="noopener">Resume (PDF)</a>
              <a className="btn ghost" href={SITE.linkedin} target="_blank" rel="noopener">LinkedIn</a>
              <a className="btn ghost" href={SITE.github} target="_blank" rel="noopener">GitHub</a>
            </div>
          </div>
          <figure className="portrait">
            <Image src="/assets/bhushan.webp" alt="Bhushan Upwanshi" width={640} height={800} sizes="(max-width: 640px) 220px, 380px" />
            <figcaption><b>Bhushan Upwanshi</b><span>SDET · Pune, India</span></figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <span className="mark mono big" aria-hidden="true">^..^</span>
          <p className="footer-line">Thanks for stopping by.</p>
          <p className="footer-sub">SDET at Bajaj Finserv Health, building test frameworks and AI agents for QA.</p>
          <a className="btn primary" href={`mailto:${SITE.email}`}>Say hello</a>
        </div>
        <div className="footer-col">
          <h4>On this page</h4>
          {NAV.map(l => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-col">
          <h4>Elsewhere</h4>
          <a href={SITE.github} target="_blank" rel="noopener">GitHub ↗</a>
          <a href={SITE.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
          <a href={SITE.npm} target="_blank" rel="noopener">npm ↗</a>
          <a href={SITE.resume} target="_blank" rel="noopener">Resume (PDF) ↗</a>
        </div>
        <div className="footer-col">
          <h4>Get in touch</h4>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a>
          <span>Pune, India</span>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Bhushan Upwanshi</span>
        <span>It&apos;s <PuneClock /> in Pune right now</span>
        <a href="#top" className="to-top">Back to top ↑</a>
      </div>
    </footer>
  );
}
