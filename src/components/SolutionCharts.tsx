import { useState } from "react";

/* All figures here are illustrative sample data, drawn in shades of green and grey. */
const G = { d: "#0f5132", m: "#1f8f5a", l: "#58c98a", x: "#a8e8c3", lime: "#c9ff98", gray: "#9aa7a0", line: "#d6dedb" };

const hours = ["9a", "10", "11", "12", "1p", "2", "3", "4", "5", "6", "7", "8"];
const hourly = [18, 31, 46, 72, 88, 64, 49, 55, 79, 96, 71, 38];
const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const weekly = [420, 390, 410, 450, 560, 780, 690];
const zones = ["Entrance", "Promo", "Aisle A", "Aisle B", "Counter", "Checkout"];
const dwell = [0.6, 2.4, 1.8, 1.2, 3.1, 1.9];
const queueLen = [1, 1, 2, 3, 6, 8, 5, 3, 4, 7, 9, 5, 3, 2];
const stores = [["Store A", 92], ["Store B", 81], ["Store C", 74], ["Store D", 63], ["Store E", 55], ["Store F", 41]] as const;
const sales = [12, 19, 28, 41, 52, 44, 38, 46, 61, 74, 58, 33];

function Card({ title, sub, children, wide }: { title: string; sub?: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <figure className={`sc-card${wide ? " wide" : ""}`}>
      <figcaption><strong>{title}</strong>{sub && <span>{sub}</span>}<em>Sample data</em></figcaption>
      {children}
    </figure>
  );
}

