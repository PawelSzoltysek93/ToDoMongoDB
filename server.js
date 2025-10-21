import express from "express";
import cors from "cors";
import "dotenv/config";
import todoRouter from "./routes/todoRouter.js";
import connectDB from "./db/connectDB.js";

const app = express();
const port = process.env.PORT || 5082;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello");
});

app.use("/todos", todoRouter);

const startServer = async () => {
  try {
    await connectDB(process.env.MONGO_URL);
    console.log("Connection with MongoDB succeed");
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();
