import ResearchArt from "./ResearchArt";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Download, ExternalLink, FileText, FlaskConical, Footprints, Gauge, Route, ShieldCheck, Sparkles, TrendingUp, UserRound, type LucideIcon } from "lucide-react";
import { SERIES_DATE, authorOf, getPaper, paperNumber, pdfUrl, thumbUrl, researchPapers, researchTopics, type ResearchPaper, type ResearchTopic } from "@/lib/research-papers";

const quoteUrl = "https://wa.me/16473919901?text=Hi%20CAMVORY%20AI%2C%20I%E2%80%99d%20like%20a%20quote.";

function Shell({ children }: { children: ReactNode }) {
  return (
    <main className="story-site rs-site">
      <SiteHeader />
      {children}
      <SiteFooter />
    </main>
  );
}

/* Each topic has its own icon, shade and cover pattern. */
const topicLooks: Record<ResearchTopic, { key: string; icon: LucideIcon; about: string }> = {
  "Counting & tracking": { key: "count", icon: Footprints, about: "Doorways, multiple cameras, occupancy and overhead views." },
  "Space & behaviour": { key: "space", icon: Route, about: "Dwell, queues and the paths shoppers take." },
  "Measurement & operations": { key: "ops", icon: Gauge, about: "Camera health, shelves, checkout review, confidence and drift." },
  "Privacy & trust": { key: "privacy", icon: ShieldCheck, about: "Privacy law in the design, and learning without moving footage." },
  "Business impact": { key: "impact", icon: TrendingUp, about: "Conversion, staffing and testing store changes." },
  "Emerging AI": { key: "ai", icon: Sparkles, about: "Vision\u2013language models, few labels and synthetic data." },
};

/** A small picture of the paper's first page. */
function Cover({ paper }: { paper: ResearchPaper }) {
  return <img className="lib-cover" src={thumbUrl(paper)} alt={`First page of ${paper.short}`} width={420} height={594} loading="lazy" />;
}

function PaperCard({ paper }: { paper: ResearchPaper }) {
  return (
    <article className={`lib-card t-${topicLooks[paper.topic].key}`}>
      <Cover paper={paper} />
      <div className="lib-card-body">
        <h3><Link to={`/research/${paper.slug}`}>{paper.short}</Link></h3>
        <p>{paper.problem}</p>
        <p className="lib-finding"><strong>Key finding</strong>{paper.findings[0]}</p>
        <ul className="lib-tags">{paper.keywords.slice(0, 3).map((k) => <li key={k}>{k}</li>)}</ul>
        <div className="lib-actions">
          <Link to={`/research/${paper.slug}`}>Read details <ArrowRight size={13} /></Link>
          <a href={pdfUrl(paper)} target="_blank" rel="noreferrer"><FileText size={13} /> PDF · {paper.sizeMb.toFixed(1)} MB</a>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------ /research ------------------------------ */
export function ResearchIndex() {
  const [topic, setTopic] = useState<ResearchTopic | "All">("All");
  const list = researchPapers.filter((p) => topic === "All" || p.topic === topic);

  return (
    <Shell>
      <section className="rs-hero">
        <div className="rs-intro">
          <div>
            <p className="story-kicker"><BookOpen size={15} aria-hidden="true" /> OUR RESEARCH</p>
            <h1>The science behind<br /><em>every count.</em></h1>
            <p className="rs-lede">{researchPapers.length} technical papers on tracking, camera health, privacy, queues, conversion and more. Read a summary or open the full paper.</p>
            <p className="lib-note"><FlaskConical size={14} aria-hidden="true" /> Figures come from each paper's own experiments, many of them simulations. They are not measured field results.</p>
          </div>
          <ResearchArt />
        </div>
        <div className="lib-topics" role="group" aria-label="Filter by topic">
          {researchTopics.map((t) => {
            const { key, icon: Icon, about } = topicLooks[t];
            return (
              <button key={t} type="button" className={`t-${key}`} aria-pressed={topic === t} onClick={() => setTopic(topic === t ? "All" : t)}>
                <span><Icon size={17} aria-hidden="true" /></span>
                <strong>{t}</strong>
                <small>{about}</small>
                <b>{researchPapers.filter((p) => p.topic === t).length} papers</b>
              </button>
            );
          })}
        </div>
      </section>
      <div className="lib-library">
        {researchTopics.map((t) => {
          const papers = list.filter((p) => p.topic === t);
          if (!papers.length) return null;
          const { key, icon: Icon, about } = topicLooks[t];
          return (
            <section className={`lib-shelf t-${key}`} key={t} aria-label={t}>
              <header><span><Icon size={18} aria-hidden="true" /></span><h2>{t}</h2><p>{about}</p></header>
              <div className="lib-grid">{papers.map((p) => <PaperCard key={p.slug} paper={p} />)}</div>
            </section>
          );
        })}
      </div>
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
  const related = researchPapers.filter((p) => p.topic === paper.topic && p.slug !== paper.slug);

  return (
    <Shell>
      <article className={`rs-article t-${topicLooks[paper.topic].key}`}>
        <Link className="story-back-link" to="/research"><ArrowLeft size={15} aria-hidden="true" /> Our research</Link>
        <header className="rs-head lib-head">
          <Cover paper={paper} />
          <div>
            <div className="rs-badges"><span className="rs-topic">{paper.topic}</span><span>{paperNumber(paper.no)}</span><span>{SERIES_DATE}</span></div>
            <h1>{paper.title}</h1>
            <p className="rs-author"><UserRound size={15} aria-hidden="true" /> <strong>{authorOf(paper).name}</strong> · {authorOf(paper).role}</p>
            <div className="rs-actions">
              <a className="button button-primary" href={url} target="_blank" rel="noreferrer">Open PDF <ExternalLink size={16} /></a>
              <a className="button button-secondary" href={url} download={paper.file}>Download <Download size={16} /></a>
            </div>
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

        {related.length > 0 && (
          <section className="rs-block">
            <h2>More on {paper.topic.toLowerCase()}</h2>
            <ul className="lib-related">{related.map((p) => <li key={p.slug}><Link to={`/research/${p.slug}`}><small>No. {p.no}</small>{p.short}</Link></li>)}</ul>
          </section>
        )}

        <nav className="rs-pager" aria-label="More from our research">
          {prev ? <Link to={`/research/${prev.slug}`}><small><ArrowLeft size={13} /> Previous · No. {prev.no}</small><strong>{prev.short}</strong></Link> : <span />}
          {next ? <Link className="next" to={`/research/${next.slug}`}><small>Next · No. {next.no} <ArrowRight size={13} /></small><strong>{next.short}</strong></Link> : <span />}
        </nav>
      </article>
    </Shell>
  );
}

