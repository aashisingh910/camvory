import { useEffect, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SectorWheel from "@/components/SectorWheel";
import { useCycle } from "@/components/UseCasePage";
import { measureColumns, sectors } from "@/lib/industry-sectors";
import { solutionPages, solutionPath } from "@/lib/solution-pages";

const groups = [
  { id: "industries", title: "Industries", group: "industry" },
  { id: "solutions", title: "Solutions", group: "use-case" },
] as const;

const steps = [
  ["Review your cameras", "We check which existing views cover your entrances, queues and areas, and where there are gaps."],
  ["Mark lines and zones", "Counting lines, queue areas and restricted zones are drawn to match how your team talks about the space."],
  ["Validate on site", "Figures are compared with a manual check before anyone relies on them."],
  ["Go live and review", "Dashboards, alerts and summaries start, and limits are tuned as you learn."],
] as const;

const faqs = [
  ["Do we need new cameras?", "Often not, where existing CCTV sees the area clearly. Poor angles or gaps may need a camera moved or added."],
  ["Does it recognise faces?", "Counts and flow measures do not require facial recognition. Results are reported in totals."],
  ["Our space is not listed. Can it still help?", "If cameras can see where people enter, queue or gather, talk to us. We will say honestly if it is a poor fit."],
  ["How accurate is it?", "It depends on camera angle, lighting and crowding, so we validate on your site rather than quote one figure."],
  ["Who can see the data?", "The people you give access to. Decide this, and how long data is kept, before going live."],
] as const;

const fitLabel = ["–", "Useful", "Core"];
const tint = (color: string) => ({ "--c": color }) as CSSProperties;
const spaces = sectors.reduce((sum, s) => sum + s.children.length, 0);

export default function Industries() {
  const [picked, setPicked] = useCycle(sectors.length, 4000);
  const active = sectors[picked]!;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <main className="story-site sp-site ind">
      <SiteHeader />
      <section className="ep-hero">
        <p className="eyebrow"><span className="eyebrow-line" /> INDUSTRIES &amp; SOLUTIONS</p>
        <h1>People counting for every industry</h1>
        <p className="ep-lede">One platform on the cameras you already have. Choose your space, or the question you need answered.</p>
        <ul className="ind-stats">
          <li><strong>{sectors.length}</strong> sectors</li>
          <li><strong>{spaces}</strong> kinds of space</li>
          <li><strong>{solutionPages.filter((p) => p.group === "use-case").length}</strong> use cases</li>
        </ul>
      </section>

      <section className="sp-section" aria-labelledby="flow-title">
        <h2 className="sp-h2" id="flow-title">Where CAMVORY AI fits</h2>
        <p className="sp-note">Pick a sector on the wheel or in the list. Select a space on the outer ring to open its page.</p>
        <SectorWheel picked={picked} onPick={setPicked} />
        <div className="ix">
          <div className="ix-list" role="tablist" aria-label="Sectors">
            {sectors.map((x, i) => (
              <button type="button" role="tab" key={x.id} style={tint(x.color)} aria-selected={i === picked} onClick={() => setPicked(i)}>
                <strong>{x.label}</strong><span>{x.children.length} spaces</span>
              </button>
            ))}
          </div>
          <div className="ix-panel" style={tint(active.color)} key={active.id} role="tabpanel">
            <h3>{active.label}</h3>
            <p>{active.summary}</p>
            <ul className="ix-spaces">{active.children.map(([name, slug]) => <li key={name}><Link to={`/solutions/industry/${slug}`}>{name} <ArrowUpRight size={14} aria-hidden="true" /></Link></li>)}</ul>
            <ol className="ix-route">
              <li><em>Your cameras see</em>{active.challenges[0]}</li>
              <li><em>CAMVORY AI measures</em>{active.measures[0]}</li>
              <li><em>Your team learns</em>{active.questions[0]}</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="sp-section" aria-labelledby="sectors-title">
        <h2 className="sp-h2" id="sectors-title">Sector by sector</h2>
        {sectors.map((s) => (
          <article className="ind-sector" key={s.id} style={tint(s.color)}>
            <header>
              <h3>{s.label}</h3>
              <p>{s.summary}</p>
              <Link to={`/solutions/industry/${s.slug}`}>Open the page <ArrowRight size={14} aria-hidden="true" /></Link>
            </header>
            <div className="ind-cols">
              <div><h4>Common challenges</h4><ul>{s.challenges.map((t) => <li key={t}>{t}</li>)}</ul></div>
              <div><h4>What can be measured</h4><ul>{s.measures.map((t) => <li key={t}><Check size={13} aria-hidden="true" /> {t}</li>)}</ul></div>
              <div><h4>Questions it helps answer</h4><ul>{s.questions.map((t) => <li key={t}>{t}</li>)}</ul></div>
            </div>
            <div className="ind-notes">
              <p><b>Example</b>{s.example}</p>
              <p><b>Good to know</b>{s.care}</p>
            </div>
            <ul className="ind-spaces">{s.children.map(([name, slug]) => <li key={name}><Link to={`/solutions/industry/${slug}`}>{name}</Link></li>)}</ul>
          </article>
        ))}
      </section>

      <section className="sp-section" aria-labelledby="fit-title">
        <h2 className="sp-h2" id="fit-title">What usually matters where</h2>
        <p className="sp-note">A starting point for discussion. Your own priorities and camera views decide what is set up.</p>
        <div className="ind-table">
          <table>
            <thead><tr><th scope="col">Sector</th>{measureColumns.map((m) => <th scope="col" key={m}>{m}</th>)}</tr></thead>
            <tbody>
              {sectors.map((s) => (
                <tr key={s.id} style={tint(s.color)}>
                  <th scope="row">{s.label}</th>
                  {s.fit.map((level, i) => <td key={measureColumns[i]}><span className={`fit-${level}`}>{fitLabel[level]}</span></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sp-section" aria-labelledby="steps-title">
        <h2 className="sp-h2" id="steps-title">How a rollout works</h2>
        <ol className="ind-steps">
          {steps.map(([title, text], i) => <li key={title} style={tint(sectors[[6, 3, 5, 0][i]!]!.color)}><b>{i + 1}</b><strong>{title}</strong><p>{text}</p></li>)}
        </ol>
      </section>

      {groups.map((section) => (
        <section className="sp-section" key={section.id} aria-labelledby={section.id}>
          <h2 className="sp-h2" id={section.id}>{section.title}</h2>
          <div className="directory-grid">
            {solutionPages.filter((page) => page.group === section.group).map((page) => (
              <Link key={page.slug} to={solutionPath(page)}>
                <strong>{page.name} <ArrowRight size={14} aria-hidden="true" /></strong>
                <span>{page.headline}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <section className="sp-section" aria-labelledby="ind-faq">
        <h2 className="sp-h2" id="ind-faq">Common questions</h2>
        <div className="rp-faqs">{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        <div className="hero-actions">
          <Link className="button button-primary" to="/contact">Book a demo <ArrowUpRight size={16} /></Link>
          <Link className="button button-secondary" to="/dashboard">See the dashboard <ArrowUpRight size={16} /></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
