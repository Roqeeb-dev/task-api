import tasks, { Task } from "../lib/tasks";

interface TaskFilters {
  completed?: string;
  priority?: string;
  page: number;
  limit: number;
}

export function getAllTasks({ completed, priority, page, limit }: TaskFilters) {
  let filtered = [...tasks];

  if (completed !== undefined) {
    filtered = filtered.filter((t) => t.status === "completed");
  }

  if (priority !== undefined) {
    filtered = filtered.filter((t) => t.priority === priority);
  }

  const startIndex = (page - 1) * limit;
  return filtered.slice(startIndex, startIndex + limit);
}

export function createTask(title: string, body: string) {
  const newTask: Task = {
    id: crypto.randomUUID(),
    title,
    priority: "low",
    status: "pending",
    body,
    createdAt: new Date(),
  };
  tasks.push(newTask);
  return newTask;
}

export function findTaskById(id: string) {
  return tasks.find((t) => t.id === id);
}

export function updateTaskById(id: string, updates: Partial<Task>) {
  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) return null;
  tasks[taskIndex] = { ...tasks[taskIndex], ...updates };
  return tasks[taskIndex];
}

export function deleteTaskById(id: string) {
  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) return false;
  tasks.splice(taskIndex, 1);
  return true;
}
