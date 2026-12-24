import { useEffect, useState } from "react";
import { Camera, ChartNoAxesCombined, ScanLine } from "lucide-react";

const EVENTS = ["Entry counted", "Zone dwell updated", "Queue length checked", "Path segment logged", "Occupancy refreshed", "Peak hour flagged"];

export function LiveFlow() {
  const [t, setT] = useState(0);
  const [frames, setFrames] = useState(48210);
  const [people, setPeople] = useState(14);
  const [count, setCount] = useState(1284);
  const [queue, setQueue] = useState(3);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setT((v) => v + 1);
      setFrames((v) => v + 24 + Math.floor(Math.random() * 3));
      setPeople((v) => Math.max(6, Math.min(26, v + Math.floor(Math.random() * 5) - 2)));
      setCount((v) => v + Math.floor(Math.random() * 3));
      setQueue((v) => Math.max(0, Math.min(9, v + Math.floor(Math.random() * 3) - 1)));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flow-wrap">
      <div className="flow-live"><span className="flow-live-dot" /> LIVE <em>{EVENTS[t % EVENTS.length]}</em></div>
      <div className="flow-pipe" aria-label="How camera feeds become clearer decisions">
        <div className="flow-node">
          <span className="flow-icon flow-cam"><Camera size={22} /><i className="flow-scan" /></span>
          <strong>Camera feeds</strong>
          <small>Your existing CCTV</small>
          <span className="flow-stat"><b>{frames.toLocaleString("en-US")}</b> frames</span>
        </div>
        <div className="flow-link-wrap"><span className="flow-step">1 · Stream frames</span><div className="flow-link" aria-hidden="true"><i /><i /><i /></div><span className="flow-step flow-step-sub">Existing feeds in</span></div>
        <div className="flow-node flow-core">
          <span className="flow-icon"><ScanLine size={22} /></span>
          <strong>CAMVORY AI</strong>
          <small>Computer vision layer</small>
          <span className="flow-stat"><b>{people}</b> people tracked</span>
        </div>
        <div className="flow-link-wrap"><span className="flow-step">2 · Detect · Track · Count</span><div className="flow-link" aria-hidden="true"><i /><i /><i /></div><span className="flow-step flow-step-sub">Anonymous counts out</span></div>
        <div className="flow-node">
          <span className="flow-icon"><ChartNoAxesCombined size={22} /></span>
          <strong>Clearer decisions</strong>
          <small>Counts · flow · dwell · queues</small>
          <span className="flow-stat"><b>{count.toLocaleString("en-US")}</b> today · queue <b>{queue}</b></span>
        </div>
      </div>
    </div>
  );
}
