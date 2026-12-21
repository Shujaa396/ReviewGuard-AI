import React, { useState } from "react";
import {
  ArrowRight, ArrowUpRight, ShieldCheck, GitPullRequest, Bug,
  LockKeyhole, Gauge, MessageSquareText, Check, Copy, Menu, X,
  Github, Zap, Code2, ScanSearch
} from "lucide-react";

const REPO = "https://github.com/Shujaa396/ReviewGuard-AI";
const RELEASE = "https://github.com/Shujaa396/ReviewGuard-AI/releases/tag/v1.0.0";

const workflow = `name: ReviewGuard AI

on:
  pull_request:
    types: [opened, synchronize, reopened, ready_for_review]

permissions:
  contents: read
  pull-requests: read
  issues: write

jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - name: Run ReviewGuard AI
        uses: Shujaa396/ReviewGuard-AI@v1.0.0
        with:
          api_key: \${{ secrets.REVIEWGUARD_API_KEY }}
          github_token: \${{ secrets.GITHUB_TOKEN }}`;

function App() {
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  async function copyWorkflow() {
    try {
      await navigator.clipboard.writeText(workflow);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark"><ShieldCheck size={21} strokeWidth={2.2} /></span>
          <span>ReviewGuard<span className="brand-ai"> AI</span></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#quick-start" onClick={closeMenu}>Quick start</a>
          <a className="nav-github" href={REPO} target="_blank" rel="noreferrer" onClick={closeMenu}>
            <Github size={16} /> GitHub <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main id="home">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> AI-POWERED GITHUB CODE REVIEW</div>
            <h1>Ship better code.<br /><span>With every pull request.</span></h1>
            <p className="hero-lead">
              ReviewGuard AI checks your GitHub pull requests for potential bugs,
              security risks, and code quality issues — then posts a clear review right where your team works.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#quick-start">Get started <ArrowRight size={17} /></a>
              <a className="button button-secondary" href={REPO} target="_blank" rel="noreferrer">
                <Github size={17} /> View on GitHub
              </a>
            </div>
            <div className="hero-meta"><span><Check size={14} /> Open source</span><span><Check size={14} /> Python 3.10+</span><span><Check size={14} /> MIT license</span></div>
          </div>

          <div className="review-window">
            <div className="window-top">
              <div className="window-dots"><i /><i /><i /></div>
              <span>pull request · #42</span>
              <span className="pr-open"><GitPullRequest size={13} /> Open</span>
            </div>
            <div className="pr-heading"><div><span className="muted-label">PULL REQUEST</span><h3>Update checkout discount logic</h3><p>feature/discount-fix <span>→</span> main</p></div><span className="pr-number">#42</span></div>
            <div className="diff-block">
              <div className="diff-head"><Code2 size={14} /> src/checkout.py <span>+4 −2</span></div>
              <div className="code-line removed"><b>−</b><code>return price - percent</code></div>
              <div className="code-line added"><b>+</b><code>discount = price * (percent / 100)</code></div>
              <div className="code-line added"><b>+</b><code>return price - discount</code></div>
            </div>
            <div className="ai-review">
              <div className="ai-review-head"><span className="mini-shield"><ShieldCheck size={15} /></span><strong>ReviewGuard AI</strong><span className="review-status">Review complete</span></div>
              <div className="score-row"><div><span className="score">86</span><span className="score-out">/100</span></div><span className="score-caption">Overall code score</span></div>
              <div className="score-bars"><span style={{width:"91%"}} /><span style={{width:"84%"}} /><span style={{width:"88%"}} /><span style={{width:"79%"}} /></div>
              <div className="finding"><span className="finding-icon"><Bug size={14} /></span><div><strong>Potential issue identified</strong><p>Check edge cases when the discount percentage is outside the expected range.</p></div><span className="severity">MEDIUM</span></div>
              <div className="review-footer"><MessageSquareText size={14} /> One clear summary comment posted to the pull request.</div>
            </div>
          </div>
          <div className="hero-glow" />
        </section>

        <section className="trust-strip section-wrap">
          <span>BUILT FOR YOUR GITHUB WORKFLOW</span>
          <div><GitPullRequest size={17} /> Pull request reviews</div>
          <div><ShieldCheck size={17} /> Security-aware checks</div>
          <div><Zap size={17} /> Automatic feedback</div>
        </section>

        <section className="section-wrap content-section" id="features">
          <div className="section-heading"><div className="eyebrow">WHAT IT CHECKS</div><h2>A second set of eyes<br />for every change.</h2><p>Get focused, actionable feedback before code reaches your main branch.</p></div>
          <div className="feature-grid">
            <article className="feature-card"><span className="feature-icon"><Bug /></span><h3>Potential bugs</h3><p>Highlights logic errors, edge cases, null handling, and regressions visible in the pull request diff.</p></article>
            <article className="feature-card"><span className="feature-icon"><LockKeyhole /></span><h3>Security risks</h3><p>Looks for common vulnerability patterns, unsafe input handling, exposed secrets, and insecure defaults.</p></article>
            <article className="feature-card"><span className="feature-icon"><Gauge /></span><h3>Code quality</h3><p>Assesses maintainability, readability, complexity, and testing observations.</p></article>
            <article className="feature-card"><span className="feature-icon"><MessageSquareText /></span><h3>Actionable reports</h3><p>Posts severity-ranked findings with file and line references, explanations, and suggested fixes.</p></article>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-wrap how-layout">
            <div className="section-heading"><div className="eyebrow">SIMPLE BY DESIGN</div><h2>From pull request<br />to useful feedback.</h2><p>Connect the Action once. ReviewGuard AI runs whenever a pull request is opened or updated.</p></div>
            <div className="steps">
              <div className="step"><span>01</span><div><h3>Open a pull request</h3><p>Your normal GitHub workflow stays exactly the same.</p></div><GitPullRequest /></div>
              <div className="step"><span>02</span><div><h3>ReviewGuard analyzes the diff</h3><p>The Action sends the code changes to your configured AI model.</p></div><ScanSearch /></div>
              <div className="step"><span>03</span><div><h3>Read the review on GitHub</h3><p>One evolving summary comment keeps feedback organized.</p></div><MessageSquareText /></div>
            </div>
          </div>
        </section>

        <section className="section-wrap quick-section" id="quick-start">
          <div className="quick-intro"><div className="eyebrow">GET UP AND RUNNING</div><h2>Add ReviewGuard<br />to your repository.</h2><p>Set your API key as a GitHub Actions secret, then add this workflow file to your repository.</p><a className="text-link" href={REPO + "#quick-start"} target="_blank" rel="noreferrer">Read full setup guide <ArrowUpRight size={15} /></a></div>
          <div className="terminal-card">
            <div className="terminal-top"><div><i /><i /><i /></div><span>.github/workflows/reviewguard.yml</span><button onClick={copyWorkflow} aria-label="Copy workflow"><Copy size={15} /> {copied ? "Copied!" : "Copy"}</button></div>
            <pre><code>{workflow}</code></pre>
            <div className="terminal-note"><ShieldCheck size={15} /> Store your provider key in GitHub Secrets as <code>REVIEWGUARD_API_KEY</code>. Never commit API keys.</div>
          </div>
        </section>

        <section className="section-wrap note-section">
          <div className="note-icon"><ShieldCheck /></div><div><h3>AI assistance, with humans in control.</h3><p>ReviewGuard AI provides suggestions, not guarantees. Its score is an AI-assisted heuristic — always verify findings and use human judgment before merging.</p></div>
        </section>

        <section className="cta-section section-wrap">
          <div className="cta-card"><div className="cta-orb" /><div className="eyebrow">YOUR NEXT PULL REQUEST</div><h2>Make code review<br />part of your workflow.</h2><p>Explore the source, follow the setup guide, and try ReviewGuard AI in your repository.</p><div className="hero-actions"><a className="button button-primary" href={REPO} target="_blank" rel="noreferrer">Explore on GitHub <ArrowUpRight size={17} /></a><a className="button button-secondary" href={RELEASE} target="_blank" rel="noreferrer">View v1.0.0 release</a></div></div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark"><ShieldCheck size={19} /></span><span>ReviewGuard<span className="brand-ai"> AI</span></span></a><span>Open-source AI code reviews for GitHub.</span><div><a href={REPO} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a><a href={RELEASE} target="_blank" rel="noreferrer">Release <ArrowUpRight size={13} /></a></div><small>© {new Date().getFullYear()} ReviewGuard AI</small></footer>
    </div>
  );
}

export default App;