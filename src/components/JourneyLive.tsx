// Simulated readings for the journey diagram. Nothing here comes from a real camera.
import { createContext, useContext } from "react";
import { Camera, Check, UserRound } from "lucide-react";

export const Tick = createContext(0);

const QUEUE = [2, 2, 3, 4, 5, 6, 6, 4, 3, 2];
const ALERT_AT = 5;

export function reading(tick: number) {
  const passers = 412 + tick * 3 + (tick % 3);
  const stops = Math.round(passers * (0.17 + (tick % 5) * 0.006));
  const entries = 128 + Math.floor(tick * 0.8);
  const queue = QUEUE[tick % QUEUE.length]!;
  return { passers, stops, entries, queue, busy: queue >= ALERT_AT };
}

function Window() {
  const { passers, stops } = reading(useContext(Tick));
  return (
    <>
      <div className="lv-lane">{[0, 1, 2, 3].map((i) => <i key={i} style={{ animationDelay: `${i * -0.9}s` }} />)}<b>WINDOW</b></div>
      <div className="lv-pair"><span><strong>{passers}</strong>passed</span><span><strong>{stops}</strong>stopped</span></div>
    </>
  );
}

function Door() {
  const tick = useContext(Tick);
  const { entries } = reading(tick);
  return (
    <>
      <strong className="lv-big" key={entries}>{entries}</strong>
      <span className="lv-caption">customers in today</span>
      <span className="lv-chip">{6 + Math.floor(tick / 9)} staff trips excluded</span>
    </>
  );
}

function Mix() {
  const tick = useContext(Tick);
  const bands = ["18–24", "25–34", "35–49", "50+"].map((label, i) => ({ label, share: [22, 36, 28, 14][i]! + Math.round(Math.sin(tick / 2 + i * 1.7) * 5) }));
  const women = 52 + Math.round(Math.sin(tick / 3) * 6);
  return (
    <>
      {bands.map((band) => (
        <div className="lv-bar" key={band.label}><span>{band.label}</span><i><b style={{ width: `${band.share * 2}%` }} /></i></div>
      ))}
      <span className="lv-caption">{women}% women · {100 - women}% men</span>
    </>
  );
}

function Floor() {
  const tick = useContext(Tick);
  const hot = [6, 7, 13, 9, 3, 8][tick % 6]!;
  return (
    <>
      <div className="lv-floor">
        {Array.from({ length: 18 }, (_, i) => {
          const distance = Math.abs((i % 6) - (hot % 6)) + Math.abs(Math.floor(i / 6) - Math.floor(hot / 6));
          return <i key={i} data-heat={Math.max(0, 3 - distance)} />;
        })}
      </div>
      <span className="lv-caption">Busiest: aisle {(hot % 6) + 1} · dwell {40 + ((tick * 7) % 35)}s</span>
    </>
  );
}

function Checkout() {
  const { queue, busy } = reading(useContext(Tick));
  return (
    <>
      <div className={`lv-queue${busy ? " busy" : ""}`}>{Array.from({ length: 6 }, (_, i) => <UserRound key={i} size={16} aria-hidden="true" className={i < queue ? "on" : ""} />)}</div>
      <strong className="lv-wait">{queue} waiting</strong>
      <span className={`lv-chip${busy ? " warn" : ""}`}>{busy ? "Open counter 2" : "Flowing well"}</span>
    </>
  );
}

const billsFor = (entries: number) => Math.round(entries * 0.31);

function Pos() {
  const bills = billsFor(reading(useContext(Tick)).entries);
  return (
    <>
      {[0, 1, 2].map((back) => {
        const number = 1000 + bills - back;
        return <span className="lv-row" key={number}><span>Bill #{number}</span><b>{((number * 7) % 5) + 1} items</b></span>;
      })}
      <span className="lv-caption">{bills} bills today</span>
    </>
  );
}

function Sales() {
  const { entries } = reading(useContext(Tick));
  const bills = billsFor(entries);
  const rate = (bills / entries) * 100;
  return (
    <>
      <strong className="lv-big" key={bills}>{rate.toFixed(1)}%</strong>
      <span className="lv-caption">conversion today</span>
      <span className="lv-chip">{bills} bills ÷ {entries} customers</span>
    </>
  );
}

