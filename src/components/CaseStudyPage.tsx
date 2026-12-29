import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, ShieldCheck, type LucideIcon } from "lucide-react";
import FlowScene from "@/components/FlowScene";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import type { MarketingStorySection } from "@/lib/marketing-story-page";

export type CaseStudy = {
  category: string;
  /** Section headings, as [small label, heading, highlighted words]. */
  headings?: { flow: readonly [string, string, string]; detail: readonly [string, string, string] };
  title: string;
  introduction: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  notice: string;
  glance: readonly (readonly [LucideIcon, string, string])[];
  flow: readonly (readonly [LucideIcon, string, string])[];
  diagram: { scene: number; title: string; caption: string };
  sections: readonly (MarketingStorySection & { icon: LucideIcon })[];
  checklist: { title: string; items: readonly string[] };
  closing: string;
  other: { to: string; label: string };
};

/* Shades for the shared capability drawing. */
const drawing = { "--l": "#e6f6ec", "--m": "#a9dcbc", "--d": "#146c43" } as CSSProperties;

const caseHeadings: NonNullable<CaseStudy["headings"]> = { flow: ["THE WORKFLOW", "How the scenario", "runs."], detail: ["IN DETAIL", "From question to", "practical test."] };

export default function CaseStudyPage({ study }: { study: CaseStudy }) {
  const { flow, detail } = study.headings ?? caseHeadings;
  return (
    <main className="story-site cs-site">
      <SiteHeader />
      <article className="cs-wrap">
        <Link className="story-back-link" to="/#journal"><ArrowLeft size={15} aria-hidden="true" /> Back to Guides & Stories</Link>

        <header className="cs-hero">
          <div>
            <p className="story-kicker"><BookOpen size={15} aria-hidden="true" /> {study.category}</p>
            <h1>{study.title}</h1>
            <p className="cs-dek">{study.introduction}</p>
            <p className="cs-notice"><ShieldCheck size={16} aria-hidden="true" />{study.notice}</p>
          </div>
          <figure>
            <img src={study.image} alt={study.imageAlt} fetchPriority="high" />
            <figcaption>{study.imageCaption}</figcaption>
          </figure>
        </header>

        <ul className="cs-glance" aria-label="At a glance">
          {study.glance.map(([Icon, label, value]) => (
            <li key={label}><span><Icon size={18} aria-hidden="true" /></span><small>{label}</small><strong>{value}</strong></li>
          ))}
        </ul>

        <section aria-labelledby="cs-flow">
          <p className="eyebrow"><span className="eyebrow-line" /> {flow[0]}</p>
          <h2 id="cs-flow" className="cs-h2">{flow[1]} <em>{flow[2]}</em></h2>
          <ol className="cs-flow">
            {study.flow.map(([Icon, title, text]) => (
              <li key={title}><span><Icon size={18} aria-hidden="true" /></span><strong>{title}</strong><p>{text}</p></li>
            ))}
          </ol>
          <figure className="cs-diagram" style={drawing}>
            <div className="px-draw"><FlowScene index={study.diagram.scene} title={study.diagram.title} /></div>
            <figcaption>{study.diagram.caption}</figcaption>
          </figure>
        </section>

        <section aria-labelledby="cs-detail">
          <p className="eyebrow"><span className="eyebrow-line" /> {detail[0]}</p>
          <h2 id="cs-detail" className="cs-h2">{detail[1]} <em>{detail[2]}</em></h2>
          <div className="cs-sections">
            {study.sections.map(({ icon: Icon, heading, paragraphs, bullets }) => (
              <section key={heading}>
                <span><Icon size={18} aria-hidden="true" /></span>
                <h3>{heading}</h3>
                {paragraphs.map((p) => <p key={p}>{p}</p>)}
                {bullets && <ul>{bullets.map((b) => <li key={b}><Check size={14} aria-hidden="true" />{b}</li>)}</ul>}
              </section>
            ))}
          </div>
        </section>

        <section className="cs-check">
          <h2>{study.checklist.title}</h2>
          <ul>{study.checklist.items.map((item) => <li key={item}><Check size={14} aria-hidden="true" />{item}</li>)}</ul>
        </section>

        <section className="cs-close">
          <div><p className="story-kicker">A PRACTICAL NEXT STEP</p><p>{study.closing}</p></div>
          <Link className="button button-primary" to="/#contact">Discuss your cameras <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link className="cs-other" to={study.other.to}>{study.other.label} <ArrowRight size={14} aria-hidden="true" /></Link>
        </section>
      </article>
      <SiteFooter />
    </main>
  );
}
