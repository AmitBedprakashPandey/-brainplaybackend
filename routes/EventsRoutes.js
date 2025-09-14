import express from "express";
import * as controller from "../controllers/EventController.js";
import apiKeyAuth from "../controllers/MildelwarController/apiKeyMiddleware.js";
import{ verifyToken} from "../controllers/MildelwarController/authMiddleware.js";
const router = express.Router();

router.post("/",verifyToken, controller.createEvents);
router.get("/",verifyToken, controller.fetchEvents);
router.put("/:id",verifyToken, controller.updateEvents);
router.delete("/:id",verifyToken, controller.deleteEvents);
router.get("/get", controller.fetchEventsForWeb);

export default router;
