import { useEffect, useMemo, useState } from "react";
import { BellRing, Check, CircleAlert, Download, FileText, Info, TriangleAlert, Users, X, CalendarClock, CloudRain, Sparkles } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

/* Every value here is illustrative sample data generated in the browser. */
export type AdvancedTab = "alerts" | "forecast" | "reports";

const G = { emerald: "oklch(0.6 0.15 165)", forest: "oklch(0.5 0.13 150)", lime: "oklch(0.72 0.17 130)", amber: "oklch(0.8 0.15 105)", green: "oklch(0.66 0.17 145)", teal: "oklch(0.74 0.12 185)" };
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);
const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)]!;

function useBeat(running: boolean, ms: number) {
  const [beat, setBeat] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setBeat((b) => b + 1), ms);
    return () => window.clearInterval(id);
  }, [running, ms]);
  return beat;
}

/* -------------------------------- Alerts -------------------------------- */
type Sev = "critical" | "warning" | "info";
type Rule = "queue" | "occupancy" | "camera" | "dwell";
type Alert = { id: number; sev: Sev; rule: Rule; title: string; where: string; at: string; ack: boolean };

const TEMPLATES: { rule: Rule; sev: Sev; title: string; where: readonly string[] }[] = [
  { rule: "queue", sev: "critical", title: "Checkout wait above target", where: ["Lane 3", "Lane 2", "Self 2"] },
  { rule: "queue", sev: "warning", title: "Queue is building", where: ["Lane 1", "Lane 4"] },
  { rule: "occupancy", sev: "critical", title: "Occupancy near the limit", where: ["Main floor", "Atrium"] },
  { rule: "occupancy", sev: "warning", title: "Entrance crowding", where: ["North entrance", "Mall link"] },
  { rule: "camera", sev: "warning", title: "Camera view degraded", where: ["CAM-07 Promo", "CAM-12 Fitting"] },
  { rule: "camera", sev: "critical", title: "Camera offline", where: ["CAM-03 Back door"] },
  { rule: "dwell", sev: "info", title: "Dwell time above usual", where: ["New in", "Denim wall"] },
];
const nowLabel = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

