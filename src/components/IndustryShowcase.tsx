import { useEffect, useState } from "react";
import { Building2, Gem, Landmark, Presentation, Shirt, ShoppingCart, Sofa } from "lucide-react";

const industries = [
  { name: "Fashion", icon: Shirt, headline: "Fitting-room demand, rack by rack.", blurb: "Spot the racks that stop people and the fitting queues that lose them.", tags: ["Rack dwell", "Fitting queues", "Entrance counts"] },
  { name: "Jewellery", icon: Gem, headline: "Which counters earn the pause.", blurb: "Compare counter attention with assistant availability through the day.", tags: ["Counter dwell", "Peak hours", "Staff cover"] },
  { name: "Furniture", icon: Sofa, headline: "Browse routes through every showroom scene.", blurb: "See which vignettes draw visitors in and which ones they walk past.", tags: ["Zone paths", "Browse time", "Footfall"] },
  { name: "Supermarkets", icon: ShoppingCart, headline: "Aisle flow and checkout waits, in sync.", blurb: "Match busy aisles with checkout pressure before queues build.", tags: ["Aisle flow", "Queue length", "Peak hours"] },
  { name: "Shopping malls", icon: Building2, headline: "From atrium footfall to store-by-store flow.", blurb: "Compare entrances, floors and zones across a large footprint.", tags: ["Entrances", "Floor flow", "Occupancy"] },
  { name: "Exhibitions", icon: Presentation, headline: "Stall-by-stall visitor interest.", blurb: "Understand hall flow and which stands hold attention.", tags: ["Hall flow", "Stand dwell", "Crowding"] },
  { name: "Temples", icon: Landmark, headline: "Calm crowd flow on the busiest days.", blurb: "Anonymous occupancy and queue awareness for festival peaks.", tags: ["Occupancy", "Queue flow", "Entry peaks"] },
] as const;

export default function IndustryShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % industries.length), 4200);
    return () => window.clearTimeout(id);
  }, [active, paused]);

  const current = industries[active]!;

  return (
    <div className="industries-visual" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <img className="industries-photo" src="/camvory-mall-analytics.webp" alt="Shopping-mall atrium with subtle movement and activity overlays" loading="lazy" width={1536} height={1024} />
      <div className="industry-image-caption" key={active}>
        <span>{current.name.toUpperCase()} · COMPUTER VISION IN CONTEXT</span>
        <strong>{current.headline}</strong>
        <p className="industry-blurb">{current.blurb}</p>
        <div className="industry-tags">{current.tags.map((t) => <em key={t}>{t}</em>)}</div>
      </div>
      <div className="industry-list" role="tablist" aria-label="Choose a business type">
        {industries.map((industry, index) => {
          const Icon = industry.icon;
          return (
            <button type="button" role="tab" aria-selected={index === active} key={industry.name} className={`industry-chip${index === active ? " active" : ""}`} onClick={() => setActive(index)}>
              <span className="industry-chip-icon"><Icon size={17} /></span>
              <span className="industry-chip-name">{industry.name}</span>
              {index === active && !paused && <i className="industry-chip-progress" key={`p${active}`} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
