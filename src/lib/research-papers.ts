/** Browser entry: research metadata plus bundled PDF URLs (Vite only). */
import type { ResearchPaper } from "./research-data";
export * from "./research-data";

const pdfModules = import.meta.glob("../research-papers/*.pdf", { query: "?url", import: "default", eager: true }) as Record<string, string>;

export function pdfUrl(paper: ResearchPaper): string {
  const key = Object.keys(pdfModules).find((k) => k.endsWith(`/${paper.file}`));
  return key ? (pdfModules[key] as string) : "";
}

/** First page of each paper, rendered to src/research-papers/thumbs/NN.jpg. */
const thumbModules = import.meta.glob("../research-papers/thumbs/*.jpg", { query: "?url", import: "default", eager: true }) as Record<string, string>;

export function thumbUrl(paper: ResearchPaper): string {
  return thumbModules[`../research-papers/thumbs/${String(paper.no).padStart(2, "0")}.jpg`] ?? "";
}
