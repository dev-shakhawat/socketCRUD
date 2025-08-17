const express = require('express');
const app = express();

const { createServer } = require('node:http');

const httpServer = createServer(app);   // http server

const { Server } = require('socket.io');  //socket.io server
const connectDB = require('./config/dbConfig');
const addTodo = require('./controllers/addTodo');
const getAllTodo = require('./controllers/getAllTodo');

const io = new Server(httpServer , { cors: {origin: "http://localhost:5173",  },});   

connectDB()



io.on('connection', async (socket) => {

    // add task
    socket.on("addTask" , async (data) => {

         addTodo(data)
         .then( async () => {
             socket.emit("getAllTodo" , await getAllTodo())
         })
        
    })

    // get all todo
    socket.emit("getAllTodo" , await getAllTodo())


    });










httpServer.listen(4000, () => {
    console.log('server running at http://localhost:4000');
  });