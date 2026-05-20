import express, { Application, Request, Response } from "express";
import { router as taskRouter } from "./routes/task.routes";
import { router as authRouter } from "./routes/auth.routes";
import errorHandler from "./middlewares/error.middleware";

const app: Application = express();

app.use(express.json());

app.use("/auth", authRouter);
app.use("/tasks", taskRouter);

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Server running successfully",
  });
});

app.use(errorHandler);

export default app;
