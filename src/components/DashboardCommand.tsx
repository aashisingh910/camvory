import { useEffect, useState } from "react";

const feeds = [
  ["live-footfall", "Central store · Entrance"],
  ["live-visitor-mix", "North store · Entrance"],
  ["live-showroom", "West store · Floor"],
  ["checkout-queue", "Central store · Checkout"],
] as const;

const events = [
  ["Entry counted", "Central store · Entrance A", "good"],
  ["Queue above limit", "Central store · Checkout", "warn"],
  ["Zone dwell rising", "North store · Promo zone", "good"],
  ["Occupancy near limit", "Mall kiosk · Atrium", "warn"],
  ["Camera feed offline", "West store · Back office door", "bad"],
  ["Counter unattended", "West store · Fitting area", "warn"],
  ["Peak hour started", "North store · Entrance", "good"],
] as const;

const questions = [
  ["When should I add staff today?", "Between 5 pm and 7 pm. Arrivals are highest then and checkout waits go over target."],
  ["Which zone needs attention?", "Fitting rooms. Dwell is long while visitor numbers are low, which often means people are waiting."],
  ["Which store is falling behind?", "West store. Its conversion is below the other locations, with similar footfall in the afternoon."],
  ["Is anything offline?", "One feed: the back office door at West store. Open Cameras below to restart it."],
] as const;

export default function DashboardCommand() {
  const [tick, setTick] = useState(0);
  const [asked, setAsked] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="dc">
      <div className="dc-grid">
        <section className="dc-card dc-wall" aria-label="Camera wall">
          <h2>Camera wall</h2>
          <div>
            {feeds.map(([photo, name], i) => (
              <figure key={photo}>
                <img src={`/photos/${photo}.webp`} alt={name} />
                <figcaption><i aria-hidden="true" />{name}<b>{6 + ((tick + i * 3) % 11)} in view</b></figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="dc-card dc-feed" aria-label="Live events">
          <h2>Live events</h2>
          <ul>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const [title, place, tone] = events[(tick + i) % events.length]!;
              return (
                <li key={title} className={tone}>
                  <i aria-hidden="true" />
                  <div><strong>{title}</strong><span>{place}</span></div>
                  <em>{i === 0 ? "now" : `${i * 2}m`}</em>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="dc-card dc-ask" aria-label="Ask CAMVORY">
          <h2>Ask CAMVORY</h2>
          {questions.map(([question], i) => (
            <button type="button" key={question} aria-pressed={i === asked} onClick={() => setAsked(i)}>{question}</button>
          ))}
          <p aria-live="polite">{questions[asked]![1]}</p>
        </section>
      </div>
    </div>
  );
}
