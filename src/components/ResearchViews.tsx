import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useMemo, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Download, ExternalLink, FileText, FlaskConical, Search, ShieldCheck, UserRound } from "lucide-react";
import { AUTHOR, SERIES_DATE, getPaper, paperNumber, pdfUrl, researchPapers, researchTopics, type ResearchPaper, type ResearchTopic } from "@/lib/research-papers";

const quoteUrl = "https://wa.me/919219151029?text=Hi%20CAMVORY%20AI%2C%20I%E2%80%99d%20like%20a%20quote.";

function Shell({ children }: { children: ReactNode }) {
  return (
    <main className="story-site rs-site">
      <SiteHeader />
      {children}
      <SiteFooter />
    </main>
  );
}

function PaperCard({ paper }: { paper: ResearchPaper }) {
  return (
    <article className="rs-card">
      <div className="rs-card-top"><span className="rs-no">{String(paper.no).padStart(2, "0")}</span><span className="rs-topic">{paper.topic}</span></div>
      <h3><Link to={`/research/${paper.slug}`}>{paper.short}</Link></h3>
      <p className="rs-card-title">{paper.title}</p>
      <p className="rs-card-sum">{paper.problem}</p>
      <div className="rs-card-meta"><FileText size={13} /> PDF · {paper.sizeMb.toFixed(1)} MB · {paperNumber(paper.no)}</div>
      <div className="rs-card-actions">
        <Link className="rs-btn primary" to={`/research/${paper.slug}`}>Read details <ArrowRight size={15} /></Link>
        <a className="rs-btn" href={pdfUrl(paper)} target="_blank" rel="noreferrer">Open PDF <ExternalLink size={14} /></a>
      </div>
    </article>
  );
}

/* ------------------------------ /research ------------------------------ */
export function ResearchIndex() {
  const [topic, setTopic] = useState<ResearchTopic | "All">("All");
  const [query, setQuery] = useState("");
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return researchPapers.filter((p) => (topic === "All" || p.topic === topic) && (!q || `${p.title} ${p.short} ${p.summary} ${p.keywords.join(" ")}`.toLowerCase().includes(q)));
  }, [topic, query]);

  return (
    <Shell>
      <section className="rs-hero">
        <p className="story-kicker"><BookOpen size={15} aria-hidden="true" /> OUR RESEARCH</p>
        <h1>The science behind<br /><em>every count.</em></h1>
        <img className="rs-banner" src="/pages/17.png" alt="Our research: innovating for a smarter tomorrow" loading="eager" />
        <div className="rs-tools">
          <label className="rs-search"><Search size={16} aria-hidden="true" /><input type="search" placeholder="Search our research, methods, keywords" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search research papers" /></label>
          <div className="rs-filters" role="group" aria-label="Filter by topic">
            {(["All", ...researchTopics] as const).map((t) => <button key={t} type="button" className={topic === t ? "active" : ""} aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>)}
          </div>
        </div>
      </section>
      <section className="rs-grid-wrap" aria-live="polite">
        {list.length ? <div className="rs-grid">{list.map((p) => <PaperCard key={p.slug} paper={p} />)}</div> : <p className="rs-empty">Nothing in our research matches your search.</p>}
      </section>
    </Shell>
  );
}

/* ---------------------------- /research/:slug --------------------------- */
export function ResearchDetail() {
  const { slug } = useParams();
  const paper = getPaper(slug);
  if (!paper) {
    return (
      <Shell>
        <section className="rs-hero"><h1>Paper not found</h1><p className="story-dek">That page of our research doesn't exist.</p><Link className="button button-primary" to="/research">Explore our research</Link></section>
      </Shell>
    );
  }
  const url = pdfUrl(paper);
  const idx = researchPapers.findIndex((p) => p.slug === paper.slug);
  const prev = researchPapers[idx - 1];
  const next = researchPapers[idx + 1];

  return (
    <Shell>
      <article className="rs-article">
        <Link className="story-back-link" to="/research"><ArrowLeft size={15} aria-hidden="true" /> Our research</Link>
        <header className="rs-head">
          <div className="rs-badges"><span className="rs-topic">{paper.topic}</span><span>{paperNumber(paper.no)}</span><span>{SERIES_DATE}</span></div>
          <h1>{paper.title}</h1>
          <p className="rs-author"><UserRound size={16} aria-hidden="true" /> <strong>{AUTHOR.name}</strong> · {AUTHOR.role}</p>
          <div className="rs-actions">
            <a className="button button-primary" href={url} target="_blank" rel="noreferrer">Open PDF <ExternalLink size={16} /></a>
            <a className="button button-secondary" href={url} download={paper.file}>Download <Download size={16} /></a>
          </div>
        </header>

        <section className="rs-block">
          <h2>The problem</h2>
          <p>{paper.problem}</p>
          <h2>What the paper does</h2>
          <p>{paper.summary}</p>
        </section>

        <section className="rs-block">
          <h2>Key findings</h2>
          <ul className="rs-findings">{paper.findings.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="rs-evidence"><FlaskConical size={15} aria-hidden="true" /> <span><strong>Evidence:</strong> {paper.evidence}.</span></p>
        </section>

        <section className="rs-block">
          <h2>Keywords</h2>
          <div className="rs-chips">{paper.keywords.map((k) => <span key={k}>{k}</span>)}</div>
        </section>

        <section className="rs-block rs-viewer-block">
          <div className="rs-viewer-head"><h2>Read the paper</h2><a href={url} target="_blank" rel="noreferrer">Open full screen <ExternalLink size={14} /></a></div>
          <div className="rs-viewer">
            <iframe src={`${url}#view=FitH`} title={`${paper.short} — PDF`} loading="lazy" />
          </div>
          <p className="rs-viewer-note"><ShieldCheck size={14} aria-hidden="true" /> If the viewer doesn't load in your browser, use Open PDF or Download above.</p>
        </section>

        <nav className="rs-pager" aria-label="More from our research">
          {prev ? <Link to={`/research/${prev.slug}`}><small><ArrowLeft size={13} /> Previous · No. {prev.no}</small><strong>{prev.short}</strong></Link> : <span />}
          {next ? <Link className="next" to={`/research/${next.slug}`}><small>Next · No. {next.no} <ArrowRight size={13} /></small><strong>{next.short}</strong></Link> : <span />}
        </nav>
      </article>
    </Shell>
  );
}

/* ------------------------ Home page teaser section ----------------------- */
export function ResearchTeaser() {
  const featured = [researchPapers[0]!, researchPapers[5]!, researchPapers[7]!, researchPapers[10]!];
  return (
    <section className="research-section" id="research" aria-labelledby="research-title">
      <div className="section-wrap">
        <div className="section-intro">
          <p className="eyebrow"><span className="eyebrow-line" /> OUR RESEARCH</p>
          <h2 id="research-title">The science behind<br /><em>every count.</em></h2>
          <p className="section-description">Technical work on tracking, camera health, privacy, queues, conversion and forecasting. Read the summary or open the full PDF.</p>
        </div>
        <div className="rs-grid rs-teaser-grid">{featured.map((p) => <PaperCard key={p.slug} paper={p} />)}</div>
        <Link className="button button-primary rs-all" to="/research">Explore our research <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
