import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { Router } from "express";
import { getSolutionPage, solutionPages } from "../../src/lib/solution-pages";
import { solutionExtras } from "../../src/lib/solution-extras";
import { AUTHOR, SERIES_DATE, SERIES_NAME, authorOf, getPaper, researchPapers, researchTopics } from "../../src/lib/research-data";

export const content = Router();
const papersDir = resolve(process.cwd(), "src/research-papers");

content.get("/solutions", (_req, res) => {
  res.json({ items: solutionPages.map(({ group, groupLabel, slug, name, headline, intro }) => ({ group, groupLabel, slug, name, headline, intro, path: `/solutions/${group}/${slug}` })) });
});

content.get("/solutions/:group/:slug", (req, res) => {
  const page = getSolutionPage(req.params.group, req.params.slug);
  if (!page) return res.status(404).json({ error: "Not found." });
  res.json({ ...page, extra: solutionExtras[page.slug] ?? null });
});

content.get("/research", (req, res) => {
  const topic = typeof req.query.topic === "string" ? req.query.topic : "";
  const q = typeof req.query.q === "string" ? req.query.q.toLowerCase().trim() : "";
  const items = researchPapers
    .filter((p) => !topic || p.topic === topic)
    .filter((p) => !q || `${p.title} ${p.short} ${p.summary} ${p.keywords.join(" ")}`.toLowerCase().includes(q))
    .map((p) => ({ ...p, author: authorOf(p), pdf: `/api/research/${p.slug}/pdf` }));
  res.json({ series: SERIES_NAME, date: SERIES_DATE, author: AUTHOR, topics: researchTopics, total: items.length, items });
});

content.get("/research/:slug", (req, res) => {
  const p = getPaper(req.params.slug);
  if (!p) return res.status(404).json({ error: "Not found." });
  res.json({ ...p, author: authorOf(p), pdf: `/api/research/${p.slug}/pdf` });
});

content.get("/research/:slug/pdf", (req, res) => {
  const p = getPaper(req.params.slug);
  const file = p ? resolve(papersDir, p.file) : "";
  // p.file comes from our own metadata, but keep the path inside the papers folder regardless.
  if (!p || !file.startsWith(papersDir) || !existsSync(file)) return res.status(404).json({ error: "Not found." });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `inline; filename="${p.slug}.pdf"`);
  res.sendFile(file);
});
