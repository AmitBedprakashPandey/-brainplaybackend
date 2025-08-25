const express = require("express");
const controller = require("../controllers/participantController");
const router = express.Router();
const apiVerify = require("../controllers/MildelwarController/apiKeyMiddleware");
const authVerify = require("../controllers/MildelwarController/authMiddleware").verifyToken;

router.post("/save", apiVerify, controller.registerParticipant);

router.post("/", authVerify, controller.registerParticipant);
router.get("/", authVerify, controller.getParticipants);
router.put("/:id", authVerify, controller.updateParticipant);
router.delete("/:id", authVerify, controller.deleteParticipant);
router.patch("/status/:id", authVerify, controller.upateStatusParticipant);

module.exports = router;
