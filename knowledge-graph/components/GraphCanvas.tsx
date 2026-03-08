"use client";

import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  Connection,
} from "reactflow";

import "reactflow/dist/style.css";

import { useEffect, useState } from "react";

import { loadGraph, saveGraph } from "@/utils/storage";

import Sidebar from "./Sidebar";
import Toolbar from "./Toolbar";
import CustomNode from "./CustomNode";
import PromptModal from "./PromptModal";

const nodeTypes = {
  custom: CustomNode,
};

export default function GraphCanvas() {

  const data = loadGraph();

  const [nodes, setNodes, onNodesChange] = useNodesState(
    data.nodes.map((n: any) => ({
      id: n.id,
      type: "custom",
      position: n.position,
      data: {
        label: n.title,
        note: n.note,
      },
    }))
  );

  const [edges, setEdges, onEdgesChange] = useEdgesState(
    data.edges.map((e: any) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      label: e.label,
    }))
  );

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const [promptState, setPromptState] = useState<{
    open: boolean;
    title: string;
    initialValue?: string;
    placeholder?: string;
    onSubmit: (value: string) => void;
  } | null>(null);

  useEffect(() => {
    saveGraph({
      nodes: nodes.map((n) => ({
        id: n.id,
        title: n.data.label,
        note: n.data.note,
        position: n.position,
      })),
      edges,
    });
  }, [nodes, edges]);

  function onConnect(params: Connection) {
    setPromptState({
      open: true,
      title: "Relationship label",
      initialValue: "relates to",
      placeholder: "e.g. relates to",
      onSubmit: (value) => {
        const label = value?.trim() || "relates to";

        setEdges((eds) =>
          addEdge(
            {
              ...params,
              label,
              id: Date.now().toString(),
            },
            eds
          )
        );

        setPromptState(null);
      },
    });
  }

  function addNode() {
    setPromptState({
      open: true,
      title: "Enter node title",
      placeholder: "Title",
      onSubmit: (value) => {
        const trimmed = value?.trim();
        if (!trimmed) {
          setPromptState(null);
          return;
        }

        const id = Date.now().toString();

        setNodes((nds) => [
          ...nds,
          {
            id,
            type: "custom",
            position: {
              x: Math.random() * 600,
              y: Math.random() * 400,
            },
            data: {
              label: trimmed,
              note: "",
            },
          },
        ]);

        setPromptState(null);
      },
    });
  }

  function updateNode(id: string, updates: any) {

    setNodes((nds) =>
      nds.map((node) => {

        if (node.id === id) {

          return {
            ...node,
            data: {
              ...node.data,
              ...updates,
            },
          };

        }

        return node;

      })
    );
  }

  function deleteNode(id: string) {

    setNodes((nds) => nds.filter((n) => n.id !== id));

    setEdges((eds) =>
      eds.filter((e) => e.source !== id && e.target !== id)
    );

    setSelectedNodeId(null);
  }

  function deleteEdge(id: string) {

    setEdges((eds) => eds.filter((e) => e.id !== id));

  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>

      <div style={{ flex: 1 }}>

        <Toolbar addNode={addNode} />

        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(e, node) => setSelectedNodeId(node.id)}
          onEdgeDoubleClick={(e, edge) => deleteEdge(edge.id)}
          fitView
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>

      </div>

      {/* <Sidebar
        nodeId={selectedNodeId}
        nodes={nodes}
        updateNode={updateNode}
        deleteNode={deleteNode}
      /> */}

      <Sidebar
        nodeId={selectedNodeId}
        nodes={nodes}
        updateNode={updateNode}
        deleteNode={deleteNode}
        closeSidebar={() => setSelectedNodeId(null)}
      />

      {promptState ? (
        <PromptModal
          open={promptState.open}
          title={promptState.title}
          initialValue={promptState.initialValue}
          placeholder={promptState.placeholder}
          onCancel={() => setPromptState(null)}
          onSubmit={promptState.onSubmit}
        />
      ) : null}

    </div>
  );
}