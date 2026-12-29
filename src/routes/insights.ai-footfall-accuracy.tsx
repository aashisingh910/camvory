const cover = "/pages/21.png";
import { Camera, Cctv, ClipboardCheck, Gauge, Repeat, Ruler, Scale, Search, ShieldCheck, Users } from "lucide-react";
import CaseStudyPage, { type CaseStudy } from "@/components/CaseStudyPage";

const sections: CaseStudy["sections"] = [
  {
    icon: Gauge,
    heading: "There is no single accuracy figure for every store",
    paragraphs: [
      "A counter performs within a particular view, under particular conditions. Entry layout, camera angle, lighting, traffic density, overlap, obstructions and the analytics configuration all matter.",
      "A useful evaluation describes the location and measure being checked, samples more than one operating period, and compares system output with an agreed validation method. A vendor-wide percentage without that context is difficult to apply to your site.",
    ],
  },
  {
    icon: Scale,
    heading: "Infrared counters and video analytics answer different questions",
    paragraphs: [
      "A well-placed infrared counter may be a dependable and simple choice for a narrow entrance count. Camera-based analytics can use supported views to explore additional context such as configured zones, dwell patterns or movement through a store.",
      "Those extra capabilities depend on the camera view and the model. They should not be read as a promise that video is always more accurate than a standalone sensor; test both against the actual task and environment.",
    ],
  },
  {
    icon: Search,
    heading: "Check the details that change a count",
    paragraphs: [
      "Before selecting a method, walk the entrance and sales floor at different times of day. Look for groups entering shoulder to shoulder, children near adults, reflections, queues that cover a counting line, carts, display changes and blind spots.",
      "For in-store movement, check whether the camera sees the floor area clearly enough for the planned zones. An entrance camera that produces a clean count may not provide a useful customer path or display-level dwell view.",
    ],
    bullets: [
      "One clean, unobstructed view for every entrance and exit being measured.",
      "A stream that meets the selected analytics requirements and stays available.",
      "A validation sample during both quieter and busier conditions.",
      "A documented re-check after camera, lighting, fixture or layout changes.",
    ],
  },
  {
    icon: ClipboardCheck,
    heading: "Validate patterns, not just a single moment",
    paragraphs: [
      "A short manual comparison can reveal a misaligned line or a missed direction. Repeat the check at representative busy periods, document the counting rules and make sure entry, exit and group scenarios are interpreted consistently.",
      "Compare totals across equivalent time windows. If counts and manual observations diverge, diagnose the view and setup before using a trend to change staff schedules or make a sales claim.",
    ],
  },
  {
    icon: Cctv,
    heading: "Use existing CCTV as a starting point—not an assumption",
    paragraphs: [
      "An existing IP camera or NVR may offer a supported stream without changing the camera itself. Access, camera make and model, stream quality, network rules and field of view still need review for each location.",
      "Where a view is unsuitable, possible options include adjusting its position, using another existing feed, limiting the analytics to a suitable measure, or adding a dedicated sensor. The right choice depends on the space, privacy requirements and operational goal.",
    ],
  },
  {
    icon: ShieldCheck,
    heading: "Keep the pilot measurable and privacy-aware",
    paragraphs: [
      "Define the question, selected entrances and zones, validation sample, people who can see results, retention period and response process before a trial. Use anonymous aggregate counts when individual identification is not required.",
      "Coordinate notices and data handling with the organization responsible for each location. A counting system does not automatically make every camera deployment compliant; local requirements and operating practices still matter.",
    ],
  },
];

const guide: CaseStudy = {
  category: "RETAIL FIELD GUIDE · COUNTING ACCURACY",
  title: "A footfall count is only as good as the view behind it.",
  introduction: "A practical look at how camera angle, crowd conditions and validation affect people counting—and where existing CCTV analytics and dedicated sensors each fit.",
  imageAlt: "A furniture showroom entrance with ceiling cameras and overlays showing entries, exits and browsing zones.",
  imageCaption: "Evaluate the actual camera view and traffic conditions—not just a generic accuracy claim.",
  image: cover,
  sections,
  closing: "For a meaningful comparison, test the counting method against the entrance and traffic conditions you actually operate.",
  notice: "No single accuracy figure applies to every store. Measure it on your own site and traffic.",
  glance: [
    [Users, "For", "Teams comparing counting methods"],
    [Search, "Question", "How accurate will it be here?"],
    [Scale, "Compare", "Camera analytics and door sensors"],
    [Ruler, "Check", "Samples at quiet and busy times"],
  ],
  headings: { flow: ["HOW TO TEST", "Checking a count,", "step by step."], detail: ["THE GUIDE", "What changes a", "count."] },
  flow: [
    [Search, "Walk the site", "Look at the entrance at different times of day."],
    [Camera, "Pick the view", "Clean and unobstructed for every entrance."],
    [ClipboardCheck, "Agree the rules", "How entries, exits and groups are counted."],
    [Gauge, "Sample and compare", "System output against a manual count."],
    [Repeat, "Check again", "After camera, lighting or layout changes."],
  ],
  diagram: { scene: 2, title: "Keeping views healthy", caption: "Illustration: camera views watched for blur, blockage and movement, with one flagged for checking." },
  checklist: { title: "What an accuracy claim should state", items: ["Location checked", "Measure checked", "Periods sampled", "Validation method", "Camera view used", "Traffic conditions", "Known limitations", "Date of last check"] },
  other: { to: "/insights/footfall-counting-guide", label: "Next guide: footfall counting" },
};

export default function FootfallAccuracyGuide() {
  return <CaseStudyPage study={guide} />;
}
