import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Clock3, DoorOpen, Gauge, IndianRupee, Plus, ShoppingBag, TriangleAlert, UsersRound } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

export type ExtraTab = "queues" | "journeys" | "occupancy" | "stores" | "sales";

const G = {
  emerald: "oklch(0.6 0.15 165)",
  forest: "oklch(0.5 0.13 150)",
  lime: "oklch(0.72 0.17 130)",
  amber: "oklch(0.8 0.15 105)",
  green: "oklch(0.66 0.17 145)",
  teal: "oklch(0.74 0.12 185)",
};
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const linePath = (v: number[], w: number, h: number, max: number) =>
  v.map((x, i) => `${i ? "L" : "M"}${((i / (v.length - 1)) * w).toFixed(1)} ${(h - (x / max) * h).toFixed(1)}`).join(" ");

type Props = { tab: ExtraTab; sm: number; running: boolean; onSelectStore: (key: string) => void };

/* Shared 2s heartbeat, only while live updates are running. */
function useBeat(running: boolean) {
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setBeat((b) => b + 1), 2000);
    return () => window.clearInterval(id);
  }, [running]);
  return beat;
}

/* ------------------------------ Queues ------------------------------ */
type Lane = { id: string; open: boolean; people: number; wait: number };

function Queues({ running }: { running: boolean }) {
  const beat = useBeat(running);
  const [target, setTarget] = useState(180);
  const [lanes, setLanes] = useState<Lane[]>(() => [
    { id: "Lane 1", open: true, people: 3, wait: 95 },
    { id: "Lane 2", open: true, people: 5, wait: 150 },
    { id: "Lane 3", open: true, people: 7, wait: 230 },
    { id: "Lane 4", open: false, people: 0, wait: 0 },
    { id: "Self 1", open: true, people: 2, wait: 60 },
    { id: "Self 2", open: true, people: 4, wait: 110 },
  ]);
  const [history, setHistory] = useState<number[]>(() => Array.from({ length: 24 }, () => Math.round(rand(80, 200))));

  useEffect(() => {
    if (!beat) return;
    setLanes((ls) =>
      ls.map((l) => (l.open ? { ...l, people: clamp(l.people + Math.round(rand(-2, 2.4)), 0, 14), wait: clamp(Math.round(l.wait + rand(-26, 28)), 20, 420) } : l)),
    );
  }, [beat]);

  const openLanes = lanes.filter((l) => l.open);
  const avg = openLanes.length ? openLanes.reduce((a, l) => a + l.wait, 0) / openLanes.length : 0;

  useEffect(() => {
    if (beat) setHistory((h) => [...h.slice(1), avg]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beat]);

  const fallback: Lane = { id: "—", open: false, people: 0, wait: 0 };
  const longest = openLanes.reduce((m, l) => (l.wait > m.wait ? l : m), openLanes[0] ?? fallback);
  const waiting = openLanes.reduce((a, l) => a + l.people, 0);
  const over = openLanes.filter((l) => l.wait > target);

  const toggle = (id: string) =>
    setLanes((ls) => ls.map((l) => (l.id === id ? (l.open ? { ...l, open: false, people: 0, wait: 0 } : { ...l, open: true, people: 1, wait: 45 }) : l)));
  const balance = () =>
    setLanes((ls) => {
      const open = ls.filter((l) => l.open);
      const total = open.reduce((a, l) => a + l.people, 0);
      const n = open.length || 1;
      const mean = open.reduce((a, l) => a + l.wait, 0) / n;
      return ls.map((l) => (l.open ? { ...l, people: Math.round(total / n), wait: Math.round(Math.min(l.wait, mean * 0.85)) } : l));
    });
  const maxH = Math.max(...history, target) * 1.15;
  const thr = 56 - (target / maxH) * 56;

  return (
    <>
      <div className="ld-kpis">
        <div className="ld-kpi" style={{ ["--c" as string]: G.emerald }}>
          <div className="ld-kpi-label"><Clock3 size={14} /> Avg. wait</div>
          <div className="ld-kpi-value"><AnimatedNumber value={avg} format={mmss} /></div>
          <div className="ld-kpi-foot">Target {mmss(target)}</div>
        </div>
        <div className="ld-kpi" style={{ ["--c" as string]: G.amber }}>
          <div className="ld-kpi-label"><TriangleAlert size={14} /> Longest queue</div>
          <div className="ld-kpi-value">{longest.id}</div>
          <div className="ld-kpi-foot">{mmss(longest.wait)} wait</div>
        </div>
        <div className="ld-kpi" style={{ ["--c" as string]: G.lime }}>
          <div className="ld-kpi-label"><UsersRound size={14} /> People waiting</div>
          <div className="ld-kpi-value"><AnimatedNumber value={waiting} /></div>
          <div className="ld-kpi-foot">Across open lanes</div>
        </div>
        <div className="ld-kpi" style={{ ["--c" as string]: G.forest }}>
          <div className="ld-kpi-label"><DoorOpen size={14} /> Lanes open</div>
          <div className="ld-kpi-value">{openLanes.length} <small>/ {lanes.length}</small></div>
          <div className="ld-kpi-foot">{over.length ? `${over.length} over target` : "All within target"}</div>
        </div>
      </div>
      <div className="ld-split">
        <div className="ld-panel">
          <div className="ld-head">
            <strong>Checkout lanes</strong>
            <span className="ld-pills"><button type="button" onClick={balance}>Balance load</button></span>
          </div>
          <div className="ld-lanes">
            {lanes.map((l) => {
              const pct = clamp(l.wait / 420, 0, 1) * 100;
              const bad = l.open && l.wait > target;
              return (
                <div className={`ld-lane${l.open ? "" : " closed"}${bad ? " bad" : ""}`} key={l.id}>
                  <b>{l.id}</b>
                  <span className="ld-meter"><i style={{ width: `${pct}%`, background: bad ? G.amber : G.green }} /></span>
                  <span className="ld-lane-meta">
                    {l.open ? (<><AnimatedNumber value={l.people} /> waiting · <AnimatedNumber value={l.wait} format={mmss} /></>) : "Closed"}
                  </span>
                  <button type="button" onClick={() => toggle(l.id)}>{l.open ? "Close" : "Open"}</button>
                </div>
              );
            })}
          </div>
        </div>
        <div className="ld-side">
          <div className="ld-panel">
            <div className="ld-head"><strong>Wait threshold</strong><span className="ld-sub">{mmss(target)}</span></div>
            <input className="ld-range" type="range" min={60} max={300} step={15} value={target} onChange={(e) => setTarget(Number(e.target.value))} aria-label="Target wait time" />
            <p className="ld-tipline">
              {over.length ? `${over.map((l) => l.id).join(", ")} above target — open another lane or balance the load.` : "All open lanes are within the target wait."}
            </p>
          </div>
          <div className="ld-panel">
            <div className="ld-head"><strong>Average wait trend</strong><span className="ld-sub">Last ~50 s</span></div>
            <div className="ld-trend big">
              <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                <path d={`${linePath(history, 200, 56, maxH)} L200 60 L0 60 Z`} fill={G.green} opacity=".16" />
                <path d={linePath(history, 200, 56, maxH)} fill="none" stroke={G.emerald} strokeWidth="2.4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                <line x1="0" x2="200" y1={thr} y2={thr} stroke={G.amber} strokeDasharray="4 3" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ----------------------------- Journeys ----------------------------- */
function Journeys({ running, sm }: { running: boolean; sm: number }) {
  const beat = useBeat(running);
  const [view, setView] = useState<"funnel" | "paths">("funnel");
  const [sel, setSel] = useState(0);
  const [wob, setWob] = useState<number[]>(() => Array(9).fill(0));
  useEffect(() => {
    if (beat) setWob((w) => w.map((v) => clamp(v + rand(-0.012, 0.012), -0.05, 0.05)));
  }, [beat]);

  const entered = Math.round(1284 * sm * 2.6 + beat * 2);
  const base = [
    { name: "Entered store", pct: 1 },
    { name: "Browsed the floor", pct: 0.86 },
    { name: "Visited a display", pct: 0.61 },
    { name: "Tried / handled items", pct: 0.38 },
    { name: "Reached checkout", pct: 0.21 },
    { name: "Exited", pct: 0.2 },
  ];
  const stages = base.map((s, i) => ({ ...s, n: Math.round(entered * clamp(s.pct * (1 + (wob[i] ?? 0)), 0.05, 1)) }));
  const pathsBase = [
    { route: ["Entrance", "Promo", "Checkout"], share: 0.31 },
    { route: ["Entrance", "New in", "Fitting", "Checkout"], share: 0.22 },
    { route: ["Entrance", "Apparel", "Denim", "Exit"], share: 0.17 },
    { route: ["Entrance", "Display", "Exit"], share: 0.14 },
    { route: ["Entrance", "Sale", "Checkout"], share: 0.1 },
    { route: ["Entrance", "Shoes", "Accessories", "Checkout"], share: 0.06 },
  ];
  const paths = pathsBase.map((p, i) => ({ ...p, share: clamp(p.share * (1 + (wob[i] ?? 0) * 3), 0.02, 0.6) }));
  const colors = [G.emerald, G.green, G.lime, G.teal, G.forest, G.amber];

  let bestDrop = 0;
  let bestName = "";
  stages.forEach((s, i) => {
    if (!i) return;
    const prev = stages[i - 1]!;
    const drop = 1 - s.n / (prev.n || 1);
    if (drop > bestDrop) { bestDrop = drop; bestName = s.name; }
  });
  const selPath = paths[sel] ?? paths[0]!;

  return (
    <>
      <div className="ld-kpis three">
        <div className="ld-kpi" style={{ ["--c" as string]: G.emerald }}>
          <div className="ld-kpi-label"><UsersRound size={14} /> Entered</div>
          <div className="ld-kpi-value"><AnimatedNumber value={entered} /></div>
          <div className="ld-kpi-foot">Visitors in selection</div>
        </div>
        <div className="ld-kpi" style={{ ["--c" as string]: G.lime }}>
          <div className="ld-kpi-label"><ShoppingBag size={14} /> Reached checkout</div>
          <div className="ld-kpi-value"><AnimatedNumber value={(stages[4]!.n / entered) * 100} format={(n) => `${n.toFixed(1)}%`} /></div>
          <div className="ld-kpi-foot">Of all visitors</div>
        </div>
        <div className="ld-kpi" style={{ ["--c" as string]: G.amber }}>
          <div className="ld-kpi-label"><ArrowDown size={14} /> Biggest drop-off</div>
          <div className="ld-kpi-value" style={{ fontSize: 20 }}>{bestName}</div>
          <div className="ld-kpi-foot">−{(bestDrop * 100).toFixed(0)}% from previous step</div>
        </div>
      </div>
      <div className="ld-panel" style={{ marginTop: 12 }}>
        <div className="ld-head">
          <strong>Customer journey</strong>
          <span className="ld-pills" role="group" aria-label="Journey view">
            {(["funnel", "paths"] as const).map((k) => (
              <button key={k} type="button" className={view === k ? "active" : ""} onClick={() => setView(k)} aria-pressed={view === k}>{k === "funnel" ? "Funnel" : "Top paths"}</button>
            ))}
          </span>
        </div>
        {view === "funnel" ? (
          <div className="ld-funnel">
            {stages.map((s, i) => (
              <div key={s.name} className="ld-funnel-row">
                <span>{s.name}</span>
                <span className="ld-funnel-bar"><i style={{ width: `${(s.n / entered) * 100}%`, background: colors[i % 6] }} /></span>
                <b><AnimatedNumber value={s.n} /></b>
                <small>{i ? `−${(100 - (s.n / stages[i - 1]!.n) * 100).toFixed(0)}%` : "100%"}</small>
              </div>
            ))}
          </div>
        ) : (
          <div className="ld-paths">
            {paths.map((p, i) => (
              <button type="button" key={i} className={sel === i ? "sel" : ""} onClick={() => setSel(i)}>
                <span className="ld-route">{p.route.map((r, k) => <em key={k} style={{ background: colors[(i + k) % 6] }}>{r}</em>)}</span>
                <span className="ld-meter"><i style={{ width: `${(p.share / 0.4) * 100}%`, background: colors[i % 6] }} /></span>
                <b>{(p.share * 100).toFixed(0)}%</b>
              </button>
            ))}
            <p className="ld-tipline">
              {selPath.route.join(" → ")} is taken by {(selPath.share * 100).toFixed(0)}% of tracked journeys ({Math.round(entered * selPath.share).toLocaleString("en-IN")} visitors).
            </p>
          </div>
        )}
      </div>
    </>
  );
}

/* ----------------------------- Occupancy ---------------------------- */
function Occupancy({ running, sm }: { running: boolean; sm: number }) {
  const beat = useBeat(running);
  const [capacity, setCapacity] = useState(120);
  const [inside, setInside] = useState(() => Math.round(70 * Math.max(sm * 2.2, 0.4)));
  const [entries, setEntries] = useState(() => Math.round(1284 * sm * 2.4));
  const [exits, setExits] = useState(() => Math.round(1284 * sm * 2.4) - 70);
  const [history, setHistory] = useState<number[]>(() => Array.from({ length: 30 }, (_, i) => 50 + Math.sin(i / 4) * 14 + rand(-3, 3)));

  useEffect(() => {
    if (!beat) return;
    const inn = Math.round(rand(1, 6));
    const out = Math.round(rand(1, 6));
    setEntries((e) => e + inn);
    setExits((x) => x + out);
    setInside((n) => clamp(n + inn - out, 4, 190));
  }, [beat]);
  useEffect(() => {
    if (beat) setHistory((h) => [...h.slice(1), inside]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beat]);

  const pct = clamp(inside / capacity, 0, 1.2);
  const status = pct > 0.9 ? { t: "Near capacity", c: G.amber } : pct > 0.65 ? { t: "Busy", c: G.lime } : { t: "Comfortable", c: G.emerald };
  const r = 78;
  const circ = Math.PI * r;
  const dash = clamp(pct, 0, 1) * circ;
  const maxH = Math.max(...history, capacity * 0.6) * 1.1;
  const capY = Math.max(2, 56 - (capacity / maxH) * 56);

  return (
    <div className="ld-split">
      <div className="ld-panel ld-gauge-panel">
        <div className="ld-head"><strong>Live occupancy</strong><span className="ld-ok"><i /> {status.t}</span></div>
        <div className="ld-gauge">
          <svg viewBox="0 0 200 118" role="img" aria-label={`${inside} of ${capacity} people inside`}>
            <defs>
              <linearGradient id="gaugeGrad" x1="0" x2="1">
                <stop offset="0%" stopColor={G.teal} />
                <stop offset="55%" stopColor={G.green} />
                <stop offset="100%" stopColor={G.amber} />
              </linearGradient>
            </defs>
            <path d="M22 100 A78 78 0 0 1 178 100" fill="none" stroke="oklch(0.9 0.03 160)" strokeWidth="16" strokeLinecap="round" />
            <path d="M22 100 A78 78 0 0 1 178 100" fill="none" stroke="url(#gaugeGrad)" strokeWidth="16" strokeLinecap="round" strokeDasharray={`${dash} ${circ}`} style={{ transition: "stroke-dasharray .8s ease" }} />
          </svg>
          <div className="ld-gauge-center"><b><AnimatedNumber value={inside} /></b><small>of {capacity} people</small></div>
        </div>
        <div className="ld-cap-row">
          <label htmlFor="ld-cap">Capacity limit</label>
          <input id="ld-cap" className="ld-range" type="range" min={60} max={250} step={10} value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} />
          <b>{capacity}</b>
        </div>
        <p className="ld-tipline">
          {pct > 0.9 ? "Close to the limit — consider pausing entry or opening overflow space." : pct > 0.65 ? "Getting busy — keep an eye on entrances and queues." : "Plenty of room — normal service."}
        </p>
      </div>
      <div className="ld-side">
        <div className="ld-kpis three" style={{ marginTop: 0 }}>
          <div className="ld-kpi" style={{ ["--c" as string]: G.emerald }}>
            <div className="ld-kpi-label"><ArrowDown size={14} /> Entries</div>
            <div className="ld-kpi-value"><AnimatedNumber value={entries} /></div>
          </div>
          <div className="ld-kpi" style={{ ["--c" as string]: G.lime }}>
            <div className="ld-kpi-label"><ArrowUp size={14} /> Exits</div>
            <div className="ld-kpi-value"><AnimatedNumber value={exits} /></div>
          </div>
          <div className="ld-kpi" style={{ ["--c" as string]: status.c }}>
            <div className="ld-kpi-label"><Gauge size={14} /> Fill level</div>
            <div className="ld-kpi-value"><AnimatedNumber value={pct * 100} format={(n) => `${Math.round(n)}%`} /></div>
          </div>
        </div>
        <div className="ld-panel">
          <div className="ld-head"><strong>People inside</strong><span className="ld-sub">Last ~60 s</span></div>
          <div className="ld-trend big">
            <svg viewBox="0 0 200 60" preserveAspectRatio="none">
              <path d={`${linePath(history, 200, 56, maxH)} L200 60 L0 60 Z`} fill={G.green} opacity=".16" />
              <path d={linePath(history, 200, 56, maxH)} fill="none" stroke={G.emerald} strokeWidth="2.4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <line x1="0" x2="200" y1={capY} y2={capY} stroke={G.amber} strokeDasharray="4 3" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Stores ------------------------------ */
type StoreRow = { key: string; name: string; visitors: number; dwell: number; conv: number; wait: number; cams: number };
const STORE_ROWS: StoreRow[] = [
  { key: "central", name: "Central store", visitors: 3120, dwell: 548, conv: 21.4, wait: 118, cams: 100 },
  { key: "north", name: "North store", visitors: 2210, dwell: 492, conv: 18.2, wait: 144, cams: 100 },
  { key: "west", name: "West store", visitors: 1640, dwell: 463, conv: 16.5, wait: 171, cams: 83 },
  { key: "mall", name: "Mall kiosk", visitors: 1230, dwell: 301, conv: 24.8, wait: 62, cams: 100 },
];
type SortKey = "visitors" | "dwell" | "conv" | "wait";

function Stores({ running, onSelectStore }: { running: boolean; onSelectStore: (key: string) => void }) {
  const beat = useBeat(running);
  const [rows, setRows] = useState<StoreRow[]>(STORE_ROWS);
  const [sort, setSort] = useState<{ k: SortKey; dir: 1 | -1 }>({ k: "visitors", dir: -1 });
  useEffect(() => {
    if (!beat) return;
    setRows((rs) =>
      rs.map((r) => ({
        ...r,
        visitors: r.visitors + Math.round(rand(0, 6)),
        dwell: clamp(r.dwell + Math.round(rand(-6, 7)), 240, 640),
        conv: clamp(r.conv + rand(-0.25, 0.27), 10, 30),
        wait: clamp(r.wait + Math.round(rand(-9, 10)), 40, 260),
      })),
    );
  }, [beat]);

  const sorted = useMemo(() => [...rows].sort((a, b) => (a[sort.k] - b[sort.k]) * sort.dir), [rows, sort]);
  const maxV = Math.max(...rows.map((r) => r.visitors));
  const pick = (k: SortKey, good: "hi" | "lo") => rows.reduce((m, r) => (good === "hi" ? (r[k] > m[k] ? r : m) : r[k] < m[k] ? r : m), rows[0]!).key;
  const bests: Record<SortKey, string> = { visitors: pick("visitors", "hi"), dwell: pick("dwell", "hi"), conv: pick("conv", "hi"), wait: pick("wait", "lo") };

  const head = (k: SortKey, label: string) => (
    <button type="button" className={sort.k === k ? "active" : ""} onClick={() => setSort((s) => ({ k, dir: s.k === k ? (s.dir === 1 ? -1 : 1) : -1 }))}>
      {label} {sort.k === k ? (sort.dir === -1 ? "▼" : "▲") : ""}
    </button>
  );
  const cell = (key: string, k: SortKey, content: ReactNode) => <span className={bests[k] === key ? "best" : ""}>{content}</span>;

  return (
    <div className="ld-panel">
      <div className="ld-head"><strong>Store benchmarking</strong><span className="ld-sub">Click a column to sort · click a row to focus that store</span></div>
      <div className="ld-table" role="table">
        <div className="ld-tr ld-th" role="row">
          <span>Store</span>{head("visitors", "Visitors")}{head("dwell", "Avg. dwell")}{head("conv", "Conversion*")}{head("wait", "Checkout wait")}<span>Cameras</span>
        </div>
        {sorted.map((r) => (
          <button type="button" className="ld-tr" key={r.key} onClick={() => onSelectStore(r.key)} role="row">
            <span className="ld-store-name">{r.name}</span>
            {cell(r.key, "visitors", (<><b><AnimatedNumber value={r.visitors} /></b><span className="ld-meter"><i style={{ width: `${(r.visitors / maxV) * 100}%`, background: G.emerald }} /></span></>))}
            {cell(r.key, "dwell", <b><AnimatedNumber value={r.dwell} format={mmss} /></b>)}
            {cell(r.key, "conv", <b><AnimatedNumber value={r.conv} format={(n) => `${n.toFixed(1)}%`} /></b>)}
            {cell(r.key, "wait", <b><AnimatedNumber value={r.wait} format={mmss} /></b>)}
            <span><span className="ld-meter"><i className={r.cams < 100 ? "warn" : ""} style={{ width: `${r.cams}%` }} /></span></span>
          </button>
        ))}
      </div>
      <p className="ld-tipline">* Conversion is a sample value; it needs a connected POS source. The best value in each column is starred.</p>
    </div>
  );
}

/* ------------------------------- Sales ------------------------------ */
const LABELS = ["10a", "11a", "12p", "1p", "2p", "3p", "4p", "5p", "6p", "7p", "8p", "9p"];

function Sales({ running, sm }: { running: boolean; sm: number }) {
  const beat = useBeat(running);
  const k = Math.max(sm, 0.15);
  const foot = useMemo(() => [64, 98, 142, 188, 172, 136, 118, 126, 154, 146, 96, 52].map((v) => v * k), [k]);
  const [sales, setSales] = useState<number[]>(() => [9, 15, 26, 38, 34, 24, 20, 25, 33, 31, 17, 8].map((v) => v * 1000 * k));
  const [extra, setExtra] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    setSales([9, 15, 26, 38, 34, 24, 20, 25, 33, 31, 17, 8].map((v) => v * 1000 * k));
    setExtra(0);
  }, [k]);
  useEffect(() => {
    if (!beat) return;
    setExtra((e) => e + Math.round(rand(300, 1800)));
    setSales((s) => s.map((v, i) => (i === 7 || i === 8 ? Math.max(2000, v + rand(-900, 1300)) : v)));
  }, [beat]);

  const totalSales = sales.reduce((a, b) => a + b, 0) + extra;
  const visitors = foot.reduce((a, b) => a + b, 0);
  const txns = Math.round(visitors * 0.19 + beat * 0.4);
  const basket = totalSales / Math.max(1, txns);
  const conv = (txns / Math.max(1, visitors)) * 100;
  const mx = Math.max(...sales) * 1.15;
  const mf = Math.max(...foot) * 1.15;
  const hi = hover ?? 8;

  return (
    <>
      <div className="ld-kpis">
        <div className="ld-kpi" style={{ ["--c" as string]: G.emerald }}>
          <div className="ld-kpi-label"><IndianRupee size={14} /> Sales (sample)</div>
          <div className="ld-kpi-value"><AnimatedNumber value={totalSales} format={inr} /></div>
          <div className="ld-kpi-foot">Needs POS connection</div>
        </div>
        <div className="ld-kpi" style={{ ["--c" as string]: G.lime }}>
          <div className="ld-kpi-label"><ShoppingBag size={14} /> Transactions</div>
          <div className="ld-kpi-value"><AnimatedNumber value={txns} /></div>
          <div className="ld-kpi-foot">Receipts matched to time</div>
        </div>
        <div className="ld-kpi" style={{ ["--c" as string]: G.teal }}>
          <div className="ld-kpi-label"><ShoppingBag size={14} /> Avg. basket</div>
          <div className="ld-kpi-value"><AnimatedNumber value={basket} format={inr} /></div>
          <div className="ld-kpi-foot">Per transaction</div>
        </div>
        <div className="ld-kpi" style={{ ["--c" as string]: G.forest }}>
          <div className="ld-kpi-label"><Plus size={14} /> Conversion</div>
          <div className="ld-kpi-value"><AnimatedNumber value={conv} format={(n) => n.toFixed(1)} /><small>%</small></div>
          <div className="ld-kpi-foot">Transactions ÷ visitors</div>
        </div>
      </div>
      <div className="ld-panel" style={{ marginTop: 12 }}>
        <div className="ld-head">
          <strong>Footfall vs sales</strong>
          <span className="ld-legend"><span><i style={{ borderColor: G.teal }} /> Visitors</span><span><i style={{ borderColor: G.forest }} /> Sales</span></span>
        </div>
        <div className="ld-sales" onMouseLeave={() => setHover(null)}>
          <svg viewBox="0 0 600 190" preserveAspectRatio="none" role="img" aria-label="Footfall bars with a sales line">
            {foot.map((v, i) => (
              <rect key={i} x={(i / 12) * 600 + 8} width={600 / 12 - 16} y={190 - (v / mf) * 170} height={(v / mf) * 170} rx="5" fill={i === hi ? G.emerald : G.teal} opacity={i === hi ? 0.95 : 0.45} onMouseEnter={() => setHover(i)} />
            ))}
            <path d={sales.map((v, i) => `${i ? "L" : "M"}${((i + 0.5) / 12) * 600} ${190 - (v / mx) * 170}`).join(" ")} fill="none" stroke={G.forest} strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="ld-tip" style={{ left: `${clamp(((hi + 0.5) / 12) * 100, 14, 86)}%` }}>
            <b>{LABELS[hi]}</b>
            <span style={{ color: G.teal }}>● {Math.round(foot[hi]!)} visitors</span>
            <span style={{ color: G.lime }}>● {inr(sales[hi]!)} sales</span>
          </div>
          <div className="ld-bar-x">{LABELS.map((l) => <span key={l}>{l}</span>)}</div>
        </div>
        <p className="ld-tipline">Sample values only — real sales comparisons need a compatible POS or sales source matched to the agreed level.</p>
      </div>
    </>
  );
}

export default function DashboardExtras({ tab, running, sm, onSelectStore }: Props) {
  if (tab === "queues") return <Queues running={running} />;
  if (tab === "journeys") return <Journeys running={running} sm={sm} />;
  if (tab === "occupancy") return <Occupancy running={running} sm={sm} />;
  if (tab === "stores") return <Stores running={running} onSelectStore={onSelectStore} />;
  return <Sales running={running} sm={sm} />;
}
