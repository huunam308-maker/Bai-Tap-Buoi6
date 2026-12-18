const router = require("express").Router();
const controller = require("../controllers/productController");
const validateProduct = require("../middlewares/validateProduct");

router.get("/", controller.list);
router.get("/:id", controller.find);
router.post("/", validateProduct, controller.create);
router.put("/:id", validateProduct, controller.update);
router.delete("/:id", controller.remove);

module.exports = router;