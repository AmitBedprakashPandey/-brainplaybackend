import express from "express";
import * as mailController from "../controllers/mailController.js";

const router = express.Router();



router.get("/", mailController.fetchAllRecepit);
router.post("/sendfees",  mailController.sendFeesRecepit);
router.get("/verify",  mailController.transporterVerify)

export default router;
