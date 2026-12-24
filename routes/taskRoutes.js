import { Router } from "express";
import * as controller from "../controllers/taskController.js";

import {
    validateCreate,
    validateUpdate
} from "../middlewares/validateTask.js";

const router = Router();

router.get("/", controller.list);
router.get("/:id", controller.find);
router.post("/", validateCreate, controller.create);
router.patch("/:id", validateUpdate, controller.update);
router.delete("/:id", controller.remove);

export default router;