function Bars({ values, labels, unit, hl }: { values: number[]; labels: string[]; unit: string; hl?: number }) {
  const [hov, setHov] = useState<number | null>(null);
  const max = Math.max(...values);
  const peak = hl ?? values.indexOf(max);
  const sel = hov ?? peak;
  return (
    <div>
      <p className="sc-read"><b>{values[sel]}</b> {unit} <span>· {labels[sel]}{sel === peak ? " (peak)" : ""}</span></p>
      <svg viewBox="0 0 360 150" className="sc-svg" role="img" aria-label={`Bar chart of ${unit}`}>
        {[0, 1, 2, 3].map((g) => <line key={g} x1="0" x2="360" y1={20 + g * 32} y2={20 + g * 32} stroke={G.line} strokeWidth="1" />)}
        {values.map((v, i) => {
          const w = 360 / values.length;
          const h = (v / max) * 108;
          return (
            <g key={i} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} onFocus={() => setHov(i)} onBlur={() => setHov(null)} tabIndex={0}>
              <rect x={i * w + 4} y={128 - h} width={w - 8} height={h} rx="4" fill={i === sel ? G.d : i === peak ? G.m : G.l} className="sc-grow" style={{ animationDelay: `${i * 40}ms` }} />
              <text x={i * w + w / 2} y="144" textAnchor="middle" fontSize="9" fill={G.gray}>{labels[i]}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Lines({ series, threshold, unit }: { series: { name: string; values: number[]; color: string; dash?: boolean }[]; threshold?: number; unit: string }) {
  const [hov, setHov] = useState<number | null>(null);
  const n = series[0]!.values.length;
  const max = Math.max(...series.flatMap((s) => s.values), threshold ?? 0) * 1.1;
  const x = (i: number) => 10 + (i / (n - 1)) * 340;
  const y = (v: number) => 128 - (v / max) * 108;
  const sel = hov ?? n - 1;
  return (
    <div>
      <p className="sc-read">{series.map((s) => <span key={s.name} className="sc-key"><i style={{ background: s.color }} />{s.name} <b>{s.values[sel]}</b></span>)}<span> {unit}</span></p>
      <svg viewBox="0 0 360 150" className="sc-svg" role="img" aria-label={`Line chart of ${unit}`} onMouseLeave={() => setHov(null)}>
        {[0, 1, 2, 3].map((g) => <line key={g} x1="0" x2="360" y1={20 + g * 32} y2={20 + g * 32} stroke={G.line} strokeWidth="1" />)}
        {threshold !== undefined && <g><line x1="0" x2="360" y1={y(threshold)} y2={y(threshold)} stroke={G.gray} strokeDasharray="5 4" /><text x="352" y={y(threshold) - 4} textAnchor="end" fontSize="9" fill={G.gray}>alert threshold</text></g>}
        {series.map((s) => (
          <g key={s.name}>
            <polyline fill="none" stroke={s.color} strokeWidth="2.6" strokeLinejoin="round" strokeDasharray={s.dash ? "6 4" : undefined} points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(" ")} className="sc-draw" />
            <circle cx={x(sel)} cy={y(s.values[sel]!)} r="4.5" fill={s.color} stroke="#fff" strokeWidth="2" />
          </g>
        ))}
        {series[0]!.values.map((_, i) => <rect key={i} x={x(i) - 340 / (n - 1) / 2} y="0" width={340 / (n - 1)} height="150" fill="transparent" onMouseEnter={() => setHov(i)} />)}
      </svg>
    </div>
  );
}

function HBars({ rows, unit }: { rows: readonly (readonly [string, number])[]; unit: string }) {
  const max = Math.max(...rows.map((r) => r[1]));
  return (
    <ul className="sc-hbars" aria-label={unit}>
      {rows.map(([name, v], i) => (
        <li key={name}><span>{name}</span><div><i className="sc-hgrow" style={{ width: `${(v / max) * 100}%`, background: i === 0 ? G.d : i < 3 ? G.m : G.l, animationDelay: `${i * 70}ms` }} /></div><b>{v}</b></li>
      ))}
    </ul>
  );
}

const floor: { name: string; level: number; dwell: number; share: number }[][] = [
  [{ name: "Entrance", level: 3, dwell: 0.6, share: 100 }, { name: "Promo table", level: 5, dwell: 2.4, share: 58 }, { name: "New in", level: 4, dwell: 1.9, share: 47 }, { name: "Window", level: 2, dwell: 0.5, share: 22 }],
  [{ name: "Aisle A", level: 3, dwell: 1.8, share: 41 }, { name: "Centre display", level: 5, dwell: 2.8, share: 52 }, { name: "Aisle B", level: 2, dwell: 1.2, share: 28 }, { name: "Seating", level: 1, dwell: 0.8, share: 12 }],
  [{ name: "Back wall", level: 1, dwell: 0.7, share: 9 }, { name: "Counter", level: 4, dwell: 3.1, share: 36 }, { name: "Fitting area", level: 3, dwell: 2.2, share: 25 }, { name: "Checkout", level: 4, dwell: 1.9, share: 34 }],
];
const LEVELS = ["", "Very low", "Low", "Moderate", "High", "Very high"];

function HeatGrid() {
  const shades = [G.line, G.x, G.l, G.m, G.d, "#0a3a24"];
  const [sel, setSel] = useState<[number, number]>([0, 1]);
  const z = floor[sel[0]]![sel[1]]!;
  return (
    <div className="sc-floor">
      <div>
        <div className="sc-heat" role="group" aria-label="Floor plan heatmap">
          {floor.map((row, r) => row.map((c, k) => (
            <button type="button" key={`${r}${k}`} className={sel[0] === r && sel[1] === k ? "on" : ""} aria-label={`${c.name}: ${LEVELS[c.level]} activity`} style={{ background: shades[c.level], color: c.level >= 3 ? "#eafff0" : "#0f5132" }} onMouseEnter={() => setSel([r, k])} onFocus={() => setSel([r, k])} onClick={() => setSel([r, k])}>{c.name}</button>
          )))}
        </div>
        <p className="sc-legend"><span>Low</span><i style={{ background: `linear-gradient(90deg, ${G.line}, ${G.x}, ${G.l}, ${G.m}, ${G.d})` }} /><span>High</span></p>
      </div>
      <dl className="sc-zone">
        <dt>{z.name}</dt>
        <dd><b>{LEVELS[z.level]}</b><span>activity</span></dd>
        <dd><b>{z.dwell.toFixed(1)} min</b><span>average dwell</span></dd>
        <dd><b>{z.share}%</b><span>of visitors pass through</span></dd>
      </dl>
    </div>
  );
}

function Gauge({ value }: { value: number }) {
  const r = 70, c = Math.PI * r;
  return (
    <div className="sc-gauge">
      <svg viewBox="0 0 180 110" role="img" aria-label={`Occupancy ${value} percent of limit`}>
        <path d="M20 95 A70 70 0 0 1 160 95" fill="none" stroke={G.line} strokeWidth="14" strokeLinecap="round" />
        <path d="M20 95 A70 70 0 0 1 160 95" fill="none" stroke={value > 85 ? G.d : G.m} strokeWidth="14" strokeLinecap="round" strokeDasharray={`${(value / 100) * c} ${c}`} className="sc-gauge-arc" />
        <text x="90" y="88" textAnchor="middle" fontSize="28" fontWeight="700" fill={G.d}>{value}%</text>
      </svg>
      <span>of configured limit</span>
    </div>
  );
}

function Funnel() {
  const steps: [string, number][] = [["Visitors", 100], ["Browsed", 62], ["Reached counter", 34], ["Bought", 21]];
  return (
    <ul className="sc-funnel">
      {steps.map(([n, v], i) => <li key={n}><span>{n}</span><div><i className="sc-hgrow" style={{ width: `${v}%`, background: [G.x, G.l, G.m, G.d][i], animationDelay: `${i * 90}ms` }} /></div><b>{v}%</b></li>)}
    </ul>
  );
}

export default function SolutionCharts({ slug }: { slug: string }) {
  const [mode, setMode] = useState<"hour" | "week">("hour");
  let body: React.ReactNode = null;

  if (slug === "footfall-analytics") {
    body = (
      <>
        <Card title="Visitors in" sub={mode === "hour" ? "Entries by hour" : "Entries by weekday"} wide>
          <div className="sc-toggle" role="group" aria-label="Chart range">
            <button type="button" className={mode === "hour" ? "on" : ""} onClick={() => setMode("hour")}>By hour</button>
            <button type="button" className={mode === "week" ? "on" : ""} onClick={() => setMode("week")}>By weekday</button>
          </div>
          {mode === "hour" ? <Bars values={hourly} labels={hours} unit="visitors" /> : <Bars values={weekly} labels={weekdays} unit="visitors" />}
        </Card>
        <Card title="Entrance share" sub="Traffic by door"><HBars rows={[["Main door", 64], ["Side door", 24], ["Mall link", 12]]} unit="Percent of entries" /></Card>
        <Card title="Peak vs quiet" sub="Hourly entries, ranked"><HBars rows={[["6 PM", 96], ["1 PM", 88], ["5 PM", 79], ["9 AM", 18]]} unit="Visitors" /></Card>
      </>
    );
  } else if (slug === "heatmaps-dwell") {
    body = (
      <>
        <Card title="Floor heatmap" sub="Sample floor plan, hover a zone" wide><HeatGrid /></Card>
        <Card title="Average dwell" sub="Minutes per zone"><HBars rows={zones.map((z, i) => [z, dwell[i]!] as const).sort((a, b) => b[1] - a[1])} unit="Minutes" /></Card>
        <Card title="Visitor journey" sub="Share who reach each stage"><Funnel /></Card>
      </>
    );
  } else if (slug === "queue-occupancy") {
    body = (
      <>
        <Card title="Queue length" sub="People waiting through the day" wide>
          <Lines series={[{ name: "Queue", values: queueLen, color: G.m }]} threshold={6} unit="people" />
        </Card>
        <Card title="Occupancy" sub="Against a configured limit"><Gauge value={72} /></Card>
        <Card title="Alerts by hour" sub="Threshold crossings"><Bars values={[0, 0, 1, 0, 2, 1, 0, 0, 1, 3, 2, 0]} labels={hours} unit="alerts" hl={9} /></Card>
      </>
    );
  } else if (slug === "multi-store-view") {
    body = (
      <>
        <Card title="Store comparison" sub="Footfall index, 100 = best store" wide><HBars rows={stores} unit="Index" /></Card>
        <Card title="Camera status" sub="Across all locations"><HBars rows={[["Online", 46], ["Degraded", 3], ["Offline", 1]]} unit="Cameras" /></Card>
        <Card title="Peak alignment" sub="Share of stores busy at the hour"><Bars values={[10, 25, 40, 70, 85, 60, 40, 45, 75, 90, 65, 30]} labels={hours} unit="% of stores" /></Card>
      </>
    );
  } else if (slug === "sales-context") {
    body = (
      <>
        <Card title="Footfall vs sales" sub="Indexed through the day" wide>
          <Lines series={[{ name: "Footfall", values: hourly.map((v) => Math.round(v / 1.1)), color: G.d }, { name: "Sales", values: sales, color: G.l, dash: true }]} unit="index" />
        </Card>
        <Card title="Conversion estimate" sub="Sales per visitor by hour"><Bars values={sales.map((s, i) => Math.round((s / hourly[i]!) * 40))} labels={hours} unit="% (estimate)" /></Card>
        <Card title="From visit to sale" sub="Illustrative funnel"><Funnel /></Card>
      </>
    );
  }
  if (!body) return null;

  return (
    <section className="sp-section sc-section" aria-labelledby="sc-title">
      <h2 className="sp-h2" id="sc-title">See it in the numbers</h2>
      <p className="sp-note sc-note">Illustrative sample data to show what these views look like. Your own figures appear once cameras are connected and validated.</p>
      <div className="sc-grid">{body}</div>
    </section>
  );
}
