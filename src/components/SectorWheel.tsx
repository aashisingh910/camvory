import { useState, type CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { sectors } from "@/lib/industry-sectors";
import { fallbackIcon, sectorIcons, spaceInfo } from "@/lib/space-info";

const C = 500;
const PAD = 40;
const SIZE = 1000 + PAD * 2;
type Tip = { key: string; deg: number; color: string; title: string; kicker: string; text: string; points?: string[] };
const at = (radius: number, deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return `${(C + radius * Math.cos(rad)).toFixed(1)} ${(C + radius * Math.sin(rad)).toFixed(1)}`;
};
const slice = (inner: number, outer: number, from: number, to: number) => {
  const big = to - from > 180 ? 1 : 0;
  return `M${at(outer, from)} A${outer} ${outer} 0 ${big} 1 ${at(outer, to)} L${at(inner, to)} A${inner} ${inner} 0 ${big} 0 ${at(inner, from)} Z`;
};
const short = ["Logistics", "Factories", "Healthcare", "Education", "Property", "Transport", "Retail"];
const total = sectors.reduce((sum, s) => sum + s.children.length, 0);
const step = 360 / total;

/** A wheel: CAMVORY AI in the centre, sectors around it, every kind of space on the rim. */
export default function SectorWheel({ picked, onPick }: { picked: number; onPick: (i: number) => void }) {
  const navigate = useNavigate();
  const [tip, setTip] = useState<Tip | null>(null);
  const hover = (next: Tip) => ({
    onMouseEnter: () => setTip(next),
    onMouseLeave: () => setTip(null),
    onFocus: () => setTip(next),
    onBlur: () => setTip(null),
    "aria-describedby": tip?.key === next.key ? "wheel-tip" : undefined,
  });
  let start = 0;
  let card = null;
  if (tip) {
    const [x, y] = at(250, tip.deg).split(" ").map((v) => (Number(v) + PAD) / SIZE) as [number, number];
    const style = { "--c": tip.color, left: `${x * 100}%`, top: `${y * 100}%`, transform: `translate(${-x * 100}%, ${y < 0.5 ? "0" : "-100%"})` } as CSSProperties;
    const Icon = spaceInfo[tip.title]?.[0] ?? sectorIcons[tip.key] ?? fallbackIcon;
    card = (
      <div className="wheel-tip" id="wheel-tip" role="tooltip" style={style}>
        <span className="wheel-tip-icon"><Icon size={20} aria-hidden="true" /></span>
        <small>{tip.kicker}</small>
        <strong>{tip.title}</strong>
        <p>{tip.text}</p>
        {tip.points && <ul>{tip.points.map((point) => <li key={point}>{point}</li>)}</ul>}
      </div>
    );
  }
  return (
    <div className="wheel-wrap">
    <svg className="wheel" viewBox={`${-PAD} ${-PAD} ${SIZE} ${SIZE}`} role="group" aria-label="Wheel of sectors and the spaces in each">
      <circle cx={C} cy={C} r="160" className="wheel-orbit" />
      {sectors.map((sector, i) => {
        const from = start;
        const to = (start += sector.children.length * step);
        const mid = (from + to) / 2;
        const [x, y] = at(230, mid).split(" ").map(Number) as [number, number];
        const SectorIcon = sectorIcons[sector.id] ?? fallbackIcon;
        return (
          <g key={sector.id} className={i === picked ? "is-on" : ""} style={{ color: sector.color }}>
            <g className="wheel-sector" role="button" tabIndex={0} aria-label={sector.label} aria-pressed={i === picked} {...hover({ key: sector.id, deg: mid, color: sector.color, title: sector.label, kicker: `${sector.children.length} spaces`, text: sector.summary, points: sector.measures.slice(0, 3) })} onClick={() => onPick(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(i); } }}>
              <path d={slice(170, 290, from + 0.6, to - 0.6)} />
              <SectorIcon x={x - 15} y={y - 32} width={30} height={30} className="wheel-icon" aria-hidden="true" />
              <text x={x} y={y + 16}>{short[i]}</text>
            </g>
            {sector.children.map(([name, slug], n) => {
              const a = from + n * step;
              const turn = a + step / 2;
              const left = turn > 180;
              const [SpaceIcon, detail] = spaceInfo[name] ?? [fallbackIcon, sector.summary];
              const [ix, iy] = at(320, turn).split(" ").map(Number) as [number, number];
              return (
                <g key={name} className="wheel-space" role="link" tabIndex={0} aria-label={name} {...hover({ key: name, deg: turn, color: sector.color, title: name, kicker: sector.label, text: detail })} onClick={() => navigate(`/solutions/industry/${slug}`)} onKeyDown={(e) => { if (e.key === "Enter") navigate(`/solutions/industry/${slug}`); }}>
                  <path d={slice(298, 532, a + 0.3, a + step - 0.3)} />
                  <text transform={`rotate(${turn - 90} ${C} ${C}) translate(${C + 342} ${C})${left ? " rotate(180)" : ""}`} textAnchor={left ? "end" : "start"}>{name}</text>
                  <SpaceIcon x={ix - 11} y={iy - 11} width={22} height={22} className="wheel-icon" aria-hidden="true" />
                </g>
              );
            })}
          </g>
        );
      })}
      <circle cx={C} cy={C} r="140" className="wheel-hub" />
      <text x={C} y={C - 26} className="wheel-small">YOUR CCTV</text>
      <text x={C} y={C + 12} className="wheel-brand">CAMVORY AI</text>
      <text x={C} y={C + 46} className="wheel-small">ALERTS · REPORTS</text>
    </svg>
    {card}
    </div>
  );
}
