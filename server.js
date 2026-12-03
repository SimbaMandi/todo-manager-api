import express from "express";
import connectDB from "./config/db.js";
import { createTask } from "./controllers/taskControllers.js";

const app = express();
connectDB();

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

app.use(express.json());

const STATUSES = ["pending", "in-progress", "completed"];

app.post("/tasks", createTask);

import {
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} from "./controllers/taskControllers.js";

app.use("/tasks/:id", updateTask);
app.delete("/tasks/:id", deleteTask);

app.get("/tasks", getTasks);
app.get("/tasks/:id", getTaskById);
app.post("/tasks", createTask);
app.put("/tasks/:id", updateTask);
app.delete("/tasks/:id", deleteTask);


// const sendError = (res, status, message) => {
//   res.status(status).json({ error: message });
// };

// const isValidTitle = (title) => typeof title === "string" && title.trim() !== "";

// const isValidStatus = (status) => STATUSES.includes(status);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});