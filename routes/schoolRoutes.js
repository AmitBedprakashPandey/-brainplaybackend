import express from "express";
import * as controller from "../controllers/schoolController.js";
import apiKeyMiddleware from "../controllers/MildelwarController/apiKeyMiddleware.js";

const router = express.Router();

router.post("/save", apiKeyMiddleware, controller.createSchool);

router.post("/", controller.createSchool);
router.get("/", controller.getSchools);
router.get("/:id", controller.getSchool);
router.put("/:id", controller.updateSchool);
router.delete("/:id", controller.deleteSchool);
router.get("/status/:status", controller.getSchoolsByStatus);
router.get("/status/active", controller.getActiveSchools);

export default router;
