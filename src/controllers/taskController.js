import { prisma } from "../config/db.js";

export const createTask = async (req, res) => {
  const { title, description, completed, priority } = req.body;

  try {
    const task = await prisma.task.create({
      data: { title, description, completed, priority, createdBy: req.user.id },
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      where: { createdBy: req.user.id },
      orderBy: { createdAt: "desc" },
    });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getTaskById = async (req, res) => {
  const taskId = parseInt(req.params.id);

  if (isNaN(taskId)) {
    return res.status(400).json({ error: "id must be a number" });
  }

  try {
    const task = await prisma.task.findFirst({
      where: { id: taskId, createdBy: req.user.id },
    });

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTask = async (req, res) => {
  const taskId = parseInt(req.params.id);
  const { title, description, completed, priority } = req.body;

  if (isNaN(taskId)) {
    return res.status(400).json({ error: "id must be a number" });
  }

  try {
    const task = await prisma.task.update({
      where: { id: taskId, createdBy: req.user.id },
      data: { title, description, completed, priority },
    });
    res.status(200).json(task);
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(500).json({ error: error.message });
  }
};

export const deleteTask = async (req, res) => {
  const taskId = parseInt(req.params.id);

  if (isNaN(taskId)) {
    return res.status(400).json({ error: "id must be a number" });
  }

  try {
    await prisma.task.delete({
      where: { id: taskId, createdBy: req.user.id },
    });
    res.status(204).send();
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(500).json({ error: error.message });
  }
};