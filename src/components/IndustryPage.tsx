import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useCycle, useTick } from "@/components/UseCasePage";
import { industryDetails, industryExtras, industryMore, industryPanels } from "@/lib/industry-details";
import { solutionPages, solutionPath, type SolutionPageData } from "@/lib/solution-pages";

const quoteUrl = "https://wa.me/919219151029?text=Hi%20CAMVORY%20AI%2C%20I%E2%80%99d%20like%20a%20quote.";

/** By-industry pages: a walk through the space itself. */
function Walk({ page }: { page: SolutionPageData }) {
  const detail = industryDetails[page.slug]!;
  const more = industryMore[page.slug]!;
  const extra = industryExtras[page.slug]!;
  const { title, unit, areas } = industryPanels[page.slug]!;
  const tick = useTick(1800);
  const [area, setArea] = useCycle(areas.length, 3500);
  const level = (i: number) => (unit === "waiting" ? 1 + ((tick + i * 3) % 9) : unit === "% full" ? 30 + ((i * 23 + tick * 4) % 65) : 40 + ((i * 41 + tick * 5) % 150));
  const share = (i: number) => Math.min(1, level(i) / (unit === "waiting" ? 10 : unit === "% full" ? 100 : 200));
  const read = (i: number) => (unit === "% full" ? `${level(i)}% full` : `${level(i)} ${unit}`);
  const chosen = areas[area]!;

  return (
    <>
      <section className="in-hero">
        <div>
          <p className="in-tag">By industry</p>
          <h1>{page.name}</h1>
          <p className="in-headline">{page.headline}</p>
          <p>{page.intro}</p>
          <div className="hero-actions">
            <Link className="in-btn" to="/contact">Book a demo <ArrowUpRight size={16} /></Link>
            <a className="in-btn ghost" href={quoteUrl} target="_blank" rel="noreferrer">Get quote <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="in-map" aria-label={`${title}, sample view`}>
          <p><strong>{title}</strong><span>Sample view</span></p>
          <div>
            {areas.map((name, i) => (
              <button type="button" key={name} aria-pressed={i === area} onClick={() => setArea(i)} style={{ background: `color-mix(in srgb, #7ee2a8 ${Math.round(share(i) * 75)}%, #0b3d2a)` }} className={share(i) > 0.55 ? "is-light" : ""}>
                <span>{name}</span><strong>{read(i)}</strong>
              </button>
            ))}
          </div>
          <p className="in-read">{chosen}: {read(area)}. Suggested step: {more.action.toLowerCase()}.</p>
        </div>
      </section>

      <section className="in-ticker" aria-label="Sample activity">
        <b>Live</b><span key={tick % more.feed.length}>{more.feed[tick % more.feed.length]}</span>
      </section>

      <section className="in-block in-split">
        <div>
          <h2>Inside {page.name.toLowerCase()}</h2>
          {extra.overview.map((t) => <p key={t}>{t}</p>)}
          <ul className="in-chips">{extra.questions.map((q) => <li key={q}>{q}</li>)}</ul>
        </div>
        {page.image?.startsWith("/photos/") && (
          <div className="in-shots">
            {[page.image, page.moreImage].map((src) => src && <img key={src} src={src} alt="" loading="lazy" />)}
          </div>
        )}
      </section>

      <section className="in-block">
        <h2>From problem to answer</h2>
        <ul className="in-pairs">
          {page.challenges.map((c, i) => <li key={c}><p>{c}</p><ArrowRight size={18} aria-hidden="true" /><p>{page.solutions[i]}</p></li>)}
        </ul>
      </section>

      <section className="in-block">
        <h2>What you can watch</h2>
        <div className="in-mosaic">{detail.features.map((f, i) => <article key={f.title}><span>0{i + 1}</span><h3>{f.title}</h3><p>{f.text}</p></article>)}</div>
      </section>

      <section className="in-dark">
        <h2>Three moments on site</h2>
        <div className="in-scenes">
          {detail.playbook.map((p) => <article key={p.situation}><h3>{p.situation}</h3><p>{p.signal}</p><b>{p.action}</b></article>)}
        </div>
        <ol className="in-rhythm">{detail.day.map((d) => <li key={d.when}><strong>{d.when}</strong><span>{d.see}</span><p>{d.act}</p></li>)}</ol>
      </section>

      <section className="in-block in-split">
        <div>
          <h2>Before you install</h2>
          <ul className="in-care">{extra.considerations.map((c) => <li key={c}>{c}</li>)}</ul>
          <ol className="in-care">{extra.steps.map((s) => <li key={s.title}><strong>{s.title}.</strong> {s.text}</li>)}</ol>
        </div>
        <div>
          <h2>Questions</h2>
          <div className="rp-faqs">{more.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </div>
      </section>
    </>
  );
}

export default function IndustryPage({ page }: { page: SolutionPageData }) {
  return (
    <main className="story-site sp-site in">
      <SiteHeader />
      <Walk key={page.slug} page={page} />
      <nav className="in-block in-more" aria-label="More by industry">
        <h2>More industries</h2>
        <div>
          {solutionPages.filter((p) => p.group === "industry").map((p) => (
            <Link key={p.slug} to={solutionPath(p)} aria-current={p.slug === page.slug ? "page" : undefined}>{p.name}</Link>
          ))}
        </div>
      </nav>
      <SiteFooter />
    </main>
  );
}
