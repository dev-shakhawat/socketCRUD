import React, { useEffect, useState } from 'react'
import { io } from "socket.io-client";


// icons
import { IoCloseCircleOutline } from "react-icons/io5";

// socket
const socket = io("http://localhost:4000");


export default function EditModal({isOpen , setIsOpen , id , listTxt}) {

    const [value , setValue] = useState(listTxt)

    const handleEditTask = () => {
        socket.emit("editTask" , {id , value})
        setIsOpen(prev => !prev)
    }
 

  return (
    isOpen && 
    <div className='w-full h-screen bg-gray-400/50 dark:bg-primary/50 fixed top-0 left-0 grid place-items-center '>
        
        {/* box */}
        <div className=" w-[90%] md:w-1/2 min-h-50 max-h-70 bg-gray-300 dark:bg-gray-800  relative p-2 rounded-lg    ">
        
        {/* close modal */}
        <button onClick={() => setIsOpen(prev => !prev)}  type="button" className=' absolute top-0 right-0 cursor-pointer p-1 text-2xl   '><IoCloseCircleOutline/></button>

        {/* text */}
        <textarea onChange={(e)=> setValue(e.target.value)} name="edit" id="edit" value={value}  className=' w-full px-4 py-2 text-primary dark:text-white border border-gray-200 rounded-lg dark:border-gray-600 outline-0 mt-10 max-h-40  ' ></textarea>


        {/* buttons */}
        <div className="flex justify-end">

            {/* close button */}
            <button onClick={() => setIsOpen(prev => !prev)} type="button" className='mr-2 py-1 px-5 bg-primary dark:bg-gray-700 text-white rounded-md cursor-pointer   '>Close</button>

            {/* update button */}
            <button onClick={handleEditTask} type="button" className='mr-2 py-1 px-5 bg-blue-400 text-white rounded-md cursor-pointer   ' >Update</button>
        </div>
        
        </div>

    </div>
  )
}
