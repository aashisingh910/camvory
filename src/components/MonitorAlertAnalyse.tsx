import { useEffect, useState } from "react";
import { Activity, BellRing, ChartNoAxesCombined, Check } from "lucide-react";

const modes = [
  {
    key: "monitor",
    label: "Monitor",
    icon: Activity,
    title: "Monitor all your CCTV cameras and locations from one screen",
    points: [
      ["Every site in one view", "Switch between stores, warehouses and branches without logging in to separate recorders."],
      ["Live visitor and occupancy counts", "See how many people have come in and how many are inside right now."],
      ["Camera health at a glance", "Spot an offline or blocked camera before you need its footage."],
      ["Queue and counter status", "Check billing and service points without being on the floor."],
      ["Phone, tablet and laptop", "Leaders and area managers see the same picture wherever they are."],
    ],
  },
  {
    key: "alert",
    label: "Alert",
    icon: BellRing,
    title: "Turn existing CCTV into smart, actionable alerts",
    points: [
      ["Queue too long", "Get told when a configured queue passes your limit, so another counter can open."],
      ["Area too crowded", "Set an occupancy limit for a space and hear as you approach it."],
      ["Counter left unattended", "Know when visitors are waiting and no one is there to help."],
      ["Restricted zone or after hours", "Flag movement where or when it is not expected."],
      ["Camera offline", "Find out quickly when a feed stops, not days later."],
    ],
  },
  {
    key: "analyse",
    label: "Analyse",
    icon: ChartNoAxesCombined,
    title: "Analyse existing CCTV footage for smarter decisions",
    points: [
      ["Footfall and peak hours", "Plan rosters around when visitors actually arrive."],
      ["Heatmaps and dwell time", "See which displays and zones hold attention and which are passed by."],
      ["Customer journeys", "Follow anonymous movement patterns to improve layout and product placement."],
      ["Sales conversion", "Compare visits with sales where a compatible POS source is connected."],
      ["Store comparison", "Read each location against the others and share what works."],
      ["Before and after", "Check whether a new layout or campaign changed anything."],
    ],
  },
] as const;

type Mode = (typeof modes)[number]["key"];

const cameras = [
  ["entrance-counting", "Store 104 · Entrance", 12],
  ["checkout-queue", "Store 087 · Checkout", 9],
  ["jewellery-showroom", "Showroom · Counter", 18],
  ["floor-heatmap", "Store 104 · Floor", 24],
  ["fitting-rooms", "Store 112 · Fitting", 3],
  ["store-overview", "Store 087 · Apparel", 14],
] as const;

const sites = [["Store 104", 38, 82], ["Store 087", 23, 61], ["Showroom", 18, 47], ["Store 112", 9, 24], ["Warehouse", 6, 15]] as const;

const alerts = [
  ["high", "Queue over limit", "Store 087 · Billing 3", "checkout-queue", "Open"],
  ["mid", "Counter unattended", "Showroom · Counter 2", "jewellery-showroom", "Assigned"],
  ["mid", "Area near capacity", "Store 104 · Ground floor", "floor-heatmap", "Open"],
  ["high", "Movement after hours", "Warehouse · Loading bay", "monitoring-room", "Open"],
  ["low", "Camera offline", "Store 112 · Stock room", "store-overview", "Assigned"],
  ["low", "Queue forming", "Store 112 · Fitting rooms", "fitting-rooms", "Resolved"],
] as const;

const hours = [28, 41, 55, 72, 64, 58, 69, 88, 96, 74, 49];
const funnel = [["Passed by", 100, "9,820"], ["Entered", 62, "6,090"], ["Engaged", 41, "4,030"], ["Bought", 23, "1,425"]] as const;
const stores = [["Store 104", "26.1%", "+1.8"], ["Store 087", "23.4%", "+0.6"], ["Store 112", "19.2%", "-1.1"]] as const;
const menu = [["Live view", "monitor"], ["Alerts", "alert"], ["Analytics", "analyse"], ["Stores", ""], ["Cameras", ""], ["Reports", ""]] as const;

const line = (values: number[]) => values.map((v, i) => `${(i / (values.length - 1)) * 100},${40 - v * 0.38}`).join(" ");

function Tile({ label, value, delta, down }: { label: string; value: string | number; delta: string; down?: boolean }) {
  return (
    <div className="maa-tile">
      <span>{label}</span>
      <strong>{value}</strong>
      <em className={down ? "is-down" : ""}>{delta}</em>
    </div>
  );
}

