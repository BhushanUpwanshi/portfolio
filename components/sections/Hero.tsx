import Terminal from '@/components/Terminal';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { SITE } from '@/lib/content';

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="pill"><span className="dot" /> Open to SDET roles across India and remote</p>
          <h1>I build test frameworks and <span className="accent">AI agents</span> for QA.</h1>
          <p className="lead">
            I&apos;m Bhushan, an SDET at <strong>Bajaj Finserv Health</strong>. I co-architected our move to Playwright and built our Kafka
            event-validation framework. I also work on AI for QA: an <strong>agentic kit</strong> that turns Azure DevOps work items into test
            cases, and a <strong>RAG portal</strong> that about 80% of our QA team uses.
          </p>
          <div className="cta">
            <a className="btn primary" href="#work">See the work</a>
            <a className="btn ghost" href={SITE.resume} target="_blank" rel="noopener">Resume (PDF)</a>
            <a className="icon-btn lg" href={SITE.github} target="_blank" rel="noopener" aria-label="GitHub"><GitHubIcon /></a>
            <a className="icon-btn lg" href={SITE.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedInIcon /></a>
          </div>
          <ul className="highlights">
            <li>Agentic QA kit with Claude Code</li>
            <li>RAG portal, ~80% team adoption</li>
            <li>67% faster regression</li>
            <li>2 engineering awards</li>
          </ul>
        </div>
        <div className="hero-side">
          <Terminal />
          <p className="caption">Illustration of a working day: the agentic kit, a regression run and a RAG evaluation. Figures are from my resume.</p>
        </div>
      </div>
    </section>
  );
}
