import express, { Application, Request, Response } from "express";
import { router as taskRouter } from "./routes/task.routes";

const app: Application = express();

app.use(express.json());

app.use("/tasks", taskRouter);

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Server running successfully",
  });
});

export default app;
