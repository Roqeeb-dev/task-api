import { Request, Response, NextFunction } from "express";
import * as taskService from "../services/task.service";

export const getAllTasks = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { completed, priority, page, limit } = req.query;
    const tasks = taskService.getAllTasks({
      completed: completed as string,
      priority: priority as string,
      page: parseInt(page as string) || 1,
      limit: parseInt(limit as string) || 10,
    });
    return res.json({ success: true, tasks });
  } catch (error) {
    next(error);
  }
};

export const createNewTask = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { title, body } = req.body;
    if (!title || !body) {
      return res
        .status(400)
        .json({ success: false, message: "Incomplete fields" });
    }
    const task = taskService.createTask(title, body);
    return res.status(201).json({ message: "Task added successfully", task });
  } catch (error) {
    next(error);
  }
};

export const getSingleTask = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const task = taskService.findTaskById(req.params.id as string);
    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }
    return res.status(200).json({ success: true, task });
  } catch (error) {
    next(error);
  }
};

export const editTask = (req: Request, res: Response, next: NextFunction) => {
  try {
    const updates = req.body;
    if (!updates || Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No update fields provided" });
    }
    const task = taskService.updateTaskById(req.params.id as string, updates);
    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }
    return res.status(200).json({ success: true, task });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = (req: Request, res: Response, next: NextFunction) => {
  try {
    const deleted = taskService.deleteTaskById(req.params.id as string);
    if (!deleted) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found" });
    }
    return res.status(204).send();
  } catch (error) {
    next(error);
  }
};
