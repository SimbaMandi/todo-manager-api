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

app.post("/tasks", (req, res) => {
  const { title, status = "pending" } = req.body ?? {};

  if (!isValidTitle(title)) {
    return sendError(res, 400, "Title is required");
  }

  if (!isValidStatus(status)) {
    return sendError(res, 400, "Status must be pending, in-progress or completed");
  }

  const newTask = {
    id: tasks.length > 0 ? Math.max(...tasks.map(task => task.id)) + 1 : 1,
    title: title.trim(),
    status: status,
  };

  tasks.push(newTask);

  res.status(201).json({
    message: "Task created successfully",
    task: newTask,
  });
});

app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return sendError(res, 404, "Task not found");
  }

  const { title, status } = req.body ?? {};

  if (!isValidTitle(title) || !isValidStatus(status)) {
    return sendError(res, 400, "PUT needs a title and a valid status");
  }

  const updatedTask = {
    id: id,
    title: title.trim(),
    status: status,
  };

  tasks[taskIndex] = updatedTask;

  res.status(200).json({
    message: "Task updated successfully",
    task: updatedTask,
  });
});

app.patch("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find(task => task.id === id);

  if (!task) {
    return sendError(res, 404, "Task not found");
  }

  const { title, status } = req.body ?? {};

  if (title === undefined && status === undefined) {
    return sendError(res, 400, "Send a title, a status, or both");
  }

  if (title !== undefined && !isValidTitle(title)) {
    return sendError(res, 400, "Title cannot be empty");
  }

  if (status !== undefined && !isValidStatus(status)) {
    return sendError(res, 400, "Status must be pending, in-progress or completed");
  }

  if (title !== undefined) {
    task.title = title.trim();
  }

  if (status !== undefined) {
    task.status = status;
  }

  res.json({
    message: "Task updated successfully",
    task: task,
  });
});

app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return sendError(res, 404, "Task not found");
  }

  const deletedTask = tasks.splice(taskIndex, 1);

  res.json({
    message: "Task deleted successfully",
    task: deletedTask[0],
  });
});

app.use((req, res) => {
  sendError(res, 404, "Route not found");
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return sendError(res, 400, "Invalid JSON in request body");
  }
  sendError(res, 500, "Server error");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});