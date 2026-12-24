import { useState, type ComponentType } from "react";

type Item = { title: string; question: string; icon: ComponentType<{ size?: number }>; tone: string };

const DETAILS: Record<string, { text: string; points: string[] }> = {
  "Footfall": { text: "Count visitors crossing a configured entrance line, anonymously, from the cameras you already have.", points: ["Entry and exit counts", "Peak-hour views", "Staff filtering where the view allows"] },
  "Heatmaps": { text: "See which parts of the floor draw activity and which are passed by.", points: ["Zone heatmaps", "Before and after layout views", "Where supported by the camera view"] },
  "Dwell time": { text: "Understand how long people stay in a zone and what holds their attention.", points: ["Dwell by zone", "Display comparisons", "Time-of-day patterns"] },
  "Queue monitoring": { text: "Watch configured queue areas and respond before waits build.", points: ["Queue length thresholds", "Alerts for configured areas", "Peak-wait windows"] },
  "Path mapping": { text: "Follow how visitors move through the space, from entrance to exit.", points: ["Common routes", "Drop-off points", "Journey comparisons"] },
  "Live occupancy": { text: "Know how busy a space is right now against a limit you set.", points: ["Occupancy against a limit", "Entrance crowding awareness", "Threshold alerts"] },
  "Monitoring": { text: "Check connected locations and camera health from one place.", points: ["Multi-store live view", "Camera status", "Operational alerts"] },
  "Staff filtering": { text: "Keep counts useful by separating staff movement from visitor traffic where the view allows.", points: ["Cleaner visitor counts", "Better planning data", "Validated on site"] },
  "Multi-store": { text: "Compare stores, entrances and time periods in one platform.", points: ["Store benchmarking", "Peak-hour patterns", "Scheduled summaries"] },
  "Store intelligence": { text: "Turn patterns into decisions about staffing, layout and campaigns.", points: ["Footfall vs POS, where connected", "Conversion estimates", "Scheduled reports"] },
};

const IMAGES: Record<string, string> = {
  "Footfall": "/marquee/1.png", "Heatmaps": "/marquee/2.png", "Dwell time": "/marquee/3.png", "Queue monitoring": "/marquee/4.png", "Path mapping": "/marquee/5.png",
  "Live occupancy": "/marquee/6.png", "Monitoring": "/marquee/7.png", "Staff filtering": "/marquee/8.png", "Multi-store": "/marquee/9.png", "Store intelligence": "/marquee/10.png",
};

type Pop = { item: Item; left: number; top: number };

export default function CapabilityMarquee({ items, href = "#platform" }: { items: readonly Item[]; href?: string }) {
  const [pop, setPop] = useState<Pop | null>(null);

  const show = (item: Item, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const w = 430;
    setPop({ item, left: Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2)), top: r.bottom + 10 + 290 > window.innerHeight ? Math.max(8, r.top - 300) : r.bottom + 10 });
  };
  const d = pop ? DETAILS[pop.item.title] : undefined;

  return (
    <div className="mq-modern" onMouseLeave={() => setPop(null)}>
      <div className="mq-lead">
        <span>MORE THAN VIDEO</span>
        <strong>See the whole store.</strong>
      </div>
      <div className="mq-window" onMouseLeave={() => setPop(null)}>
        <div className="mq-track">
          {[0, 1].map((copy) => (
            <ul className="mq-set" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title}>
                    <a
                      href={href}
                      className="mq-card"
                      style={{ ["--tone" as string]: item.tone }}
                      tabIndex={copy === 1 ? -1 : undefined}
                      onMouseEnter={(e) => show(item, e.currentTarget)}
                      onFocus={(e) => show(item, e.currentTarget)}
                      onBlur={() => setPop(null)}
                    >
                      <span className="mq-icon"><Icon size={20} /></span>
                      <span className="mq-copy"><strong>{item.title}</strong><small>{item.question}</small></span>
                    </a>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
      {pop && d && (
        <div className="mq-pop" role="tooltip" style={{ left: pop.left, top: pop.top, ["--tone" as string]: pop.item.tone }}>
          <img src={IMAGES[pop.item.title] ?? "/marquee/1.png"} alt="" loading="lazy" />
          <div className="mq-pop-copy">
            <strong>{pop.item.title}</strong>
            <p>{d.text}</p>
            <ul>{d.points.map((p) => <li key={p}><span />{p}</li>)}</ul>
          </div>
        </div>
      )}
    </div>
  );
}
