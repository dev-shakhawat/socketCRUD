const Todo = require("../models/todoModel")

async function updateTodo(id , value) {
    try {
        const todo = await Todo.findById(id)
        todo.task = value
        await todo.save()
        return todo
    } catch (error) {
        console.log(error)
        throw error
    }
}

module.exports = updateTodo