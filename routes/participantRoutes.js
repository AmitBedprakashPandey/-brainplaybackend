import express from "express";
import * as controller from "../controllers/participantController.js";
import apiVerify from "../controllers/MildelwarController/apiKeyMiddleware.js";
import { verifyToken as authVerify } from "../controllers/MildelwarController/authMiddleware.js";

const router = express.Router();

router.post("/save", controller.registerParticipant);

router.post("/", authVerify, controller.registerParticipant);
router.get("/", authVerify, controller.getParticipants);
router.get("/:id",controller.getParticipant)
router.put("/:id", authVerify, controller.updateParticipant);
router.delete("/:id", authVerify, controller.deleteParticipant);
router.patch("/status/:id", authVerify, controller.upateStatusParticipant);

export default router;
