import { useEffect, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Download, FileText } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

// Slide images are exported from public/company/CAMVORY_AI_Company_Deck.pptx.
// Re-export them (and the PDF) whenever the deck changes.
const slideTitles = [
  "Old cameras. New intelligence. Total control.",
  "The problem: footage nobody can watch",
  "Why people alone cannot solve it",
  "The problem on the shop floor",
  "It watches, analyses and tells you what to do",
  "Not a footfall counter. A complete business view",
  "Footfall and customer behaviour",
  "Heatmaps, dwell time and journeys",
  "Queues and changing rooms",
  "Best-selling areas and staff performance",
  "Live occupancy and store comparison",
  "Sales conversion and security alerts",
  "Your 10 to 15 year old cameras work like new",
  "How it works",
  "Your whole business in your pocket",
  "Real-time truth for leaders, anywhere in the world",
  "Fewer extra hands, more done",
  "Turn more visitors into customers",
  "Where CAMVORY AI sits in the market",
  "Who we sell to, and what we say first",
  "Four buyers, four promises",
  "Four messages we repeat everywhere",
  "Every space. Every movement. One view.",
  "Retail stores and marts",
  "Shopping malls",
  "Warehouses",
  "Security",
  "Others record. We understand.",
  "Where others fail",
  "Why we are better",
  "Our USP: cost-effective",
  "Build a brand customers trust",
  "Start small, scale with confidence",
  "Land, prove, expand",
  "Simple to buy, easy to scale",
  "Your cameras have been watching for years. Now let them work.",
];

const slideSrc = (index: number) => `/company/slides/slide-${String(index + 1).padStart(2, "0")}.jpg`;

const facts = [
  { title: "What we do", text: "We turn the CCTV you already have into footfall, queue, occupancy and behaviour insight." },
  { title: "Who it is for", text: "Retail stores, marts and malls, warehouses, security teams and busy public spaces." },
  { title: "Where we work", text: "Canada, India, the United States, London and the UAE." },
];

export default function About() {
  const [current, setCurrent] = useState(0);
  const last = slideTitles.length - 1;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const go = (index: number) => setCurrent(Math.min(last, Math.max(0, index)));
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") go(current - 1);
    if (event.key === "ArrowRight") go(current + 1);
  };

  return (
    <main className="story-site co-site">
      <SiteHeader />

      <section className="co-hero">
        <div className="co-hero-inner">
          <div>
            <p className="co-kicker">ABOUT THE COMPANY</p>
            <h1>Your cameras already see it.<br /><em>We make it count.</em></h1>
            <p>CAMVORY AI INC. turns existing CCTV into retail intelligence, without replacing your camera infrastructure.</p>
          </div>
          <img src="/photos/ops-briefing.webp" alt="Back-office screens showing live store camera views" width={1344} height={756} />
        </div>
      </section>

      <section className="co-facts">
        {facts.map((fact) => (
          <article key={fact.title}>
            <h2>{fact.title}</h2>
            <p>{fact.text}</p>
          </article>
        ))}
      </section>

      <h2 className="co-deck-title">Our company presentation</h2>
      <section className="about-deck" aria-label="Company presentation" onKeyDown={onKeyDown}>
        <img className="about-slide" src={slideSrc(current)} alt={`Slide ${current + 1}: ${slideTitles[current]}`} width={1280} height={720} />
        <div className="about-controls">
          <button type="button" className="button button-secondary" onClick={() => go(current - 1)} disabled={current === 0}>
            <ArrowLeft size={15} aria-hidden="true" /> Previous
          </button>
          <span aria-live="polite">{current + 1} / {slideTitles.length}</span>
          <button type="button" className="button button-secondary" onClick={() => go(current + 1)} disabled={current === last}>
            Next <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
        <div className="about-downloads">
          <a className="button button-primary" href="/company/CAMVORY_AI_Company_Deck.pptx" download>
            Download presentation (PPT) <Download size={15} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="/company/CAMVORY_AI_Company_Deck.pdf" target="_blank" rel="noreferrer">
            View as PDF <FileText size={15} aria-hidden="true" />
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
