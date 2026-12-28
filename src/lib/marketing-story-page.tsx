import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, BookOpen, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export type MarketingStorySection = {
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
};

type MarketingStoryPageProps = {
  category: string;
  title: string;
  introduction: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageCaption: string;
  notice?: string;
  sections: readonly MarketingStorySection[];
  closing: ReactNode;
  back?: { to: string; label: string };
};

export function MarketingStoryPage({
  category,
  title,
  introduction,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  imageCaption,
  notice,
  sections,
  closing,
  back = { to: "/#journal", label: "Back to Guides & Stories" },
}: MarketingStoryPageProps) {
  return (
    <main className="story-site">
      <SiteHeader />

      <article className="story-article">
        <Link className="story-back-link" to={back.to}>
          <ArrowLeft size={15} aria-hidden="true" /> {back.label}
        </Link>
        <div className="story-intro">
          <p className="story-kicker"><BookOpen size={15} aria-hidden="true" /> {category}</p>
          <h1>{title}</h1>
          <p className="story-dek">{introduction}</p>
          {notice && <p className="story-notice"><ShieldCheck size={17} aria-hidden="true" />{notice}</p>}
        </div>

        <figure className="story-cover">
          <img
            src={image}
            alt={imageAlt}
            width={imageWidth}
            height={imageHeight}
            fetchPriority="high"
          />
          <figcaption>{imageCaption}</figcaption>
        </figure>

        <div className="story-body">
          {sections.map((section, index) => (
            <section className="story-section" key={section.heading}>
              <span className="story-section-index">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && (
                  <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                )}
              </div>
            </section>
          ))}
          <section className="story-closing">
            <p className="story-kicker">A PRACTICAL NEXT STEP</p>
            {closing}
            <Link className="button button-primary" to="/#contact">
              Discuss your cameras <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </section>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}