function Screen({ mode, tick }: { mode: Mode; tick: number }) {
  const wave = hours.map((h, i) => Math.min(100, h + ((tick + i) % 3) * 3));
  if (mode === "monitor") {
    return (
      <>
        <div className="maa-tiles">
          <Tile label="Visitors today" value={(1284 + tick * 3).toLocaleString("en-GB")} delta="+8% vs last week" />
          <Tile label="Inside now" value={94 + (tick % 7)} delta="61% of limit" />
          <Tile label="Avg wait" value={`2m ${10 + (tick % 9)}s`} delta="-20s today" />
          <Tile label="Cameras online" value="22 / 23" delta="1 offline" down />
        </div>
        <div className="maa-split">
          <div className="maa-cams">
            {cameras.map(([photo, name, count], i) => (
              <figure key={photo}>
                <img src={`/photos/${photo}.webp`} alt="" loading="lazy" />
                <b>{count + ((tick + i) % 3)} people</b>
                <figcaption><i />{name}</figcaption>
              </figure>
            ))}
          </div>
          <div className="maa-card">
            <span>Occupancy by site</span>
            {sites.map(([name, inside, share]) => (
              <div className="maa-zone" key={name}>
                <small>{name}<b>{inside}</b></small>
                <u><b style={{ width: `${share}%` }} /></u>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }
  if (mode === "alert") {
    const shown = [0, 1, 2, 3, 4].map((i) => alerts[(tick / 2 + i | 0) % alerts.length]!);
    const [level, name, place, photo] = shown[0]!;
    return (
      <>
        <div className="maa-tiles">
          <Tile label="Critical" value={2} delta="needs action" down />
          <Tile label="Open alerts" value={4} delta="2 assigned" />
          <Tile label="Resolved today" value={17 + (tick % 5)} delta="+3 vs yesterday" />
          <Tile label="Avg response" value="2m 40s" delta="-35s this week" />
        </div>
        <div className="maa-split">
          <ul className="maa-alerts">
            {shown.map(([sev, title, where, , state], i) => (
              <li key={title} className={`is-${sev}${i === 0 ? " is-picked" : ""}`}>
                <i />
                <div><strong>{title}</strong><span>{where}</span></div>
                <em>{i === 0 ? "Just now" : `${i * 4} min`}</em>
                <small>{state}</small>
              </li>
            ))}
          </ul>
          <div className={`maa-card maa-detail is-${level}`}>
            <span>Selected alert</span>
            <img src={`/photos/${photo}.webp`} alt="" />
            <strong>{name}</strong>
            <span>{place}</span>
            <ol>
              <li>Detected on camera</li>
              <li>Store lead notified</li>
              <li>Awaiting action</li>
            </ol>
            <div className="maa-actions"><b>Assign</b><b>Resolve</b></div>
          </div>
        </div>
      </>
    );
  }
  return (
    <>
      <div className="maa-tiles">
        <Tile label="Footfall (7 days)" value="9,820" delta="+6.2%" />
        <Tile label="Peak hour" value="6 pm" delta="Sat busiest" />
        <Tile label="Avg dwell" value={`7m ${10 + (tick % 9)}s`} delta="+42s" />
        <Tile label="Conversion" value="23.4%" delta="+0.6 pts" />
      </div>
      <div className="maa-analysis">
        <div className="maa-card">
          <span>Visitors by hour · today vs last week</span>
          <svg viewBox="0 0 100 40" preserveAspectRatio="none">
            <polygon points={`0,40 ${line(wave)} 100,40`} fill="#17a46b22" />
            <polyline points={line(wave)} fill="none" stroke="#0b7a53" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
            <polyline points={line(hours.map((h) => h * 0.82))} fill="none" stroke="#9fb3b0" strokeDasharray="4 3" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="maa-card">
          <span>Floor heatmap</span>
          <div className="maa-heat"><i /><i /><i /><i /><b>Entrance</b><b>Denim</b><b>Billing</b></div>
        </div>
        <div className="maa-card">
          <span>Journey to purchase</span>
          {funnel.map(([name, share, total]) => (
            <div className="maa-zone" key={name}>
              <small>{name}<b>{total}</b></small>
              <u><b style={{ width: `${share}%` }} /></u>
            </div>
          ))}
        </div>
        <div className="maa-card">
          <span>Store ranking · conversion</span>
          <table>
            <tbody>
              {stores.map(([name, rate, change]) => (
                <tr key={name}><td>{name}</td><td>{rate}</td><td className={change.startsWith("-") ? "is-down" : ""}>{change}</td></tr>
              ))}
            </tbody>
          </table>
          <p>Suggested: add cover at billing, 5–7 pm.</p>
        </div>
      </div>
    </>
  );
}

export default function MonitorAlertAnalyse() {
  const [mode, setMode] = useState<Mode>("monitor");
  const [tick, setTick] = useState(0);
  const active = modes.find((m) => m.key === mode)!;

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="maa-section" id="monitor-alert-analyse">
      <div className="section-wrap">
        <p className="eyebrow"><span className="eyebrow-line" /> MONITOR · ALERT · ANALYSE</p>
        <h2 className="maa-heading">Drive growth and efficiency with real-time intelligence from existing CCTV</h2>
        <div className="maa-tabs" role="tablist" aria-label="What CAMVORY AI does">
          {modes.map(({ key, label, icon: Icon }) => (
            <button type="button" role="tab" key={key} id={`maa-tab-${key}`} aria-selected={key === mode} aria-controls="maa-panel" onClick={() => setMode(key)}>
              <Icon size={16} aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
        <div className="maa-grid" role="tabpanel" id="maa-panel" aria-labelledby={`maa-tab-${mode}`}>
          <div className="maa-copy">
            <h3>{active.title}</h3>
            <ul>
              {active.points.map(([name, text]) => (
                <li key={name}>
                  <Check size={15} aria-hidden="true" />
                  <div><strong>{name}</strong><p>{text}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="maa-laptop" aria-hidden="true">
            <div className="maa-lid">
              <div className="maa-screen">
                <nav>
                  <b>CAMVORY <em>AI</em></b>
                  {menu.map(([label, key]) => <span key={label} className={key === mode ? "is-on" : ""}>{label}</span>)}
                </nav>
                <div className="maa-main">
                  <header><b>{active.label} dashboard</b><span>All locations</span><span>Today</span><span className="maa-livepill"><i />Live</span></header>
                  <Screen mode={mode} tick={tick} />
                </div>
              </div>
            </div>
            <div className="maa-base" />
          </div>
        </div>
      </div>
    </section>
  );
}
