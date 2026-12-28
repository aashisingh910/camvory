import { Background, Handle, MarkerType, Position, ReactFlow, type Edge, type Node, type NodeProps, type ReactFlowInstance } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BadgePercent, BellRing, Brain, Camera, ChartNoAxesCombined, Radio, ScanLine, FileText, Flame, LayoutDashboard, LogIn, Receipt, Store, Timer, UsersRound, type LucideIcon } from "lucide-react";
import { LivePanel, Tick, type PanelName } from "@/components/JourneyLive";
import { setupHeading, setupSteps } from "@/lib/setup-steps";

type Data = { kind: "stage" | "engine" | "pos" | "output"; title: string; text: string; icon: LucideIcon; panel?: PanelName; to?: string };

function FlowNode({ data }: NodeProps<Node<Data>>) {
  const Icon = data.icon;
  const body = (
    <>
      {data.panel && <LivePanel name={data.panel} />}
      <div className="df-body">
        <span className="df-icon"><Icon size={13} aria-hidden="true" /></span>
        <strong>{data.title}</strong>
        <p>{data.text}</p>
      </div>
    </>
  );
  return (
    <div className={`df-node ${data.kind}`}>
      {data.kind === "stage" && (
        <>
          <Handle id="in" type="target" position={Position.Left} />
          <Handle id="next" type="source" position={Position.Right} />
          <Handle id="data" type="source" position={Position.Bottom} />
        </>
      )}
      {data.kind === "engine" && (
        <>
          <Handle id="top" type="target" position={Position.Top} />
          <Handle id="side" type="target" position={Position.Left} />
          <Handle id="out" type="source" position={Position.Bottom} />
        </>
      )}
      {data.kind === "pos" && <Handle id="bills" type="source" position={Position.Right} />}
      {data.kind === "output" && <Handle type="target" position={Position.Top} />}
      {data.to ? <Link to={data.to}>{body}</Link> : body}
    </div>
  );
}

function HeadingNode() {
  return (
    <div className="df-heading">
      <em>{setupHeading.eyebrow}</em>
      <strong>{setupHeading.title}</strong>
      <p>{setupHeading.text}</p>
    </div>
  );
}

type Step = { index: number; icon: LucideIcon; panel: PanelName };

function StepNode({ data }: NodeProps<Node<Step>>) {
  // The highlight walks through the four steps.
  const active = Math.floor(useContext(Tick) / 3) % setupSteps.length === data.index;
  const step = setupSteps[data.index]!;
  const Icon = data.icon;
  return (
    <div className={`df-step${active ? " active" : ""}`}>
      {data.index > 0 && <Handle type="target" position={Position.Left} />}
      <LivePanel name={data.panel} />
      <div className="df-body">
        <span className="df-icon"><Icon size={13} aria-hidden="true" /></span>
        <strong>{data.index + 1}. {step.title}</strong>
        <p>{step.short}</p>
      </div>
      {data.index < setupSteps.length - 1 && <Handle type="source" position={Position.Right} />}
    </div>
  );
}

const nodeTypes = { flow: FlowNode, heading: HeadingNode, step: StepNode };
const use = (slug: string) => `/solutions/use-case/${slug}`;

const stages = [
  { id: "outside", title: "Outside the store", text: "Does the window stop people?", icon: Store, panel: "window" as const, to: use("storefront-analytics"), data: "passers-by" },
  { id: "entrance", title: "At the entrance", text: "How many customers came in?", icon: LogIn, panel: "door" as const, to: use("footfall-analytics"), data: "entries" },
  { id: "who", title: "Who visits", text: "Age and gender mix, in aggregate", icon: UsersRound, panel: "mix" as const, to: use("gender-age-recognition"), data: "visitor mix" },
  { id: "browse", title: "Browsing", text: "Where do they go and pause?", icon: Flame, panel: "floor" as const, to: use("heatmaps-dwell"), data: "dwell and paths" },
  { id: "pay", title: "At the checkout", text: "Is a queue about to cost a sale?", icon: Timer, panel: "queue" as const, to: use("queue-occupancy"), data: "queue length" },
];

