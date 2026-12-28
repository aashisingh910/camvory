import { useNavigate } from "react-router-dom";
import { sectors } from "@/lib/industry-sectors";

const C = 500;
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
  let start = 0;
  return (
    <svg className="wheel" viewBox="0 0 1000 1000" role="group" aria-label="Wheel of sectors and the spaces in each">
      <circle cx={C} cy={C} r="160" className="wheel-orbit" />
      {sectors.map((sector, i) => {
        const from = start;
        const to = (start += sector.children.length * step);
        const mid = (from + to) / 2;
        const [x, y] = at(230, mid).split(" ");
        return (
          <g key={sector.id} className={i === picked ? "is-on" : ""} style={{ color: sector.color }}>
            <g className="wheel-sector" role="button" tabIndex={0} aria-label={sector.label} aria-pressed={i === picked} onClick={() => onPick(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(i); } }}>
              <path d={slice(170, 290, from + 0.6, to - 0.6)} />
              <text x={x} y={y}>{short[i]}</text>
            </g>
            {sector.children.map(([name, slug], n) => {
              const a = from + n * step;
              const turn = a + step / 2;
              const left = turn > 180;
              return (
                <g key={name} className="wheel-space" role="link" tabIndex={0} aria-label={name} onClick={() => navigate(`/solutions/industry/${slug}`)} onKeyDown={(e) => { if (e.key === "Enter") navigate(`/solutions/industry/${slug}`); }}>
                  <path d={slice(298, 492, a + 0.3, a + step - 0.3)} />
                  <text transform={`rotate(${turn - 90} ${C} ${C}) translate(${C + 310} ${C})${left ? " rotate(180)" : ""}`} textAnchor={left ? "end" : "start"}>{name}</text>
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
  );
}
