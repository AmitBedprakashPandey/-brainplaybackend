import express from "express";
import * as mailController from "../controllers/mailController.js";

const router = express.Router();

router.post("/:id/cancel", mailController.sendCancelEmail);
router.post("/:id/reject", mailController.sendRejectEmail);
router.post("/:id/postpone", mailController.sendPostponeEmail);
router.get("/test", mailController.testmail);
router.post("/bulk/cancel", mailController.bulkCancelEmail);
router.post("/bulk/postpone", mailController.bulkPostponeEmail);
router.get("/verify", mailController.transporterVerify)

export default router;
