"use client";

type Props = {
  addNode: () => void;
};

export default function Toolbar({ addNode }: Props) {
  return (
    <div
      style={{
        position: "absolute",
        top: 10,
        left: 10,
        zIndex: 10,
        background: "white",
        padding: 10,
        borderRadius: 6,
        boxShadow: "0 0 5px rgba(0,0,0,0.2)",
      }}
    >
      <button onClick={addNode}>Add Node</button>
    </div>
  );
}