import { useState } from "react"
import { TodoContext } from './todoContext'
const Wrapper = (props) => {

 const [todos, settodos] = useState([
    {id:1,title:"Code",isCompleted:false}
  ])
  return (
     <TodoContext.Provider value = { [todos, settodos]}>
      {props.children}
     </TodoContext.Provider>
  )
}

export default Wrapper