import express from "express";
import * as controller from "../controllers/participantController.js";

const router = express.Router();

router.post("/save", controller.registerParticipant);

router.post("/",  controller.registerParticipant);
router.get("/",  controller.getParticipants);
router.get("/:id",controller.getParticipant)
router.put("/:id",  controller.updateParticipant);
router.delete("/:id",  controller.deleteParticipant);
router.patch("/status/:id",  controller.upateStatusParticipant);

export default router;
