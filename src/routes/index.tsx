import { useState, type FormEvent } from "react";
import heroImage from "@/assets/Gemini_Generated_Image_d58692837bfea3d8.png";
import accuracyImage from "@/assets/Gemini_Generated_Image_1553ab048b2146cb.png";
import journeyImage from "@/assets/Gemini_Generated_Image_b200197eb1ab7753.png";
import publicFlowImage from "@/assets/Gemini_Generated_Image_c0ea7d72b5573bf6 (2).png";
import { Link } from "react-router-dom";
import { submitEnquiry } from "@/lib/api";
import coreCamImage from "@/assets/Gemini_Generated_Image_1cfdf20098412e27.png";
import coreCamImage2 from "@/assets/Gemini_Generated_Image_2d24a8d0b9a51d40.png";
import CapabilityMarquee from "@/components/CapabilityMarquee";
import LiveDashboard from "@/components/LiveDashboard";
import HeroFloaters from "@/components/HeroFloaters";
import ProcessStepper from "@/components/ProcessStepper";
import OutcomeSections from "@/components/OutcomeSections";
import { ResearchTeaser } from "@/components/ResearchViews";
import Flag from "@/components/Flags";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { LiveFlow } from "@/components/LiveFlow";
import {
  Activity,
  Building2,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronDown,
  ChartNoAxesCombined,
  Clock3,
  Eye,
  Gauge,
  MapPin,
  MapPinned,
  Radio,
  ScanLine,
  ShieldCheck,
  Store,
  UsersRound,
  Waypoints,
} from "lucide-react";
import { contactEnquirySchema } from "@/lib/contact-enquiry";

const phoneNumber = "9219151029";
const quoteUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent("Hi CAMVORY AI, I’d like a quote.")}`;
const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent("Hi CAMVORY AI, I’d like to book a demo.")}`;

const positioningCards = [
  {
    number: "01",
    label: "Retail performance",
    title: "From visits to retail decisions.",
    description:
      "See how customer traffic moves through your store, understand peak periods, and bring footfall closer to the outcomes your team tracks.",
    icon: ChartNoAxesCombined,
    backTitle: "Make traffic meaningful.",
    backDescription:
      "Connect hourly and daily footfall patterns with store performance to give teams a clearer view of what is happening on the floor.",
  },
  {
    number: "02",
    label: "Store operations",
    title: "A clearer view of every space.",
    description:
      "Use supported camera views to understand zone activity, dwell time, and movement patterns—without asking staff to count manually.",
    icon: MapPinned,
    backTitle: "Understand the floor.",
    backDescription:
      "Explore validated heatmaps and dwell insights to spot how shoppers use departments, aisles, and key areas of the store.",
  },
  {
    number: "03",
    label: "Multi-store intelligence",
    title: "One view across your locations.",
    description:
      "Bring camera health, store activity, and comparable traffic trends together for a more consistent view across your estate.",
    icon: Radio,
    backTitle: "See the bigger picture.",
    backDescription:
      "Centralized monitoring helps operators check connected locations, identify camera issues, and compare stores from one place.",
  },
];

