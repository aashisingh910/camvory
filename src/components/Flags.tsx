import type { ReactElement } from "react";

/** Small inline SVG flags (3:2). Inline so they render the same on every OS, unlike flag emoji. */
const flags: Record<string, ReactElement> = {
  CA: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="7.5" height="20" fill="#d52b1e" />
      <rect x="22.5" width="7.5" height="20" fill="#d52b1e" />
      <path d="M15 3.2l1.5 2.9 1.9-.7-.5 4.1 1.8-1.3.5 1.4 1.5-.4-.6 2.1 1.6.9-4.2 3.5.3 1.6-3.4-.6.1 3.6h-1l.1-3.6-3.4.6.3-1.6-4.2-3.5 1.6-.9-.6-2.1 1.5.4.5-1.4 1.8 1.3-.5-4.1 1.9.7z" fill="#d52b1e" />
    </>
  ),
  IN: (
    <>
      <rect width="30" height="6.7" fill="#ff9933" />
      <rect y="6.7" width="30" height="6.6" fill="#fff" />
      <rect y="13.3" width="30" height="6.7" fill="#138808" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth=".6" />
      <circle cx="15" cy="10" r=".5" fill="#000080" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={15 + Math.cos(a) * 0.5} y1={10 + Math.sin(a) * 0.5} x2={15 + Math.cos(a) * 2.6} y2={10 + Math.sin(a) * 2.6} stroke="#000080" strokeWidth=".35" />;
      })}
    </>
  ),
  US: (
    <>
      <rect width="30" height="20" fill="#fff" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} y={i * 3.08} width="30" height="1.54" fill="#b22234" />)}
      <rect width="13" height="10.8" fill="#3c3b6e" />
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => <circle key={`${r}-${c}`} cx={1.7 + c * 2.4 + (r % 2) * 1.2} cy={1.5 + r * 2.5} r=".5" fill="#fff" />))}
    </>
  ),
  UK: (
    <>
      <rect width="30" height="20" fill="#012169" />
      <path d="M0 0L30 20M30 0L0 20" stroke="#fff" strokeWidth="4" />
      <path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" strokeWidth="1.5" />
      <path d="M15 0V20M0 10H30" stroke="#fff" strokeWidth="6.5" />
      <path d="M15 0V20M0 10H30" stroke="#c8102e" strokeWidth="3.8" />
    </>
  ),
  AE: (
    <>
      <rect width="30" height="6.7" fill="#00732f" />
      <rect y="6.7" width="30" height="6.6" fill="#fff" />
      <rect y="13.3" width="30" height="6.7" fill="#000" />
      <rect width="7.5" height="20" fill="#ff0000" />
    </>
  ),
};

export default function Flag({ code, label }: { code: string; label: string }) {
  return (
    <svg className="flag" viewBox="0 0 30 20" role="img" aria-label={`Flag of ${label}`} preserveAspectRatio="xMidYMid slice">
      {flags[code] ?? <rect width="30" height="20" fill="#ccc" />}
    </svg>
  );
}
