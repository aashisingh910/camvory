import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ScanLine, Waypoints } from "lucide-react";
import SolutionCharts from "./SolutionCharts";
import { solutionExtras } from "@/lib/solution-extras";
import { getSolutionPage, solutionPages, solutionPath } from "@/lib/solution-pages";

const demoUrl = "https://wa.me/919219151029?text=Hi%20CAMVORY%20AI%2C%20I%E2%80%99d%20like%20a%20demo.";
const quoteUrl = "https://wa.me/919219151029?text=Hi%20CAMVORY%20AI%2C%20I%E2%80%99d%20like%20a%20quote.";

export default function SolutionPage() {
  const { group, slug } = useParams();
  const page = getSolutionPage(group, slug);

  useEffect(() => {
    if (page) document.title = `${page.name}: ${page.groupLabel} | CAMVORY AI`;
    window.scrollTo(0, 0);
  }, [page]);

  if (!page) {
    return (
      <main className="story-site sp-site">
        <section className="sp-hero"><h1>Page not found</h1><Link className="rs-btn primary" to="/">Back to home</Link></section>
      </main>
    );
  }

  const extra = solutionExtras[page.slug];
  const siblings = solutionPages.filter((p) => p.group === page.group);

  return (
    <main className="story-site sp-site">
      <SiteHeader />

      <section className="sp-hero">
        <div className="sp-hero-copy">
          <Link className="story-back-link" to="/"><ArrowLeft size={15} aria-hidden="true" /> Home</Link>
          <p className="eyebrow"><span className="eyebrow-line" /> {page.groupLabel.toUpperCase()}</p>
          <h1>{page.name}</h1>
          <p className="sp-headline">{page.headline}</p>
          <p className="sp-intro">{page.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={demoUrl} target="_blank" rel="noreferrer">Book a demo <ArrowUpRight size={16} /></a>
            <a className="button button-secondary" href={quoteUrl} target="_blank" rel="noreferrer">Get quote <ArrowUpRight size={16} /></a>
          </div>
        </div>
        {page.image && <img className={`sp-hero-img${page.group === "industry" ? " is-small" : ""}`} src={page.image} alt="" loading="eager" />}
      </section>

      {extra && (
        <section className="sp-section sp-overview">
          <h2 className="sp-h2">Overview</h2>
          <div className="sp-overview-grid">
            <div>{extra.overview.map((t) => <p key={t}>{t}</p>)}</div>
            <ul className="sp-q" aria-label="Questions this answers">
              <li className="sp-q-title">Questions it helps answer</li>
              {extra.questions.map((q) => <li key={q}><Check size={14} /> {q}</li>)}
            </ul>
          </div>
        </section>
      )}

      {page.group === "use-case" && <SolutionCharts slug={page.slug} />}

      <section className="sp-section">
        <div className="sp-cols">
          <div className="sp-col">
            <h2><Waypoints size={18} /> The challenge</h2>
            <ul>{page.challenges.map((c) => <li key={c}><span className="x">!</span> {c}</li>)}</ul>
          </div>
          <div className="sp-col">
            <h2><ScanLine size={18} /> What CAMVORY AI does</h2>
            <ul>{page.solutions.map((c) => <li key={c}><Check size={14} /> {c}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="sp-section">
        <h2 className="sp-h2">What you get</h2>
        <div className="sp-features">
          {page.features.map((f, i) => <div key={f} className="sp-feature"><span>0{i + 1}</span><strong>{f}</strong></div>)}
        </div>
        {extra && (
          <div className="sp-kpis">
            <h3>What gets measured</h3>
            <div>{extra.kpis.map((kp) => <div key={kp.label} className="sp-kpi"><strong>{kp.label}</strong><span>{kp.note}</span></div>)}</div>
          </div>
        )}
        <p className="sp-note">Works on your existing CCTV. Results are validated on site before you rely on them, and insights are anonymous.</p>
      </section>

      {extra && (
        <section className="sp-section">
          <h2 className="sp-h2">How it works for {page.name.toLowerCase()}</h2>
          <ol className="sp-steps">
            {extra.steps.map((st, i) => <li key={st.title}><span>{i + 1}</span><div><strong>{st.title}</strong><p>{st.text}</p></div></li>)}
          </ol>
          <div className="sp-consider">
            <h3>Good to know</h3>
            <ul>{extra.considerations.map((c) => <li key={c}><Check size={14} /> {c}</li>)}</ul>
          </div>
        </section>
      )}

      <section className="sp-section">
        <h2 className="sp-h2">More {page.groupLabel.toLowerCase()}</h2>
        <div className="sp-links">
          {siblings.map((p) => (
            <Link key={p.slug} to={solutionPath(p)} className={p.slug === page.slug ? "active" : ""} aria-current={p.slug === page.slug ? "page" : undefined}>
              {p.name} <ArrowRight size={14} />
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
