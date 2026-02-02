import React, { createContext, useState } from 'react'

export const DContext = createContext()

export default function MyContext(props) {
    const [tasks, setTask] = useState([])
    const data = {tasks, setTask}
  return (
      <DContext.Provider value={data}>
          {props.children}
    </DContext.Provider>
  )
}
