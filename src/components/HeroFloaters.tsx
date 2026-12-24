import { useEffect, useState } from "react";
import { Camera, Clock3, Radio, UsersRound } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.round(s % 60)).padStart(2, "0")}`;

/** Floating stat cards around the hero image. Values are illustrative and drift continuously. */
export default function HeroFloaters() {
  const [visitors, setVisitors] = useState(1284);
  const [growth, setGrowth] = useState(12.4);
  const [inStore, setInStore] = useState(64);
  const [dwell, setDwell] = useState(522);
  const [wait, setWait] = useState(128);
  const [cams, setCams] = useState(22);
  const [bars, setBars] = useState<number[]>([40, 55, 48, 70, 62, 80, 74]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setVisitors((v) => v + Math.round(rand(1, 5)));
      setGrowth((g) => clamp(g + rand(-0.4, 0.45), 8, 18));
      setInStore((n) => clamp(n + Math.round(rand(-4, 5)), 38, 96));
      setDwell((d) => clamp(d + Math.round(rand(-14, 16)), 420, 640));
      setWait((w) => clamp(w + Math.round(rand(-14, 16)), 70, 260));
      setCams((c) => (Math.random() > 0.9 ? clamp(c + (Math.random() > 0.5 ? 1 : -1), 21, 23) : c));
      setBars((b) => [...b.slice(1), clamp((b[b.length - 1] ?? 60) + rand(-22, 24), 25, 100)]);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  const busy = wait > 180;

  return (
    <>
      <div className="hero-float hf-visitors">
        <span className="floating-icon"><UsersRound size={16} /></span>
        <span>
          <small>Visitors today <i className="hf-live" /></small>
          <strong><AnimatedNumber value={visitors} /> <em>▲ <AnimatedNumber value={growth} format={(n) => n.toFixed(1)} />%</em></strong>
        </span>
      </div>
      <div className="hero-float hf-peak">
        <span className="floating-icon hf-sky"><Radio size={16} /></span>
        <span>
          <small>In store right now</small>
          <strong><AnimatedNumber value={inStore} /> people</strong>
          <span className="hf-bars" aria-hidden="true">{bars.map((v, i) => <i key={i} style={{ height: `${v}%` }} />)}</span>
        </span>
      </div>
      <div className="hero-float hf-queue">
        <span className={`floating-icon ${busy ? "hf-warn" : "hf-ok"}`}><Clock3 size={16} /></span>
        <span>
          <small>Checkout wait</small>
          <strong><AnimatedNumber value={wait} format={mmss} /> <em className={busy ? "warn" : ""}>{busy ? "Open Lane 3" : "On target"}</em></strong>
        </span>
      </div>
      <div className="hero-float hf-layer">
        <span className="floating-icon hf-violet"><Camera size={16} /></span>
        <span>
          <small>Existing cameras live</small>
          <strong><AnimatedNumber value={cams} /> / 23 <em>· avg dwell <AnimatedNumber value={dwell} format={mmss} /></em></strong>
        </span>
      </div>
    </>
  );
}
