const cover = "/photos/live-footfall.webp";
import { Camera, Cctv, ClipboardCheck, DoorOpen, Gauge, HelpCircle, Ruler, ScanLine, Search, TrendingUp, Users } from "lucide-react";
import CaseStudyPage, { type CaseStudy } from "@/components/CaseStudyPage";

const sections: CaseStudy["sections"] = [
  {
    icon: Users,
    heading: "What a footfall counter can tell a retail team",
    paragraphs: [
      "A doorway count is a starting point. When supported camera views are configured for in-store analytics, teams can also study busy periods, movement between zones, dwell patterns and configured queue areas.",
      "Those measures help frame useful questions: when do visitors arrive, which parts of the store draw attention, and how does traffic compare across locations? Conversion comparisons need compatible sales or POS data; visitor counts alone do not prove a purchase.",
    ],
  },
  {
    icon: Camera,
    heading: "How camera-based counting works",
    paragraphs: [
      "A counting line or defined entrance area is placed on a camera view. Analytics estimate crossings in each direction and turn them into entry, exit and occupancy totals. Additional configured views can describe selected zones or movement patterns.",
      "The result depends on the view, camera stream and setup. A site assessment should check sightlines, lighting, crowd overlap, obstructions and each entrance before deciding which measures are suitable.",
    ],
    bullets: [
      "Mark the counting boundary where visitors cross clearly.",
      "Check both directions and the view at different busy periods.",
      "Validate sample counts against a careful manual review before relying on trends.",
    ],
  },
  {
    icon: ScanLine,
    heading: "AI video analytics and standalone sensors",
    paragraphs: [
      "Infrared and other dedicated counters can be a sensible, focused option for simple doorway totals. AI video analytics can add more context—such as configured zones or movement patterns—when existing camera angles and stream quality support it.",
      "That does not make one method universally more accurate. The comparison depends on the device, installation, traffic conditions and the measure being counted. Choose the simplest approach that answers the business question, then validate it in the actual space.",
    ],
  },
  {
    icon: Gauge,
    heading: "Accuracy is a site condition, not a brochure number",
    paragraphs: [
      "People walking together, children close to adults, carts, doorway reflections, glare, occlusion and changing store fixtures can all affect counts. A view that works in a quiet hour may need further checking during a weekend rush.",
      "Good deployment practice includes reviewing every entrance, setting the counting line carefully, testing busy and quiet periods, documenting known limitations, and repeating validation after material layout or camera changes. Avoid relying on an accuracy percentage that has not been measured on the relevant site and traffic pattern.",
    ],
  },
  {
    icon: Cctv,
    heading: "Use the cameras already installed—where compatible",
    paragraphs: [
      "Many sites can evaluate existing IP camera or NVR feeds through supported stream connections. Whether an existing view is usable depends on camera placement, access, resolution, frame quality, network configuration and the intended analytics.",
      "The practical first step is a camera and entrance review. A few stores with clear views may be straightforward; obstructed or unsuitable views may need repositioning or a separate sensor. No full replacement should be assumed before the site is assessed.",
    ],
  },
  {
    icon: TrendingUp,
    heading: "From traffic counts to decisions",
    paragraphs: [
      "Start with a small set of questions: identify peak periods, compare traffic among stores, review activity in selected zones, or understand configured queue patterns. Add POS correlation only after checking that the transaction data can be matched at the level you need.",
      "For a useful pilot, agree on the camera views, measures, validation approach, privacy notices, access controls and review period with store operations. Use the resulting trends alongside staff knowledge and sales context rather than treating a chart as a complete explanation.",
    ],
  },
];

const guide: CaseStudy = {
  category: "RETAIL FIELD GUIDE · FOOTFALL COUNTING",
  title: "A footfall counter closes the gap between a busy store and a clear decision.",
  introduction: "See how modern people counting can move beyond a doorway total—covering peak periods, supported in-store zones and store-to-store comparisons, while keeping camera fit and validation in view.",
  imageAlt: "Store entrance with in, out and total counts updating",
  imageCaption: "A counting line is only useful when the entrance view is clear and validated.",
  image: cover,
  sections,
  closing: "Start with the questions your store team needs answered, then assess whether existing camera views can support them.",
  notice: "A general guide. Which measures suit a store depends on its cameras and on validation at the site.",
  glance: [
    [Users, "For", "Retail and operations teams"],
    [Search, "Question", "What can a door count tell us?"],
    [Camera, "Cameras", "Compatible IP camera or NVR views"],
    [Ruler, "Measures", "Entries, exits, occupancy, zones"],
  ],
  headings: { flow: ["GETTING STARTED", "From camera to", "decision."], detail: ["THE GUIDE", "What to know about", "counting."] },
  flow: [
    [HelpCircle, "Ask the question", "Start with what the team needs to decide."],
    [Camera, "Check the views", "Sightlines, lighting, crowding and entrances."],
    [ScanLine, "Set the line", "Where visitors cross clearly."],
    [ClipboardCheck, "Validate", "Compare samples with a manual review."],
    [TrendingUp, "Use the trends", "Alongside staff knowledge and sales context."],
  ],
  diagram: { scene: 0, title: "Counting at the door", caption: "Illustration: people crossing a counting line are kept as entries and exits." },
  checklist: { title: "Before you rely on a count", items: ["Every entrance reviewed", "Counting line placed clearly", "Both directions checked", "Busy periods sampled", "Quiet periods sampled", "Limits documented", "Privacy notices agreed", "Access controls set"] },
  other: { to: "/insights/ai-footfall-accuracy", label: "Next guide: what makes counts accurate" },
};

export default function FootfallCountingGuide() {
  return <CaseStudyPage study={guide} />;
}
