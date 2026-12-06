import CopyButton from '@/components/CopyButton';
import { PROJECTS } from '@/lib/content';

export default function OpenSource() {
  return (
    <section id="oss" className="band band-ink">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="kicker">Open source</p>
          <h2>Code you can read, install and run</h2>
        </div>

        <article className="feature reveal">
          <div className="feature-copy">
            <div className="feature-top">
              <span className="tag">Published on npm</span>
              {/* live badges from shields.io and GitHub, so plain <img> on purpose */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://img.shields.io/npm/v/playwright-standalone.svg?style=flat-square&color=0f5f73" alt="npm version" loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://github.com/BhushanUpwanshi/playwright-standalone/actions/workflows/ci.yml/badge.svg" alt="CI status" loading="lazy" />
            </div>
            <h3>playwright-standalone</h3>
            <p>
              Runs Playwright suites without a test runner, and records the one thing Playwright&apos;s own video can&apos;t:{' '}
              <b>a single continuous video that follows the active tab and stops at the step that failed.</b>
            </p>
            <table className="vs">
              <thead><tr><th /><th>Stock Playwright</th><th>playwright-standalone</th></tr></thead>
              <tbody>
                <tr><td>Tab switches</td><td>one video per page</td><td className="g">one stream that follows the tab</td></tr>
                <tr><td>Video length</td><td>whole test</td><td className="g">cut at the failing step</td></tr>
                <tr><td>Long waits</td><td>real time</td><td className="g">idle stretches compressed</td></tr>
                <tr><td>Page dies mid-run</td><td>test aborts</td><td className="g">recovers and continues</td></tr>
              </tbody>
            </table>
            <ul className="facts">
              <li><b>55</b> unit tests</li>
              <li><b>3</b> Node versions in CI</li>
              <li><b>0</b> peer dependencies</li>
            </ul>
            <div className="cta">
              <a className="btn primary" href="https://github.com/BhushanUpwanshi/playwright-standalone" target="_blank" rel="noopener">View on GitHub</a>
              <CopyButton text="npm i playwright-standalone" variant="command">npm i playwright-standalone</CopyButton>
            </div>
          </div>
          <div className="code">
            <div className="term-bar"><i /><i /><i /><span className="mono">checkout.ts</span></div>
            <pre className="mono"><code>
<span className="k">import</span> {'{ StandAloneClass }'} <span className="k">from</span> <span className="s">&apos;playwright-standalone&apos;</span>;{'\n\n'}
<span className="k">const</span> s = <span className="k">new</span> <span className="t">StandAloneClass</span>();{'\n\n'}
s.<span className="f">describe</span>(<span className="s">&apos;Checkout journey&apos;</span>, () =&gt; {'{'}{'\n'}
{'  '}s.<span className="f">setup</span>(<span className="k">async</span> (page) =&gt; {'{'}{'\n'}
{'    '}<span className="k">await</span> page.<span className="f">goto</span>(<span className="s">&apos;https://example.com&apos;</span>);{'\n'}
{'  '}{'}'});{'\n\n'}
{'  '}s.<span className="f">run</span>(<span className="s">&apos;TC-02 | continues into a new tab&apos;</span>, <span className="k">async</span> (page) =&gt; {'{'}{'\n'}
{'    '}<span className="k">const</span> popup = <span className="k">await</span> page.<span className="f">context</span>().<span className="f">newPage</span>();{'\n'}
{'    '}<span className="k">await</span> popup.<span className="f">goto</span>(<span className="s">&apos;https://example.com/cart&apos;</span>);{'\n'}
{'    '}<span className="k">await</span> s.<span className="f">switchToPage</span>(popup); <span className="c">{'// recording follows'}</span>{'\n'}
{'  '}{'}'});{'\n'}
{'}'});{'\n\n'}
process.<span className="f">exit</span>(<span className="k">await</span> s.<span className="f">execute</span>({'{ video: '}<span className="k">true</span>{' }'}));
            </code></pre>
          </div>
        </article>

        <div className="cards">
          {PROJECTS.map(pr => (
            <a className={`card ${pr.accent} reveal`} href={pr.href} target="_blank" rel="noopener" key={pr.name}>
              <p className="tag">{pr.tag}</p>
              <h3>{pr.name}</h3>
              <p>{pr.text}</p>
              <ul className="facts">{pr.facts.map(([n, l]) => <li key={l}><b>{n}</b> {l}</li>)}</ul>
              <p className="stack mono">{pr.stack}</p>
              <span className="go" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
