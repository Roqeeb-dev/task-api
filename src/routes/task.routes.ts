import { Router, Request, Response } from "express";
import tasks, { Task } from "../lib/tasks";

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
    id: crypto.randomUUID(),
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

router.get("/:id", (req: Request, res: Response) => {
  const { id } = req.params;

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found" });
  }

  return res.status(200).json({
    success: true,
    task,
  });
});

router.put("/:id", (req: Request, res: Response) => {
  const id = req.params.id;
  const updates = req.body;

  if (!updates || Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: "No update fields provided",
    });
  }

  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  tasks[taskIndex] = { ...tasks[taskIndex], ...updates };

  return res.status(200).json({
    success: true,
    task: tasks[taskIndex],
  });
});

router.delete("/:id", (req: Request, res: Response) => {
  const id = req.params.id;

  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  tasks.splice(taskIndex, 1);

  return res.status(204).send();
});
