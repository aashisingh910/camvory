import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import SolutionCharts from "@/components/SolutionCharts";
import { roleDetails, roleMore, type RoleDetail } from "@/lib/role-details";
import { solutionExtras } from "@/lib/solution-extras";
import { solutionPages, solutionPath, type SolutionPageData } from "@/lib/solution-pages";

/** A counter that advances on a timer. It stays still for visitors who prefer reduced motion. */
export function useTick(ms: number) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((t) => t + 1), ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return tick;
}

/** Cycles through a list by itself until the visitor picks an item. */
export function useCycle(length: number, ms: number) {
  const tick = useTick(ms);
  const [picked, setPicked] = useState<number | null>(null);
  return [picked ?? tick % length, setPicked] as const;
}

const quoteUrl = "https://wa.me/919219151029?text=Hi%20CAMVORY%20AI%2C%20I%E2%80%99d%20like%20a%20quote.";

/* One live panel per page. They share the same card, colours and type. */
const zones = ["Window", "New in", "Denim", "Shoes", "Sale", "Display", "Fitting", "Till", "Back wall"];
const heat = [[70, 35, 80, 20, 55, 25, 40, 88, 10], [82, 76, 64, 46, 58, 84, 52, 80, 38]];
const funnel = [["Passed by", 100], ["Stopped", 58], ["Entered", 34], ["Bought", 12]] as const;
const sites = ["Site A", "Site B", "Site C", "Site D", "Site E"];

function QueuePanel({ tick }: { tick: number }) {
  return (
    <>
      {[0, 1, 2, 3].map((i) => {
        const waiting = 1 + ((tick + i * 3) % 7);
        return (
          <div className={`rp-lane${waiting > 5 ? " is-hot" : ""}`} key={i}>
            <strong>Counter {i + 1}</strong>
            <span>{Array.from({ length: 7 }, (_, k) => <i key={k} className={k < waiting ? "on" : ""} />)}</span>
            <em>{waiting > 5 ? "Open another" : `${waiting} waiting`}</em>
          </div>
        );
      })}
    </>
  );
}

function ZonePanel({ tick }: { tick: number }) {
  const after = Math.floor(tick / 2) % 2;
  return (
    <>
      <p className="rp-note">{after ? "After the layout change" : "Before the layout change"}</p>
      <div className="rp-zones">
        {zones.map((zone, i) => (
          <div key={zone} style={{ background: `color-mix(in oklch, var(--brand-teal) ${heat[after]![i]! / 2}%, var(--card))` }}>
            <span>{zone}</span><strong>{heat[after]![i]}</strong>
          </div>
        ))}
      </div>
    </>
  );
}

function FunnelPanel({ tick, stages = funnel.length }: { tick: number; stages?: number }) {
  return (
    <ul className="rp-bars">
      {funnel.slice(0, stages).map(([label, share], i) => {
        const value = share === 100 ? 100 : share + ((tick + i) % 4);
        return <li key={label}><span>{label}</span><u><b style={{ width: `${value}%` }} /></u><em>{value}%</em></li>;
      })}
    </ul>
  );
}

function SitePanel({ tick }: { tick: number }) {
  const ranking = sites.map((name, i) => ({ name, score: 62 + ((i * 13 + tick * 7) % 34) })).sort((a, b) => b.score - a.score);
  return (
    <ul className="rp-bars">
      {ranking.map((site) => <li key={site.name}><span>{site.name}</span><u><b style={{ width: `${site.score}%` }} /></u><em>{site.score}</em></li>)}
    </ul>
  );
}

/** Each site against the average of your own sites, where 100 is that average. */
function IndexPanel({ tick }: { tick: number }) {
  const scores = sites.map((name, i) => ({ name, visits: 62 + ((i * 13 + tick * 7) % 34) }));
  const average = scores.reduce((sum, s) => sum + s.visits, 0) / scores.length;
  return (
    <ul className="rp-bars">
      {scores.map((s) => ({ name: s.name, index: Math.round((s.visits / average) * 100) })).sort((a, b) => b.index - a.index).map((s) => (
        <li key={s.name} className={s.index < 90 ? "is-low" : ""}><span>{s.name}</span><u><b style={{ width: `${s.index / 1.5}%` }} /></u><em>{s.index}</em></li>
      ))}
    </ul>
  );
}

const slots = ["11 AM", "1 PM", "3 PM", "5 PM", "7 PM"];

function SalesPanel({ tick }: { tick: number }) {
  return (
    <ul className="rp-bars">
      {slots.map((slot, i) => {
        const visitors = 60 + ((i * 17 + tick * 3) % 90);
        const bills = Math.round(visitors * (0.14 + ((i * 3 + tick) % 6) / 50));
        return <li key={slot} className="is-wide"><span>{slot}</span><u><b style={{ width: `${Math.round((bills / visitors) * 300)}%` }} /></u><em>{bills} of {visitors}</em></li>;
      })}
    </ul>
  );
}

