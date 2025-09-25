import React, { useContext } from 'react'
import { TodoContext } from '../todoContext'

const Read = () => {
  const [todos,settodos] = useContext(TodoContext)
  const deleteHandler =(id)=>{
   const filterTodo = todos.filter((todo)=>todo.id!=id)
    settodos(filterTodo)
    
  }

  const renderTodo = todos.map((todo)=>{
       
       return <div className='flex py-2'><li className={"border border-green-300 p-2 min-w-2"}key={todo.id}>{todo.title} </li> <button className="text-red-300 px-2 border w-20 mx-5 rounded-2xl border-green-300" onClick={()=>deleteHandler(todo.id)}>Delete</button></div> 
        
      
  })
  return (
    <div className='flex-col mx-5 border border-red-500 px-5 w-120 h-auto py-2 rounded-2xl bg-black'>
     <h1 className='font-bold text-xl'><span className='text-pink-400'>Pending</span> Todos</h1>
     <ul className='text-lg p-2 my-5'>{renderTodo}</ul>
    </div>
  )
}

export default Read