function Alerts() {
  const tick = useContext(Tick);
  const { queue, busy } = reading(tick);
  const others = ["Aisle 3 unattended", "Camera 4 back online", "Entrance busier than usual", "Trial room line building"];
  const first = Math.floor(tick / 4);
  return (
    <>
      <span className={`lv-row${busy ? " warn" : ""}`}><span>{busy ? `Queue of ${queue} at checkout` : "Checkout flowing well"}</span><b>now</b></span>
      <span className="lv-row"><span>{others[first % others.length]}</span><b>2 min</b></span>
      <span className="lv-row"><span>{others[(first + 1) % others.length]}</span><b>9 min</b></span>
    </>
  );
}

function Dashboard() {
  const tick = useContext(Tick);
  const { entries, queue } = reading(tick);
  const tiles: [string, number | string][] = [["entries", entries], ["in store", 34 + Math.round(Math.sin(tick / 3) * 7)], ["queuing", queue], ["cameras", "16/16"]];
  return <div className="lv-tiles">{tiles.map(([label, value]) => <span key={label}><strong>{value}</strong>{label}</span>)}</div>;
}

function Report() {
  const tick = useContext(Tick);
  const hours = [28, 42, 61, 55, 70, 88, 76];
  return (
    <>
      <span className="lv-caption">Visitors by hour</span>
      <div className="lv-cols">{hours.map((value, i) => <i key={i} style={{ height: `${value + (i === hours.length - 1 ? (tick % 6) * 2 : 0)}%` }} />)}</div>
      <span className="lv-chip">Summary updating{".".repeat((tick % 3) + 1)}</span>
    </>
  );
}

function Keep() {
  const checked = useContext(Tick) % 9;
  return (
    <>
      <div className="lv-cams">{Array.from({ length: 8 }, (_, i) => <Camera key={i} size={15} aria-hidden="true" className={i < checked ? "on" : ""} />)}</div>
      <span className="lv-caption">{checked * 2} of 16 checked · 0 replaced</span>
    </>
  );
}

function Connect() {
  const linked = Math.min(16, (useContext(Tick) % 7) * 3);
  return (
    <>
      <div className="lv-progress"><i style={{ width: `${(linked / 16) * 100}%` }} /></div>
      <span className="lv-caption">{linked}/16 streams {linked === 16 ? "connected" : "connecting…"}</span>
    </>
  );
}

function Analyse() {
  const tick = useContext(Tick);
  return (
    <>
      <div className="lv-detect">{[0, 1, 2, 3, 4].map((i) => <i key={i} className={(tick + i) % 3 === 0 ? "on" : ""} />)}</div>
      <span className="lv-caption">{2 + (tick % 4)} people · {(18240 + tick * 36).toLocaleString("en-US")} frames</span>
    </>
  );
}

function Act() {
  const actions = ["Open counter 2", "Move promo display", "Add weekend cover"];
  const done = useContext(Tick) % 4;
  return (
    <>
      {actions.slice(0, 2).map((_, i) => {
        const item = (Math.max(0, done - 1) + i) % actions.length;
        return <span className="lv-row" key={actions[item]}><span>{actions[item]}</span><b>{item < done ? <Check size={11} /> : "to do"}</b></span>;
      })}
    </>
  );
}

const panels = { window: Window, door: Door, mix: Mix, floor: Floor, queue: Checkout, pos: Pos, sales: Sales, alerts: Alerts, dashboard: Dashboard, report: Report, keep: Keep, connect: Connect, analyse: Analyse, act: Act };
const LIGHT: (keyof typeof panels)[] = ["pos", "sales", "alerts", "dashboard", "report", "keep", "connect", "analyse", "act"];
export type PanelName = keyof typeof panels;

export function LivePanel({ name }: { name: PanelName }) {
  const Panel = panels[name];
  return (
    <div className={`lv${LIGHT.includes(name) ? " light" : ""}`} aria-hidden="true">
      <Panel />
    </div>
  );
}
