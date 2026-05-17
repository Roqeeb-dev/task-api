import { Router } from "express";
import * as taskController from "../controllers/task.controller";

export const router = Router();

router.get("/", taskController.getAllTasks);

router.post("/", taskController.createNewTask);

router.get("/:id", taskController.getSingleTask);

router.put("/:id", taskController.editTask);

router.delete("/:id", taskController.deleteTask);
