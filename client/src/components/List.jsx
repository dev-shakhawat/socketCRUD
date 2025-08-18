import React, { useEffect , useState } from 'react'

// icons
import { CiTrash } from 'react-icons/ci'
import { FiEdit2 } from 'react-icons/fi'

// function
import deleteTask from '../helpers/deleteTodo'

// components
import EditModal from './EditModal' 

export default function List({listTxt = "It is a demo text for list" , id , setAllTask }) {


   const [isOpen , setIsOpen] = useState(false)


  return (
<li className="w-full px-4 py-2 border-b border-gray-200 rounded-t-lg dark:border-gray-600 flex items-center  ">
    <p className="flex-1">{listTxt}</p>

    <div className="flex items-center gap-2">
      <button onClick={() => setIsOpen(prev => !prev)}  type="button" className="cursor-pointer p-1"><FiEdit2/></button>
      <button onClick={()=> deleteTask(id , setAllTask)} type="button" className="cursor-pointer p-1 text-lg"><CiTrash/></button>
    </div>

    {/* edit modal */}
    <EditModal isOpen={isOpen} setIsOpen={setIsOpen} id={id} listTxt={listTxt}/>
  </li>
  )
}
