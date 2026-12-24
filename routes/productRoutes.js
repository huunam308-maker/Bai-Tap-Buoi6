import { Router } from "express";
import * as controller from "../controllers/productController.js";
import validateProduct from "../middlewares/validateProduct.js";

const router = Router();

router.get("/", controller.list);
router.get("/:id", controller.find);
router.post("/", validateProduct, controller.create);
router.put("/:id", validateProduct, controller.update);
router.delete("/:id", controller.remove);

export default router;