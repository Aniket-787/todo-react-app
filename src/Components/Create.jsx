import { nanoid } from 'nanoid'
import { useContext } from 'react';
import { useForm } from "react-hook-form";
import { TodoContext } from '../todoContext';

const Create = () => {
  const { register, handleSubmit, formState: { errors },reset} = useForm();
  const [todos, settodos] = useContext(TodoContext)
  
  
  const submitHandler = (data)=>{
    const newTodo = {
      id:nanoid(),
      title:data.title,
      isCompleted:false
    }

    settodos([...todos,newTodo])
    console.log(todos)
    reset()
  }
  return (
    <div className='border border-red-500 p-5 rounded-2xl text-black'>
    <form onSubmit={handleSubmit(submitHandler)}>
      <input className='border p-1 m-1 rounded-2xl' type="text" placeholder='Enter task' {...register("title", { required: "field cannot be empty" })} />
      {errors.title && <p>{errors.task.message}</p>}
      <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full m-2'>Add Task</button>
    </form>

    </div>
  )
}

export default Create