import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Minus, Plus, Search } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";

const faqs = [
  { topic: "Counting", question: "What is a footfall counter in retail?", answer: "It counts visitors crossing a configured entrance line. When compatible camera views support more analytics, teams can also review peak periods, selected zone activity, dwell patterns and configured queues. Sales conversion comparisons require compatible POS or sales data." },
  { topic: "Cameras & setup", question: "Can I use my existing CCTV cameras for footfall counting?", answer: "Often, if the camera view, stream access, placement and quality meet the counting requirements. We assess each entrance and feed before confirming a site’s compatibility; some views may need adjustment or a different counting method." },
  { topic: "Accuracy", question: "How accurate is AI footfall counting compared to infrared sensors?", answer: "There is no honest single figure for every store. Infrared sensors can work well for a straightforward doorway count; camera analytics can add supported in-store context. Compare both against the same entrances and traffic conditions, then validate the selected method on site." },
  { topic: "Accuracy", question: "Can a footfall counter tell staff apart from customers?", answer: "Staff filtering may be possible when the camera view and an agreed configuration support it. Repeat-visitor or identity-based tracking is not assumed; any such method needs a separate privacy and legal review." },
  { topic: "Privacy", question: "Does footfall counting collect personal data?", answer: "Aggregate visitor counts and movement patterns do not require named profiles or facial recognition. What a camera deployment processes depends on its configuration and operating practices, so notices, access, retention and local requirements still need review." },
  { topic: "Cameras & setup", question: "How long does it take to set up footfall counting?", answer: "Timing depends on camera access, the number of entrances, view suitability, network review and validation needs. A site survey is the right way to estimate a rollout; we avoid promising a fixed timeline before checking those factors." },
  { topic: "Sales & data", question: "Can footfall data integrate with my POS or sales data?", answer: "It can be compared when the POS or sales source offers a suitable connection and the data can be matched at the agreed level. The available integration path depends on the system and the data your team can share." },
  { topic: "Cameras & setup", question: "Does footfall counting work for stores with multiple entrances?", answer: "Yes, when every relevant entrance and exit has a suitable configured view and a consistent counting rule. The site review checks coverage, direction, missed feeds and how the combined count will be validated." },
  { topic: "Cameras & setup", question: "Do I need to buy new cameras?", answer: "Usually not. The aim is to use the CCTV you already have. A site check shows which views are suitable; a few may need repositioning or an extra camera where an important area is not covered." },
  { topic: "Cameras & setup", question: "Will older CCTV cameras work?", answer: "Many can. What matters is a stable stream, a suitable angle, enough resolution for the task and reasonable lighting. We check each feed before confirming it." },
  { topic: "Cameras & setup", question: "What affects the quality of the results?", answer: "Camera height and angle, lighting, glare, crowding, objects blocking the view and a camera that has been moved can all change results. Recheck after any layout or camera change." },
  { topic: "Cameras & setup", question: "What happens if a camera goes offline or is moved?", answer: "Counts from that view will be incomplete or wrong until it is restored. Review camera status regularly and validate again if a camera has been moved." },
  { topic: "Counting", question: "Can it count people in groups or at wide entrances?", answer: "It can where the view shows people separately. Dense groups and very wide doorways are harder, so test those at your busiest times." },
  { topic: "Counting", question: "Can I see how busy the store is right now?", answer: "Where live feeds are connected, occupancy can be estimated from entries and exits or from the areas in view. Treat it as an estimate and check it against manual counts." },
  { topic: "Alerts & dashboard", question: "Where can I see the results?", answer: "On a dashboard from a phone, tablet or laptop, so store teams and head office can look at the same figures." },
  { topic: "Alerts & dashboard", question: "Can I get alerts for long queues?", answer: "Queue areas and limits can be configured so your team is told when a queue passes the level you choose." },
  { topic: "Alerts & dashboard", question: "Can I monitor several locations from one screen?", answer: "Yes, connected sites can be viewed and compared together. Use the same counting rules at each site so the comparison is fair." },
  { topic: "Alerts & dashboard", question: "Is this a security or alarm system?", answer: "It can flag activity in configured areas, but it does not replace security staff, alarms or emergency procedures." },
  { topic: "Accuracy", question: "How can I check the counts myself?", answer: "Count a sample period by hand at the same entrance, once when it is quiet and once when it is busy, and compare the two." },
  { topic: "Privacy", question: "Does it use facial recognition?", answer: "Visitor counts and movement patterns do not require facial recognition or named profiles." },
  { topic: "Privacy", question: "Do I need to tell visitors about video analytics?", answer: "In many places you do. Rules on notices, retention and access differ by country and region, so confirm your obligations with a qualified adviser before going live." },
  { topic: "Sales & data", question: "How is conversion rate worked out?", answer: "Sales transactions divided by visitors for the same period and location. It needs sales data that can be matched to the count, and staff trips should be kept out of the visitor figure." },
  { topic: "Getting started", question: "Which businesses is it for?", answer: "Retail stores, supermarkets, malls, showrooms, warehouses and other busy spaces. What can be measured depends on the camera views at each site." },
  { topic: "Getting started", question: "Can we try it on one store first?", answer: "Starting with one site is a sensible way to check accuracy and usefulness before adding more. Contact us to discuss a pilot." },
  { topic: "Getting started", question: "How is pricing decided?", answer: "It depends on the number of locations, cameras and features you need. Contact us for a quote." },
];

const topics = ["All questions", ...new Set(faqs.map((item) => item.topic))];

export default function Faq() {
  const [topic, setTopic] = useState(topics[0]);
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase();
  const shown = faqs.filter(
    (item) => (topic === topics[0] || item.topic === topic) && `${item.question} ${item.answer}`.toLowerCase().includes(words),
  );
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="story-site fq-site">
      <SiteHeader />

      <section className="fq-hero">
        <h1>Frequently asked questions</h1>
        <p>Cameras, counting, alerts, accuracy, privacy, sales data and getting started.</p>
        <label className="fq-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the questions" aria-label="Search the questions" />
        </label>
      </section>

      <section className="fq-body">
        <aside>
          <div className="fq-topics" role="group" aria-label="Filter questions by topic">
            {topics.map((name) => (
              <button type="button" key={name} aria-pressed={name === topic} onClick={() => setTopic(name)}>{name}</button>
            ))}
          </div>
          <div className="fq-help">
            <strong>Still have a question?</strong>
            <p>Tell us about your cameras and locations.</p>
            <Link to="/contact">Contact us <ArrowUpRight size={14} aria-hidden="true" /></Link>
          </div>
        </aside>
        <div className="fq-list">
          {shown.map((item) => (
            <details key={item.question}>
              <summary>{item.question}<Plus className="fq-open" size={18} aria-hidden="true" /><Minus className="fq-close" size={18} aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
          {shown.length === 0 && <p className="fq-none">No questions match that search.</p>}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
