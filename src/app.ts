import express, { Application, Request, Response } from "express";
import { router as taskRouter } from "./routes/task.routes";
import errorHandler from "./middlewares/error.middleware";

const app: Application = express();

app.use(express.json());

app.use("/tasks", taskRouter);

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Server running successfully",
  });
});

app.use(errorHandler);

export default app;