const capabilities = [
  {
    number: "01",
    eyebrow: "Measure traffic",
    title: "Footfall analytics",
    description:
      "Count entries and exits, review hourly and daily trends, exclude staff, and compare traffic across stores.",
    icon: UsersRound,
    details: ["Entry & exit counts", "Hourly and daily trends", "Staff exclusion", "Store comparisons"],
  },
  {
    number: "02",
    eyebrow: "Understand behaviour",
    title: "Customer behaviour",
    description:
      "Explore zone heatmaps, dwell time, and movement patterns where camera views and analytics are validated.",
    icon: ScanLine,
    details: ["Zone heatmaps", "Dwell time", "Movement patterns", "Validated camera views"],
  },
  {
    number: "03",
    eyebrow: "Stay connected",
    title: "Centralized monitoring",
    description:
      "Bring multi-store live views and camera status into one operational picture, with RTSP/NVR connectivity and alerts.",
    icon: Camera,
    details: ["Multi-store live view", "Camera status", "RTSP / NVR integration", "Operational alerts"],
  },
  {
    number: "04",
    eyebrow: "Connect outcomes",
    title: "Business intelligence",
    description:
      "Relate traffic to business outcomes with footfall-versus-POS views, conversion estimates, and scheduled reports.",
    icon: Activity,
    details: ["Footfall vs POS sales", "Conversion estimates", "Scheduled reports", "Store-level comparisons"],
  },
  { number: "05", eyebrow: "Follow the journey", title: "Customer path mapping", description: "See common routes through a store, which areas visitors pass through, and where journeys tend to end.", icon: Waypoints, details: ["Entry-to-exit movement", "Popular route patterns", "Zone-to-zone transitions", "Anonymous journey insights"] },
  { number: "06", eyebrow: "Find the moments that matter", title: "Zone & display intelligence", description: "Compare dwell patterns across zones and displays to understand how visitors use the floor.", icon: MapPinned, details: ["Zone-level dwell time", "Display engagement", "Hot and quiet areas", "POS correlation where connected"] },
  { number: "07", eyebrow: "Respond in the moment", title: "Queue & wait monitoring", description: "Track configured queue areas and use live thresholds to help teams respond to busy checkout periods.", icon: Clock3, details: ["Queue-length visibility", "Wait-time patterns", "Configurable alerts", "Checkout-area insights"] },
  { number: "08", eyebrow: "Count with context", title: "Groups & visitor mix", description: "Use supported counting modes for groups and broad visitor categories, based on camera view and configuration.", icon: UsersRound, details: ["Group counting options", "Adult / child categories where supported", "Aggregate demographic and gender trends where validated", "No named visitor profiles"] },
  { number: "09", eyebrow: "Keep counts useful", title: "Staff filtering & planning", description: "Where the view and setup allow it, filter staff activity and compare staffing patterns with busy periods.", icon: ShieldCheck, details: ["Staff exclusion options", "Returning-visitor filtering where privacy-approved", "Peak-hour staffing cues", "Operational planning"] },
  { number: "10", eyebrow: "Manage busy spaces", title: "Live occupancy visibility", description: "Monitor configured occupancy counts to help teams plan crowd flow across stores and public spaces.", icon: Gauge, details: ["Live occupancy view", "Capacity thresholds", "Multi-location overview", "Signage connections where available"] },
  { number: "11", eyebrow: "Learn what brings people in", title: "Location-based marketing", description: "Compare visitor patterns before and after local campaigns, using the traffic data available at each location.", icon: ChartNoAxesCombined, details: ["Store-level traffic trends", "Campaign-period comparisons", "Location insights", "Marketing planning"] },
  { number: "12", eyebrow: "Plan across locations", title: "Multi-store benchmarking", description: "Compare peak periods and visitor-flow patterns across locations to share useful operating practices.", icon: Store, details: ["Location comparisons", "Peak-hour patterns and forecasts", "Consistent store views", "Scheduled summaries"] },
];



const marqueeItems = [
  { title: "Footfall", question: "Who came in?", icon: UsersRound, tone: "oklch(0.6 0.15 160)" },
  { title: "Heatmaps", question: "Where did they go?", icon: MapPinned, tone: "oklch(0.68 0.17 150)" },
  { title: "Dwell time", question: "What caught attention?", icon: Clock3, tone: "oklch(0.52 0.13 168)" },
  { title: "Queue monitoring", question: "Where are the waits?", icon: Radio, tone: "oklch(0.72 0.17 140)" },
  { title: "Path mapping", question: "How do journeys flow?", icon: Waypoints, tone: "oklch(0.58 0.14 175)" },
  { title: "Live occupancy", question: "How busy is it now?", icon: Gauge, tone: "oklch(0.64 0.18 155)" },
  { title: "Monitoring", question: "Every location in view", icon: Camera, tone: "oklch(0.5 0.12 160)" },
  { title: "Staff filtering", question: "Counts that stay useful", icon: ShieldCheck, tone: "oklch(0.7 0.16 128)" },
  { title: "Multi-store", question: "Compare every site", icon: Store, tone: "oklch(0.56 0.15 148)" },
  { title: "Store intelligence", question: "Turn patterns into action", icon: ChartNoAxesCombined, tone: "oklch(0.62 0.13 182)" },
];

