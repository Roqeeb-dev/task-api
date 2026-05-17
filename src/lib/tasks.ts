export interface Task {
  id: string;
  title: string;
  body: string;
  status: "pending" | "completed";
  priority: "high" | "low" | "medium";
  createdAt: Date;
  updatedAt?: Date;
}

const tasks: Task[] = [];

export default tasks;
