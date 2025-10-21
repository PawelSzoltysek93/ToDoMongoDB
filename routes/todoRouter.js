import express from "express";
import {
  getAllTodosController,
  createTodoController,
  updateTodoController,
  deleteTodoController,
} from "../controllers/todoControllers.js";

const todoRouter = express.Router();

// get / read
todoRouter.get("/", getAllTodosController);

// create / post
todoRouter.post("/", createTodoController);

//update
todoRouter.put("/:todoId", updateTodoController);

// Delete one
todoRouter.delete("/:todoId", deleteTodoController);

export default todoRouter;
