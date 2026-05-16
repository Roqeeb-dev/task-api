export interface Task {
  id: string;
  title: string;
  body: string;
  createdAt: Date;
  updatedAt?: Date;
}

const tasks: Task[] = [];

export default tasks;
