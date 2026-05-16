import { Router, Request, Response } from "express";
import tasks, { Task } from "../lib/tasks";
import { generateId } from "../utils/helpers";

export const router = Router();

router.get("/", (req: Request, res: Response) => {
  return res.json({
    message: "Tasks returned",
    tasks,
  });
});

router.post("/", (req: Request, res: Response) => {
  const { title, body } = req.body;

  if (!title || !body) {
    return res.status(400).json({
      success: false,
      message: "Incomplete fields",
    });
  }

  const newTask: Task = {
    id: generateId(0),
    title,
    body,
    createdAt: new Date(),
  };

  tasks.push(newTask);

  return res.status(201).json({
    message: "Task added successfully",
    task: newTask,
  });
});
