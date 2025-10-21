import mongoose from "mongoose";

const TodoItemSchema = new mongoose.Schema({
  todo: { type: String, required: true },
});

const todoModel = mongoose.model("todoLists", TodoItemSchema);

export default todoModel;
