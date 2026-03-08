import { useState } from "react"
import { v4 as uuid } from "uuid"

export default function AddNodeModal({ setNodes }: any) {

  const [title, setTitle] = useState("")
  const [note, setNote] = useState("")

  const createNode = () => {

    // const newNode = {
    //   id: uuid(),
    //   data: { title, note },
    //   position: { x: Math.random() * 400, y: Math.random() * 400 }
    // }
const newNode = {
  id: uuid(),
  data: {
    label: title,
    title,
    note
  },
  position: { x: Math.random() * 400, y: Math.random() * 400 }
}
    setNodes((nodes: any) => [...nodes, newNode])

    setTitle("")
    setNote("")
  }

  return (

    <div className="absolute left-4 top-4 bg-white p-4 border rounded">

      <input
        placeholder="Title"
        className="border p-2 mb-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Note"
        className="border p-2 mb-2"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button
        onClick={createNode}
        className="bg-blue-500 text-white px-3 py-2 rounded"
      >
        Add Node
      </button>

    </div>
  )
}