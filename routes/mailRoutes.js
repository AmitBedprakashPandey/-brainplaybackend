import express from "express";
import * as mailController from "../controllers/mailController.js";
import { verifyToken } from "../controllers/MildelwarController/authMiddleware.js";

const router = express.Router();



router.get("/",verifyToken, mailController.fetchAllRecepit);
router.post("/sendfees",verifyToken,  mailController.sendFeesRecepit);
router.get("/verify",verifyToken,  mailController.transporterVerify)

export default router;
