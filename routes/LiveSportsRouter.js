import express from "express";
import * as controller from "../controllers/LiveSportsController.js";
const router = express.Router();

router.post("/", controller.create);
router.get("/", controller.get);
router.put("/:id", controller.update);
router.delete("/:id", controller.deleteLiveSports);

export default router;