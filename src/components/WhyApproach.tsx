import { useEffect, useRef, useState } from "react";
import { ArrowRight, Camera, Check, Eye, EyeOff, Layers, MapPinned, Radio, Rocket, Store, Target, TrendingUp, UsersRound, Clock3, IndianRupee } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);

/* ------------------------------------------------------------------ */
/* Video you watch vs video you measure                                */
/* ------------------------------------------------------------------ */
const feeds = [
  { name: "Entrance", id: "fOWLQbaZwUc" },
  { name: "Checkout", id: "KMJS66jBtVQ" },
  { name: "Apparel", id: "-1bRhYjw1qE" },
  { name: "Promo zone", id: "B9xQM8GEiYk" },
  { name: "Fitting area", id: "-8zyEwAa50Q" },
  { name: "Back door", id: "G50KOaQqM-k" },
] as const;
const MALL_SEE = "O7iV4kO8z6I";
const embedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1&modestbranding=1&rel=0&disablekb=1&iv_load_policy=3`;
const pillars = [
  { icon: Target, title: "Identify", text: "Surface the quiet zones, busy doors and long waits that manual counts miss.", tone: "oklch(0.58 0.14 165)" },
  { icon: Radio, title: "Respond", text: "Use live thresholds to help teams react while a busy period is still happening.", tone: "oklch(0.64 0.17 150)" },
  { icon: TrendingUp, title: "Adapt", text: "Compare layouts, promotions and opening hours against real visitor patterns.", tone: "oklch(0.72 0.18 138)" },
  { icon: Layers, title: "Scale", text: "Roll proven practices out across locations from one consistent view.", tone: "oklch(0.78 0.17 128)" },
] as const;

export function WhyShowcase() {
  const [measure, setMeasure] = useState(false);
  const [counts, setCounts] = useState<number[]>(() => feeds.map((_, i) => (i === 0 ? Math.round(rand(48, 64)) : Math.round(rand(3, 18)))));
  const [hot, setHot] = useState(0);
  const [inView, setInView] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Mount the videos only once the panel is near the viewport.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") { setInView(true); return; }
    const io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { setInView(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Flip between "watch" and "measure" on its own; a click restarts the timer.
  useEffect(() => {
    const id = window.setTimeout(() => setMeasure((m) => !m), 4800);
    return () => window.clearTimeout(id);
  }, [measure]);
  useEffect(() => {
    const id = window.setInterval(() => {
      setCounts((c) => c.map((n, i) => (i === 0 ? clamp(n + Math.round(rand(-3, 4)), 40, 90) : clamp(n + Math.round(rand(-2, 2.6)), 0, 26))));
      setHot((h) => (h + 1) % pillars.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="why-section section-wrap" id="why" aria-labelledby="why-title">
      <div className="section-intro">
        <p className="eyebrow"><span className="eyebrow-line" /> WHY VISION INTELLIGENCE MATTERS</p>
        <h2 id="why-title">Video you watch is video you miss.<br /><em>Video you measure is a decision.</em></h2>
      </div>

      <div ref={stageRef} className={`wm-stage${measure ? " is-measure" : ""}`}>
        <div className="wm-toggle" role="group" aria-label="Compare watching with measuring">
          <button type="button" className={!measure ? "active" : ""} aria-pressed={!measure} onClick={() => setMeasure(false)}><EyeOff size={15} /> Video you watch</button>
          <button type="button" className={measure ? "active" : ""} aria-pressed={measure} onClick={() => setMeasure(true)}><Eye size={15} /> Video you measure</button>
          <span className="wm-thumb" aria-hidden="true" />
        </div>
        <div className="wm-grid">
          {feeds.map((feed, i) => (
            <div className="wm-tile" key={feed.id}>
              <img className="wm-thumb-img" src={`https://i.ytimg.com/vi/${feed.id}/hqdefault.jpg`} alt="" loading="lazy" />
              {inView && (
                <iframe
                  className="wm-video"
                  src={embedUrl(feed.id)}
                  title={`CCTV footage: ${feed.name}`}
                  loading="lazy"
                  allow="autoplay; encrypted-media; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  tabIndex={-1}
                />
              )}
              <span className="wm-shade" aria-hidden="true" />
              <span className="wm-scan" aria-hidden="true" />
              <div className="wm-top"><Camera size={13} /> {feed.name}<i className="wm-rec" /></div>
              <div className="wm-body">
                <div className="wm-raw"><EyeOff size={18} /><span>Recorded · not reviewed</span></div>
                <div className="wm-measured">
                  <b><AnimatedNumber value={counts[i] ?? 0} /></b>
                  <span>people in view</span>
                  <em>{(counts[i] ?? 0) > 16 ? "Busy" : (counts[i] ?? 0) > 8 ? "Steady" : "Quiet"}</em>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="wm-caption" key={String(measure)}>
          {measure ? "The same six CCTV feeds, turned into live counts, flow and alerts your team can act on." : "Footage piles up. Nobody can watch every feed, all day — so moments are missed."}
        </p>
      </div>

      <div className="why-grid">
        {pillars.map((w, i) => {
          const Icon = w.icon;
          return (
            <article className={`why-card${hot === i ? " lit" : ""}`} key={w.title} style={{ ["--tone" as string]: w.tone }}>
              <span className="why-no">0{i + 1}</span>
              <span className="why-icon"><Icon size={22} /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* See more. Know more. Do more.                                       */
/* ------------------------------------------------------------------ */
const steps = [
  { icon: Eye, tag: "Detect", title: "See more", text: "Turn the cameras already on your walls into a measured view of arrivals, movement and busy areas." },
  { icon: Layers, tag: "Understand", title: "Know more", text: "Add context—time, zone, store and sales data—so a number becomes something your team can explain." },
  { icon: Rocket, tag: "Act", title: "Do more", text: "Act on queues, staffing, layout and campaigns with evidence rather than guesswork." },
] as const;

const stepNotes = [
  [
    { title: "1 · Existing camera", text: "Live feed from a CCTV camera already on the wall" },
    { title: "2 · People detected", text: "Each person is found and followed anonymously" },
    { title: "3 · Live count", text: "The total updates as people walk through the view" },
  ],
  [
    { title: "In the video", text: "The same mall feed, now matched to time, zone and site" },
    { title: "Why it matters", text: "Context turns a count into something your team can explain" },
  ],
  [
    { title: "In the video", text: "Patterns seen in the feed, such as a crowded atrium, drive the suggestions" },
    { title: "Your team", text: "Actions are suggested; people decide and do the work" },
  ],
] as const;
const Notes = ({ step }: { step: number }) => (
  <div className="ap-notes">
    {stepNotes[step]!.map((n, i) => (
      <div key={n.title} className={`ap-float ${i % 2 ? "right" : "left"}`} style={{ animationDelay: `${i * 0.9}s` }}>
        <b>{n.title}</b><span>{n.text}</span>
      </div>
    ))}
  </div>
);
const layers = [
  { icon: Clock3, label: "Time", value: "1:00 PM peak" },
  { icon: MapPinned, label: "Zone", value: "Atrium" },
  { icon: Store, label: "Site", value: "Main mall" },
  { icon: IndianRupee, label: "Sales", value: "POS matched" },
];
const actions = ["Station a greeter at the atrium entrance", "Move staff toward the food court", "Promote a store near the escalators"];

export function ApproachShowcase({ ctaHref }: { ctaHref: string }) {
  const [active, setActive] = useState(0);
  const [entered, setEntered] = useState(412);
  const [done, setDone] = useState<number[]>([]);
  const [vis, setVis] = useState(false);
  const visRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = visRef.current;
    if (!el || typeof IntersectionObserver === "undefined") { setVis(true); return; }
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setVis(true); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), 5200);
    return () => window.clearTimeout(id);
  }, [active]);
  useEffect(() => {
    const id = window.setInterval(() => setEntered((n) => n + Math.round(rand(1, 4))), 1500);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => { if (active === 2) setDone([]); }, [active]);
  useEffect(() => {
    if (active !== 2) return;
    const ids = actions.map((_, i) => window.setTimeout(() => setDone((d) => (d.includes(i) ? d : [...d, i])), 1300 + i * 1100));
    return () => ids.forEach((t) => window.clearTimeout(t));
  }, [active]);

  return (
    <section className="approach-section" id="approach" aria-labelledby="approach-title">
      <div className="section-wrap">
        <div className="section-intro">
          <p className="eyebrow"><span className="eyebrow-line" /> OUR APPROACH</p>
          <h2 id="approach-title">See more. Know more.<br /><em>Do more.</em></h2>
        </div>

        <div className="ap-layout">
          <div className="ap-steps" role="tablist" aria-label="Our approach">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <button type="button" role="tab" aria-selected={i === active} key={s.title} className={`ap-step${i === active ? " active" : i < active ? " past" : ""}`} onClick={() => setActive(i)}>
                  <span className="ap-no">0{i + 1}</span>
                  <span className="ap-icon"><Icon size={22} /></span>
                  <span className="ap-copy"><em>{s.tag}</em><strong>{s.title}</strong><small>{s.text}</small></span>
                  {i === active && <i className="ap-progress" key={`bar${active}`} />}
                </button>
              );
            })}
            <a className="ap-cta" href={ctaHref} target="_blank" rel="noreferrer">Get a demo <ArrowRight size={16} /></a>
          </div>

          <div className="ap-visual" ref={visRef}>
            <img className="ap-photo" src={`https://i.ytimg.com/vi/${MALL_SEE}/hqdefault.jpg`} alt="" loading="lazy" />
            {vis && (
              <iframe className="ap-video" src={embedUrl(MALL_SEE)} title="Shopping mall footage" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" tabIndex={-1} />
            )}
            <span className="ap-grid" aria-hidden="true" />
            <div className="ap-stage" key={active}>
              {active === 0 && (
                <div className="ap-scene">
                  <Notes step={0} />
                  <div className="ap-hud"><UsersRound size={15} /> Entered today <b><AnimatedNumber value={entered} /></b></div>
                </div>
              )}
              {active === 1 && (
                <div className="ap-know">
                  <Notes step={1} />
                  <div className="ap-layers">
                    {layers.map((l, i) => {
                      const Icon = l.icon;
                      return <span key={l.label} className="ap-layer" style={{ animationDelay: `${i * 0.35}s` }}><Icon size={15} /><small>{l.label}</small><b>{l.value}</b><Check size={14} /></span>;
                    })}
                  </div>
                  <div className="ap-insight" style={{ animationDelay: "1.6s" }}>
                    <small>What the team now knows</small>
                    <strong>Atrium dwell is 38% above the mall average at 1 PM, and about 1 in 5 visitors reach the food court.</strong>
                    <span>Sample insight</span>
                  </div>
                </div>
              )}
              {active === 2 && (
                <div className="ap-do">
                  <Notes step={2} />
                  {actions.map((a, i) => (
                    <div className={`ap-action${done.includes(i) ? " done" : ""}`} key={a} style={{ animationDelay: `${i * 0.25}s` }}>
                      <span className="ap-check">{done.includes(i) ? <Check size={16} /> : <i />}</span>
                      <span>{a}</span>
                      <em>{done.includes(i) ? "Done" : "Suggested"}</em>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