const faqs = [
  { question: "What is a footfall counter in retail?", answer: "It counts visitors crossing a configured entrance line. When compatible camera views support more analytics, teams can also review peak periods, selected zone activity, dwell patterns and configured queues. Sales conversion comparisons require compatible POS or sales data." },
  { question: "Can I use my existing CCTV cameras for footfall counting?", answer: "Often, if the camera view, stream access, placement and quality meet the counting requirements. We assess each entrance and feed before confirming a site’s compatibility; some views may need adjustment or a different counting method." },
  { question: "How accurate is AI footfall counting compared to infrared sensors?", answer: "There is no honest single figure for every store. Infrared sensors can work well for a straightforward doorway count; camera analytics can add supported in-store context. Compare both against the same entrances and traffic conditions, then validate the selected method on site." },
  { question: "Can a footfall counter tell staff apart from customers?", answer: "Staff filtering may be possible when the camera view and an agreed configuration support it. Repeat-visitor or identity-based tracking is not assumed; any such method needs a separate privacy and legal review." },
  { question: "Does footfall counting collect personal data?", answer: "Aggregate visitor counts and movement patterns do not require named profiles or facial recognition. What a camera deployment processes depends on its configuration and operating practices, so notices, access, retention and local requirements still need review." },
  { question: "How long does it take to set up footfall counting?", answer: "Timing depends on camera access, the number of entrances, view suitability, network review and validation needs. A site survey is the right way to estimate a rollout; we avoid promising a fixed timeline before checking those factors." },
  { question: "Can footfall data integrate with my POS or sales data?", answer: "It can be compared when the POS or sales source offers a suitable connection and the data can be matched at the agreed level. The available integration path depends on the system and the data your team can share." },
  { question: "Does footfall counting work for stores with multiple entrances?", answer: "Yes, when every relevant entrance and exit has a suitable configured view and a consistent counting rule. The site review checks coverage, direction, missed feeds and how the combined count will be validated." },
];

const journalStories = [
  { type: "FIELD GUIDE", title: "A footfall counter closes the gap between a busy store and a clear decision.", description: "How retail counting works, what existing CCTV can support, and how to validate a real store setup.", image: "/camvory-retail-store.webp", alt: "Contemporary fashion store with subtle computer-vision movement overlays.", to: "/insights/footfall-counting-guide" as const },
  { type: "FIELD GUIDE", title: "What makes AI footfall counts accurate in real stores?", description: "A practical comparison of camera analytics and doorway sensors, from view angle to validation.", image: accuracyImage, alt: "Anonymous paths through a contemporary apparel store.", to: "/insights/ai-footfall-accuracy" as const },
  { type: "ILLUSTRATIVE CASE STUDY", title: "From entrance totals to a clearer store journey.", description: "An example retail workflow for reviewing zones, checkout areas, and changes worth testing.", image: journeyImage, alt: "An overhead retail floor with anonymous visitor paths.", to: "/case-studies/store-journey" as const },
  { type: "ILLUSTRATIVE CASE STUDY", title: "Planning visitor flow for a busy public space.", description: "A transparent scenario for camera views, occupancy rules, and anonymous arrival patterns.", image: publicFlowImage, alt: "Visitors moving across a public-space entrance courtyard.", to: "/case-studies/public-space-flow" as const },
] as const;

