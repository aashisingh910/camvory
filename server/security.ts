import { timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response } from "express";
import { config } from "./config";

/** Baseline security headers for API responses and the static site. */
export function securityHeaders(_req: Request, res: Response, next: NextFunction) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
}

/** Small in-memory fixed-window limiter, keyed by client IP + bucket. */
export function rateLimit(bucket: string, max: number, windowMs: number) {
  const hits = new Map<string, { n: number; reset: number }>();
  setInterval(() => { const t = Date.now(); for (const [k, v] of hits) if (v.reset < t) hits.delete(k); }, windowMs).unref();
  return (req: Request, res: Response, next: NextFunction) => {
    const key = `${bucket}:${req.ip ?? "unknown"}`;
    const now = Date.now();
    const cur = hits.get(key);
    if (!cur || cur.reset < now) { hits.set(key, { n: 1, reset: now + windowMs }); return next(); }
    cur.n += 1;
    if (cur.n > max) {
      res.setHeader("Retry-After", String(Math.ceil((cur.reset - now) / 1000)));
      return res.status(429).json({ error: "Too many requests. Please try again shortly." });
    }
    next();
  };
}

/** Bearer-token guard for admin routes. Disabled (503) until ADMIN_TOKEN is configured. */
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (config.adminToken.length < 16) return res.status(503).json({ error: "Admin API is disabled. Set ADMIN_TOKEN (16+ characters)." });
  const header = req.header("authorization") ?? "";
  const given = Buffer.from(header.startsWith("Bearer ") ? header.slice(7) : "");
  const want = Buffer.from(config.adminToken);
  if (given.length !== want.length || !timingSafeEqual(given, want)) return res.status(401).json({ error: "Unauthorized." });
  next();
}
