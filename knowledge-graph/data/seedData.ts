import { GraphNode, GraphEdge } from "@/types/graph";

export const seedNodes: GraphNode[] = [
  {
    id: "1",
    title: "React",
    note: "A JavaScript library for building user interfaces using components.",
    position: { x: 100, y: 100 },
  },
  {
    id: "2",
    title: "Next.js",
    note: "React framework with SSR, routing, and API support built in.",
    position: { x: 400, y: 100 },
  },
  {
    id: "3",
    title: "TypeScript",
    note: "Typed superset of JavaScript that compiles to plain JS.",
    position: { x: 700, y: 100 },
  },
  {
    id: "4",
    title: "State Management",
    note: "Patterns for managing shared application state.",
    position: { x: 100, y: 350 },
  },
  {
    id: "5",
    title: "Component Design",
    note: "Principles for building reusable UI components.",
    position: { x: 400, y: 350 },
  },
  {
    id: "6",
    title: "Performance",
    note: "Memoization, lazy loading, and virtualization.",
    position: { x: 700, y: 350 },
  },
  {
    id: "7",
    title: "Testing",
    note: "Unit, integration, and e2e testing strategies.",
    position: { x: 250, y: 600 },
  },
  {
    id: "8",
    title: "CSS & Styling",
    note: "Tailwind, CSS modules, styled-components.",
    position: { x: 550, y: 600 },
  },
];

export const seedEdges: GraphEdge[] = [
  { id: "e1", source: "2", target: "1", label: "built on" },
  { id: "e2", source: "1", target: "3", label: "pairs well with" },
  { id: "e3", source: "1", target: "4", label: "uses" },
  { id: "e4", source: "1", target: "5", label: "guides" },
  { id: "e5", source: "2", target: "6", label: "improves" },
  { id: "e6", source: "1", target: "7", label: "requires" },
  { id: "e7", source: "1", target: "8", label: "styled with" },
  { id: "e8", source: "4", target: "6", label: "impacts" },
  { id: "e9", source: "5", target: "6", label: "impacts" },
];