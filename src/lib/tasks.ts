export interface Task {
  id: number;
  title: string;
  body: string;
  createdAt: Date;
  updatedAt?: Date;
}

const tasks: Task[] = [];

export default tasks;
