import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { setupHeading, setupSteps } from "@/lib/setup-steps";

const stages = [
  { place: "Outside the store", question: "Does the window stop people?", name: "Storefront analytics", slug: "storefront-analytics" },
  { place: "At the entrance", question: "How many real customers came in?", name: "People counting", slug: "footfall-analytics" },
  { place: "Who visits", question: "What is the age and gender mix, in aggregate?", name: "Gender & age recognition", slug: "gender-age-recognition" },
  { place: "Browsing", question: "Where do they go and pause?", name: "Heatmap & zone analytics", slug: "heatmaps-dwell" },
  { place: "At the checkout", question: "Is the queue about to cost a sale?", name: "Queue management", slug: "queue-occupancy" },
];

const JourneyFlow = lazy(() => import("@/components/JourneyFlow"));

export default function CustomerJourney() {
  return (
    <section className="section-wrap journey-section" id="process" aria-labelledby="journey-title">
      <p className="eyebrow"><span className="eyebrow-line" /> THE CUSTOMER JOURNEY</p>
      <h2 id="journey-title" className="journey-title">From the pavement to<br /><em>the point of purchase.</em></h2>
      <div className="journey-wrap">
        <Suspense fallback={<p className="sp-note">Loading diagram…</p>}>
          <JourneyFlow />
        </Suspense>
      </div>
      {/* Small screens get the same steps and stages as lists. */}
      <div className="journey-setup">
        <h3>{setupHeading.title}</h3>
        <p>{setupHeading.text}</p>
        <ol>
          {setupSteps.map((step) => <li key={step.title}><strong>{step.title}</strong> <span>{step.short}</span></li>)}
        </ol>
      </div>
      <ol className="journey-steps">
        {stages.map((stage, index) => (
          <li key={stage.slug}>
            <span>{String(index + 1).padStart(2, "0")} · {stage.place}</span>
            <strong>{stage.question}</strong>
            <Link to={`/solutions/use-case/${stage.slug}`}>{stage.name} <ArrowRight size={14} aria-hidden="true" /></Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
