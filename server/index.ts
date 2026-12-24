import { existsSync } from "node:fs";
import { resolve } from "node:path";
import express from "express";
import { config } from "./config";
import { db } from "./db";
import { rateLimit, securityHeaders } from "./security";
import { adminEnquiries, publicEnquiries } from "./routes/enquiries";
import { content } from "./routes/content";
import { adminStats, events } from "./routes/events";
import { dashboard } from "./routes/dashboard";

const app = express();
app.disable("x-powered-by");
if (config.trustProxy) app.set("trust proxy", 1);
app.use(securityHeaders);
app.use(express.json({ limit: "20kb" }));

// Optional cross-origin access for a separately hosted front end.
app.use("/api", (req, res, next) => {
  if (config.allowedOrigin && req.header("origin") === config.allowedOrigin) {
    res.setHeader("Access-Control-Allow-Origin", config.allowedOrigin);
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
    res.setHeader("Vary", "Origin");
  }
  if (req.method === "OPTIONS") return res.status(204).end();
  next();
});

app.use("/api", rateLimit("api", 300, 60 * 1000));
app.get("/api/health", (_req, res) => {
  const { n } = db.prepare("SELECT COUNT(*) AS n FROM enquiries").get() as { n: number };
  res.json({ ok: true, time: new Date().toISOString(), enquiries: n, adminEnabled: config.adminToken.length >= 16 });
});
app.use("/api/enquiries", publicEnquiries);
app.use("/api/events", events);
app.use("/api/dashboard", dashboard);
app.use("/api", content);
app.use("/api/admin/enquiries", adminEnquiries);
app.use("/api/admin/stats", adminStats);
app.use("/api", (_req, res) => res.status(404).json({ error: "Not found." }));

// In production the same process serves the built site (single-page app fallback).
const dist = resolve(process.cwd(), "dist");
if (config.isProd && existsSync(dist)) {
  app.use(express.static(dist, { index: false, maxAge: "1h" }));
  app.get(/^(?!\/api\/).*/, (_req, res) => res.sendFile(resolve(dist, "index.html")));
}

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const bad = err instanceof SyntaxError;
  if (!bad) console.error(err);
  res.status(bad ? 400 : 500).json({ error: bad ? "Invalid JSON." : "Something went wrong." });
});

app.listen(config.port, () => console.log(`CAMVORY API listening on http://localhost:${config.port}`));
