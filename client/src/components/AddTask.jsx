import React, { useState } from 'react'

import { FaPlus } from 'react-icons/fa'
import addTask from '../helpers/addTodo'

 
export default function AddTask({setAllTask}) {

   const [singleTask , setSingleTask] = useState("")

   const handleAddTask = ()=>{
    addTask(singleTask , setSingleTask , setAllTask )  
   }
  
  return (
    <div className='flex items-center gap-2 m-1   '>

        {/* input box */}
        <input type="text" onChange={(e) => setSingleTask(e.target.value)} value={singleTask} className="w-full px-4 py-2 text-primary dark:text-white border border-gray-200 rounded-lg dark:border-gray-600 outline-0 " />
        
        {/* add button */}
        <button onClick={ handleAddTask } type="button" className='cursor-pointer flex items-center gap-2 text-primary dark:text-white bg-gray-300 dark:bg-gray-700 rounded-lg p-2  '><FaPlus/> <span>Add</span></button>

    </div>
  )
}
