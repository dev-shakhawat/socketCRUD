const Todo = require("../models/todoModel")

async function getAllTodo() {
    try {
        const todo =  await Todo.find().sort({createdAt: -1})
        return todo
    } catch (error) {
        console.log(error)
        throw error
    }
}

module.exports = getAllTodo
