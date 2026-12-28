import { useEffect, useState } from "react";
import { Check } from "lucide-react";

const spaces = [
  { name: "Retail store", photo: "/photos/aisle-paths.webp", caption: "See the paths behind the footfall.", visitors: 1248, inside: 42, dwell: "5m 12s", queue: 3, hours: [30, 44, 58, 70, 62, 66, 84, 96, 68],
    uses: ["Spot the zones that stop people and those they pass", "Match floor staff to busy hours", "Compare a layout before and after a change"] },
  { name: "Supermarket", photo: "/photos/supermarket-produce.webp", caption: "Act on a queue while it is still forming.", visitors: 3560, inside: 126, dwell: "18m 40s", queue: 5, hours: [46, 62, 80, 66, 52, 60, 88, 98, 74],
    uses: ["Open a counter when the queue passes your limit", "Plan rosters around arrival peaks", "Read aisle traffic by time of day"] },
  { name: "Showroom", photo: "/photos/jewellery-showroom.webp", caption: "Know which counters earn the pause.", visitors: 486, inside: 18, dwell: "12m 30s", queue: 2, hours: [20, 36, 52, 48, 40, 64, 90, 82, 56],
    uses: ["Compare attention between counters", "Keep assistants where visitors are waiting", "Track busy hours around festivals and offers"] },
  { name: "Shopping mall", photo: "/camvory-mall-analytics.webp", caption: "Read flow across entrances and floors.", visitors: 12840, inside: 940, dwell: "46m 05s", queue: 7, hours: [28, 42, 60, 74, 78, 82, 94, 98, 72],
    uses: ["Compare entrances and floors", "Watch occupancy against your own limits", "Plan events and services around real demand"] },
  { name: "Public space", photo: "/camvory-public-space-counting.webp", caption: "Make busy spaces easier to manage.", visitors: 7420, inside: 610, dwell: "24m 18s", queue: 9, hours: [52, 78, 66, 48, 44, 58, 72, 96, 88],
    uses: ["See crowding build at entrances", "Guide queues on festival and event days", "Review peaks to plan the next one"] },
];

export default function SpaceExplorer() {
  const [index, setIndex] = useState(0);
  const [tick, setTick] = useState(0);
  const space = spaces[index]!;

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 1800);
    return () => window.clearInterval(id);
  }, []);

  const stats = [
    ["Visitors today", (space.visitors + tick * 2).toLocaleString("en-GB")],
    ["Inside now", (space.inside + (tick % 6)).toLocaleString("en-GB")],
    ["Average dwell", space.dwell],
    ["In queue", space.queue + (tick % 3)],
  ];

  return (
    <>
      <div className="ix-tabs" role="tablist" aria-label="Choose a type of space">
        {spaces.map((item, i) => (
          <button type="button" role="tab" key={item.name} aria-selected={i === index} onClick={() => setIndex(i)}>{item.name}</button>
        ))}
      </div>
      <div className="ix-stage">
        <figure className="ix-view">
          <img src={space.photo} alt={`${space.name} with anonymous visitor analytics overlays`} loading="lazy" />
          <figcaption>{space.caption}</figcaption>
        </figure>
        <div className="ix-panel">
          <span className="ix-live"><i aria-hidden="true" /> LIVE VIEW</span>
          <div className="ix-stats">
            {stats.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
          </div>
          <div className="ix-chart" role="img" aria-label="Visitors by hour">
            {space.hours.map((h, i) => <b key={i} style={{ height: `${Math.min(100, h + ((tick + i) % 3) * 2)}%` }} />)}
          </div>
          <ul>{space.uses.map((use) => <li key={use}><Check size={14} aria-hidden="true" />{use}</li>)}</ul>
        </div>
      </div>
    </>
  );
}
