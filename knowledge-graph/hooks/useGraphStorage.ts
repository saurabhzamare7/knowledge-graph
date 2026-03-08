import { useEffect, useState } from "react"
import { seedNodes, seedEdges } from "@/data/seedData"
import { getLayoutedElements } from "@/utils/layout"

export function useGraphStorage() {

  const [nodes, setNodes] = useState<any[]>([])
  const [edges, setEdges] = useState<any[]>([])

  useEffect(() => {

    const storedNodes = localStorage.getItem("nodes")
    const storedEdges = localStorage.getItem("edges")

    if (storedNodes && storedEdges) {
      setNodes(JSON.parse(storedNodes))
      setEdges(JSON.parse(storedEdges))
    } else {

      const layout = getLayoutedElements(seedNodes, seedEdges)

      setNodes(layout.nodes)
      setEdges(layout.edges)
    }

  }, [])

  useEffect(() => {
    localStorage.setItem("nodes", JSON.stringify(nodes))
  }, [nodes])

  useEffect(() => {
    localStorage.setItem("edges", JSON.stringify(edges))
  }, [edges])

  return { nodes, edges, setNodes, setEdges }
}