function Alerts({ running }: { running: boolean }) {
  const beat = useBeat(running, 4000);
  const [rules, setRules] = useState<Record<Rule, { on: boolean; level: number }>>({
    queue: { on: true, level: 3 }, occupancy: { on: true, level: 85 }, camera: { on: true, level: 1 }, dwell: { on: true, level: 40 },
  });
  const [alerts, setAlerts] = useState<Alert[]>(() =>
    TEMPLATES.slice(0, 5).map((t, i) => ({ id: i + 1, sev: t.sev, rule: t.rule, title: t.title, where: t.where[0]!, at: nowLabel(), ack: i > 3 })),
  );
  const [filter, setFilter] = useState<Sev | "all">("all");
  const [nextId, setNextId] = useState(100);

  useEffect(() => {
    if (!beat) return;
    const t = pick(TEMPLATES.filter((x) => rules[x.rule].on));
    if (!t) return;
    setNextId((n) => n + 1);
    setAlerts((a) => [{ id: nextId, sev: t.sev, rule: t.rule, title: t.title, where: pick(t.where), at: nowLabel(), ack: false }, ...a].slice(0, 14));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beat]);

  const open = alerts.filter((a) => !a.ack);
  const shown = alerts.filter((a) => filter === "all" || a.sev === filter);
  const crit = open.filter((a) => a.sev === "critical").length;
  const icon = (s: Sev) => (s === "critical" ? <TriangleAlert size={16} /> : s === "warning" ? <CircleAlert size={16} /> : <Info size={16} />);
  const sevColor: Record<Sev, string> = { critical: G.forest, warning: G.amber, info: G.teal };

  const ruleRows: { key: Rule; label: string; unit: string; min: number; max: number; step: number }[] = [
    { key: "queue", label: "Queue wait above", unit: "min", min: 1, max: 8, step: 1 },
    { key: "occupancy", label: "Occupancy above", unit: "%", min: 50, max: 100, step: 5 },
    { key: "camera", label: "Camera silent for", unit: "min", min: 1, max: 15, step: 1 },
    { key: "dwell", label: "Dwell above usual by", unit: "%", min: 10, max: 100, step: 10 },
  ];

  return (
    <div className="ld-split">
      <div className="ld-panel">
        <div className="ld-head">
          <strong>Alert feed</strong>
          <button type="button" className="lda-link" onClick={() => setAlerts((a) => a.map((x) => ({ ...x, ack: true })))} disabled={!open.length}><Check size={12} /> Acknowledge all</button>
        </div>
        <div className="lda-chips" role="group" aria-label="Filter alerts">
          {(["all", "critical", "warning", "info"] as const).map((f) => (
            <button type="button" key={f} className={filter === f ? "on" : ""} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f === "all" ? `All ${alerts.length}` : `${f[0]!.toUpperCase()}${f.slice(1)} ${alerts.filter((a) => a.sev === f).length}`}
            </button>
          ))}
        </div>
        <ul className="lda-feed" aria-live="polite">
          {shown.length === 0 && <li className="lda-empty">No alerts in this view.</li>}
          {shown.map((a) => (
            <li key={a.id} className={`lda-alert${a.ack ? " ack" : ""}`} style={{ ["--c" as string]: sevColor[a.sev] }}>
              <span className="lda-sev">{icon(a.sev)}</span>
              <div><strong>{a.title}</strong><small>{a.where} · {a.at}</small></div>
              {a.ack ? <em>Acknowledged</em> : <button type="button" onClick={() => setAlerts((l) => l.map((x) => (x.id === a.id ? { ...x, ack: true } : x)))}>Acknowledge</button>}
              <button type="button" className="lda-x" aria-label="Dismiss alert" onClick={() => setAlerts((l) => l.filter((x) => x.id !== a.id))}><X size={13} /></button>
            </li>
          ))}
        </ul>
      </div>
      <div className="ld-side">
        <div className="ld-kpis three" style={{ marginTop: 0 }}>
          <div className="ld-kpi" style={{ ["--c" as string]: G.forest }}><div className="ld-kpi-label"><BellRing size={14} /> Open</div><div className="ld-kpi-value"><AnimatedNumber value={open.length} /></div></div>
          <div className="ld-kpi" style={{ ["--c" as string]: G.emerald }}><div className="ld-kpi-label"><TriangleAlert size={14} /> Critical</div><div className="ld-kpi-value"><AnimatedNumber value={crit} /></div></div>
          <div className="ld-kpi" style={{ ["--c" as string]: G.lime }}><div className="ld-kpi-label"><Check size={14} /> Cleared</div><div className="ld-kpi-value"><AnimatedNumber value={alerts.length - open.length} /></div></div>
        </div>
        <div className="ld-panel">
          <div className="ld-head"><strong>Alert rules</strong><span className="ld-sub">Only enabled rules raise alerts</span></div>
          <ul className="lda-rules">
            {ruleRows.map((r) => (
              <li key={r.key}>
                <label className="lda-switch"><input type="checkbox" checked={rules[r.key].on} onChange={(e) => setRules((s) => ({ ...s, [r.key]: { ...s[r.key], on: e.target.checked } }))} /><i /><span>{r.label}</span></label>
                <input className="ld-range" type="range" min={r.min} max={r.max} step={r.step} value={rules[r.key].level} disabled={!rules[r.key].on} aria-label={r.label} onChange={(e) => setRules((s) => ({ ...s, [r.key]: { ...s[r.key], level: Number(e.target.value) } }))} />
                <b>{rules[r.key].level} {r.unit}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- Forecast -------------------------------- */
const HOURS = ["10a", "11a", "12p", "1p", "2p", "3p", "4p", "5p", "6p", "7p", "8p", "9p"];
const BASE = [64, 98, 142, 188, 172, 136, 118, 126, 154, 146, 96, 52];
const PERSON_PER_STAFF = 45;
const NOW = 4;

function Forecast({ running }: { running: boolean }) {
  const beat = useBeat(running, 2500);
  const [uplift, setUplift] = useState(10);
  const [weather, setWeather] = useState<"normal" | "rain" | "festival">("normal");
  const [hover, setHover] = useState<number | null>(null);
  const [sched, setSched] = useState<number[]>([3, 3, 4, 5, 5, 4, 3, 3, 4, 4, 3, 2]);
  const [noise, setNoise] = useState<number[]>(() => BASE.map(() => rand(-0.04, 0.04)));
  useEffect(() => { if (beat) setNoise((n) => n.map((v) => clamp(v + rand(-0.015, 0.015), -0.08, 0.08))); }, [beat]);

  const wMul = weather === "rain" ? 0.88 : weather === "festival" ? 1.25 : 1;
  const forecast = useMemo(() => BASE.map((b, i) => Math.round(b * wMul * (1 + (i >= NOW ? uplift / 100 : 0)) * (1 + noise[i]!))), [wMul, uplift, noise]);
  const actual = useMemo(() => BASE.map((b, i) => Math.round(b * (1 + noise[i]! * 1.5))), [noise]);
  const need = forecast.map((v) => Math.max(2, Math.ceil(v / PERSON_PER_STAFF)));
  const gaps = need.map((n, i) => n - sched[i]!);
  const short = gaps.filter((g, i) => i >= NOW && g > 0).length;
  const extraStaffHours = gaps.reduce((s, g, i) => s + (i >= NOW && g > 0 ? g : 0), 0);

  const W = 360, H = 130, max = Math.max(...forecast, ...actual) * 1.12;
  const x = (i: number) => 14 + (i / 11) * (W - 28);
  const y = (v: number) => H - 10 - (v / max) * (H - 24);
  const path = (v: number[], from = 0, to = 11) => v.slice(from, to + 1).map((n, k) => `${k ? "L" : "M"}${x(from + k).toFixed(1)} ${y(n).toFixed(1)}`).join(" ");
  const bandTop = forecast.map((v) => v * 1.12), bandBot = forecast.map((v) => v * 0.88);
  const band = `${path(bandTop, NOW, 11)} ${bandBot.slice(NOW).map((n, k, arr) => `L${x(11 - k).toFixed(1)} ${y(arr[arr.length - 1 - k]!).toFixed(1)}`).join(" ")} Z`;
  const sel = hover ?? NOW + 2;
  const peak = forecast.indexOf(Math.max(...forecast));

  return (
    <div className="ld-split">
      <div className="ld-panel">
        <div className="ld-head"><strong>Footfall forecast</strong><span className="ld-sub">Actual to now, forecast after</span></div>
        <p className="lda-read"><b><AnimatedNumber value={forecast[sel]!} /></b> visitors expected <span>· {HOURS[sel]}{sel === peak ? " · peak hour" : ""}{sel <= NOW ? " (so far)" : ""}</span></p>
        <svg viewBox={`0 0 ${W} ${H}`} className="lda-chart" role="img" aria-label="Footfall forecast by hour" onMouseLeave={() => setHover(null)}>
          {[0, 1, 2, 3].map((g) => <line key={g} x1="0" x2={W} y1={20 + g * 30} y2={20 + g * 30} stroke="oklch(0.92 0.02 160)" />)}
          <path d={band} fill={G.green} opacity=".18" />
          <line x1={x(NOW)} x2={x(NOW)} y1="6" y2={H - 10} stroke={G.forest} strokeDasharray="4 3" />
          <text x={x(NOW) + 4} y="14" fontSize="9" fill={G.forest}>now</text>
          <path d={path(actual, 0, NOW)} fill="none" stroke={G.forest} strokeWidth="2.6" strokeLinejoin="round" />
          <path d={path(forecast, NOW, 11)} fill="none" stroke={G.lime} strokeWidth="2.6" strokeDasharray="6 4" strokeLinejoin="round" />
          <circle cx={x(sel)} cy={y(forecast[sel]!)} r="4.5" fill={G.emerald} stroke="#fff" strokeWidth="2" />
          {HOURS.map((h, i) => <text key={h} x={x(i)} y={H - 0} textAnchor="middle" fontSize="8" fill="oklch(0.55 0.03 165)">{h}</text>)}
          {HOURS.map((_, i) => <rect key={i} x={x(i) - 15} y="0" width="30" height={H} fill="transparent" onMouseEnter={() => setHover(i)} />)}
        </svg>
        <div className="lda-controls">
          <label><span><Sparkles size={13} /> Promotion uplift <b>+{uplift}%</b></span><input className="ld-range" type="range" min={0} max={40} step={5} value={uplift} onChange={(e) => setUplift(Number(e.target.value))} /></label>
          <div className="lda-chips" role="group" aria-label="Day type">
            {([["normal", "Normal day", Users], ["rain", "Rainy day", CloudRain], ["festival", "Festival", Sparkles]] as const).map(([k, l, Ic]) => (
              <button type="button" key={k} className={weather === k ? "on" : ""} aria-pressed={weather === k} onClick={() => setWeather(k)}><Ic size={12} /> {l}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="ld-side">
        <div className="ld-kpis three" style={{ marginTop: 0 }}>
          <div className="ld-kpi" style={{ ["--c" as string]: G.emerald }}><div className="ld-kpi-label"><Users size={14} /> Day total</div><div className="ld-kpi-value"><AnimatedNumber value={forecast.reduce((a, b) => a + b, 0)} /></div></div>
          <div className="ld-kpi" style={{ ["--c" as string]: G.lime }}><div className="ld-kpi-label"><CalendarClock size={14} /> Peak</div><div className="ld-kpi-value">{HOURS[peak]}</div></div>
          <div className="ld-kpi" style={{ ["--c" as string]: short ? G.amber : G.forest }}><div className="ld-kpi-label"><TriangleAlert size={14} /> Short hours</div><div className="ld-kpi-value"><AnimatedNumber value={short} /></div></div>
        </div>
        <div className="ld-panel">
          <div className="ld-head"><strong>Staffing plan</strong>
            <button type="button" className="lda-link" onClick={() => setSched(need)} disabled={gaps.every((g) => g === 0)}><Check size={12} /> Apply suggestion</button>
          </div>
          <div className="lda-staff" role="group" aria-label="Staff scheduled against need">
            {HOURS.map((h, i) => (
              <div key={h} className={`lda-col${gaps[i]! > 0 ? " short" : gaps[i]! < 0 ? " over" : ""}`}>
                <b>{sched[i]}</b>
                <span className="lda-bar"><i style={{ height: `${(need[i]! / 9) * 100}%` }} className="need" /><i style={{ height: `${(sched[i]! / 9) * 100}%` }} /></span>
                <button type="button" aria-label={`Add staff at ${h}`} onClick={() => setSched((s) => s.map((v, k) => (k === i ? clamp(v + 1, 1, 9) : v)))}>+</button>
                <button type="button" aria-label={`Remove staff at ${h}`} onClick={() => setSched((s) => s.map((v, k) => (k === i ? clamp(v - 1, 1, 9) : v)))}>−</button>
                <small>{h}</small>
              </div>
            ))}
          </div>
          <p className="ld-tipline">{extraStaffHours > 0 ? `${extraStaffHours} extra staff-hour${extraStaffHours > 1 ? "s" : ""} needed for the rest of the day, assuming one person per ${PERSON_PER_STAFF} visitors.` : "Scheduled staff cover the forecast for the rest of the day."} Outline = need, filled = scheduled.</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- Reports -------------------------------- */
const METRICS = ["Visitors", "Average dwell", "Conversion", "Checkout wait", "Peak hour", "Camera uptime"] as const;
type Metric = (typeof METRICS)[number];
const sample = (m: Metric, seed: number): string => {
  const r = (n: number) => ((seed * 9301 + n * 49297) % 233280) / 233280;
  switch (m) {
    case "Visitors": return Math.round(780 + r(1) * 640).toLocaleString("en-IN");
    case "Average dwell": return `${Math.floor(6 + r(2) * 5)}:${String(Math.floor(r(3) * 60)).padStart(2, "0")}`;
    case "Conversion": return `${(15 + r(4) * 10).toFixed(1)}%`;
    case "Checkout wait": return `${Math.floor(1 + r(5) * 3)}:${String(Math.floor(r(6) * 60)).padStart(2, "0")}`;
    case "Peak hour": return ["1 PM", "2 PM", "6 PM", "7 PM"][Math.floor(r(7) * 4)]!;
    case "Camera uptime": return `${(96 + r(8) * 4).toFixed(1)}%`;
  }
};

function Reports() {
  const [picked, setPicked] = useState<Metric[]>(["Visitors", "Average dwell", "Peak hour"]);
  const [days, setDays] = useState(7);
  const [freq, setFreq] = useState("Weekly");
  const [saved, setSaved] = useState<{ name: string; freq: string; metrics: number }[]>([{ name: "Owner summary", freq: "Monthly", metrics: 4 }]);
  const [note, setNote] = useState("");
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const rows = useMemo(() => Array.from({ length: Math.min(days, 14) }, (_, i) => ({ label: `${dayNames[i]} ${i + 1}`, vals: picked.map((m) => sample(m, i + 3)) })), [days, picked]);

  const toggle = (m: Metric) => setPicked((p) => (p.includes(m) ? p.filter((x) => x !== m) : [...p, m]));
  const download = () => {
    const csv = [["Day", ...picked].join(","), ...rows.map((r) => [r.label, ...r.vals].join(","))].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = "camvory-sample-report.csv"; a.click();
    URL.revokeObjectURL(url);
    setNote("Sample report downloaded.");
  };
  const schedule = () => {
    if (!picked.length) { setNote("Pick at least one metric first."); return; }
    setSaved((s) => [...s, { name: `Report ${s.length + 1}`, freq, metrics: picked.length }]);
    setNote(`Saved as a ${freq.toLowerCase()} sample schedule. Nothing is sent in this demo.`);
  };

  return (
    <div className="ld-split">
      <div className="ld-panel">
        <div className="ld-head"><strong>Report builder</strong><span className="ld-sub">Sample data</span></div>
        <div className="lda-chips" role="group" aria-label="Metrics">
          {METRICS.map((m) => <button type="button" key={m} className={picked.includes(m) ? "on" : ""} aria-pressed={picked.includes(m)} onClick={() => toggle(m)}>{m}</button>)}
        </div>
        <div className="lda-controls">
          <label><span>Period <b>{days} days</b></span><input className="ld-range" type="range" min={3} max={14} step={1} value={days} onChange={(e) => setDays(Number(e.target.value))} /></label>
          <label className="lda-sel"><span>Frequency</span><select value={freq} onChange={(e) => setFreq(e.target.value)}><option>Daily</option><option>Weekly</option><option>Monthly</option></select></label>
        </div>
        <div className="lda-table-wrap">
          <table className="lda-table">
            <thead><tr><th>Day</th>{picked.map((m) => <th key={m}>{m}</th>)}</tr></thead>
            <tbody>{rows.map((r) => <tr key={r.label}><td>{r.label}</td>{r.vals.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
          </table>
          {!picked.length && <p className="lda-empty">Select at least one metric to preview.</p>}
        </div>
        <div className="lda-actions">
          <button type="button" className="lda-btn primary" onClick={download} disabled={!picked.length}><Download size={14} /> Download CSV</button>
          <button type="button" className="lda-btn" onClick={schedule}><CalendarClock size={14} /> Save schedule</button>
        </div>
        {note && <p className="ld-tipline" role="status">{note}</p>}
      </div>
      <div className="ld-side">
        <div className="ld-panel">
          <div className="ld-head"><strong>Saved schedules</strong><span className="ld-sub">{saved.length}</span></div>
          <ul className="lda-saved">
            {saved.map((s, i) => (
              <li key={i}><span className="lda-doc"><FileText size={15} /></span><div><strong>{s.name}</strong><small>{s.freq} · {s.metrics} metrics</small></div>
                <button type="button" className="lda-x" aria-label={`Remove ${s.name}`} onClick={() => setSaved((l) => l.filter((_, k) => k !== i))}><X size={13} /></button></li>
            ))}
            {!saved.length && <li className="lda-empty">No schedules yet.</li>}
          </ul>
          <p className="ld-tipline">Schedules here are a demonstration of how summaries could be set up. No emails are sent.</p>
        </div>
      </div>
    </div>
  );
}

export default function DashboardAdvanced({ tab, running }: { tab: AdvancedTab; running: boolean }) {
  if (tab === "alerts") return <Alerts running={running} />;
  if (tab === "forecast") return <Forecast running={running} />;
  return <Reports />;
}
