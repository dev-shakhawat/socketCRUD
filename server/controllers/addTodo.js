const Todo = require("../models/todoModel")

async function addTodo(task) {
    try {
        const todo = new Todo({ task })
        await todo.save()
        return todo
    } catch (error) {
        console.log(error)
        throw error
    }
}

module.exports = addTodo
