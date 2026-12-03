import mongoose from "mongoose";
import Task from "../models/task.js";
import sendError from "../utils/sendError.js";

const handleError = (res, error) => {
    if (error.name === "ValidationError") {
        return sendError(res, 400, error.message);
    }
    sendError(res, 500, "Server error");
};

export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find();

        res.status(200).json(tasks);
    } catch (error) {
        handleError(res, error);
    }
};

export const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return sendError(res, 404, "Task not found");
        }

        const task = await Task.findById(id);

        if (!task) {
            return sendError(res, 404, "Task not found");
        }

        res.status(200).json(task);
    } catch (error) {
        handleError(res, error);
    }
};

export const createTask = async (req, res) => {
    try {
        const { title, description, completed, priority } = req.body ?? {};

        const task = await Task.create({
            title,
            description,
            completed,
            priority,
        });

        res.status(201).json({
            message: "Task created successfully",
            task: task,
        });
    } catch (error) {
        handleError(res, error);
    }
};

export const replaceTask = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return sendError(res, 404, "Task not found");
        }

        const task = await Task.findById(id);

        if (!task) {
            return sendError(res, 404, "Task not found");
        }

        const { title, description, completed, priority } = req.body ?? {};

        if (title === undefined) {
            return sendError(res, 400, "PUT needs a title");
        }

        task.title = title;
        task.description = description ?? "";
        task.completed = completed ?? false;
        task.priority = priority ?? "medium";

        const updatedTask = await task.save();

        res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask,
        });
    } catch (error) {
        handleError(res, error);
    }
};

export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return sendError(res, 404, "Task not found");
        }

        const task = await Task.findById(id);

        if (!task) {
            return sendError(res, 404, "Task not found");
        }

        const { title, description, completed, priority } = req.body ?? {};

        if (
            title === undefined &&
            description === undefined &&
            completed === undefined &&
            priority === undefined
        ) {
            return sendError(res, 400, "Send at least one field to update");
        }

        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (completed !== undefined) task.completed = completed;
        if (priority !== undefined) task.priority = priority;

        const updatedTask = await task.save();
        res.status(200).json({
            message: "Task updated successfully",
            task: updatedTask,
        });
    } catch (error) {
        handleError(res, error);
    }
};

export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return sendError(res, 404, "Task not found");
        }

        const deletedTask = await Task.findByIdAndDelete(id);

        if (!deletedTask) {
            return sendError(res, 404, "Task not found");
        }

        res.status(200).json({
            message: "Task deleted successfully",
            task: deletedTask,
        });
    } catch (error) {
        handleError(res, error);
    }
};


app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return sendError(res, 400, "Invalid JSON in request body");
    }
    sendError(res, 500, "Server error");
});

await connectDB();

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});