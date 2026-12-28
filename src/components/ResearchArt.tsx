/** Original animated illustration: a ceiling camera, people detected on a floor grid, and the model behind them. */
const people = [[92, 196, "P-01"], [178, 172, "P-02"], [262, 208, "P-03"]] as const;
const nodes = [[318, 44], [318, 84], [318, 124], [366, 64], [366, 104], [414, 84]] as const;
const links = [[0, 3], [0, 4], [1, 3], [1, 4], [2, 3], [2, 4], [3, 5], [4, 5]] as const;

export default function ResearchArt() {
  return (
    <svg className="rs-art" viewBox="0 0 460 320" role="img" aria-label="A camera detecting people on a shop floor, linked to a computer vision model">
      <rect width="460" height="320" rx="24" className="ra-bg" />
      <g className="ra-grid">
        {[0, 1, 2, 3, 4].map((i) => <line key={`h${i}`} x1={70 - i * 14} y1={200 + i * 25} x2={330 + i * 14} y2={200 + i * 25} />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <line key={`v${i}`} x1={70 + i * 52} y1={200} x2={14 + i * 75} y2={300} />)}
      </g>
      <path className="ra-beam" d="M70 58 L40 292 L330 292 Z" />
      <g className="ra-camera">
        <rect x="44" y="20" width="52" height="8" rx="3" />
        <rect x="66" y="28" width="8" height="12" />
        <path d="M50 40 h40 a20 20 0 0 1 -40 0 Z" />
        <circle cx="70" cy="50" r="6" className="ra-lens" />
      </g>
      <path className="ra-path" d="M40 284 C110 250 120 296 190 262 S300 250 350 278" />
      {people.map(([x, y, id], i) => (
        <g key={id} className="ra-person" style={{ animationDelay: `${i * 0.7}s` }}>
          <circle cx={x} cy={y} r="10" />
          <path d={`M${x - 15} ${y + 54} v-24 a15 15 0 0 1 30 0 v24 Z`} />
          <rect x={x - 24} y={y - 18} width="48" height="80" rx="6" className="ra-box" />
          <rect x={x - 24} y={y - 34} width="36" height="14" rx="4" className="ra-tag" />
          <text x={x - 20} y={y - 24}>{id}</text>
        </g>
      ))}
      <g>
        {links.map(([a, b]) => <line key={`${a}-${b}`} className="ra-link" x1={nodes[a]![0]} y1={nodes[a]![1]} x2={nodes[b]![0]} y2={nodes[b]![1]} />)}
        {nodes.map(([x, y], i) => <circle key={i} className="ra-node" cx={x} cy={y} r="9" style={{ animationDelay: `${i * 0.25}s` }} />)}
      </g>
      <g className="ra-chart">
        <rect x="346" y="160" width="94" height="86" rx="10" />
        {[30, 46, 38, 60, 52].map((h, i) => <rect key={i} className="ra-bar" x={356 + i * 16} y={236 - h} width="10" height={h} rx="3" style={{ animationDelay: `${i * 0.2}s` }} />)}
      </g>
    </svg>
  );
}
