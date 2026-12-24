import { useEffect, useState } from "react";
import { ArrowRight, Camera, ChartNoAxesCombined, Check, Radio, ScanLine } from "lucide-react";

const tones = [
  { tone: "oklch(0.52 0.12 168)", dark: false },
  { tone: "oklch(0.62 0.16 155)", dark: false },
  { tone: "oklch(0.74 0.19 138)", dark: true },
  { tone: "#c9ff98", dark: true },
] as const;

const steps = [
  { icon: Camera, title: "Keep your existing setup", short: "Nothing to rip out", description: "Continue with the cameras already installed across your stores. A site review checks which entrances and views can support counting.", points: ["No rip-and-replace", "Works alongside your current recording setup", "Site review confirms camera fit"] },
  { icon: Radio, title: "Connect your camera feeds", short: "Secure stream access", description: "Integrate supported RTSP and NVR streams, then monitor camera status centrally from one place.", points: ["Supported RTSP / NVR streams", "Counting lines and zones set per view", "Feed health monitored centrally"] },
  { icon: ScanLine, title: "Turn video into insight", short: "Computer vision at work", description: "Computer vision turns the feeds into anonymous counts, movement patterns and zone activity—without naming or profiling visitors.", points: ["Entrance counts and peak periods", "Zone activity and dwell patterns", "Queues and occupancy where configured"] },
  { icon: ChartNoAxesCombined, title: "Put the insight to work", short: "Decide with confidence", description: "Understand footfall, store activity and business outcomes in one platform, then share what matters with your teams.", points: ["Dashboards and scheduled reports", "Compare stores and time periods", "Relate traffic to sales where POS is connected"] },
] as const;

export default function ProcessStepper({ ctaHref }: { ctaHref: string }) {
  const [active, setActive] = useState(0);

  // Advances on its own; picking a step simply restarts the timer from that step.
  useEffect(() => {
    const id = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), 4200);
    return () => window.clearTimeout(id);
  }, [active]);

  const current = steps[active]!;
  const CurrentIcon = current.icon;

  return (
    <section className="process-section section-wrap" id="process" aria-labelledby="process-title">
      <div className="process-head">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> USE WHAT YOU ALREADY OWN</p>
          <h2 id="process-title">Keep the cameras.<br /><em>Change what they tell you.</em></h2>
        </div>
        <p className="section-description">Build on the CCTV infrastructure you already rely on. Add computer vision and a retail intelligence layer—in four clear steps, without starting over.</p>
      </div>


      <div className="process-body">
        <ol className="process-track" aria-label="How it works, step by step">
          <span className="process-rail" aria-hidden="true"><i key={active} style={{ width: `${(active / (steps.length - 1)) * 100}%` }} /></span>
          {steps.map((step, i) => {
            const Icon = step.icon;
            const state = i < active ? "done" : i === active ? "current" : "todo";
            return (
              <li key={step.title} className={`process-step ${state}${tones[i]!.dark ? " on-light" : ""}`} style={{ ["--tone" as string]: tones[i]!.tone }}>
                <button type="button" onClick={() => setActive(i)} aria-current={i === active ? "step" : undefined}>
                  <span className="process-node">{state === "done" ? <Check size={18} /> : <Icon size={18} />}</span>
                  <span className="process-step-no">STEP {i + 1}</span>
                  <span className="process-step-title">{step.title}</span>
                  <span className="process-step-short">{step.short}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="process-detail" key={active} aria-live="polite" style={{ ["--tone" as string]: tones[active]!.tone }}>
          <span className="process-detail-icon"><CurrentIcon size={26} /></span>
          <div className="process-detail-copy">
            <span className="process-detail-no">Step {active + 1} of {steps.length}</span>
            <h3>{current.title}</h3>
            <p>{current.description}</p>
            <ul>{current.points.map((p) => <li key={p}><Check size={14} /> {p}</li>)}</ul>
          </div>
          <div className="process-detail-actions">
            <button type="button" className="process-next" onClick={() => setActive((a) => (a + 1) % steps.length)}>
              {active === steps.length - 1 ? "Start over" : "Next step"} <ArrowRight size={15} />
            </button>
            <a className="text-link" href={ctaHref} target="_blank" rel="noreferrer">See how it works <ArrowRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
