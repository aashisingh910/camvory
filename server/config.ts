import { resolve } from "node:path";

// Load .env if present (never committed). Real env vars always win.
try { process.loadEnvFile(resolve(process.cwd(), ".env")); } catch { /* no .env file */ }

const int = (v: string | undefined, d: number) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : d; };

export const config = {
  port: int(process.env.PORT, 3001),
  /** Admin endpoints are disabled until ADMIN_TOKEN is set (use 24+ random characters). */
  adminToken: process.env.ADMIN_TOKEN ?? "",
  dbPath: resolve(process.cwd(), process.env.DB_PATH ?? "data/camvory.sqlite"),
  /** Extra browser origin allowed to call the API (the Vite dev server proxies, so usually empty). */
  allowedOrigin: process.env.ALLOWED_ORIGIN ?? "",
  isProd: process.env.NODE_ENV === "production",
  trustProxy: process.env.TRUST_PROXY === "1",
};