const outputs = [
  { id: "alerts", panel: "alerts" as const, title: "Live alerts", text: "Floor staff act while there is time", icon: BellRing, to: use("real-time-occupancy"), data: "alerts" },
  { id: "dashboard", panel: "dashboard" as const, title: "Dashboard", text: "Phone, tablet and laptop", icon: LayoutDashboard, to: use("multi-store-view"), data: "live view" },
  { id: "sales", panel: "sales" as const, title: "Sales", text: "Visitors compared with bills", icon: BadgePercent, to: use("sales-context"), data: "conversion" },
  { id: "reports", panel: "report" as const, title: "Reports", text: "Scheduled summaries for leaders", icon: FileText, to: use("traffic-index"), data: "trends" },
];

const flowNodes: Node<Data>[] = [
  ...stages.map(({ id, data: _data, ...stage }, index) => ({ id, type: "flow", position: { x: index * 250, y: 0 }, data: { ...stage, kind: "stage" as const } })),
  { id: "pos", type: "flow", position: { x: 60, y: 185 }, data: { kind: "pos", title: "POS sales data", text: "Where a compatible source is connected", icon: Receipt, panel: "pos" } },
  { id: "engine", type: "flow", position: { x: 465, y: 210 }, data: { kind: "engine", title: "CAMVORY AI", text: "Turns camera feeds into anonymous counts, patterns and alerts", icon: Brain } },
  ...outputs.map(({ id, data: _data, ...output }, index) => ({ id, type: "flow", position: { x: index * 333, y: 350 }, data: { ...output, kind: "output" as const } })),
];

// The setup steps sit above the journey, which is moved down to make room.
const TOP = 196;
const nodes: Node[] = [
  { id: "setup", type: "heading", position: { x: 0, y: 0 }, data: {} },
  ...[Camera, Radio, ScanLine, ChartNoAxesCombined].map((icon, index) => ({ id: `step-${index}`, type: "step", position: { x: index * 320, y: 62 }, data: { index, icon, panel: (["keep", "connect", "analyse", "act"] as const)[index]! } })),
  ...flowNodes.map((node) => ({ ...node, position: { x: node.position.x, y: node.position.y + TOP } })),
];

const line = (id: string, source: string, target: string, label: string | undefined, extra: Partial<Edge>, color = "#0b7a4b"): Edge => ({
  id, source, target, label, animated: true,
  style: { stroke: color, strokeWidth: 2 },
  markerEnd: { type: MarkerType.ArrowClosed, color },
  ...extra,
});

const edges: Edge[] = [
  ...[1, 2, 3].map((index) => line(`setup-${index}`, `step-${index - 1}`, `step-${index}`, undefined, {})),
  ...stages.slice(1).map((stage, index) => line(`path-${stage.id}`, stages[index]!.id, stage.id, undefined, { sourceHandle: "next", targetHandle: "in", animated: false }, "#7a9186")),
  ...stages.map((stage) => line(`data-${stage.id}`, stage.id, "engine", stage.data, { sourceHandle: "data", targetHandle: "top" })),
  line("data-pos", "pos", "engine", "bills", { sourceHandle: "bills", targetHandle: "side" }, "#0e9c86"),
  ...outputs.map((output) => line(`out-${output.id}`, "engine", output.id, output.data, { sourceHandle: "out" })),
];

export default function JourneyFlow() {
  const [tick, setTick] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const flow = useRef<ReactFlowInstance | null>(null);
  // Keep the whole diagram fitted when the window changes size.
  useEffect(() => {
    const observer = new ResizeObserver(() => void flow.current?.fitView({ padding: 0.01 }));
    if (frame.current) observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    // Figures stay still for visitors who ask their device for less motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((value) => value + 1), 1400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <Tick.Provider value={tick}>
    <div className="journey-flow" ref={frame}>
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      proOptions={{ hideAttribution: true }}
      fitView
      fitViewOptions={{ padding: 0.01 }}
      onInit={(instance) => {
        flow.current = instance as unknown as ReactFlowInstance;
      }}
      panOnDrag={false}
      zoomOnPinch={false}
      zoomOnDoubleClick={false}
      minZoom={0.2}
      nodesDraggable={false}
      nodesConnectable={false}
      zoomOnScroll={false}
      preventScrolling={false}
      aria-label="Four setup steps, then data flow from the customer journey to alerts, dashboard and reports"
    >
      <Background color="#cfe9d8" />
    </ReactFlow>
    </div>
    </Tick.Provider>
  );
}