function BarList({ rows, max }: { rows: [string, number, string][]; max: number }) {
  return (
    <ul className="rp-bars">
      {rows.map(([label, value, text]) => <li key={label} className="is-wide is-long"><span>{label}</span><u><b style={{ width: `${Math.min(100, (value / max) * 100)}%` }} /></u><em>{text}</em></li>)}
    </ul>
  );
}

function EntryPanel({ tick }: { tick: number }) {
  return <BarList max={220} rows={slots.map((slot, i) => { const n = 60 + ((i * 37 + tick * 5) % 140); return [slot, n, `${n} in`]; })} />;
}

function MixPanel({ tick }: { tick: number }) {
  const base = [12, 27, 31, 20, 10];
  return <BarList max={45} rows={["Under 18", "18 to 24", "25 to 39", "40 to 59", "60 plus"].map((band, i) => { const n = base[i]! + ((tick + i) % 3); return [band, n, `${n}%`]; })} />;
}

function OccupancyPanel({ tick }: { tick: number }) {
  return <BarList max={100} rows={["Ground floor", "First floor", "Fitting area", "Checkout"].map((area, i) => { const n = 35 + ((i * 23 + tick * 4) % 60); return [area, n, `${n}% full`]; })} />;
}

function StaffPanel({ tick }: { tick: number }) {
  const raw = 412 + (tick % 12) * 3;
  const staff = 58 + (tick % 12);
  return <BarList max={raw} rows={[["All entries", raw, `${raw}`], ["Staff trips", staff, `${staff}`], ["Customers", raw - staff, `${raw - staff}`]]} />;
}

const DoorwayPanel = ({ tick }: { tick: number }) => <FunnelPanel tick={tick} stages={3} />;

const panels: Record<string, { title: string; view: (props: { tick: number }) => ReactNode }> = {
  "footfall-analytics": { title: "Entries by hour", view: EntryPanel },
  "heatmaps-dwell": { title: "Zone attention", view: ZonePanel },
  "queue-occupancy": { title: "Checkout queues", view: QueuePanel },
  "multi-store-view": { title: "Site ranking", view: SitePanel },
  "gender-age-recognition": { title: "Visitor mix (estimated)", view: MixPanel },
  "storefront-analytics": { title: "Pavement to doorway", view: DoorwayPanel },
  "real-time-occupancy": { title: "How full, by area", view: OccupancyPanel },
  "staff-exclusion": { title: "Entries with staff taken out", view: StaffPanel },
  "traffic-index": { title: "Index against your average (100)", view: IndexPanel },
  "sales-context": { title: "Bills against visitors", view: SalesPanel },
};

export const wave = (tick: number, seed: number, points: number) =>
  Array.from({ length: points }, (_, i) => 22 + Math.sin((i + tick + seed * 3) / 1.9) * 12 + Math.sin((i + tick) / 4.3 + seed) * 7);
export const path = (values: number[]) => values.map((v, i) => `${i ? "L" : "M"}${(i / (values.length - 1)) * 200} ${48 - v}`).join(" ");

/** The right-hand console: live figures, the role's own panel, a trend and the camera-to-action flow. */
function Console({ detail, page, tick }: { detail: RoleDetail; page: SolutionPageData; tick: number }) {
  const panel = panels[page.slug]!;
  const more = roleMore[page.slug]!;
  const trend = path(wave(tick, 1, 24));
  return (
    <div className="rp-panel">
      <div className="rp-panel-head"><strong>{panel.title}</strong><span><i aria-hidden="true" /> Sample view</span></div>
      <div className="rp-kpis">
        {detail.stats.slice(0, 3).map((s) => (
          <div key={s.label}><span>{s.label}</span><strong>{(s.value + (s.step ? (tick % 9) * s.step : 0)).toLocaleString("en-GB")}{s.suffix}</strong></div>
        ))}
      </div>
      <panel.view tick={tick} />
      <svg className="rp-trend" viewBox="0 0 200 50" preserveAspectRatio="none" role="img" aria-label="Activity trend (sample)">
        <path d={`${trend} L200 50 L0 50 Z`} className="area" />
        <path d={trend} className="line" />
      </svg>
      <p className="rp-toast" key={tick % more.feed.length}>{more.feed[tick % more.feed.length]}</p>
      <div className="rp-flow" aria-label={`Camera feeds, then CAMVORY AI, then: ${more.action}`}>
        <b>Your CCTV</b><span aria-hidden="true"><i /><i /></span><b className="core">CAMVORY AI</b><span aria-hidden="true"><i /><i /></span><b>{more.action}</b>
      </div>
    </div>
  );
}

