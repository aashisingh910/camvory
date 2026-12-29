import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play, type LucideIcon } from "lucide-react";
import FlowScene from "@/components/FlowScene";
import { capabilityNotes } from "@/lib/capability-notes";

export type Capability = { number: string; eyebrow: string; title: string; description: string; icon: LucideIcon; details: string[] };

const stages = ["Input", "Processing", "Output"];
const stay = 6000;
const shadesOf = (i: number) => {
  const [light, mid, dark] = capabilityNotes[i % capabilityNotes.length]!.shades;
  return { "--l": light, "--m": mid, "--d": dark } as CSSProperties;
};

/** Steps through the capabilities by itself; picking one carries on from there. */
export default function PlatformExplorer({ capabilities }: { capabilities: Capability[] }) {
  const [picked, setPicked] = useState(0);
  const [stopped, setStopped] = useState(() => Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches));
  const [reading, setReading] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const playing = !stopped && !reading && onScreen;
  const item = capabilities[picked]!;
  const Icon = item.icon;
  const note = capabilityNotes[picked % capabilityNotes.length]!;

  /* Wait while the section is off screen, so the page never shifts under someone reading elsewhere. */
  useEffect(() => {
    if (!window.IntersectionObserver || !root.current) return;
    const watcher = new IntersectionObserver(([entry]) => setOnScreen(entry!.isIntersecting), { rootMargin: "-20% 0px" });
    watcher.observe(root.current);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setPicked((i) => (i + 1) % capabilities.length), stay);
    return () => window.clearTimeout(id);
  }, [picked, playing, capabilities.length]);

  /* On phones the list is a sideways strip: keep the current item in view without moving the page. */
  useEffect(() => {
    const strip = list.current;
    const tab = strip?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (strip && tab && strip.scrollWidth > strip.clientWidth) strip.scrollTo?.({ left: tab.offsetLeft - strip.offsetLeft - 8, behavior: "smooth" });
  }, [picked]);

  return (
    <div className="px" ref={root}>
      <div className="px-side">
        <button type="button" className="px-play" onClick={() => setStopped((s) => !s)}>
          {stopped ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
          {stopped ? "Play tour" : "Pause tour"}
        </button>
        <div className="px-list" role="tablist" aria-label="Platform capabilities" ref={list}>
          {capabilities.map((c, i) => {
            const ListIcon = c.icon;
            return (
              <button type="button" role="tab" key={c.number} aria-selected={i === picked} style={shadesOf(i)} onClick={() => setPicked(i)}>
                <span><ListIcon size={13} aria-hidden="true" /></span>{c.title}
                {i === picked && playing && <i className="px-timer" style={{ animationDuration: `${stay}ms` }} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>
      {/* Keyboard users reading the panel are not interrupted. */}
      <div className="px-hold" onFocus={() => setReading(true)} onBlur={() => setReading(false)}>
        <div className={`px-stage look-${picked % 3}`} style={shadesOf(picked)} role="tabpanel" key={item.number}>
          <header>
            <div>
              <span className="px-eyebrow"><Icon size={14} aria-hidden="true" />{item.eyebrow}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <img src={`/pages/${53 + picked}.png`} alt="" />
          </header>
          <div className="px-body">
            <figure className="px-flow">
              <figcaption>How it works</figcaption>
              <div className="px-draw"><FlowScene index={picked} title={item.title} /></div>
              <ol>
                {note.stages.map(([name, text], i) => (
                  <li key={name}>
                    <small>{stages[i]}</small>
                    <strong>{name}</strong>
                    <p>{text}</p>
                  </li>
                ))}
              </ol>
            </figure>
            <p className="px-subhead">What you get</p>
            <ul className="px-points">
              {item.details.map((detail, i) => {
                const [PointIcon, text] = note.points[i]!;
                return (
                  <li key={detail}>
                    <PointIcon className="px-mark" size={76} strokeWidth={1.2} aria-hidden="true" />
                    <span><PointIcon size={16} aria-hidden="true" /></span>
                    <strong>{detail}</strong>
                    <p>{text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
