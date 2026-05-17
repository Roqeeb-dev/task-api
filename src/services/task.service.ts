import tasks, { Task } from "../lib/tasks";

export function getAllTasks() {
  return tasks;
}

export function createTask(title: string, body: string) {
  const newTask: Task = {
    id: crypto.randomUUID(),
    title,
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
