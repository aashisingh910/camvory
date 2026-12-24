/** Browser entry: research metadata plus bundled PDF URLs (Vite only). */
import type { ResearchPaper } from "./research-data";
export * from "./research-data";

const pdfModules = import.meta.glob("../research-papers/*.pdf", { query: "?url", import: "default", eager: true }) as Record<string, string>;

export function pdfUrl(paper: ResearchPaper): string {
  const key = Object.keys(pdfModules).find((k) => k.endsWith(`/${paper.file}`));
  return key ? (pdfModules[key] as string) : "";
}
