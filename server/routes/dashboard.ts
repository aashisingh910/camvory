import { Router } from "express";

/**
 * Sample-data feed for the marketing dashboard. Everything here is generated
 * on the server and flagged `sample: true`; no real camera or store data exists.
 */
export const dashboard = Router();

const STORES = { all: 1, central: 0.38, north: 0.27, west: 0.2, mall: 0.15 } as const;
const HOURLY = [64, 98, 142, 188, 172, 136, 118, 126, 154, 146, 96, 52];
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const rand = (lo: number, hi: number) => lo + Math.random() * (hi - lo);

let state = { inStore: 68, waitSec: 142, cameras: 47 };
setInterval(() => {
  state = {
    inStore: Math.round(clamp(state.inStore + rand(-4, 5), 12, 190)),
    waitSec: Math.round(clamp(state.waitSec + rand(-14, 16), 30, 320)),
    cameras: rand(0, 1) > 0.97 ? clamp(state.cameras + (rand(0, 1) > 0.5 ? 1 : -1), 44, 48) : state.cameras,
  };
}, 2000).unref();

function snapshot(store: keyof typeof STORES) {
  const m = STORES[store];
  const hourly = HOURLY.map((v) => Math.round(v * m));
  return {
    sample: true,
    generatedAt: new Date().toISOString(),
    store,
    visitorsToday: hourly.reduce((a, b) => a + b, 0),
    inStoreNow: Math.max(1, Math.round(state.inStore * m)),
    checkoutWaitSec: state.waitSec,
    camerasLive: Math.round(state.cameras * (m === 1 ? 1 : clamp(m * 2.2, 0.3, 1))),
    hourly,
  };
}

dashboard.get("/snapshot", (req, res) => {
  const store = String(req.query.store ?? "all") as keyof typeof STORES;
  if (!(store in STORES)) return res.status(400).json({ error: "Unknown store." });
  res.json(snapshot(store));
});

/** Server-sent events: a fresh snapshot every 2 s. */
let streams = 0;
dashboard.get("/stream", (req, res) => {
  const store = String(req.query.store ?? "all") as keyof typeof STORES;
  if (!(store in STORES)) return res.status(400).json({ error: "Unknown store." });
  if (streams >= 50) return res.status(503).json({ error: "Too many live viewers right now." });
  streams += 1;
  res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" });
  const send = () => res.write(`data: ${JSON.stringify(snapshot(store))}\n\n`);
  send();
  const id = setInterval(send, 2000);
  req.on("close", () => { clearInterval(id); streams -= 1; });
});
