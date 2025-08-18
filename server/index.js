const express = require('express');
const app = express();

const { createServer } = require('node:http');

const httpServer = createServer(app);   // http server

const { Server } = require('socket.io');  //socket.io server
const connectDB = require('./config/dbConfig');
const addTodo = require('./controllers/addTodo');
const getAllTodo = require('./controllers/getAllTodo');
const deleteTodo = require('./controllers/deleteTodo');
const updateTodo = require('./controllers/updateTodo');

const io = new Server(httpServer , { cors: {origin: "http://localhost:5173",  },});   

connectDB()



io.on('connection', async (socket) => {
    

    // get all todo
    socket.emit("getAllTodo" , await getAllTodo())


    // add task
    socket.on("addTask" , async (data) => {

         addTodo(data)
         .then( async () => {
             socket.emit("getAllTodo" , await getAllTodo())
         })
        
    })


    // delete todo
    socket.on("deleteTask" , async (id) => {
        deleteTodo(id)
        .then( async () => {
            io.emit("getAllTodo" , await getAllTodo())
        })
    })


    // update todo
    socket.on("editTask" , async ({id , value}) => { 
        updateTodo(id , value)
        .then( async () => {
            io.emit("getAllTodo" , await getAllTodo())
        })
    })
    
});










httpServer.listen(4000, () => {
    console.log('server running at http://localhost:4000');
  });