import { Router } from "express";
import { z } from "zod";
import { contactEnquirySchema } from "../../src/lib/contact-enquiry";
import { db, type EnquiryRow } from "../db";
import { rateLimit, requireAdmin } from "../security";

export const publicEnquiries = Router();
export const adminEnquiries = Router();

const body = contactEnquirySchema.extend({
  /** Honeypot: real visitors never fill this hidden field. */
  website: z.string().max(0).optional().default(""),
  source: z.string().trim().max(40).optional().default("website"),
});

publicEnquiries.post("/", rateLimit("enquiry", 5, 10 * 60 * 1000), (req, res) => {
  const parsed = body.safeParse(req.body);
  if (!parsed.success) {
    // A filled honeypot gets a silent success so bots learn nothing.
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return res.status(201).json({ ok: true });
    return res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Invalid enquiry.", issues: parsed.error.issues.map((i) => ({ field: String(i.path[0] ?? ""), message: i.message })) });
  }
  const d = parsed.data;
  const info = db
    .prepare("INSERT INTO enquiries (name,email,organization,phone,space,locations,message,source) VALUES (?,?,?,?,?,?,?,?)")
    .run(d.name, d.email, d.organization, d.phone, d.space, d.locations, d.message, d.source);
  res.status(201).json({ ok: true, id: Number(info.lastInsertRowid) });
});

/* ------------------------------- admin ------------------------------- */
adminEnquiries.use(requireAdmin);

adminEnquiries.get("/", (req, res) => {
  const q = z.object({
    status: z.enum(["new", "contacted", "qualified", "closed"]).optional(),
    q: z.string().trim().max(80).optional(),
    limit: z.coerce.number().int().min(1).max(200).default(50),
    offset: z.coerce.number().int().min(0).default(0),
  }).safeParse(req.query);
  if (!q.success) return res.status(400).json({ error: "Invalid query." });
  const { status, q: text, limit, offset } = q.data;
  const where: string[] = []; const args: (string | number)[] = [];
  if (status) { where.push("status = ?"); args.push(status); }
  if (text) { where.push("(name LIKE ? OR email LIKE ? OR organization LIKE ? OR message LIKE ?)"); const t = `%${text}%`; args.push(t, t, t, t); }
  const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const rows = db.prepare(`SELECT * FROM enquiries ${clause} ORDER BY id DESC LIMIT ? OFFSET ?`).all(...args, limit, offset) as EnquiryRow[];
  const total = (db.prepare(`SELECT COUNT(*) AS n FROM enquiries ${clause}`).get(...args) as { n: number }).n;
  res.json({ total, limit, offset, items: rows });
});

const csvCell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // neutralise spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
};
adminEnquiries.get("/export.csv", (_req, res) => {
  const rows = db.prepare("SELECT * FROM enquiries ORDER BY id DESC").all() as EnquiryRow[];
  const head = ["id", "created_at", "name", "email", "organization", "phone", "space", "locations", "status", "message", "notes"];
  const csv = [head.join(","), ...rows.map((r) => head.map((h) => csvCell(r[h as keyof EnquiryRow])).join(","))].join("\n");
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="camvory-enquiries.csv"');
  res.send(csv);
});

adminEnquiries.patch("/:id", (req, res) => {
  const id = z.coerce.number().int().positive().safeParse(req.params.id);
  const b = z.object({ status: z.enum(["new", "contacted", "qualified", "closed"]).optional(), notes: z.string().max(2000).optional() }).safeParse(req.body);
  if (!id.success || !b.success || (b.data.status === undefined && b.data.notes === undefined)) return res.status(400).json({ error: "Invalid update." });
  const cur = db.prepare("SELECT * FROM enquiries WHERE id = ?").get(id.data) as EnquiryRow | undefined;
  if (!cur) return res.status(404).json({ error: "Not found." });
  db.prepare("UPDATE enquiries SET status = ?, notes = ? WHERE id = ?").run(b.data.status ?? cur.status, b.data.notes ?? cur.notes, id.data);
  res.json(db.prepare("SELECT * FROM enquiries WHERE id = ?").get(id.data));
});

adminEnquiries.delete("/:id", (req, res) => {
  const id = z.coerce.number().int().positive().safeParse(req.params.id);
  if (!id.success) return res.status(400).json({ error: "Invalid id." });
  const info = db.prepare("DELETE FROM enquiries WHERE id = ?").run(id.data);
  res.status(info.changes ? 204 : 404).end();
});
