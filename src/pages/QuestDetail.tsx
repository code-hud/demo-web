import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import styles from './QuestDetail.module.css';

function CopyBlock({ text, children, accent }: { text: string; children: React.ReactNode; accent?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }, [text]);

  return (
    <div className={styles.codeWrap}>
      <div className={styles.code} style={accent ? { borderColor: 'rgba(15,232,211,.3)' } : undefined}>
        {children}
      </div>
      <button className={`${styles.copyBtn} ${copied ? styles.copied : ''}`} onClick={copy}>
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

// TODO: swap to https://mcp.hud.so/demo for production
const MCP_URL = 'http://localhost:8787/sse';

const AGENTS: { id: string; label: string; cmd: string; display: string }[] = [
  {
    id: 'claude',
    label: 'Claude Code',
    cmd: `claude mcp add hud --transport sse ${MCP_URL}`,
    display: `claude mcp add hud --transport sse ${MCP_URL}`,
  },
  {
    id: 'cursor',
    label: 'Cursor',
    cmd: `{\n  "mcpServers": {\n    "hud": { "url": "${MCP_URL}" }\n  }\n}`,
    display: `.cursor/mcp.json → "hud": { "url": "${MCP_URL}" }`,
  },
  {
    id: 'copilot',
    label: 'GitHub Copilot',
    cmd: `{\n  "servers": {\n    "hud": { "type": "sse", "url": "${MCP_URL}" }\n  }\n}`,
    display: `.vscode/mcp.json → "hud": { "type": "sse", "url": "${MCP_URL}" }`,
  },
  {
    id: 'pi',
    label: 'Pi',
    cmd: `pi mcp add --sse ${MCP_URL} --name hud`,
    display: `pi mcp add --sse ${MCP_URL} --name hud`,
  },
  {
    id: 'other',
    label: 'Other',
    cmd: MCP_URL,
    display: `SSE endpoint: ${MCP_URL}`,
  },
];

function AgentMcpButtons() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>('claude');

  function copy(id: string, cmd: string) {
    navigator.clipboard.writeText(cmd).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    });
  }

  return (
    <div className={styles.agentList}>
      {AGENTS.map((a) => (
        <div
          key={a.id}
          className={`${styles.agentRow} ${expandedId === a.id ? styles.agentRowActive : ''}`}
        >
          <button
            className={styles.agentLabel}
            onClick={() => setExpandedId(expandedId === a.id ? null : a.id)}
          >
            <span className={styles.agentName}>{a.label}</span>
            <span className={styles.agentChevron}>{expandedId === a.id ? '▾' : '▸'}</span>
          </button>
          {expandedId === a.id && (
            <div className={styles.agentCmd}>
              <code>{a.display}</code>
              <button
                className={`${styles.copyBtn} ${copiedId === a.id ? styles.copied : ''}`}
                onClick={() => copy(a.id, a.cmd)}
              >
                {copiedId === a.id ? 'Copied' : 'Copy'}
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const STEPS = [
  { title: 'Brief', sub: 'What broke' },
  { title: 'Forensic', sub: 'The captured input' },
  { title: 'Connect agent', sub: 'Add the MCP' },
  { title: 'Agent fix', sub: 'Investigate & patch' },
  { title: 'Resolved', sub: 'Ship & level up' },
];

const NEXT_LABELS = [
  'Start investigation →',
  'Connect my agent →',
  "I've connected it →",
  'Apply fix & continue →',
  'Pick another quest →',
];

export function QuestDetail() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  function goTo(i: number) {
    setStep(Math.max(0, Math.min(STEPS.length - 1, i)));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <TopBar crumb='On-Call Quests / <b>The Checkout Meltdown</b>' />

        {/* Quest header */}
        <div className={styles.qhead}>
          <div className={styles.sev} />
          <div>
            <div className={styles.badges}>
              <span className={`${styles.b} ${styles.bCrit}`}>Critical</span>
              <span className={`${styles.b} ${styles.bNode}`}>
                <span className={styles.sd} />
                Node.js
              </span>
              <span className={styles.b}>Flow degradation · post-deploy</span>
              <span className={styles.b}>+200 XP</span>
            </div>
            <h1 className={styles.heading}>The Checkout Meltdown</h1>
            <p className={styles.sub}>
              P95 on <code>POST /checkout</code> jumped <b>8×</b> right after the 14:02 deploy.
              Customers are stranded at payment. Trace it to the one call that regressed — then
              ship the fix.
            </p>
          </div>
        </div>

        {/* Stepper */}
        <nav className={styles.stepper}>
          {STEPS.map((s, i) => (
            <button
              key={i}
              className={`${styles.step} ${i === step ? styles.current : ''} ${i < step ? styles.done : ''}`}
              onClick={() => goTo(i)}
            >
              <span className={styles.num}>{i + 1}</span>
              <span>
                <span className={styles.t}>{s.title}</span>
                <span className={styles.d}>{s.sub}</span>
              </span>
            </button>
          ))}
        </nav>

        {/* STEP 1: Brief */}
        {step === 0 && (
          <section className={styles.panel}>
            <div className={styles.card}>
              <p className={styles.label}>Issue · detected 14:06 · 4 min after deploy</p>
              <div className={styles.grid2}>
                <div>
                  <h3>Endpoint latency regressed after release v2.31</h3>
                  <p className={styles.k}>
                    Hud flagged <span className={styles.mono}>POST /checkout</span> as a post-deploy
                    flow degradation. Throughput is steady; the latency distribution went bimodal.
                  </p>
                  <div className={styles.metrics}>
                    <div className={styles.metric}>
                      <div className={styles.n}>33ms</div>
                      <div className={styles.metricLabel}>P95 before (v2.30)</div>
                    </div>
                    <div className={styles.metric}>
                      <div className={`${styles.n} ${styles.bad}`}>273ms</div>
                      <div className={styles.metricLabel}>P95 after (v2.31)</div>
                    </div>
                    <div className={styles.metric}>
                      <div className={`${styles.n} ${styles.bad}`}>8.3×</div>
                      <div className={styles.metricLabel}>regression</div>
                    </div>
                  </div>
                </div>
                <div>
                  <LatencyChart />
                  <div className={styles.chartCap}>
                    <span>13:30</span>
                    <span style={{ color: 'var(--crit)' }}>↑ 14:02 deploy v2.31</span>
                    <span>14:30</span>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.card}>
              <p className={styles.label}>Your mission</p>
              <p className={styles.k}>
                Read the forensic to find which requests are slow and why, then hand the issue to
                your own coding agent to land the fix. Three steps, ~6 minutes.
              </p>
            </div>
          </section>
        )}

        {/* STEP 2: Forensic */}
        {step === 1 && (
          <section className={styles.panel}>
            <div className={styles.card}>
              <p className={styles.label}>Forensic · slowest invocation of POST /checkout</p>
              <div className={styles.metrics} style={{ marginBottom: 16 }}>
                <div className={styles.metric}>
                  <div className={`${styles.n} ${styles.bad}`}>312ms</div>
                  <div className={styles.metricLabel}>total duration</div>
                </div>
                <div className={styles.metric}>
                  <div className={styles.n}>289ms</div>
                  <div className={styles.metricLabel}>in applyPricing()</div>
                </div>
                <div className={styles.metric}>
                  <div className={styles.n}>38</div>
                  <div className={styles.metricLabel}>repriceLegacyLineItem calls</div>
                </div>
              </div>
              <p className={styles.k} style={{ marginBottom: 8 }}>
                Hud captured the <b>actual argument</b> passed to{' '}
                <span className={styles.mono}>applyPricing(cart)</span> on this invocation:
              </p>
              <div className={styles.code}>
                <span className={styles.key}>cart</span>
                {' = {\n'}
                {'  '}<span className={styles.key}>"cartId"</span>: <span className={styles.str}>"cart_3f_a91x7q"</span>,{'\n'}
                {'  '}<span className={styles.key}>"userId"</span>: <span className={styles.str}>"user_4821"</span>,{'\n'}
                {'  '}<span className={styles.key}>"region"</span>: <span className={styles.str}>"us-east"</span>,{'\n'}
                {'  '}<span className={styles.key}>"coupon"</span>: <span className={styles.hl}>"VIP2019"</span>,{'        '}
                <span className={styles.cmt}>// legacy promo</span>{'\n'}
                {'  '}<span className={styles.key}>"items"</span>: [ <span className={styles.hl}>38 line items</span> ]{'   '}
                <span className={styles.cmt}>// → 38 per-item pricing passes</span>{'\n'}
                {'}'}
              </div>
            </div>

            <div className={styles.card}>
              <p className={styles.label}>Why this needs Hud, not spans</p>
              <div className={styles.vs}>
                <div className={styles.col}>
                  <h4>
                    <span className={styles.dot} style={{ background: 'var(--muted)' }} />
                    What OTel traces show
                  </h4>
                  <div className={styles.spanTree}>
                    <div className={styles.row}>
                      <span>POST /checkout</span>
                      <span style={{ color: 'var(--crit)' }}>312ms</span>
                    </div>
                    <div className={styles.none}>
                      — 0 child spans —<br />
                      pricing is in-process app code; nothing http/db/grpc on the slow path
                    </div>
                  </div>
                  <p className={styles.insight}>
                    A slow endpoint with nothing underneath it. You can see <b>that</b> it's slow,
                    not <b>why</b> — or which requests.
                  </p>
                </div>
                <div className={`${styles.col} ${styles.colHud}`}>
                  <h4>
                    <span className={styles.dot} style={{ background: 'var(--acc)' }} />
                    What Hud captured
                  </h4>
                  <div className={styles.spanTree}>
                    <div className={styles.row}>
                      <span>applyPricing(cart)</span>
                      <span style={{ color: 'var(--acc)' }}>289ms</span>
                    </div>
                    <div className={styles.row}>
                      <span>↳ repriceLegacyLineItem × 38</span>
                      <span className={styles.mono} style={{ color: 'var(--muted)' }}>
                        7.6ms ea
                      </span>
                    </div>
                    <div className={styles.row} style={{ border: 'none' }}>
                      <span>
                        arg <span className={styles.mono}>cart.coupon</span>
                      </span>
                      <span style={{ color: '#ffb4bc' }}>"VIP2019"</span>
                    </div>
                  </div>
                  <p className={styles.insight}>
                    The captured input <b>is the diagnosis</b>: legacy coupon → per-item loop.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.card}>
              <p className={styles.label}>The pattern across all slow checkouts</p>
              <table className={styles.forensicTable}>
                <thead>
                  <tr>
                    <th>invocation</th>
                    <th>coupon</th>
                    <th>items</th>
                    <th>duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>cart_3f_a91x7q</td>
                    <td><span className={styles.pill}>VIP2019</span></td>
                    <td>38</td>
                    <td>312ms</td>
                  </tr>
                  <tr>
                    <td>cart_2e_77k0wd</td>
                    <td><span className={styles.pill}>SUMMER20</span></td>
                    <td>34</td>
                    <td>284ms</td>
                  </tr>
                  <tr>
                    <td>cart_9a_c1m4ze</td>
                    <td><span className={styles.pill}>VIP2019</span></td>
                    <td>40</td>
                    <td>331ms</td>
                  </tr>
                  <tr>
                    <td>cart_5b_0pq2rl</td>
                    <td><span style={{ color: 'var(--success)' }}>(none)</span></td>
                    <td>3</td>
                    <td>31ms</td>
                  </tr>
                </tbody>
              </table>
              <p className={styles.insight} style={{ marginTop: 12 }}>
                <b>50 / 50</b> of the slowest checkouts carry a <b>legacy coupon</b>. Coupon-free
                carts are untouched. The input explains everything.
              </p>
            </div>
          </section>
        )}

        {/* STEP 3: Connect Agent (MCP) */}
        {step === 2 && (
          <section className={styles.panel}>
            <div className={styles.card}>
              <p className={styles.label}>Two things your agent needs</p>
              <h3>The code + the forensics</h3>
              <p className={styles.k} style={{ marginBottom: 20 }}>
                Your agent needs to <b>read the code</b> to understand the bug and write a fix, and
                it needs <b>Hud's MCP</b> to see the runtime forensics that pinpoint the root cause.
                Two commands, both copy-paste.
              </p>

              <div className={styles.setupSteps}>
                <div className={styles.setupStep}>
                  <span className={styles.setupNum}>1</span>
                  <div>
                    <h4 className={styles.setupTitle}>Clone the service</h4>
                    <p className={styles.setupDesc}>Get the demo checkout service locally:</p>
                  </div>
                </div>
              </div>
              <CopyBlock text="git clone https://github.com/code-hud/demo-checkout.git && cd demo-checkout">
                {'$ git clone https://github.com/code-hud/demo-checkout.git && cd demo-checkout'}
              </CopyBlock>

              <div className={styles.setupSteps} style={{ marginTop: 20 }}>
                <div className={styles.setupStep}>
                  <span className={styles.setupNum}>2</span>
                  <div>
                    <h4 className={styles.setupTitle}>Add the Hud MCP</h4>
                    <p className={styles.setupDesc}>
                      Click your agent — copies the install command. Paste in your terminal and you're done.
                    </p>
                  </div>
                </div>
              </div>

              <AgentMcpButtons />

              <p className={styles.k} style={{ marginTop: 14 }}>
                This gives the agent four tools:
              </p>
              <div className={styles.toollist}>
                <span className={styles.tool}>hud-get-schema</span>
                <span className={styles.toolDesc}>DB schema and query syntax</span>
                <span className={styles.tool}>hud-query</span>
                <span className={styles.toolDesc}>SQL over endpoint + function metrics</span>
                <span className={styles.tool}>hud-get-forensics</span>
                <span className={styles.toolDesc}>Captured args from slow/failing requests</span>
                <span className={styles.tool}>hud-get-skill</span>
                <span className={styles.toolDesc}>Guided investigation playbooks</span>
              </div>
            </div>

            <div className={styles.card}>
              <p className={styles.label}>Ready-to-go prompt</p>
              <p className={styles.k} style={{ marginBottom: 10 }}>
                Open your agent in the <span className={styles.mono}>demo-checkout</span> directory
                and paste this:
              </p>
              <CopyBlock accent text="Investigate the top issue in Hud for the checkout-meltdown-demo service. Use hud-get-schema first, then hud-query to find the regression, then hud-get-forensics to get the captured inputs. Read the local source code to understand the bug, and propose a fix with a diff.">
                <span className={styles.hl}>Investigate the top issue in Hud for the checkout-meltdown-demo{'\n'}service. Use hud-get-schema first, then hud-query to find the{'\n'}regression, then hud-get-forensics to get the captured inputs.{'\n'}Read the local source code to understand the bug, and propose{'\n'}a fix with a diff.</span>
              </CopyBlock>
              <p className={styles.setupDesc} style={{ marginTop: 10 }}>
                That's it. The agent has the code open locally and Hud's runtime data via MCP —
                everything it needs to diagnose and fix the issue.
              </p>
            </div>
          </section>
        )}

        {/* STEP 4: Agent Fix */}
        {step === 3 && (
          <section className={styles.panel}>
            <div className={styles.card}>
              <p className={styles.label}>In your editor · running on your machine</p>
              <div className={styles.chat}>
                <div className={`${styles.msg} ${styles.user}`}>
                  Investigate the top issue in Hud and propose a fix.
                </div>

                <div className={`${styles.msg} ${styles.agent}`}>
                  <div className={styles.who}>
                    <span className={styles.agentMark} />
                    agent
                  </div>
                  <div className={styles.body}>
                    <p>Pulling the issue and its forensic from Hud.</p>
                    <div className={styles.toolcall}>
                      <span>→ hud-get-forensics({'{ issue: "checkout-p95-regression" }'})</span>
                      <span className={styles.r}>312ms · cart captured</span>
                    </div>
                    <p>
                      The slowest <span className={styles.mono}>POST /checkout</span> spent{' '}
                      <b>289ms in applyPricing()</b>, calling{' '}
                      <span className={styles.mono}>repriceLegacyLineItem</span> <b>38×</b> — once
                      per line item. The captured argument shows{' '}
                      <span className={styles.mono}>cart.coupon = "VIP2019"</span> (a legacy promo).
                    </p>
                    <div className={styles.toolcall}>
                      <span>→ hud-query("slow checkouts by coupon, last 1h")</span>
                      <span className={styles.r}>50/50 legacy</span>
                    </div>
                    <p>
                      Every slow checkout carries a legacy coupon. Coupon-free carts are unaffected.
                      Reading the code path.
                    </p>
                    <div className={styles.toolcall}>
                      <span>→ read pricing.js</span>
                      <span className={styles.r}>applyPricing()</span>
                    </div>
                    <p>
                      Found it. The v2.31 deploy routes legacy coupons through a per-item loop; the
                      single-pass path (<span className={styles.mono}>priceInOnePass</span>) already
                      prices coupons correctly. The loop is redundant <b>and</b> O(items). Proposed
                      patch:
                    </p>
                    <div className={styles.diffBlock}>
                      <span className={styles.ctx}>{'  async function applyPricing(cart) {'}</span>
                      <span className={styles.ctx}>{'    const { version } = getDeploy();'}</span>
                      <span className={styles.ctx}>{'    const coupon = cart.coupon ? COUPONS[cart.coupon] : null;'}</span>
                      <span className={styles.del}>{"-   if (version === 'v2.31' && coupon && coupon.type === 'legacy') {"}</span>
                      <span className={styles.del}>{'-     const priced = [];'}</span>
                      <span className={styles.del}>{'-     for (const item of cart.items) {'}</span>
                      <span className={styles.del}>{'-       priced.push(await repriceLegacyLineItem(item, coupon));'}</span>
                      <span className={styles.del}>{'-     }'}</span>
                      <span className={styles.del}>{'-     return priced;'}</span>
                      <span className={styles.del}>{'-   }'}</span>
                      <span className={styles.add}>{'+   // legacy coupons price correctly in one pass — no per-item loop'}</span>
                      <span className={styles.ctx}>{'    return priceInOnePass(cart);'}</span>
                      <span className={styles.ctx}>{'  }'}</span>
                    </div>
                    <p>
                      This restores P95 to ~33ms while keeping discounts identical. Want me to apply
                      it and open a PR?
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* STEP 5: Resolved */}
        {step === 4 && (
          <section className={styles.panel}>
            <div className={styles.card}>
              <div className={styles.resolved}>
                <div className={styles.ring}>✓</div>
                <h3 style={{ fontSize: 21 }}>Issue resolved</h3>
                <p className={styles.k} style={{ maxWidth: '46ch', margin: '6px auto 0' }}>
                  Patch applied. P95 on <span className={styles.mono}>POST /checkout</span> is back
                  to <b style={{ color: 'var(--success)' }}>32ms</b>. You traced a post-deploy
                  regression to a captured input and shipped the fix.
                </p>
                <div className={styles.metrics} style={{ justifyContent: 'center', margin: '20px 0 4px' }}>
                  <div className={styles.metric}>
                    <div className={styles.n}>273ms</div>
                    <div className={styles.metricLabel}>P95 before fix</div>
                  </div>
                  <div className={styles.metric}>
                    <div className={`${styles.n} ${styles.good}`}>32ms</div>
                    <div className={styles.metricLabel}>P95 after fix</div>
                  </div>
                </div>
                <div className={styles.levelup}>
                  ▲ Level up — L1 Junior Engineer →{' '}
                  <b style={{ color: 'var(--acc)' }}>L2 Engineer</b>
                </div>
                <div className={styles.xpbar}>
                  <div className={styles.chartCap}>
                    <span>+200 XP</span>
                    <span>200 / 200</span>
                  </div>
                  <div className={styles.xptrack}>
                    <div className={styles.xpfill} />
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.card} style={{ textAlign: 'center' }}>
              <h3>That was a rehearsal. Now do it on your code.</h3>
              <p className={styles.k} style={{ maxWidth: '54ch', margin: '6px auto 14px' }}>
                The same agent + MCP that solved this quest works against your own services — install
                takes about a minute.
              </p>
              <button className={styles.btnSpecial}>Connect my service →</button>
            </div>
          </section>
        )}

        {/* Navigation */}
        <nav className={styles.nav}>
          <button className={styles.btn} disabled={step === 0} onClick={() => goTo(step - 1)}>
            ← Back
          </button>
          <span className={styles.navSpacer} />
          <span className={styles.progress}>
            Step {step + 1} of {STEPS.length}
          </span>
          <button
            className={`${styles.btn} ${styles.primary}`}
            onClick={() => {
              if (step < STEPS.length - 1) goTo(step + 1);
              else navigate('/');
            }}
          >
            {NEXT_LABELS[step]}
          </button>
        </nav>
      </div>
    </div>
  );
}

/** SVG latency chart component */
function LatencyChart() {
  const W = 480;
  const H = 150;
  const n = 64;
  const max = 320;

  // Deterministic PRNG for chart data
  let seed = 7;
  function rnd() {
    seed = (seed * 1664525 + 1013904223) & 0xffffffff;
    return (seed >>> 0) / 4294967296;
  }

  const pts: number[] = [];
  for (let i = 0; i < n; i++) {
    const deployed = i > n * 0.5;
    const base = deployed ? 230 : 33;
    const noise = deployed ? rnd() * 70 : rnd() * 6;
    pts.push(base + noise);
  }

  const x = (i: number) => (i / (n - 1)) * W;
  const y = (v: number) => H - 6 - (v / max) * (H - 16);

  let linePath = '';
  let areaPath = `M0 ${H}`;
  pts.forEach((v, i) => {
    const px = x(i).toFixed(1);
    const py = y(v).toFixed(1);
    linePath += (i ? 'L' : 'M') + px + ' ' + py + ' ';
    areaPath += 'L' + px + ' ' + py + ' ';
  });
  areaPath += `L${W} ${H}Z`;

  const deployX = x(Math.floor(n * 0.5));

  return (
    <svg
      className={styles.chart}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-label="Latency over time"
    >
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(242,102,114,0.35)" />
          <stop offset="1" stopColor="rgba(242,102,114,0)" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#g)" />
      <path d={linePath} fill="none" stroke="#f26672" strokeWidth="2" />
      <line
        x1={deployX}
        y1={4}
        x2={deployX}
        y2={H}
        stroke="#f26672"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.7"
      />
    </svg>
  );
}
