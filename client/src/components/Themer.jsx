import React, { useEffect, useState } from 'react'

// icons
import { PiSunLight } from "react-icons/pi";
import { FaMoon } from "react-icons/fa";




export default function Themer() {

    const [isTheme ,setIsTheme] = useState(true)

    useEffect(() => {
        if(isTheme){
            document.getElementById('theme').classList.add('dark')
        }else{
            document.getElementById('theme').classList.remove('dark')
        }
    }, [isTheme])
    
  return (
    <div className=''>
        <button 
        onClick={() => setIsTheme(prev => !prev)}
        className='  text-primary dark:text-white bg-white dark:bg-gray-800 rounded-lg cursor-pointer  p-2'
        >
            {
                isTheme ? <FaMoon/> : <PiSunLight/> 
            }
        </button>
    </div>
  )
}
