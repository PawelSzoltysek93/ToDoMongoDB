import todoModel from "../models/todoModel.js";

// POST / CREATE
async function createTodoController(req, res) {
  try {
    const newTodo = todoModel({
      todo: req.body.todo,
    });

    const savedTodo = await newTodo.save();
    res.status(200).json(savedTodo);
  } catch (error) {
    res.json(error);
  }
}

// GET ALL TASKS
async function getAllTodosController(req, res) {
  try {
    const allTodoItems = await todoModel.find({});
    res.status(200).json(allTodoItems);
  } catch (error) {
    res.json(error);
  }
}

function updateTodoController(req, res) {
  res.send("Hallo von PUT");
}

function deleteTodoController(req, res) {
  res.send("Hallo von DELETE");
}

export {
  getAllTodosController,
  createTodoController,
  updateTodoController,
  deleteTodoController,
};
