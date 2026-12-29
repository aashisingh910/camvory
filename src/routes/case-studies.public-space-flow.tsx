const cover = "/camvory-public-space-counting.webp";
import { Bell, Camera, ClipboardCheck, Clock, DoorOpen, Gauge, Landmark, Ruler, Search, ShieldCheck, Users } from "lucide-react";
import CaseStudyPage, { type CaseStudy } from "@/components/CaseStudyPage";

const sections: CaseStudy["sections"] = [
  {
    icon: Clock,
    heading: "The operational question: when does the entrance become busy?",
    paragraphs: [
      "This illustrative public-space scenario follows an operator responsible for a large visitor venue. The team wants a more consistent view of arrival peaks and occupancy patterns so it can review staffing and crowd-flow plans.",
      "It is a conceptual workflow—not a case study from a named temple, venue or customer, and it includes no measured performance claim.",
    ],
  },
  {
    icon: DoorOpen,
    heading: "Review entrance views and counting boundaries",
    paragraphs: [
      "The initial assessment lists public entrances, exit paths, existing camera views, expected crowd conditions and the applicable privacy notices. Each view is checked for obstructions, close group overlap, lighting changes and any areas the operator does not want analysed.",
      "Where an existing view cannot support the chosen count, the operator can adjust the view, use another feed, choose a simpler measure or consider a dedicated counter.",
    ],
  },
  {
    icon: Gauge,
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
    icon: Users,
    heading: "Use aggregate patterns to review crowd-flow plans",
    paragraphs: [
      "After sample counts are validated, operators can review arrival timing and overall traffic patterns to plan shifts, opening procedures and visitor information. The analytics support review; on-site teams remain responsible for safety decisions and incident response.",
      "The operating context matters: events, weather, local schedules, and temporary closures can change a day’s traffic. Explain those factors when comparing periods.",
    ],
  },
  {
    icon: ShieldCheck,
    heading: "Privacy starts with a clear purpose",
    paragraphs: [
      "Use an anonymous counting approach when aggregate flow is the goal, limit access to the resulting metrics and review notice, retention and local legal obligations with the venue operator. This use case does not require identifying visitors.",
      "Whether a particular deployment satisfies local rules depends on the camera setup, the data actually processed and the organization’s practices. Seek the venue’s privacy or legal review instead of relying on a blanket compliance claim.",
    ],
  },
];

const study: CaseStudy = {
  category: "ILLUSTRATIVE CASE STUDY · PUBLIC-SPACE FLOW",
  title: "A thoughtful way to plan visitor flow in a busy public space.",
  introduction: "A venue-planning scenario that starts with existing camera views, clear occupancy rules and anonymous arrival patterns.",
  imageAlt: "A busy store floor viewed from above with ceiling cameras and anonymous flow heatmaps.",
  imageCaption: "Illustrative visual: aggregate movement and entrance counts, not visitor identities.",
  notice: "Illustrative workflow only — not a named venue deployment or a published customer result.",
  image: cover,
  sections,
  closing: "Validate the chosen views and on-site counting rules before relying on an occupancy estimate or publishing it on signage.",
  glance: [
    [Landmark, "Site", "Large public visitor venue"],
    [Search, "Question", "When does the entrance get busy?"],
    [Camera, "Cameras", "Existing entrance and exit views"],
    [Ruler, "Measures", "Arrivals, exits, occupancy estimate"],
  ],
  flow: [
    [DoorOpen, "List entrances", "Every way in and out, and its camera view."],
    [ClipboardCheck, "Set the rules", "Starting value, closures and missed feeds."],
    [Gauge, "Validate counts", "Check samples before showing a live number."],
    [Bell, "Test alerts", "Thresholds and signage, tried on site."],
    [Users, "Plan crowd flow", "Shifts, opening steps and visitor information."],
  ],
  diagram: { scene: 8, title: "Visitor flow", caption: "Illustration: entries and exits kept against a limit that the venue chooses." },
  checklist: { title: "Before relying on a live number", items: ["Every entrance included", "Starting value defined", "Reconciliation time agreed", "Missed feeds handled", "Alerts tested", "Signage tested", "Privacy notice reviewed", "Retention agreed"] },
  other: { to: "/case-studies/store-journey", label: "Next scenario: store journey" },
};

export default function PublicSpaceFlowCaseStudy() {
  return <CaseStudyPage study={study} />;
}
