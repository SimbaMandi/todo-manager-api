import { z } from "zod";

const priorityValues = ["LOW", "MEDIUM", "HIGH"];

export const createTaskSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  description: z.string().optional(),
  completed: z.boolean().optional(),
  priority: z.enum(priorityValues).optional(),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }).optional(),
  description: z.string().optional(),
  completed: z.boolean().optional(),
  priority: z.enum(priorityValues).optional(),
});