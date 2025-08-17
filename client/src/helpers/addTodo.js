import { io } from "socket.io-client"; 

const socket = io("http://localhost:4000");

const addTask = (singleTask , setSingleTask ,  setAllTask ) => {
    if(!singleTask) return

    socket.emit("addTask" , singleTask)

    socket.on("getAllTodo" , (data) => {
        setAllTask(data)
    })

    setSingleTask("")

}


export default addTask