import express from "express";
import * as controller from "../controllers/EventController.js";
import apiKeyAuth from "../controllers/MildelwarController/apiKeyMiddleware.js";

const router = express.Router();

router.post("/", controller.createEvents);
router.get("/", controller.fetchEvents);
router.put("/:id", controller.updateEvents);
router.delete("/:id", controller.deleteEvents);
router.get("/get", apiKeyAuth, controller.fetchEventsForWeb);

export default router;
