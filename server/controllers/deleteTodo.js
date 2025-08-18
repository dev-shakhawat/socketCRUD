const Todo = require("../models/todoModel")


async function deleteTodo(id) {
    try {
        const todo = await Todo.findByIdAndDelete(id)
        if (!todo) {
            throw new Error("Todo not found")
        }
        return 
    } catch (error) {
        console.log(error)
        throw error
    }
}

module.exports = deleteTodo