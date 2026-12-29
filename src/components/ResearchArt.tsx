import { getPaper, thumbUrl } from "@/lib/research-papers";

/* How a paper comes about, drawn as a loop: store question → method → experiment → paper. */
const steps = [
  { x: 8, y: 8, name: "Store question", note: "What the camera can see" },
  { x: 292, y: 8, name: "Method", note: "Detection, tracking, fusion" },
  { x: 292, y: 204, name: "Experiment", note: "Tested, limits written down" },
  { x: 8, y: 204, name: "Published paper", note: "Read it here" },
] as const;
const wires = ["M210 82 H288", "M390 180 V202", "M288 278 H212", "M110 202 V180"];
const nodes = [[318, 74], [318, 102], [318, 130], [358, 88], [358, 116], [398, 74], [398, 102], [398, 130], [438, 102]] as const;
const links = [[0, 3], [1, 3], [1, 4], [2, 4], [3, 5], [3, 6], [4, 6], [4, 7], [5, 8], [6, 8], [7, 8]] as const;
const sheets = [["drift-detection-and-rollout", -9, 34], ["overhead-fisheye-detection", 8, 112], ["shelf-availability", -1, 72]] as const;

const Person = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cy={-10} r={6} className="ra-ink" />
    <path d="M-9 14 V5 a9 9 0 0 1 18 0 V14 Z" className="ra-ink" />
    <path d="M-15 -13 V-21 H-7 M7 -21 H15 V-13 M15 11 V19 H7 M-7 19 H-15 V11" className="ra-corner" />
  </g>
);

export default function ResearchArt() {
  return (
    <svg className="rs-art" viewBox="0 0 490 370" role="img" aria-label="How our research works: a store question, a method, an experiment and a published paper">
      {steps.map((s, i) => (
        <g key={s.name}>
          <rect x={s.x} y={s.y} width={190} height={170} rx={16} className={`ra-card ra-card${i}`} />
          <text x={s.x + 14} y={s.y + 22} className="ra-name">{s.name}</text>
          <text x={s.x + 14} y={s.y + 36} className="ra-note">{s.note}</text>
        </g>
      ))}

      {/* Store question: a camera over a shop floor */}
      <path d="M103 60 L34 164 H172 Z" className="ra-beam" />
      <rect x={88} y={50} width={30} height={5} rx={2} className="ra-dark" />
      <path d="M92 57 h22 a11 11 0 0 1 -22 0 Z" className="ra-dark" />
      <rect x={20} y={74} width={34} height={26} rx={4} className="ra-shelf" />
      <rect x={152} y={74} width={34} height={26} rx={4} className="ra-shelf" />
      <g className="ra-walk"><Person x={62} y={134} /></g>
      <Person x={108} y={118} />
      <g className="ra-walk ra-walk2"><Person x={148} y={138} /></g>

      {/* Method: a small model network */}
      {links.map(([a, b]) => <line key={`${a}-${b}`} className="ra-link" x1={nodes[a]![0]} y1={nodes[a]![1]} x2={nodes[b]![0]} y2={nodes[b]![1]} />)}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} className="ra-node" style={{ animationDelay: `${i * 0.18}s` }} />)}
      {["Camera", "Model", "Event"].map((name, i) => (
        <g key={name}>
          <rect x={308 + i * 56} y={148} width={48} height={18} rx={9} className="ra-chip" />
          <text x={332 + i * 56} y={160} className="ra-chiptext">{name}</text>
        </g>
      ))}

      {/* Experiment: conditions checked one by one */}
      {["Crowded aisle", "Low light", "Hidden shelf", "Moved camera"].map((name, i) => (
        <g key={name}>
          <rect x={306} y={250 + i * 29} width={162} height={23} rx={7} className="ra-row" />
          <circle cx={319} cy={261.5 + i * 29} r={7} className="ra-tick" style={{ animationDelay: `${i * 0.6}s` }} />
          <path d={`M315.5 ${261.5 + i * 29} l2.500 2.500 4.500 -5`} className="ra-check" />
          <text x={334} y={265 + i * 29} className="ra-note">{name}</text>
        </g>
      ))}

      {/* Published paper: real first pages */}
      {sheets.map(([slug, turn, x]) => (
        <g key={slug} transform={`rotate(${turn} ${x + 31} 310)`}>
          <rect x={x - 1} y={267} width={64} height={90} rx={3} className="ra-sheet" />
          <image href={thumbUrl(getPaper(slug)!)} x={x} y={268} width={62} height={88} preserveAspectRatio="xMidYMin slice" />
        </g>
      ))}

      {wires.map((d, i) => (
        <g key={d}>
          <path d={d} className="ra-wire" />
          <circle r={5} className="ra-dot"><animateMotion path={d} dur="1.6s" begin={`-${i * 0.4}s`} repeatCount="indefinite" /></circle>
        </g>
      ))}

      <circle cx={245} cy={191} r={33} className="ra-dark" />
      <text x={245} y={188} className="ra-hub">Our</text>
      <text x={245} y={201} className="ra-hub">research</text>
    </svg>
  );
}
