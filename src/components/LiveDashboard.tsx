import { useCallback, useEffect, useMemo, useState } from "react";
import AnimatedNumber from "./AnimatedNumber";
import DashboardExtras, { type ExtraTab } from "./DashboardExtras";
import DashboardAdvanced, { type AdvancedTab } from "./DashboardAdvanced";
import {
  Activity,
  ArrowDownToLine,
  BellRing,
  FileText,
  Maximize2,
  Minimize2,
  TrendingUp,
  Camera,
  CircleCheck,
  Clock3,
  Gauge,
  MapPinned,
  Pause,
  Play,
  Radio,
  RefreshCw,
  ScanLine,
  Store,
  TriangleAlert,
  UsersRound,
  X,
  Waypoints,
  IndianRupee,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Illustrative data model. Every value is sample data, generated in   */
/* the browser; nothing here comes from a real store or camera.        */
/* ------------------------------------------------------------------ */

type Tab = "overview" | "heatmaps" | "dwell" | "cameras" | ExtraTab | AdvancedTab;
type Layer = "footfall" | "dwell" | "engagement";
type StoreKey = "all" | "central" | "north" | "west" | "mall";
type RangeKey = "today" | "yesterday" | "week";

const STORES: Record<StoreKey, { label: string; mult: number; idx: number }> = {
  all: { label: "All locations", mult: 1, idx: 0 },
  central: { label: "Central store", mult: 0.38, idx: 1 },
  north: { label: "North store", mult: 0.27, idx: 2 },
  west: { label: "West store", mult: 0.2, idx: 3 },
  mall: { label: "Mall kiosk", mult: 0.15, idx: 4 },
};

const RANGES: Record<RangeKey, { label: string; mult: number }> = {
  today: { label: "Today", mult: 1 },
  yesterday: { label: "Yesterday", mult: 0.93 },
  week: { label: "Last 7 days", mult: 1 },
};

const HOUR_LABELS = ["10a", "11a", "12p", "1p", "2p", "3p", "4p", "5p", "6p", "7p", "8p", "9p"];
const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURLY = [64, 98, 142, 188, 172, 136, 118, 126, 154, 146, 96, 52];
const HOURLY_PREV = [58, 90, 128, 160, 150, 124, 104, 110, 132, 128, 84, 44];
const DAILY = [820, 760, 880, 940, 1210, 1480, 1320];
const DAILY_PREV = [760, 700, 810, 860, 1090, 1320, 1190];

const ZONES = [
  { name: "Entrance", f: 0.95, d: 70 }, { name: "New in", f: 0.7, d: 310 }, { name: "Apparel", f: 0.52, d: 420 }, { name: "Denim", f: 0.36, d: 360 }, { name: "Sale", f: 0.64, d: 290 }, { name: "Fitting", f: 0.28, d: 540 },
  { name: "Promo", f: 0.82, d: 380 }, { name: "Display", f: 0.88, d: 250 }, { name: "Mid-floor", f: 0.55, d: 200 }, { name: "Shoes", f: 0.3, d: 450 }, { name: "Accessories", f: 0.44, d: 330 }, { name: "Storage", f: 0.1, d: 40 },
  { name: "Greeter", f: 0.46, d: 120 }, { name: "Endcap", f: 0.74, d: 410 }, { name: "Checkout", f: 0.92, d: 190 }, { name: "Queue", f: 0.78, d: 230 }, { name: "Service", f: 0.34, d: 260 }, { name: "Exit", f: 0.6, d: 50 },
];

const CAMERAS_SEED = [
  { id: "C-01", name: "Entrance A", store: "central" }, { id: "C-02", name: "Checkout", store: "central" }, { id: "C-03", name: "Apparel hall", store: "central" },
  { id: "N-01", name: "Entrance", store: "north" }, { id: "N-02", name: "Aisle 4", store: "north" }, { id: "N-03", name: "Promo zone", store: "north" },
  { id: "W-01", name: "Entrance", store: "west" }, { id: "W-02", name: "Fitting area", store: "west" }, { id: "W-03", name: "Back office door", store: "west" },
  { id: "M-01", name: "Kiosk front", store: "mall" }, { id: "M-02", name: "Atrium", store: "mall" },
] as const;

type Cam = { id: string; name: string; store: StoreKey; online: boolean; connecting: boolean; people: number; fps: number; latency: number; history: number[] };

const COLORS = {
  blue: "oklch(0.6 0.15 165)",
  violet: "oklch(0.5 0.13 150)",
  pink: "oklch(0.72 0.17 130)",
  orange: "oklch(0.8 0.15 105)",
  green: "oklch(0.66 0.17 145)",
  cyan: "oklch(0.74 0.12 185)",
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);
const fmtTime = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(Math.round(sec % 60)).padStart(2, "0")}`;
const heatColor = (l: number) => `oklch(${(0.94 - 0.56 * l).toFixed(3)} ${(0.035 + 0.115 * l).toFixed(3)} ${(172 - 30 * l).toFixed(0)})`;

function zoneValue(zoneIdx: number, storeIdx: number, layer: Layer, jitter: number[]) {
  const z = ZONES[zoneIdx]!;
  const shift = storeIdx ? Math.sin(storeIdx * 1.7 + zoneIdx * 2.1) * 0.22 : 0;
  const f = clamp(z.f + shift + (jitter[zoneIdx] ?? 0), 0.03, 1);
  const d = clamp(z.d * (1 + shift) + (jitter[zoneIdx] ?? 0) * 120, 20, 600);
  if (layer === "footfall") return { level: f, f, d };
  if (layer === "dwell") return { level: clamp(d / 560, 0.03, 1), f, d };
  return { level: clamp(f * 0.55 + (d / 560) * 0.45, 0.03, 1), f, d };
}

function linePath(values: number[], width: number, height: number, max: number) {
  return values
    .map((v, i) => `${i ? "L" : "M"}${((i / (values.length - 1)) * width).toFixed(1)} ${(height - (v / max) * height).toFixed(1)}`)
    .join(" ");
}

export default function LiveDashboard() {
  const [tab, setTab] = useState<Tab>("overview");
  const [store, setStore] = useState<StoreKey>("all");
  const [range, setRange] = useState<RangeKey>("today");
  const [live, setLive] = useState(true);
  const [layer, setLayer] = useState<Layer>("footfall");
  const [zoneIdx, setZoneIdx] = useState(14);
  const [sortKey, setSortKey] = useState<"longest" | "shortest" | "name">("longest");
  const [camFilter, setCamFilter] = useState<"all" | "online" | "offline">("all");
  const [camSel, setCamSel] = useState("C-02");
  const [showPrev, setShowPrev] = useState(true);
  const [hover, setHover] = useState<number | null>(null);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [tick, setTick] = useState(0);
  const [extra, setExtra] = useState(0);
  const [wait, setWait] = useState(130);
  const [conv, setConv] = useState(18.6);
  const [lastPoint, setLastPoint] = useState(0);
  const [jitter, setJitter] = useState<number[]>(() => ZONES.map(() => 0));
  const [cams, setCams] = useState<Cam[]>(() =>
    CAMERAS_SEED.map((c) => ({ ...c, store: c.store as StoreKey, online: c.id !== "W-03", connecting: false, people: Math.round(rand(2, 14)), fps: c.id === "W-03" ? 0 : 24 + Math.round(rand(0, 6)), latency: Math.round(rand(40, 120)), history: Array.from({ length: 20 }, () => Math.round(rand(2, 14))) })),
  );

  const isToday = range === "today";
  const running = live && isToday;

  /* Live ticker: every 2s nudge totals, last chart point, zones, queue, cameras. */
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setTick((t) => t + 1);
      setExtra((e) => e + Math.round(rand(1, 6)));
      setLastPoint((p) => clamp(p + rand(-6, 9), -30, 60));
      setWait((w) => clamp(w + rand(-16, 18), 70, 290));
      setConv((c) => clamp(c + rand(-0.35, 0.4), 14, 24));
      setJitter((j) => j.map((v) => clamp(v + rand(-0.05, 0.05), -0.2, 0.2)));
      setCams((list) =>
        list.map((c) => {
          if (!c.online) return c;
          const people = clamp(c.people + Math.round(rand(-2, 2)), 0, 26);
          return { ...c, people, fps: clamp(c.fps + Math.round(rand(-1, 1)), 22, 30), latency: clamp(c.latency + Math.round(rand(-12, 12)), 30, 180), history: [...c.history.slice(1), people] };
        }),
      );
    }, 2000);
    return () => window.clearInterval(id);
  }, [running]);

  const sm = STORES[store].mult;
  const storeIdx = STORES[store].idx;
  const isWeek = range === "week";
  const labels = isWeek ? DAY_LABELS : HOUR_LABELS;

  /* Chart series for the chosen store + range (+ live movement on the last bucket). */
  const { series, prev } = useMemo(() => {
    const base = (isWeek ? DAILY : HOURLY).map((v) => v * sm * RANGES[range].mult);
    const comp = (isWeek ? DAILY_PREV : HOURLY_PREV).map((v) => v * sm);
    return { series: base.map((v) => Math.round(v)), prev: comp.map((v) => Math.round(v)) };
  }, [isWeek, range, sm]);
  const liveSeries = useMemo(() => {
    if (!running) return series;
    const copy = [...series];
    const k = copy.length - 3;
    copy[k] = Math.max(4, Math.round((copy[k] ?? 0) + lastPoint * sm));
    return copy;
  }, [series, running, lastPoint, sm]);

  const total = liveSeries.reduce((a, b) => a + b, 0) + (running ? Math.round(extra * sm) : 0);
  const prevTotal = prev.reduce((a, b) => a + b, 0);
  const delta = ((total - prevTotal) / prevTotal) * 100;
  const peakIdx = liveSeries.indexOf(Math.max(...liveSeries));
  const avgDwell = Math.round((isWeek ? 502 : 522) + storeIdx * 11 + (running ? Math.sin(tick / 3) * 9 : 0));
  const waitSec = Math.round(wait * (storeIdx ? 0.9 + storeIdx * 0.04 : 1));
  const convRate = clamp(conv + storeIdx * 0.5, 10, 30);
  const max = Math.ceil(Math.max(...liveSeries, ...(showPrev ? prev : [0])) / 40) * 40;
  const yTicks = [max, (max * 2) / 3, max / 3, 0].map((n) => Math.round(n));

  const zoneVals = ZONES.map((_, i) => zoneValue(i, storeIdx, layer, jitter));
  const selZone = ZONES[zoneIdx]!;
  const selVal = zoneVals[zoneIdx]!;
  const zoneVisitors = Math.round((selVal.f * 320 + 20) * (sm * 2.6 + 0.2) * (isWeek ? 6.4 : 1));
  const rankedZones = ZONES.map((z, i) => ({ ...z, v: zoneVals[i]! })).sort((a, b) => b.v.level - a.v.level);

  const dwellRows = useMemo(() => {
    const rows = ZONES.map((z, i) => ({ name: z.name, sec: zoneValue(i, storeIdx, "dwell", jitter).d }));
    if (sortKey === "longest") rows.sort((a, b) => b.sec - a.sec);
    if (sortKey === "shortest") rows.sort((a, b) => a.sec - b.sec);
    if (sortKey === "name") rows.sort((a, b) => a.name.localeCompare(b.name));
    return rows;
  }, [storeIdx, jitter, sortKey]);
  const longestZone = [...dwellRows].sort((a, b) => b.sec - a.sec)[0] ?? { name: "—", sec: 0 };
  const dwellMax = Math.max(...dwellRows.map((r) => r.sec));
  const buckets = [
    { label: "< 1 min", v: 12 + storeIdx }, { label: "1–3 min", v: 24 - storeIdx }, { label: "3–5 min", v: 29 }, { label: "5–10 min", v: 22 + (running ? Math.round(Math.sin(tick / 2) * 2) : 0) }, { label: "10+ min", v: 13 },
  ];
  const bucketColors = [COLORS.cyan, COLORS.blue, COLORS.violet, COLORS.pink, COLORS.orange];
  const over5 = buckets[3]!.v + buckets[4]!.v;

  const visibleCams = cams.filter((c) => (store === "all" || c.store === store) && (camFilter === "all" || (camFilter === "online" ? c.online : !c.online)));
  const scopedCams = cams.filter((c) => store === "all" || c.store === store);
  const onlineCount = scopedCams.filter((c) => c.online).length;
  const selCam = cams.find((c) => c.id === camSel) ?? scopedCams[0];

  const restartCam = useCallback((id: string) => {
    setCams((l) => l.map((c) => (c.id === id ? { ...c, connecting: true } : c)));
    window.setTimeout(() => setCams((l) => l.map((c) => (c.id === id ? { ...c, connecting: false, online: true, fps: 26, latency: 64 } : c))), 2200);
  }, []);

  const insights = [
    waitSec > 180 && { id: "queue", tone: "warn", title: "Queue building at checkout", detail: `Wait is ${fmtTime(waitSec)} — above the 03:00 target. Consider opening another lane.` },
    { id: "promo", tone: "good", title: "Promo endcap is holding attention", detail: "Dwell there is 38% above the floor average this afternoon." },
    scopedCams.some((c) => !c.online) && { id: "cam", tone: "info", title: "A camera feed is offline", detail: "Open the Cameras tab to restart it and restore coverage." },
    { id: "peak", tone: "violet", title: `Peak traffic at ${labels[peakIdx]}`, detail: `${liveSeries[peakIdx]!.toLocaleString("en-IN")} visitors — plan staffing around this window.` },
  ].filter((i): i is { id: string; tone: string; title: string; detail: string } => Boolean(i) && !dismissed.includes((i as { id: string }).id));

  const exportCsv = () => {
    const rows = [["Period", "Visitors", "Comparison"], ...labels.map((l, i) => [l, String(liveSeries[i]), String(prev[i])])];
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `camvory-sample-${store}-${range}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const onPlotMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - r.left) / r.width) * (liveSeries.length - 1));
    setHover(clamp(i, 0, liveSeries.length - 1));
  };

  const [full, setFull] = useState(false);
  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setFull(false); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [full]);

  const tabs: { key: Tab; label: string; icon: typeof Gauge }[] = [
    { key: "overview", label: "Overview", icon: Gauge },
    { key: "heatmaps", label: "Heatmaps", icon: MapPinned },
    { key: "dwell", label: "Dwell", icon: Clock3 },
    { key: "cameras", label: "Cameras", icon: Camera },
    { key: "queues", label: "Queues", icon: Radio },
    { key: "journeys", label: "Journeys", icon: Waypoints },
    { key: "occupancy", label: "Occupancy", icon: UsersRound },
    { key: "stores", label: "Stores", icon: Store },
    { key: "sales", label: "Sales", icon: IndianRupee },
    { key: "alerts", label: "Alerts", icon: BellRing },
    { key: "forecast", label: "Forecast", icon: TrendingUp },
    { key: "reports", label: "Reports", icon: FileText },
  ];

  const hi = hover ?? (running ? liveSeries.length - 3 : peakIdx);
  const hiPct = (hi / (liveSeries.length - 1)) * 100;

  const heatGrid = (compact: boolean) => (
    <div className={`ld-floor${compact ? " compact" : ""}`} role="group" aria-label="Store zones">
      {ZONES.map((z, i) => (
        <button
          type="button"
          key={z.name}
          className={i === zoneIdx ? "sel" : ""}
          style={{ background: heatColor(zoneVals[i]!.level), color: zoneVals[i]!.level > 0.5 ? "white" : "oklch(0.25 0.04 255)" }}
          onClick={() => setZoneIdx(i)}
          aria-pressed={i === zoneIdx}
          aria-label={`${z.name}: ${Math.round(zoneVals[i]!.level * 100)} percent`}
        >
          <em>{z.name}</em>
          {!compact && <b>{Math.round(zoneVals[i]!.level * 100)}%</b>}
        </button>
      ))}
    </div>
  );

  return (
    <div className={`ld${full ? " ld-full" : ""}`} aria-label="Illustrative CAMVORY AI retail intelligence dashboard">
      <div className="ld-top">
        <div className="ld-brand">
          <span className="ld-mark"><ScanLine size={16} /></span>
          <span><strong>CAMVORY AI</strong><small>Retail intelligence</small></span>
        </div>
        <div className="ld-tabs" role="tablist" aria-label="Dashboard views" onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          const i = tabs.findIndex((t) => t.key === tab);
          const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]!;
          setTab(n.key);
          requestAnimationFrame(() => (e.currentTarget.querySelector(`[data-tab="${n.key}"]`) as HTMLElement | null)?.focus());
        }}>
          {tabs.map(({ key, label, icon: Icon }) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key} className={tab === key ? "active" : ""} data-tab={key} onClick={() => setTab(key)}>
              <Icon size={13} /> {label}
            </button>
          ))}
        </div>
        <div className="ld-controls">
          <label className="ld-select"><Store size={13} />
            <select value={store} onChange={(e) => setStore(e.target.value as StoreKey)} aria-label="Location">
              {(Object.keys(STORES) as StoreKey[]).map((k) => <option key={k} value={k}>{STORES[k].label}</option>)}
            </select>
          </label>
          <label className="ld-select"><Clock3 size={13} />
            <select value={range} onChange={(e) => { setRange(e.target.value as RangeKey); setHover(null); }} aria-label="Date range">
              {(Object.keys(RANGES) as RangeKey[]).map((k) => <option key={k} value={k}>{RANGES[k].label}</option>)}
            </select>
          </label>
          <button type="button" className={`ld-live${running ? " on" : ""}`} onClick={() => setLive((v) => !v)} disabled={!isToday} aria-pressed={running} title={isToday ? "Pause or resume live updates" : "Live updates apply to Today only"}>
            {running ? <Pause size={12} /> : <Play size={12} />} {running ? "LIVE" : isToday ? "PAUSED" : "HISTORY"}
          </button>
          <button type="button" className="ld-icon-btn" onClick={() => setFull((v) => !v)} title={full ? "Exit full screen (Esc)" : "Full screen"} aria-label={full ? "Exit full screen" : "Full screen"} aria-pressed={full}>{full ? <Minimize2 size={14} /> : <Maximize2 size={14} />}</button>
          <button type="button" className="ld-icon-btn" onClick={exportCsv} title="Export sample data as CSV" aria-label="Export CSV"><ArrowDownToLine size={14} /></button>
        </div>
      </div>

      {tab === "overview" && (
        <>
          <div className="ld-kpis">
            <div className="ld-kpi" style={{ ["--c" as string]: COLORS.blue }}>
              <div className="ld-kpi-label"><UsersRound size={14} /> {isWeek ? "Visitors (7 days)" : "Visitors"}</div>
              <div className="ld-kpi-value"><AnimatedNumber value={total} /> <em className={delta >= 0 ? "up" : "down"}>{delta >= 0 ? "▲" : "▼"} {Math.abs(delta).toFixed(1)}%</em></div>
              <div className="ld-kpi-foot">vs. {isWeek ? "previous week" : "same day last week"}</div>
              <div className="ld-spark" aria-hidden="true">{liveSeries.map((v, i) => <i key={i} style={{ height: `${(v / Math.max(...liveSeries)) * 100}%` }} />)}</div>
            </div>
            <div className="ld-kpi" style={{ ["--c" as string]: COLORS.violet }}>
              <div className="ld-kpi-label"><Clock3 size={14} /> Avg. dwell time</div>
              <div className="ld-kpi-value"><AnimatedNumber value={avgDwell} format={fmtTime} /> <em className="up">▲ 0:38</em></div>
              <div className="ld-kpi-foot">Time in store</div>
              <div className="ld-ring" style={{ ["--p" as string]: `${clamp(avgDwell / 900, 0, 1) * 360}deg` }} aria-hidden="true" />
            </div>
            <div className="ld-kpi" style={{ ["--c" as string]: COLORS.pink }}>
              <div className="ld-kpi-label"><Activity size={14} /> Conversion</div>
              <div className="ld-kpi-value"><AnimatedNumber value={convRate} format={(n) => n.toFixed(1)} /><small>%</small></div>
              <div className="ld-kpi-foot">Sample value · needs POS data</div>
              <div className="ld-ring" style={{ ["--p" as string]: `${(convRate / 30) * 360}deg` }} aria-hidden="true" />
            </div>
            <div className="ld-kpi" style={{ ["--c" as string]: waitSec > 180 ? COLORS.orange : COLORS.green }}>
              <div className="ld-kpi-label"><Radio size={14} /> Checkout wait</div>
              <div className="ld-kpi-value"><AnimatedNumber value={waitSec} format={fmtTime} /> <em className={waitSec > 180 ? "warn" : "up"}>{waitSec > 180 ? "Above target" : "On target"}</em></div>
              <div className="ld-kpi-foot">Target under 03:00</div>
              <div className="ld-meter lg" aria-hidden="true"><i style={{ width: `${clamp(waitSec / 300, 0.05, 1) * 100}%` }} /></div>
            </div>
          </div>

          <div className="ld-grid">
            <div className="ld-panel ld-traffic">
              <div className="ld-head">
                <strong>{isWeek ? "Daily traffic" : "Store traffic"}</strong>
                <span className="ld-legend">
                  <span><i className="lg-now" /> {RANGES[range].label}</span>
                  <button type="button" className={showPrev ? "" : "off"} onClick={() => setShowPrev((v) => !v)} aria-pressed={showPrev}><i className="lg-prev" /> {isWeek ? "Previous week" : "Last week"}</button>
                </span>
              </div>
              <div className="ld-chart">
                <div className="ld-y">{yTicks.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="ld-plot" onMouseMove={onPlotMove} onMouseLeave={() => setHover(null)} onTouchStart={(e) => { const r = e.currentTarget.getBoundingClientRect(); setHover(clamp(Math.round(((e.touches[0]!.clientX - r.left) / r.width) * (liveSeries.length - 1)), 0, liveSeries.length - 1)); }}>
                  <div className="ld-lines"><i /><i /><i /><i /></div>
                  <svg viewBox="0 0 600 180" preserveAspectRatio="none" role="img" aria-label="Visitor traffic trend">
                    <defs>
                      <linearGradient id="ldFill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor={COLORS.blue} stopOpacity=".38" />
                        <stop offset="60%" stopColor={COLORS.violet} stopOpacity=".12" />
                        <stop offset="100%" stopColor={COLORS.violet} stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="ldStroke" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0%" stopColor={COLORS.cyan} />
                        <stop offset="50%" stopColor={COLORS.blue} />
                        <stop offset="100%" stopColor={COLORS.violet} />
                      </linearGradient>
                    </defs>
                    <path d={`${linePath(liveSeries, 600, 180, max)} L600 180 L0 180 Z`} fill="url(#ldFill)" className="ld-morph" />
                    {showPrev && <path d={linePath(prev, 600, 180, max)} fill="none" stroke={COLORS.orange} strokeWidth="2" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" className="ld-morph" />}
                    <path d={linePath(liveSeries, 600, 180, max)} fill="none" stroke="url(#ldStroke)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="ld-morph" />
                  </svg>
                  <span className="ld-cursor" style={{ left: `${hiPct}%` }} />
                  <span className="ld-dot" style={{ left: `${hiPct}%`, bottom: `calc(22px + (100% - 22px) * ${liveSeries[hi]! / max})` }} />
                  <div className="ld-tip" style={{ left: `${clamp(hiPct, 14, 86)}%` }}>
                    <b>{labels[hi]}</b>
                    <span style={{ color: COLORS.cyan }}>● {liveSeries[hi]!.toLocaleString("en-IN")} visitors</span>
                    {showPrev && <span style={{ color: COLORS.orange }}>● {prev[hi]!.toLocaleString("en-IN")} {isWeek ? "prev. week" : "last week"}</span>}
                  </div>
                  <div className="ld-x">{labels.map((l, i) => (labels.length > 8 && i % 2 ? <span key={l} /> : <span key={l}>{l}</span>))}</div>
                </div>
              </div>
            </div>

            <div className="ld-panel ld-heat">
              <div className="ld-head"><strong>Zone heatmap</strong><button type="button" className="ld-link" onClick={() => setTab("heatmaps")}>Open full view →</button></div>
              {heatGrid(true)}
              <div className="ld-zone-note"><b style={{ color: heatColor(selVal.level) }}>● {selZone.name}</b> {Math.round(selVal.level * 100)}% activity · {fmtTime(selVal.d)} dwell</div>
              <div className="ld-scale"><span>Low</span><i /><span>High</span></div>
            </div>

            <div className="ld-panel ld-hours">
              <div className="ld-head"><strong>Peak hours</strong><span className="ld-sub">{isWeek ? "Visitors / day" : "Visitors / hour"}</span></div>
              <div className="ld-bars">
                {liveSeries.map((v, i) => (
                  <button type="button" key={i} className={i === peakIdx ? "top" : ""} style={{ height: `${(v / Math.max(...liveSeries)) * 100}%`, background: i === peakIdx ? COLORS.orange : `color-mix(in oklch, ${COLORS.blue} ${35 + (v / Math.max(...liveSeries)) * 55}%, oklch(0.93 0.03 255))` }} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} aria-label={`${labels[i]}: ${v} visitors`}>
                    <span>{v}</span>
                  </button>
                ))}
              </div>
              <div className="ld-bar-x">{labels.map((l, i) => <span key={l}>{labels.length > 8 && i % 2 ? "" : l}</span>)}</div>
            </div>

            <div className="ld-panel ld-cams">
              <div className="ld-head"><strong>Camera health</strong><span className="ld-ok"><i /> {onlineCount} / {scopedCams.length} live</span></div>
              {(store === "all" ? (["central", "north", "west", "mall"] as StoreKey[]) : [store]).map((k) => {
                const list = cams.filter((c) => c.store === k);
                const on = list.filter((c) => c.online).length;
                return (
                  <button type="button" className="ld-cam-row" key={k} onClick={() => { setStore(k); setTab("cameras"); }}>
                    <span className="ld-cam-icon"><Store size={14} /></span>
                    <span className="ld-cam-name">{STORES[k].label}<small>{on} / {list.length} feeds</small></span>
                    <span className="ld-meter"><i className={on < list.length ? "warn" : ""} style={{ width: `${(on / list.length) * 100}%` }} /></span>
                  </button>
                );
              })}
            </div>

            <div className="ld-panel ld-insights">
              <div className="ld-head"><strong>Smart insights</strong>{dismissed.length > 0 ? <button type="button" className="ld-link" onClick={() => setDismissed([])}>Restore ({dismissed.length})</button> : <span className="ld-sub">Auto-generated</span>}</div>
              {insights.length === 0 && <p className="ld-empty"><CircleCheck size={15} /> All clear — no open insights.</p>}
              {insights.map((item) => (
                <div className={`ld-insight ${item.tone}`} key={item.id}>
                  <span className="ld-i-dot" />
                  <span><strong>{item.title}</strong><small>{item.detail}</small></span>
                  <button type="button" onClick={() => setDismissed((d) => [...d, item.id])} aria-label={`Dismiss ${item.title}`}><X size={13} /></button>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === "heatmaps" && (
        <div className="ld-split">
          <div className="ld-panel">
            <div className="ld-head">
              <strong>Store floor heatmap</strong>
              <span className="ld-pills" role="group" aria-label="Heatmap layer">
                {([["footfall", "Footfall"], ["dwell", "Dwell"], ["engagement", "Engagement"]] as [Layer, string][]).map(([k, l]) => (
                  <button key={k} type="button" className={layer === k ? "active" : ""} onClick={() => setLayer(k)} aria-pressed={layer === k}>{l}</button>
                ))}
              </span>
            </div>
            {heatGrid(false)}
            <div className="ld-scale"><span>Low</span><i /><span>High</span></div>
          </div>
          <div className="ld-side">
            <div className="ld-panel ld-detail" style={{ ["--c" as string]: heatColor(selVal.level) }}>
              <span className="ld-eyebrow">Selected zone</span>
              <h3>{selZone.name}</h3>
              <div className="ld-stats">
                <div><small>Visitors</small><b><AnimatedNumber value={zoneVisitors} /></b></div>
                <div><small>Avg. dwell</small><b><AnimatedNumber value={selVal.d} format={fmtTime} /></b></div>
                <div><small>Activity</small><b><AnimatedNumber value={selVal.level * 100} format={(n) => `${Math.round(n)}%`} /></b></div>
              </div>
              <div className="ld-meter lg"><i style={{ width: `${selVal.level * 100}%`, background: "var(--c)" }} /></div>
              <p className="ld-tipline">{selVal.level > 0.75 ? "Hot zone — check staffing and stock here." : selVal.level > 0.45 ? "Healthy traffic — a good candidate to test a display change." : "Quiet zone — consider a promotion or a layout change."}</p>
            </div>
            <div className="ld-panel">
              <div className="ld-head"><strong>Top zones</strong><span className="ld-sub">{layer}</span></div>
              {rankedZones.slice(0, 5).map((z, i) => (
                <button type="button" className="ld-rank" key={z.name} onClick={() => setZoneIdx(ZONES.findIndex((x) => x.name === z.name))}>
                  <span className="ld-rank-n">{i + 1}</span><span>{z.name}</span>
                  <span className="ld-meter"><i style={{ width: `${z.v.level * 100}%`, background: heatColor(z.v.level) }} /></span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "dwell" && (
        <>
          <div className="ld-kpis three">
            <div className="ld-kpi" style={{ ["--c" as string]: COLORS.violet }}><div className="ld-kpi-label"><Clock3 size={14} /> Avg. dwell</div><div className="ld-kpi-value"><AnimatedNumber value={avgDwell} format={fmtTime} /></div><div className="ld-kpi-foot">Across all zones</div></div>
            <div className="ld-kpi" style={{ ["--c" as string]: COLORS.orange }}><div className="ld-kpi-label"><MapPinned size={14} /> Longest zone</div><div className="ld-kpi-value">{longestZone.name}</div><div className="ld-kpi-foot">{fmtTime(longestZone.sec)} average</div></div>
            <div className="ld-kpi" style={{ ["--c" as string]: COLORS.green }}><div className="ld-kpi-label"><UsersRound size={14} /> Visits over 5 min</div><div className="ld-kpi-value"><AnimatedNumber value={over5} format={(n) => `${Math.round(n)}%`} /></div><div className="ld-kpi-foot">Engaged shoppers</div></div>
          </div>
          <div className="ld-split even">
            <div className="ld-panel">
              <div className="ld-head">
                <strong>Dwell by zone</strong>
                <span className="ld-pills" role="group" aria-label="Sort zones">
                  {([["longest", "Longest"], ["shortest", "Shortest"], ["name", "A–Z"]] as ["longest" | "shortest" | "name", string][]).map(([k, l]) => (
                    <button key={k} type="button" className={sortKey === k ? "active" : ""} onClick={() => setSortKey(k)} aria-pressed={sortKey === k}>{l}</button>
                  ))}
                </span>
              </div>
              <div className="ld-hbars">
                {dwellRows.map((r, i) => (
                  <button type="button" key={r.name} onClick={() => { setZoneIdx(ZONES.findIndex((z) => z.name === r.name)); setLayer("dwell"); setTab("heatmaps"); }} title="Open this zone on the heatmap">
                    <span>{r.name}</span>
                    <span className="ld-meter"><i style={{ width: `${(r.sec / dwellMax) * 100}%`, background: Object.values(COLORS)[i % 6] }} /></span>
                    <b>{fmtTime(r.sec)}</b>
                  </button>
                ))}
              </div>
            </div>
            <div className="ld-panel">
              <div className="ld-head"><strong>Visit length distribution</strong><span className="ld-sub">Share of visits</span></div>
              <div className="ld-hist">
                {buckets.map((b, i) => (
                  <div key={b.label}>
                    <b>{b.v}%</b>
                    <i style={{ height: `${(b.v / 32) * 100}%`, background: bucketColors[i] }} />
                    <span>{b.label}</span>
                  </div>
                ))}
              </div>
              <p className="ld-tipline">Visitors who stay beyond five minutes are the clearest signal of real browsing interest.</p>
            </div>
          </div>
        </>
      )}

      {tab === "cameras" && (
        <>
          <div className="ld-kpis three">
            <div className="ld-kpi" style={{ ["--c" as string]: COLORS.green }}><div className="ld-kpi-label"><CircleCheck size={14} /> Online</div><div className="ld-kpi-value"><AnimatedNumber value={onlineCount} /> <small>/ {scopedCams.length}</small></div><div className="ld-kpi-foot">Feeds reporting</div></div>
            <div className="ld-kpi" style={{ ["--c" as string]: COLORS.blue }}><div className="ld-kpi-label"><Gauge size={14} /> Avg. frame rate</div><div className="ld-kpi-value"><AnimatedNumber value={scopedCams.filter((c) => c.online).reduce((a, c) => a + c.fps, 0) / Math.max(1, onlineCount)} format={(n) => n.toFixed(0)} /> <small>fps</small></div><div className="ld-kpi-foot">Across online feeds</div></div>
            <div className="ld-kpi" style={{ ["--c" as string]: COLORS.orange }}><div className="ld-kpi-label"><TriangleAlert size={14} /> Needs attention</div><div className="ld-kpi-value"><AnimatedNumber value={scopedCams.length - onlineCount} /></div><div className="ld-kpi-foot">Offline feeds</div></div>
          </div>
          <div className="ld-split">
            <div className="ld-panel">
              <div className="ld-head">
                <strong>Camera feeds</strong>
                <span className="ld-pills" role="group" aria-label="Filter cameras">
                  {(["all", "online", "offline"] as const).map((k) => <button key={k} type="button" className={camFilter === k ? "active" : ""} onClick={() => setCamFilter(k)} aria-pressed={camFilter === k}>{k.charAt(0).toUpperCase() + k.slice(1)}</button>)}
                </span>
              </div>
              <div className="ld-cam-grid">
                {visibleCams.length === 0 && <p className="ld-empty">No cameras match this filter.</p>}
                {visibleCams.map((c) => (
                  <div key={c.id} role="button" tabIndex={0} className={`ld-cam-card${camSel === c.id ? " sel" : ""}${c.online ? "" : " off"}`} onClick={() => setCamSel(c.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setCamSel(c.id); } }}>
                    <div className="ld-cam-top"><b>{c.id}</b><span className={`ld-status ${c.connecting ? "wait" : c.online ? "on" : "off"}`}>{c.connecting ? "Connecting…" : c.online ? "Live" : "Offline"}</span></div>
                    <span className="ld-cam-title">{c.name}</span>
                    <small>{STORES[c.store].label}</small>
                    <div className="ld-cam-meta"><span><UsersRound size={12} /> {c.online ? c.people : "—"}</span><span>{c.online ? `${c.fps} fps` : "— fps"}</span><span>{c.online ? `${c.latency} ms` : "— ms"}</span></div>
                    {!c.online && !c.connecting && <button type="button" className="ld-restart" onClick={(e) => { e.stopPropagation(); restartCam(c.id); }}><RefreshCw size={12} /> Restart feed</button>}
                  </div>
                ))}
              </div>
            </div>
            <div className="ld-side">
              {selCam && (
                <div className="ld-panel ld-detail" style={{ ["--c" as string]: selCam.online ? COLORS.green : COLORS.orange }}>
                  <span className="ld-eyebrow">Selected camera</span>
                  <h3>{selCam.id} · {selCam.name}</h3>
                  <div className="ld-stats">
                    <div><small>People in view</small><b>{selCam.online ? selCam.people : "—"}</b></div>
                    <div><small>Frame rate</small><b>{selCam.online ? `${selCam.fps}` : "—"}</b></div>
                    <div><small>Latency</small><b>{selCam.online ? `${selCam.latency}ms` : "—"}</b></div>
                  </div>
                  <div className="ld-trend" aria-label="People count trend">
                    <svg viewBox="0 0 200 50" preserveAspectRatio="none"><path d={linePath(selCam.history, 200, 46, 28)} fill="none" stroke={COLORS.cyan} strokeWidth="2.4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
                  </div>
                  <p className="ld-tipline">{selCam.online ? "Feed healthy — counting lines and zones are reporting." : "This feed is not reporting. Restart it, then verify the network link."}</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
      {(tab === "queues" || tab === "journeys" || tab === "occupancy" || tab === "stores" || tab === "sales") && (
        <DashboardExtras tab={tab} sm={sm} running={running} onSelectStore={(k) => { setStore(k as StoreKey); setTab("overview"); }} />
      )}
      {(tab === "alerts" || tab === "forecast" || tab === "reports") && <DashboardAdvanced tab={tab} running={running} />}
      <p className="ld-disclaimer">Illustrative interface · Sample display values, generated in your browser</p>
    </div>
  );
}
