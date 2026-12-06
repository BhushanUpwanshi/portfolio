import type { CSSProperties } from 'react';
import WorkStories from '@/components/WorkStories';
import { ALSO } from '@/lib/content';

const w = (v: string) => ({ '--w': v }) as CSSProperties;
const p = (v: number) => ({ '--p': v }) as CSSProperties;

export default function Work() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="kicker">Selected work at Bajaj Finserv Health</p>
          <h2>What I built, and what changed because of it</h2>
        </div>

        <WorkStories>
          <article className="case c-terra on" id="case-1">
            <div className="case-copy">
              <h3>Selenium to Playwright, for regression and production monitoring</h3>
              <p className="problem"><b>The problem.</b> Full regression on the old Java/Selenium suite took two hours and had timing-based flaky failures, so it ran once a sprint.</p>
              <p><b>What I did.</b> Co-architected the migration to Playwright in JavaScript (Node.js) for both frameworks, and wrote the helper layer that everything else sits on:</p>
              <ul className="chips">
                <li>click that waits for its API response</li>
                <li>condition-based waits</li>
                <li>soft-assertion class</li>
                <li>feature-toggle handler</li>
                <li>file handler</li>
                <li>DB, API and messaging modules</li>
              </ul>
              <p className="result"><b>Result.</b> The timing-based flakiness went away, regression now runs every release, and other teams adopted the DB, API and messaging modules.</p>
            </div>
            <div className="viz">
              <p className="viz-title">full regression runtime</p>
              <div className="bar-row">
                <span className="bar-label">Selenium · Java</span>
                <div className="bar"><div className="fill old" style={w('100%')}><span>2h 00m</span></div></div>
              </div>
              <div className="bar-row">
                <span className="bar-label">Playwright · JavaScript</span>
                <div className="bar"><div className="fill new" style={w('33.3%')}><span>40m</span></div></div>
              </div>
              <div className="cadence">
                <div><span>before</span><b>every sprint</b></div>
                <div className="arrow" aria-hidden="true">→</div>
                <div><span>now</span><b className="hl">every release</b></div>
              </div>
            </div>
          </article>

          <article className="case c-teal" id="case-2">
            <div className="case-copy">
              <h3>A Kafka event-validation and monitoring framework</h3>
              <p className="problem"><b>The problem.</b> Business events start as rows in Oracle and pass through a database trigger and JMS before they reach Kafka. A UI or API test can&apos;t see whether the right message came out the other end.</p>
              <p><b>What I did.</b> Built the framework on my own in Jest and Node.js. A test runs SQL in Oracle, the trigger fires, and the framework consumes the message from Kafka and checks it. It is data-driven and configured per environment, and every event is saved to MongoDB so failures can be debugged later.</p>
              <p className="result"><b>Result.</b> Adding a new topic takes one config entry. I containerised the service with Docker and deployed it to AKS with Helm.</p>
            </div>
            <div className="viz">
              <p className="viz-title">how a test flows</p>
              <ol className="flow">
                <li><b>Test</b><span>runs SQL</span></li>
                <li><b>Oracle</b><span>trigger fires</span></li>
                <li><b>JMS</b><span>carries it</span></li>
                <li><b>Kafka</b><span>topic</span></li>
                <li className="hl"><b>Validator</b><span>Jest checks it</span></li>
                <li><b>MongoDB</b><span>stores event</span></li>
              </ol>
            </div>
          </article>

          <article className="case c-plum" id="case-3">
            <div className="case-copy">
              <h3>A RAG knowledge portal, from proof of concept to release</h3>
              <p className="problem"><b>The problem.</b> Knowing how a user journey works meant digging through frontend repos, backend repos, work items and workflows owned by different squads.</p>
              <p><b>What I did.</b> Built it with LangChain at two levels: each squad&apos;s own repos, work items and journeys, and an org level that connects squads so a whole journey can be answered in one place. I compared fixed-size, LLM-driven and semantic chunking, chose semantic, stored embeddings in ChromaDB, and added a confidence-score guardrail that escalates weak answers.</p>
              <p className="result"><b>How I tested it.</b> Ground-truth datasets of questions and expected answers, scored on correctness, faithfulness, answer relevancy, context precision and context recall, with every LLM call traced in Langfuse.</p>
            </div>
            <div className="viz">
              <p className="viz-title">chunking strategies compared</p>
              <ul className="compare">
                <li><span>Fixed-size</span><i>tried</i></li>
                <li><span>LLM-driven</span><i>tried</i></li>
                <li className="win"><span>Semantic</span><i>chosen ✓</i></li>
              </ul>
              <div className="gauges">
                <div className="gauge"><div className="ring" style={p(75)}><b>70–80%</b></div><span>answer accuracy on ground truth</span></div>
                <div className="gauge"><div className="ring alt" style={p(80)}><b>~80%</b></div><span>of the QA team uses it</span></div>
              </div>
            </div>
          </article>

          <article className="case c-mustard" id="case-4">
            <div className="case-copy">
              <h3>An agentic QA kit that writes test cases from work items</h3>
              <p className="problem"><b>The problem.</b> Writing test cases meant reading each work item by hand: the description, acceptance criteria, comments and linked pull requests.</p>
              <p><b>What I did.</b> Worked on the core design: agents, skills and hooks that plug into our frontend and backend automation frameworks. The kit reads an Azure DevOps work item and its linked pull requests, pulls related context from the RAG portal and the database, writes the test cases and attaches them to the work item.</p>
              <p className="result"><b>Result.</b> During testing, the suites use the kit with Claude Code to run tests, log bugs and write new automation. It moved from GPT-4o-mini to DeepSeek.</p>
            </div>
            <div className="viz">
              <p className="viz-title">inputs and outputs</p>
              <div className="kit">
                <div className="kit-col">
                  <span>description</span><span>acceptance criteria</span><span>comments</span><span>linked PRs</span><span>RAG context</span><span>DB context</span>
                </div>
                <div className="kit-core"><b>QA kit</b><small>agents · skills · hooks</small></div>
                <div className="kit-col out">
                  <span>test cases on the work item</span><span>test runs</span><span>bug reports</span><span>new automation</span>
                </div>
              </div>
            </div>
          </article>
        </WorkStories>

        <div className="also">
          <h3 className="kicker">Also on my plate</h3>
          <div className="also-grid">
            {ALSO.map(a => (
              <div className={`reveal ${a.accent}`} key={a.title}><b>{a.title}</b><p>{a.text}</p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