function View({ detail, page }: { detail: RoleDetail; page: SolutionPageData }) {
  const tick = useTick(1800);
  const extra = solutionExtras[page.slug]!;
  const more = roleMore[page.slug]!;

  return (
    <>
      <section className="sp-hero">
        <div className="sp-hero-copy">
          <Link className="story-back-link" to="/"><ArrowLeft size={15} aria-hidden="true" /> Home</Link>
          <p className="eyebrow"><span className="eyebrow-line" /> {page.groupLabel.toUpperCase()}</p>
          <h1>{page.name}</h1>
          <p className="sp-headline">{page.headline}</p>
          <p className="sp-intro">{page.intro}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/contact">Book a demo <ArrowUpRight size={16} /></Link>
            <a className="button button-secondary" href={quoteUrl} target="_blank" rel="noreferrer">Get quote <ArrowUpRight size={16} /></a>
            <Link className="button button-secondary" to="/dashboard">See the dashboard <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <Console detail={detail} page={page} tick={tick} />
      </section>

      <section className="sp-section uc-pipe">
        <h2 className="sp-h2">How {page.name.toLowerCase()} works</h2>
        <ol>
          {extra.steps.map((step, i) => (
            <li key={step.title} className={tick % extra.steps.length === i ? "is-on" : ""}><b>{i + 1}</b><strong>{step.title}</strong><p>{step.text}</p></li>
          ))}
        </ol>
      </section>

      <SolutionCharts slug={page.slug} />

      <section className="sp-section">
          {page.image?.startsWith("/photos/") && <img className="rp-photo" src={page.image} alt="" loading="lazy" />}
          <div className="sp-cols">
            <div className="sp-col">
              <h2>The challenge</h2>
              <ul>{page.challenges.map((c) => <li key={c}><span className="x">!</span> {c}</li>)}</ul>
            </div>
            <div className="sp-col">
              <h2>What CAMVORY AI does</h2>
              <ul>{page.solutions.map((c) => <li key={c}><Check size={14} /> {c}</li>)}</ul>
            </div>
          </div>
        </section>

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

      <section className="sp-section">
        <h2 className="sp-h2">What gets measured</h2>
        <div className="rp-measures">
          {extra.kpis.map((kp, n) => {
            const values = wave(tick, n + 2, 18);
            const change = Math.round(values[17]! - values[11]!);
            return (
              <div key={kp.label}>
                <strong>{kp.label}</strong><span>{kp.note}</span>
                <svg viewBox="0 0 200 50" preserveAspectRatio="none" aria-hidden="true"><path d={path(values)} /></svg>
                <em className={change < 0 ? "down" : ""}>{change < 0 ? "▼" : "▲"} {Math.abs(change)}% (sample)</em>
              </div>
            );
          })}
        </div>
      </section>

      <section className="sp-section">
        <h2 className="sp-h2">Features for {page.name.toLowerCase()}</h2>
        <div className="rp-features">
          {detail.features.map((f, i) => (
            <article key={f.title} className={tick % detail.features.length === i ? "is-lit" : ""}>
              <span>0{i + 1}</span><h3>{f.title}</h3><p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sp-section">
        <div>
          <h2 className="sp-h2">Live activity</h2>
          <ul className="rp-feed">
            {[0, 1, 2, 3].map((i) => {
              const item = more.feed[(tick - i + more.feed.length * 100) % more.feed.length]!;
              return <li key={item}><i aria-hidden="true" /><span>{item}</span><em>{i ? `${i * 3} min ago` : "Just now"}</em></li>;
            })}
          </ul>
        </div>
      </section>

      <section className="sp-section">
        <div className="sp-consider">
          <h3>Good to know</h3>
          <ul>{extra.considerations.map((c) => <li key={c}><Check size={14} /> {c}</li>)}</ul>
        </div>
      </section>

      <section className="sp-section">
        <h2 className="sp-h2">Questions about {page.name.toLowerCase()}</h2>
        <div className="rp-faqs">
          {more.faqs.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}
        </div>
      </section>
    </>
  );
}

export default function UseCasePage({ page }: { page: SolutionPageData }) {
  return (
    <main className="story-site sp-site rp uc">
      <SiteHeader />
      <View key={page.slug} detail={roleDetails[page.slug]!} page={page} />
      <section className="sp-section">
        <h2 className="sp-h2">More {page.groupLabel.toLowerCase()}</h2>
        <div className="sp-links">
          {solutionPages.filter((p) => p.group === "use-case").map((p) => (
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
