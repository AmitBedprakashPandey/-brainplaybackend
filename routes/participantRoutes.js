import express from "express";
import * as controller from "../controllers/participantController.js";
import apiVerify from "../controllers/MildelwarController/apiKeyMiddleware.js";
import { verifyToken} from "../controllers/MildelwarController/authMiddleware.js";

const router = express.Router();

router.post("/save", controller.registerParticipant);

router.post("/",verifyToken,  controller.registerParticipant);
router.get("/",verifyToken,  controller.getParticipants);
router.get("/:id",verifyToken,controller.getParticipant)
router.put("/:id",verifyToken,  controller.updateParticipant);
router.delete("/:id",verifyToken,  controller.deleteParticipant);
router.patch("/status/:id",verifyToken,  controller.upateStatusParticipant);

export default router;
