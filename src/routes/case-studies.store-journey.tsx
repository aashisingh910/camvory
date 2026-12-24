const journeyCover = "/pages/58.png";
import { MarketingStoryPage, type MarketingStorySection } from "@/lib/marketing-story-page";

const sections: MarketingStorySection[] = [
  {
    heading: "The question: where does the store journey lose its thread?",
    paragraphs: [
      "In this illustrative multi-department store scenario, the operations team already knows how many visitors enter. What they do not have is a consistent picture of which areas visitors reach, where paths turn back and when checkout queues appear.",
      "The scenario is a planning example, not a claim about a named customer or measured business outcome.",
    ],
  },
  {
    heading: "Start with the camera and floor plan",
    paragraphs: [
      "The team maps entrances, selected departments and checkout areas, then reviews available CCTV views for clarity and overlap. Only camera views that are suitable for the intended measure are chosen for the pilot.",
      "A camera that can count an entrance may not see enough of an aisle to support a useful zone or path analysis. The floor plan and privacy requirements shape which measures are included.",
    ],
  },
  {
    heading: "Build a baseline before changing the layout",
    paragraphs: [
      "The pilot records agreed anonymous measures over representative operating periods: entrance counts, configured zone visits, dwell patterns and observed queue conditions. The team validates selected samples before using those patterns as a baseline.",
      "If sales context is relevant, a compatible POS connection is assessed separately. A visit or zone dwell is not treated as a completed transaction unless the data can support that comparison.",
    ],
    bullets: [
      "Choose the locations and measures before the measurement period begins.",
      "Record known view limits, missing feeds and store-layout changes.",
      "Compare equivalent time windows and consider seasonal or campaign differences.",
    ],
  },
  {
    heading: "Turn the observation into a test",
    paragraphs: [
      "Suppose visitors repeatedly reverse direction before reaching a selected department. The team can review signage, display placement or staff coverage and test one change while continuing to observe the same configured measures.",
      "The purpose is to help a store team form and evaluate a practical hypothesis—not to infer intent from a camera path or claim a guaranteed lift in sales.",
    ],
  },
  {
    heading: "What a real case study should report",
    paragraphs: [
      "A customer-approved result should describe the site type, time period, camera coverage, counting method, validation approach, data connections and limitations. Any operational or conversion outcome should be measured and approved for publication.",
      "Until those facts are available, this page remains an illustrative workflow. It shows how existing feeds may inform a pilot without implying customer results that CAMVORY AI has not provided.",
    ],
  },
];

export default function StoreJourneyCaseStudy() {
  return (
    <MarketingStoryPage
      category="ILLUSTRATIVE CASE STUDY · STORE JOURNEYS"
      title="From entrance totals to a clearer view of the store journey."
      introduction="A planning scenario for a multi-department retailer asking which parts of its floor visitors reach, where they pause and where the journey turns back."
      image={journeyCover}
      imageAlt="A store analytics dashboard with zone heatmaps, dwell time and movement patterns beside validated camera views."
      imageWidth={374}
      imageHeight={331}
      imageCaption="Illustrative visual: visitor paths are represented as anonymous movement patterns."
      notice="Illustrative workflow only — this is not a named client deployment or a published performance result."
      sections={sections}
      closing={<p>Have an approved CAMVORY customer outcome to publish? A real case study should use site evidence and figures cleared by that customer.</p>}
    />
  );
}