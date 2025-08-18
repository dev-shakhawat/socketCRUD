import { io } from "socket.io-client";

// components
import Themer from "./components/Themer"

// icons 
import List from "./components/List";
import { useEffect, useState } from "react";
import AddTask from "./components/AddTask"; 


// socket
const socket = io("http://localhost:4000");

function App() { 

  const [alltask , setAllTask] = useState([]) 
  

  useEffect(() => {
    socket.on("getAllTodo" , (data) => {
      setAllTask(data)
    })
    
  }, []);
 
 


  return (
    <div className="grid place-items-center h-screen bg-white dark:bg-primary ">

      {/* main */}
      <div className="w-full md:w-1/2 rounded-lg overflow-hidden   border border-gray-200   dark:border-gray-600 ">

        {/* header */}
        <div className="flex justify-between bg-gray-300 dark:bg-gray-700 p-2    ">
          <span className="text-xl font-bold text-primary dark:text-white  ">TODO LIST</span>
          <Themer/>
        </div> 

        {/* input */}
        <AddTask setAllTask={setAllTask}/>

        {/* all task */}
        <ul className="  text-sm font-medium text-gray-900   dark:text-white max-h-100 overflow-y-scroll  ">
          {alltask.length > 0 ? alltask.map((task , i) => <List key={i} listTxt={task.task} id={task._id} setAllTask={setAllTask} />) : <List/>}
          
        </ul>
      </div>





     
    </div>
  )
}

export default App
