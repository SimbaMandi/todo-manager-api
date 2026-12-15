import { prisma } from "../config/db.js";

export const createUserTask = async (userId, data) => {
  const { title, description, completed, priority } = data;
  return prisma.task.create({
    data: { title, description, completed, priority, createdBy: userId },
  });
};

export const findUserTasks = async (userId) => {
  return prisma.task.findMany({
    where: { createdBy: userId },
    orderBy: { createdAt: "desc" },
  });
};

export const findUserTaskById = async (userId, taskId) => {
  return prisma.task.findFirst({
    where: { id: taskId, createdBy: userId },
  });
};

export const updateUserTask = async (userId, taskId, data) => {
  const { title, description, completed, priority } = data;
  return prisma.task.update({
    where: { id: taskId, createdBy: userId },
    data: { title, description, completed, priority },
  });
};

export const deleteUserTask = async (userId, taskId) => {
  return prisma.task.delete({
    where: { id: taskId, createdBy: userId },
  });
};