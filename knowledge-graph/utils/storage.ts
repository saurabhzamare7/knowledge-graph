import { seedNodes, seedEdges } from "@/data/seedData";

const STORAGE_KEY = "knowledge-graph";

export const loadGraph = () => {
  if (typeof window === "undefined") {
    return { nodes: [], edges: [] };
  }

  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    return JSON.parse(stored);
  }

  const initial = {
    nodes: seedNodes,
    edges: seedEdges,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));

  return initial;
};

export const saveGraph = (graph: any) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(graph));
};