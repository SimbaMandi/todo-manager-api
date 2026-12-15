import {
  createUserTask,
  findUserTasks,
  findUserTaskById,
  updateUserTask,
  deleteUserTask,
} from "../services/taskService.js";

export const createTask = async (req, res) => {
  try {
    const task = await createUserTask(req.user.id, req.body);
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllTasks = async (req, res) => {
  try {
    const tasks = await findUserTasks(req.user.id);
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
    const task = await findUserTaskById(req.user.id, taskId);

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

  if (isNaN(taskId)) {
    return res.status(400).json({ error: "id must be a number" });
  }

  try {
    const task = await updateUserTask(req.user.id, taskId, req.body);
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
    await deleteUserTask(req.user.id, taskId);
    res.status(204).send();
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(500).json({ error: error.message });
  }
};