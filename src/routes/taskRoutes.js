import express from "express";
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { createTaskSchema, updateTaskSchema } from "../validators/taskValidators.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", validateRequest(createTaskSchema), createTask);
router.get("/", getAllTasks);
router.get("/:id", getTaskById);
router.put("/:id", validateRequest(updateTaskSchema), updateTask);
router.delete("/:id", deleteTask);

export default router;