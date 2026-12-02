import express from "express";

const app = express();

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

app.use(express.json());

const tasks = [
  { id: 1, title: "Learn Node.js", status: "pending" },
  { id: 2, title: "Learn Express.js", status: "in-progress" },
  { id: 3, title: "Build a REST API", status: "completed" },
];

const STATUSES = ["pending", "in-progress", "completed"];

const sendError = (res, status, message) => {
  res.status(status).json({ error: message });
};

const isValidTitle = (title) => typeof title === "string" && title.trim() !== "";

const isValidStatus = (status) => STATUSES.includes(status);

app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find(task => task.id === id);

  if (!task) {
    return sendError(res, 404, "Task not found");
  }

  res.json(task);
});