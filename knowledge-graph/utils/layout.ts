import dagre from "dagre"

const dagreGraph = new dagre.graphlib.Graph()
dagreGraph.setDefaultEdgeLabel(() => ({}))

const nodeWidth = 170
const nodeHeight = 60

export const getLayoutedElements = (nodes: any[], edges: any[]) => {

  dagreGraph.setGraph({ rankdir: "TB" })

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight })
  })

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target)
  })

  dagre.layout(dagreGraph)

  const layoutedNodes = nodes.map((node) => {
    const pos = dagreGraph.node(node.id)

    node.position = {
      x: pos.x,
      y: pos.y
    }

    return node
  })

  return { nodes: layoutedNodes, edges }
}