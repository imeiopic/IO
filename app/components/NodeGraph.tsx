"use client";

type Node = {
  id: string;
  x: number;
  y: number;
  label: string;
  size: number;
};

type Edge = {
  from: string;
  to: string;
  delay: number;
};

const nodes: Node[] = [
  { id: "earth",    x: 250, y: 150, label: "Earth",    size: 18 },
  { id: "people",   x: 100, y:  60, label: "People",   size: 12 },
  { id: "data",     x: 400, y:  70, label: "Data",     size: 12 },
  { id: "internet", x:  70, y: 220, label: "Internet", size: 12 },
  { id: "ideas",    x: 430, y: 230, label: "Ideas",    size: 12 },
  { id: "order",    x: 170, y: 280, label: "Order",    size: 10 },
  { id: "info",     x: 330, y: 280, label: "Info",     size: 10 },
];

const edges: Edge[] = [
  { from: "earth",    to: "people",   delay: 0 },
  { from: "earth",    to: "data",     delay: 0.5 },
  { from: "earth",    to: "internet", delay: 1 },
  { from: "earth",    to: "ideas",    delay: 1.5 },
  { from: "earth",    to: "order",    delay: 0.8 },
  { from: "earth",    to: "info",     delay: 1.2 },
  { from: "people",   to: "internet", delay: 0.3 },
  { from: "data",     to: "ideas",    delay: 0.7 },
  { from: "order",    to: "info",     delay: 0.4 },
  { from: "internet", to: "order",    delay: 0.9 },
  { from: "ideas",    to: "info",     delay: 0.6 },
];

function getNode(id: string): Node | undefined {
  return nodes.find((n) => n.id === id);
}

export default function NodeGraph() {
  return (
    <div className="flex justify-center">
      <svg
        viewBox="0 0 500 340"
        className="w-full max-w-lg"
        aria-label="Global information flow node graph"
      >
        {/* Edges */}
        {edges.map((edge, i) => {
          const a = getNode(edge.from);
          const b = getNode(edge.to);
          if (!a || !b) return null;
          return (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="#0ea5e9"
              strokeWidth="1.2"
              strokeOpacity="0.35"
              strokeDasharray="6 4"
              className="flow-line"
              style={{ animationDelay: `${edge.delay}s` }}
            />
          );
        })}

        {/* Nodes */}
        {nodes.map((node) => (
          <g key={node.id}>
            {/* Outer glow ring */}
            <circle
              cx={node.x}
              cy={node.y}
              r={node.size + 6}
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="1"
              strokeOpacity="0.2"
              className="animate-pulse-node"
            />
            {/* Core node */}
            <circle
              cx={node.x}
              cy={node.y}
              r={node.size}
              fill={node.id === "earth" ? "#0c4a6e" : "#082f49"}
              stroke={node.id === "earth" ? "#38bdf8" : "#0ea5e9"}
              strokeWidth={node.id === "earth" ? "2" : "1.5"}
            />
            {/* Label */}
            <text
              x={node.x}
              y={node.y + node.size + 14}
              textAnchor="middle"
              fontSize="10"
              fill="#7dd3fc"
              fontFamily="monospace"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
