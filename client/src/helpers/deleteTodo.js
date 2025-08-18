import { io } from "socket.io-client"; 

const socket = io("http://localhost:4000");



const deleteTask = (id , setAllTask) => {
    socket.emit("deleteTask" , id)
    socket.on("getAllTodo" , (data) => {
        setAllTask(data)
    })
}


export default deleteTask