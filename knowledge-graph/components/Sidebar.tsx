// "use client";

// type Props = {
//   node: any;
//   updateNode: (id: string, data: any) => void;
//   deleteNode: (id: string) => void;
// };

// export default function Sidebar({ node, updateNode, deleteNode }: Props) {
//   if (!node) return null;

//   return (
//     <div
//       style={{
//         width: 300,
//         padding: 20,
//         borderLeft: "1px solid #ddd",
//         background: "#fafafa",
//       }}
//     >
//       <h3>Edit Node</h3>

//       <label>Title</label>
//       <input
//         value={node.data.label}
//         onChange={(e) =>
//           updateNode(node.id, { title: e.target.value })
//         }
//       />

//       <label>Note</label>
//       <textarea
//         rows={6}
//         value={node.data.note}
//         onChange={(e) =>
//           updateNode(node.id, { note: e.target.value })
//         }
//       />

//       <button
//         style={{ background: "red", color: "white" }}
//         onClick={() => deleteNode(node.id)}
//       >
//         Delete Node
//       </button>
//     </div>
//   );
// }



"use client";

type Props = {
  nodeId: string | null;
  nodes: any[];
  updateNode: (id: string, data: any) => void;
  deleteNode: (id: string) => void;
  closeSidebar: () => void;
};

export default function Sidebar({
  nodeId,
  nodes,
  updateNode,
  deleteNode,
  closeSidebar,
}: Props) {
  if (!nodeId) return null;

  const node = nodes.find((n) => n.id === nodeId);
  if (!node) return null;

  return (
    <div
      style={{
        width: 300,
        padding: 20,
        borderLeft: "1px solid #ddd",
        background: "#fafafa",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <h3>Edit Node</h3>

      <label>ID</label>
      <input value={node.id} readOnly />

      <label>Title</label>
      <input
        value={node.data.label || ""}
        onChange={(e) =>
          updateNode(node.id, { label: e.target.value })
        }
      />

      <label>Note</label>
      <textarea
        rows={5}
        value={node.data.note || ""}
        onChange={(e) =>
          updateNode(node.id, { note: e.target.value })
        }
      />

      <button
        style={{
          marginTop: 10,
          background: "#1976d2",
          color: "white",
          padding: 8,
          border: "none",
          cursor: "pointer",
        }}
        onClick={closeSidebar}
      >
        Done
      </button>

      <button
        style={{
          background: "red",
          color: "white",
          padding: 8,
          border: "none",
          cursor: "pointer",
        }}
        onClick={() => {
          deleteNode(node.id);
          closeSidebar();
        }}
      >
        Delete Node
      </button>
    </div>
  );
}