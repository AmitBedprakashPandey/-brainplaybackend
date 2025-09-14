import express from "express";
import * as controller from "../controllers/schoolController.js";
import { verifyToken } from "../controllers/MildelwarController/authMiddleware.js";

const router = express.Router();

router.post("/save", controller.createSchool);

router.post("/", verifyToken, controller.createSchool);
router.get("/", verifyToken, controller.getSchools);
router.get("/:id", verifyToken, controller.getSchool);
router.put("/:id", verifyToken, controller.updateSchool);
router.delete("/:id", verifyToken, controller.deleteSchool);
router.get("/status/:status", verifyToken, controller.getSchoolsByStatus);
router.get("/status/active", verifyToken, controller.getActiveSchools);

export default router;
