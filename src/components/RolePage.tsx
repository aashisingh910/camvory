import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { path, useCycle, useTick, wave } from "@/components/UseCasePage";
import { roleDetails, roleMore } from "@/lib/role-details";
import { solutionExtras } from "@/lib/solution-extras";
import { solutionPages, solutionPath, type SolutionPageData } from "@/lib/solution-pages";

/** By-role pages: a working-day board for the person doing the job. */
function Board({ page }: { page: SolutionPageData }) {
  const detail = roleDetails[page.slug]!;
  const more = roleMore[page.slug]!;
  const extra = solutionExtras[page.slug]!;
  const tick = useTick(1800);
  const [moment, setMoment] = useCycle(detail.day.length, 4000);
  const now = detail.day[moment]!;

  return (
    <>
      <section className="rl-hero">
        <p className="rl-tag">For {page.name.toLowerCase()}</p>
        <h1>{page.name}</h1>
        <p className="rl-headline">{page.headline}</p>
        <p>{page.intro}</p>
        <div className="rl-actions">
          <Link className="button button-primary" to="/contact">Book a demo <ArrowUpRight size={16} /></Link>
          <Link className="button button-secondary" to="/dashboard">See the dashboard <ArrowUpRight size={16} /></Link>
        </div>
        <ul className="rl-score" aria-label="Sample figures">
          {detail.stats.map((s) => (
            <li key={s.label}><strong>{(s.value + (s.step ? (tick % 9) * s.step : 0)).toLocaleString("en-GB")}{s.suffix}</strong><span>{s.label}</span></li>
          ))}
        </ul>
        <small>Sample figures</small>
      </section>

      <section className="rl-band">
        <h2>Your day with CAMVORY AI</h2>
        <div className="rl-timeline" role="tablist" aria-label="Moments">
          {detail.day.map((d, i) => <button type="button" role="tab" key={d.when} aria-selected={i === moment} onClick={() => setMoment(i)}><i aria-hidden="true" />{d.when}</button>)}
        </div>
        <div className="rl-moment" key={now.when}>
          <div><em>On your screen</em><p>{now.see}</p></div>
          <div><em>Your move</em><p>{now.act}</p></div>
          <p className="rl-ping"><b>Just in</b> {more.feed[tick % more.feed.length]}</p>
        </div>
      </section>

      {page.image?.startsWith("/photos/") && <img className="rl-photo" src={page.image} alt="" loading="lazy" />}

      <section className="rl-block">
        <div className="rl-intro">
          <h2>Why it matters to you</h2>
          {extra.overview.map((t) => <p key={t}>{t}</p>)}
        </div>
        <ol className="rl-asks">{extra.questions.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="rl-block rl-single">
        <h2>Your scorecard</h2>
        <ul className="rl-card">
          {extra.kpis.map((kp, n) => (
            <li key={kp.label}>
              <strong>{kp.label}</strong><span>{kp.note}</span>
              <svg viewBox="0 0 200 50" preserveAspectRatio="none" aria-hidden="true"><path d={path(wave(tick, n + 2, 18))} /></svg>
            </li>
          ))}
        </ul>
      </section>

      <section className="rl-block rl-single">
        <h2>Your playbook</h2>
        <table className="rl-table">
          <thead><tr><th scope="col">When this happens</th><th scope="col">You will see</th><th scope="col">Do this</th></tr></thead>
          <tbody>{detail.playbook.map((p) => <tr key={p.situation}><th scope="row">{p.situation}</th><td data-label="You will see">{p.signal}</td><td data-label="Do this">{p.action}</td></tr>)}</tbody>
        </table>
      </section>

      <section className="rl-block">
        <div>
          <h2>In your toolkit</h2>
          <ul className="rl-tools">{detail.features.map((f) => <li key={f.title}><Check size={15} aria-hidden="true" /><div><strong>{f.title}</strong><p>{f.text}</p></div></li>)}</ul>
        </div>
        <div>
          <h2>Ask before you start</h2>
          <div className="rp-faqs">{more.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
          <ul className="rl-notes">{extra.considerations.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </section>
    </>
  );
}

export default function RolePage({ page }: { page: SolutionPageData }) {
  return (
    <main className="story-site sp-site rl">
      <SiteHeader />
      <Board key={page.slug} page={page} />
      <nav className="rl-switch" aria-label="More by role">
        {solutionPages.filter((p) => p.group === "role").map((p) => (
          <Link key={p.slug} to={solutionPath(p)} aria-current={p.slug === page.slug ? "page" : undefined}>{p.name} <ArrowRight size={14} /></Link>
        ))}
      </nav>
      <SiteFooter />
    </main>
  );
}