export default function Index() {
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [openCap, setOpenCap] = useState<number | null>(null);
  const [contactStatus, setContactStatus] = useState("");
  const [whatsappDraftUrl, setWhatsappDraftUrl] = useState("");

  const canHover = typeof window !== "undefined" && window.matchMedia?.("(hover: hover)").matches;
  const setCardFlipped = (index: number, flipped: boolean) => {
    setFlippedCards((current) => (flipped ? (current.includes(index) ? current : [...current, index]) : current.filter((card) => card !== index)));
  };
  const toggleCard = (index: number) => {
    setFlippedCards((current) =>
      current.includes(index) ? current.filter((card) => card !== index) : [...current, index],
    );
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setContactStatus("");
    setWhatsappDraftUrl("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const result = contactEnquirySchema.safeParse({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      organization: String(formData.get("organization") ?? ""),
      space: String(formData.get("space") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      locations: String(formData.get("locations") ?? ""),
      message: String(formData.get("message") ?? ""),
    });

    if (!result.success) {
      setContactStatus(result.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }

    const { name, email, organization, space, message, phone, locations } = result.data;
    const enquiry = [
      "Hi CAMVORY AI, I’d like to discuss retail footfall analytics.",
      `Name: ${name}`,
      `Email: ${email}`,
      organization ? `Organization: ${organization}` : "",
      phone ? `Phone: ${phone}` : "",
      `Space: ${space}`,
      locations ? `Locations: ${locations}` : "",
      `Enquiry: ${message}`,
    ].filter(Boolean).join("\n");

    setWhatsappDraftUrl(`https://wa.me/91${phoneNumber}?text=${encodeURIComponent(enquiry)}`);
    setContactStatus("Sending your enquiry…");
    const saved = await submitEnquiry({ name, email, organization, phone, space, locations, message, website: String(formData.get("website") ?? "") });
    if (saved.ok) {
      form.reset();
      setContactStatus(`Thanks, we’ve received your enquiry${saved.id ? ` (ref #${saved.id})` : ""}. You can also send it on WhatsApp for a faster reply.`);
    } else if (saved.reason === "limited") {
      setContactStatus("You’ve sent a few enquiries just now. Please use the WhatsApp button below, or try again in a few minutes.");
    } else {
      setContactStatus("We couldn’t reach our server, so nothing was saved. Review your enquiry in WhatsApp and tap Send.");
    }
  };

  return (
    <main className="camvory-site">
      <SiteHeader />

      <section className="hero-section" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> COMPUTER VISION FOR RETAIL</p>
          <h1 id="hero-title">Your cameras already see it. <em>Now your business can, too.</em></h1>
          <p className="hero-description">
            Turn the CCTV you already have into actionable retail intelligence—without replacing your camera infrastructure.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/contact">
              Book a demo <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <a className="button button-secondary" href={quoteUrl} target="_blank" rel="noreferrer">
              Get quote <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-trust-note">
            <ShieldCheck size={17} aria-hidden="true" />
            <span>Keep your cameras. Add a new layer of intelligence.</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="CAMVORY AI Christmas launch offer with retail analytics highlights">
          <div className="hero-frame">
            <img
              className="hero-photo"
              src={heroImage}
              alt="Christmas launch offer: 50% off for our customers plus 1 month free, beside a shopper leaving a festive store entrance with a camera analytics overlay"
              fetchPriority="high"
              width={1344}
              height={756}
            />
          </div>
          <HeroFloaters />
        </div>
        <a className="scroll-cue" href="#positioning"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      </section>

      <section className="capability-marquee" aria-label="Platform capabilities">
        <CapabilityMarquee items={marqueeItems} />
      </section>

      <section className="positioning-section section-wrap" id="positioning">
        <div className="section-intro">
          <p className="eyebrow"><span className="eyebrow-line" /> A DIFFERENT KIND OF PLATFORM</p>
          <h2>Not another CCTV vendor.<br /><em>A better way to run retail.</em></h2>
          <p className="section-description">CAMVORY AI makes the camera infrastructure you already invested in useful for the decisions your teams make every day.</p>
        </div>
        <LiveDashboard />
        <div className="positioning-grid">
          {positioningCards.map((card, index) => {
            const Icon = card.icon;
            const isFlipped = flippedCards.includes(index);
            return (
              <button
                className={`position-card${isFlipped ? " is-flipped" : ""}`}
                type="button"
                key={card.number}
                aria-pressed={isFlipped}
                aria-label={`${isFlipped ? "Show front of" : "Explore"} ${card.label} positioning`}
                onMouseEnter={canHover ? () => setCardFlipped(index, true) : undefined}
                onMouseLeave={canHover ? () => setCardFlipped(index, false) : undefined}
                onClick={(event) => { if (canHover && event.detail > 0) return; toggleCard(index); }}
              >
                <span className="position-card-inner">
                  <span className="position-card-face position-card-front">
                    <span className="card-topline"><span>POSITIONING / {card.number}</span><span className="flip-cue">FLIP <ArrowUpRight size={14} /></span></span>
                    <span className="position-icon"><Icon size={20} /></span>
                    <span className="position-label">{card.label}</span>
                    <span className="position-title">{card.title}</span>
                    <span className="position-description">{card.description}</span>
                    <span className="card-bottomline"><span>EXPLORE THIS LENS</span><ArrowRight size={15} /></span>
                  </span>
                  <span className="position-card-face position-card-back" aria-hidden={!isFlipped}>
                    <span className="card-topline"><span>THE CAMVORY VIEW / {card.number}</span><span className="flip-cue">BACK <ArrowUpRight size={14} /></span></span>
                    <span className="position-icon"><Icon size={20} /></span>
                    <span className="position-label">{card.label}</span>
                    <span className="position-title">{card.backTitle}</span>
                    <span className="position-description">{card.backDescription}</span>
                    <span className="card-bottomline"><span>TURN TO RETURN</span><ArrowRight size={15} /></span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="core-promise cp">
          <span className="cp-clip" aria-hidden="true">
            <span className="cp-ring" />
            <span className="cp-spark cp-spark-1" />
            <span className="cp-spark cp-spark-2" />
            <span className="cp-spark cp-spark-3" />
          </span>
          <figure className="cp-cam">
            <span className="cp-cam-frame"><img src={coreCamImage} alt="An existing ceiling CCTV dome camera already installed in a store" loading="lazy" /></span>
            <figcaption><i aria-hidden="true" /> Your existing CCTV</figcaption>
          </figure>
          <figure className="cp-cam cp-cam-2">
            <span className="cp-cam-frame"><img src={coreCamImage2} alt="Ceiling cameras in a furniture showroom with anonymous detection overlays" loading="lazy" /></span>
            <figcaption><i aria-hidden="true" /> Cameras already on the ceiling</figcaption>
          </figure>
          <div className="cp-body">
            <span className="promise-index"><i className="promise-dot" aria-hidden="true" />THE CORE IDEA</span>
            <p className="cp-text">You already have cameras installed. <strong>CAMVORY AI turns them into a retail intelligence system</strong>—without replacing your existing infrastructure.</p>
          </div>
        </div>
      </section>

      <section className="platform-section" id="platform">
        <div className="section-wrap platform-inner">
          <div className="platform-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> THE PLATFORM</p>
              <h2>From camera feeds<br />to <em>clearer decisions.</em></h2>
            </div>
            <p className="section-description">A connected set of capabilities that helps your teams understand traffic, store-space usage, and what is happening across locations.</p>
          </div>
          <LiveFlow />
          <div className="capabilities-grid is-compact">
            {capabilities.map((item, i) => {
              const Icon = item.icon;
              const open = openCap === i;
              return (
                <div className="capability-slot" key={item.number}>
                  <article
                    className={`capability-card${open ? " is-open" : ""}`}
                    tabIndex={0}
                    aria-expanded={open}
                    onMouseEnter={canHover ? () => setOpenCap(i) : undefined}
                    onMouseLeave={canHover ? () => setOpenCap(null) : undefined}
                    onFocus={() => setOpenCap(i)}
                    onBlur={() => setOpenCap((c) => (c === i ? null : c))}
                    onClick={() => setOpenCap((c) => (c === i ? null : i))}
                  >
                    <div className="capability-card-top"><span className="capability-icon"><Icon size={21} /></span></div>
                    <p className="capability-eyebrow">{item.eyebrow}</p>
                    <h3>{item.title}</h3>
                    <div className="capability-extra" aria-hidden={!open}>
                      <div>
                        <img className="capability-photo" src={`/pages/${53 + i}.png`} alt="" loading="lazy" />
                        <p className="capability-description">{item.description}</p>
                        <ul>{item.details.map((detail) => <li key={detail}><span />{detail}</li>)}</ul>
                      </div>
                    </div>
                    <span className="capability-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
                  </article>
                </div>
              );
            })}
          </div>
          <div className="platform-note"><ShieldCheck size={18} /><p>Analytics are applied to compatible camera views; behaviour insights such as heatmaps and dwell time are shown where validated.</p></div>
        </div>
      </section>

      <OutcomeSections ctaHref={whatsappUrl} />

      <ProcessStepper ctaHref={whatsappUrl} />

      <section className="journal-section" id="journal">
        <div className="section-wrap journal-inner">
          <div className="journal-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> GUIDES &amp; STORIES</p>
              <h2>Useful ideas for<br /><em>every visitor journey.</em></h2>
            </div>
            <p className="section-description">Explore practical footfall guides and clearly labelled illustrative workflows for stores and public spaces.</p>
          </div>
          <div className="journal-grid">
            {journalStories.map((story) => (
              <Link className="journal-card" to={story.to} key={story.title}>
                <div className="journal-image-wrap">
                  <img src={story.image} alt={story.alt} loading="lazy" width={900} height={506} />
                  <span className="journal-open" aria-hidden="true"><ArrowUpRight size={18} /></span>
                </div>
                <div className="journal-card-copy">
                  <span className="journal-type">{story.type}</span>
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                  <span className="journal-read">Read the story <ArrowRight size={15} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ResearchTeaser />

      <section className="insights-section section-wrap" id="insights">
        <div className="insights-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> FOOTFALL IN REAL-WORLD SPACES</p>
            <h2>Every visit tells<br /><em>a bigger story.</em></h2>
          </div>
          <p className="section-description">From retail stores and malls to exhibitions and temples, understand when visitors arrive, how they move and where time is spent—then use the patterns to shape service, space planning and operations.</p>
        </div>
        <div className="insights-image-grid">
          <article className="insight-image-card">
            <img src="/camvory-fashion-journey.webp" alt="Anonymous movement paths through a contemporary fashion store" loading="lazy" width={1792} height={1008} />
            <div className="insight-image-caption"><span>IN-STORE JOURNEYS</span><strong>See the paths behind the footfall.</strong></div>
          </article>
          <article className="insight-image-card">
            <img src="/camvory-public-space-counting.webp" alt="Visitors moving through a public-space entrance with subtle anonymous counting overlays" loading="lazy" width={1792} height={1008} />
            <div className="insight-image-caption"><span>OCCUPANCY & FLOW</span><strong>Make busy spaces easier to manage.</strong></div>
          </article>
        </div>
        <div className="outcome-grid" aria-label="What visitor insights can support">
          <article><span>01 / CONVERSION</span><h3>Connect visits to outcomes</h3><p>Compare traffic with sales data where a compatible POS connection is available.</p></article>
          <article><span>02 / OPERATIONS</span><h3>Plan around real demand</h3><p>Use peak-hour and occupancy patterns to support staffing and crowd-flow decisions.</p></article>
          <article><span>03 / EXPERIENCE</span><h3>Improve the in-store journey</h3><p>Spot busy queues, underused areas and patterns worth exploring with your team.</p></article>
        </div>
      </section>

      <section className="faq-section" id="faq">
        <div className="section-wrap faq-inner">
          <div className="faq-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> CLEAR ANSWERS, BEFORE YOU START</p>
            <h2>Frequently asked<br /><em>questions.</em></h2>
            <p className="section-description">A practical overview of camera compatibility, visitor counting, integrations and privacy.</p>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}<span aria-hidden="true"><ArrowDown size={16} /></span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <div className="contact-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> LET’S TALK ABOUT YOUR SPACE</p>
            <h2>See what your cameras<br /><em>could help you understand.</em></h2>
            <p className="section-description">Tell us a little about your locations and goals. Your details will be added to a WhatsApp message for you to review before you send it.</p>
            <p className="contact-email">Prefer email? Write to <a href="mailto:priyank.bhati@camvory.ai">priyank.bhati@camvory.ai</a> or call <a href="tel:+16473919901">647-391-9901</a>.</p>
            <div className="contact-assurance"><ShieldCheck size={18} /><p>Visitor analytics are designed around anonymous counts and movement patterns, not facial recognition. Confirm site-specific privacy and retention requirements during planning.</p></div>
            <a className="contact-phone" href={quoteUrl} target="_blank" rel="noreferrer">Need pricing? <strong>Get quote</strong><ArrowUpRight size={15} /></a>
          </div>
          <form className="contact-form" aria-label="CAMVORY AI enquiry" onSubmit={handleContactSubmit} noValidate>
            <div className="contact-form-heading"><span>CAMVORY AI / ENQUIRY</span><small>Fields marked * are required</small></div>
            <div className="contact-fields-grid">
              <input className="hp-field" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <label className="contact-field">Your name *<input autoComplete="name" name="name" placeholder="Name" required maxLength={100} /></label>
              <label className="contact-field">Work email *<input autoComplete="email" name="email" type="email" placeholder="you@company.com" required maxLength={255} /></label>
              <label className="contact-field">Organization<input autoComplete="organization" name="organization" placeholder="Company or venue" maxLength={120} /></label>
              <label className="contact-field">Type of space *<select name="space" required defaultValue=""><option value="" disabled>Select a space</option><option>Retail store</option><option>Fashion store</option><option>Jewellery showroom</option><option>Furniture showroom</option><option>Shopping mall</option><option>Supermarket</option><option>Exhibition</option><option>Temple or public venue</option><option>Other</option></select></label>
              <label className="contact-field">Phone (optional)<input autoComplete="tel" name="phone" type="tel" inputMode="tel" placeholder="+91 …" maxLength={20} /></label>
              <label className="contact-field">How many locations?<select name="locations" defaultValue=""><option value="">Choose one</option><option>1 location</option><option>2–5 locations</option><option>6–20 locations</option><option>20+ locations</option></select></label>
              <label className="contact-field contact-field-wide">What would you like to understand? *<textarea name="message" placeholder="For example: visitor counts, busy periods, queues or movement between zones…" required minLength={10} maxLength={1200} rows={4} /></label>
            </div>
            <button className="button button-primary contact-submit" type="submit">Prepare WhatsApp enquiry <ArrowUpRight size={16} /></button>
            {contactStatus && <p className={`contact-status${whatsappDraftUrl ? " is-ready" : " is-error"}`} role={whatsappDraftUrl ? "status" : "alert"}>{contactStatus}</p>}
            {whatsappDraftUrl && <a className="button button-secondary whatsapp-draft-link" href={whatsappDraftUrl} target="_blank" rel="noreferrer">Review and send in WhatsApp <ArrowUpRight size={15} /></a>}
            <p className="contact-form-note">Nothing is sent or saved when you submit this form. You choose whether to open WhatsApp and send the message.</p>
          </form>
        </div>
      </section>

      <section className="closing-section" id="book-demo">
        <div className="closing-orbit closing-orbit-one" aria-hidden="true" />
        <div className="closing-orbit closing-orbit-two" aria-hidden="true" />
        <div className="closing-content">
          <p className="eyebrow"><span className="eyebrow-line" /> START WITH WHAT YOU HAVE</p>
          <h2>Your cameras are already there.<br /><em>Let’s make them count.</em></h2>
          <p>See how CAMVORY AI can turn your existing CCTV into retail intelligence for your stores.</p>
          <div className="closing-actions">
            <Link className="button button-primary" to="/contact">Book a demo <ArrowUpRight size={17} /></Link>
            <a className="button button-quiet" href={quoteUrl} target="_blank" rel="noreferrer">Get quote</a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}