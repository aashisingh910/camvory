import { Background, Controls, Handle, Position, ReactFlow, type Edge, type Node, type NodeProps, type ReactFlowInstance } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { sectors } from "@/lib/industry-sectors";

const ROW = 46;
const GAP = 34;
const X = { left: { sector: -360, leaf: -640 }, right: { sector: 330, leaf: 630 } };
const BRAND = "#0b7a4b";

type BoxData = { label: string; note?: string; to?: string; kind: "root" | "sector" | "leaf" | "stage"; side?: "left" | "right"; color: string; group: string };

function Box({ data }: NodeProps<Node<BoxData>>) {
  const towardsRoot = data.side === "left" ? Position.Right : Position.Left;
  const outwards = data.side === "left" ? Position.Left : Position.Right;
  return (
    <div className={`flow-node ${data.kind}`} style={{ "--c": data.color } as CSSProperties}>
      {data.kind === "root" && (
        <>
          <Handle id="left" type="source" position={Position.Left} />
          <Handle id="right" type="source" position={Position.Right} />
          <Handle id="top" type="target" position={Position.Top} />
          <Handle id="bottom" type="source" position={Position.Bottom} />
        </>
      )}
      {data.kind === "stage" && <Handle type={data.group === "in" ? "source" : "target"} position={data.group === "in" ? Position.Bottom : Position.Top} />}
      {(data.kind === "sector" || data.kind === "leaf") && <Handle type="target" position={towardsRoot} />}
      {data.to ? <Link to={data.to}>{data.label}</Link> : data.label}
      {data.note && <small>{data.note}</small>}
      {data.kind === "sector" && <Handle type="source" position={outwards} />}
    </div>
  );
}

const nodeTypes = { box: Box };

function build() {
  const nodes: Node<BoxData>[] = [
    { id: "root", type: "box", position: { x: -95, y: -36 }, data: { label: "CAMVORY AI", kind: "root", color: BRAND, group: "core" } },
    { id: "in", type: "box", position: { x: -105, y: -230 }, data: { label: "Your CCTV cameras", note: "Existing views, no new devices where suitable", kind: "stage", color: "#334155", group: "in" } },
    { id: "out", type: "box", position: { x: -105, y: 160 }, data: { label: "Dashboard · Alerts · Reports", note: "For the people who act", kind: "stage", color: "#ca8a04", group: "out", to: "/dashboard" } },
  ];
  const edges: Edge[] = [
    { id: "in-root", source: "in", target: "root", targetHandle: "top", animated: true, style: { stroke: "#334155", strokeWidth: 3 }, data: { group: "core" } },
    { id: "root-out", source: "root", sourceHandle: "bottom", target: "out", animated: true, style: { stroke: "#ca8a04", strokeWidth: 3 }, data: { group: "core" } },
  ];
  for (const side of ["left", "right"] as const) {
    const column = sectors.filter((sector) => sector.side === side);
    const height = column.reduce((sum, sector) => sum + sector.children.length * ROW, 0) + GAP * (column.length - 1);
    let y = -height / 2;
    for (const sector of column) {
      const block = sector.children.length * ROW;
      const { id: group, color } = sector;
      nodes.push({ id: group, type: "box", position: { x: X[side].sector - 110, y: y + block / 2 - 32 }, data: { label: sector.label, note: `${sector.children.length} kinds of space`, to: `/solutions/industry/${sector.slug}`, kind: "sector", side, color, group } });
      edges.push({ id: `root-${group}`, source: "root", sourceHandle: side, target: group, animated: true, style: { stroke: color, strokeWidth: 3.5 }, data: { group } });
      sector.children.forEach(([label, slug], index) => {
        const id = `${group}-${index}`;
        nodes.push({ id, type: "box", position: { x: X[side].leaf - 100, y: y + index * ROW + 4 }, data: { label, to: `/solutions/industry/${slug}`, kind: "leaf", side, color, group } });
        edges.push({ id: `${group}-${id}`, source: group, target: id, type: "smoothstep", animated: true, style: { stroke: color, strokeWidth: 1.8 }, data: { group } });
      });
      y += block + GAP;
    }
  }
  return { nodes, edges };
}

const base = build();

/** `focus` is a sector id, or null to show everything. */
export default function IndustryFlow({ focus = null }: { focus?: string | null }) {
  const [flow, setFlow] = useState<ReactFlowInstance<Node<BoxData>, Edge> | null>(null);
  const { nodes, edges } = useMemo(() => {
    const dim = (group: unknown) => focus !== null && group !== focus && group !== "core";
    return {
      nodes: base.nodes.map((n) => ({ ...n, className: dim(n.data.group) && n.data.kind !== "stage" && n.data.kind !== "root" ? "is-dim" : "" })),
      edges: base.edges.map((e) => ({ ...e, style: { ...e.style, opacity: dim(e.data?.["group"]) ? 0.12 : 1 } })),
    };
  }, [focus]);

  useEffect(() => {
    if (!flow) return;
    const shown = focus ? base.nodes.filter((n) => n.data.group === focus || n.id === "root") : base.nodes;
    void flow.fitView({ nodes: shown.map((n) => ({ id: n.id })), padding: 0.08, duration: 600 });
  }, [focus, flow]);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onInit={setFlow}
      proOptions={{ hideAttribution: true }}
      fitView
      fitViewOptions={{ padding: 0.08 }}
      minZoom={0.2}
      nodesDraggable={false}
      nodesConnectable={false}
      zoomOnScroll={false}
      preventScrolling={false}
      aria-label="Industries served by CAMVORY AI"
    >
      <Background color="#cbd5e1" gap={22} />
      <Controls showInteractive={false} position="bottom-center" orientation="horizontal" />
    </ReactFlow>
  );
}
