const flowCover = "/pages/57.png";
import { MarketingStoryPage, type MarketingStorySection } from "@/lib/marketing-story-page";

const sections: MarketingStorySection[] = [
  {
    heading: "The operational question: when does the entrance become busy?",
    paragraphs: [
      "This illustrative public-space scenario follows an operator responsible for a large visitor venue. The team wants a more consistent view of arrival peaks and occupancy patterns so it can review staffing and crowd-flow plans.",
      "It is a conceptual workflow—not a case study from a named temple, venue or customer, and it includes no measured performance claim.",
    ],
  },
  {
    heading: "Review entrance views and counting boundaries",
    paragraphs: [
      "The initial assessment lists public entrances, exit paths, existing camera views, expected crowd conditions and the applicable privacy notices. Each view is checked for obstructions, close group overlap, lighting changes and any areas the operator does not want analysed.",
      "Where an existing view cannot support the chosen count, the operator can adjust the view, use another feed, choose a simpler measure or consider a dedicated counter.",
    ],
  },
  {
    heading: "Agree on occupancy rules before showing a live number",
    paragraphs: [
      "A live occupancy estimate depends on reliable entry and exit counts, a defined starting value and agreed handling for closed entrances, missed feeds and exceptional events. Operational owners should agree on how to interpret the estimate before using it for decisions.",
      "Capacity thresholds, waiting-time estimates and digital signage require their own configuration and supported connections. They should not be represented as active until they have been tested at the venue.",
    ],
    bullets: [
      "Identify every entrance included in the running total.",
      "Define when and how the occupancy count is reconciled.",
      "Test alerts and signage before relying on them during busy periods.",
    ],
  },
  {
    heading: "Use aggregate patterns to review crowd-flow plans",
    paragraphs: [
      "After sample counts are validated, operators can review arrival timing and overall traffic patterns to plan shifts, opening procedures and visitor information. The analytics support review; on-site teams remain responsible for safety decisions and incident response.",
      "The operating context matters: events, weather, local schedules, and temporary closures can change a day’s traffic. Explain those factors when comparing periods.",
    ],
  },
  {
    heading: "Privacy starts with a clear purpose",
    paragraphs: [
      "Use an anonymous counting approach when aggregate flow is the goal, limit access to the resulting metrics and review notice, retention and local legal obligations with the venue operator. This use case does not require identifying visitors.",
      "Whether a particular deployment satisfies local rules depends on the camera setup, the data actually processed and the organization’s practices. Seek the venue’s privacy or legal review instead of relying on a blanket compliance claim.",
    ],
  },
];

export default function PublicSpaceFlowCaseStudy() {
  return (
    <MarketingStoryPage
      category="ILLUSTRATIVE CASE STUDY · PUBLIC-SPACE FLOW"
      title="A thoughtful way to plan visitor flow in a busy public space."
      introduction="A venue-planning scenario that starts with existing camera views, clear occupancy rules and anonymous arrival patterns."
      image={flowCover}
      imageAlt="A busy store floor viewed from above with ceiling cameras and anonymous flow heatmaps."
      imageWidth={379}
      imageHeight={331}
      imageCaption="Illustrative visual: aggregate movement and entrance counts, not visitor identities."
      notice="Illustrative workflow only — not a named venue deployment or a published customer result."
      sections={sections}
      closing={<p>Validate the chosen views and on-site counting rules before relying on an occupancy estimate or publishing it on signage.</p>}
    />
  );
}