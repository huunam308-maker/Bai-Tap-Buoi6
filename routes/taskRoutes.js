const router = require("express").Router();
const controller = require("../controllers/taskController");

const {
    validateCreate,
    validateUpdate
} = require("../middlewares/validateTask");

router.get("/", controller.list);
router.get("/:id", controller.find);
router.post("/", validateCreate, controller.create);
router.patch("/:id", validateUpdate, controller.update);
router.delete("/:id", controller.remove);

module.exports = router;