"use client";

import { Handle, Position } from "reactflow";

export default function CustomNode({ data }: any) {
  return (
    <div
      style={{
        padding: 10,
        border: "1px solid #333",
        borderRadius: 6,
        background: "white",
        minWidth: 120,
        textAlign: "center",
      }}
    >
      <strong>{data.label}</strong>

      {/* target handle (incoming edge) */}
      <Handle type="target" position={Position.Top} />

      {/* source handle (outgoing edge) */}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}