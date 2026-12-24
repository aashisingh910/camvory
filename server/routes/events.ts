import { Router } from "express";
import { z } from "zod";
import { db } from "../db";
import { rateLimit, requireAdmin } from "../security";

export const events = Router();
export const adminStats = Router();

const schema = z.object({
  type: z.enum(["page_view", "cta_click", "pdf_open", "enquiry_started"]),
  path: z.string().trim().max(200).regex(/^\//),
  label: z.string().trim().max(80).optional().default(""),
});

events.post("/", rateLimit("events", 120, 60 * 1000), (req, res) => {
  const p = schema.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: "Invalid event." });
  db.prepare("INSERT INTO events (type,path,label) VALUES (?,?,?)").run(p.data.type, p.data.path, p.data.label);
  res.status(204).end();
});

adminStats.use(requireAdmin);
adminStats.get("/", (_req, res) => {
  const all = (sql: string) => db.prepare(sql).all();
  res.json({
    enquiries: {
      byStatus: all("SELECT status, COUNT(*) AS n FROM enquiries GROUP BY status"),
      bySpace: all("SELECT space, COUNT(*) AS n FROM enquiries GROUP BY space ORDER BY n DESC"),
      last14Days: all("SELECT substr(created_at,1,10) AS day, COUNT(*) AS n FROM enquiries WHERE created_at >= date('now','-14 day') GROUP BY day ORDER BY day"),
    },
    events: {
      byType: all("SELECT type, COUNT(*) AS n FROM events WHERE ts >= date('now','-30 day') GROUP BY type"),
      topPages: all("SELECT path, COUNT(*) AS n FROM events WHERE type='page_view' AND ts >= date('now','-30 day') GROUP BY path ORDER BY n DESC LIMIT 10"),
      topCtas: all("SELECT label, COUNT(*) AS n FROM events WHERE type='cta_click' AND ts >= date('now','-30 day') GROUP BY label ORDER BY n DESC LIMIT 10"),
    },
  });
});
