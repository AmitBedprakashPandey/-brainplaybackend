import express from "express";
import {createEnquiry,deleteEnquiry,fetchEnquiry,updateEnquiry} from "../controllers/EnquiryController.js";
import apiKeyAuth from "../controllers/MildelwarController/apiKeyMiddleware.js";
import{ verifyToken} from "../controllers/MildelwarController/authMiddleware.js";
const router = express.Router();

router.post("/save",createEnquiry);

router.post("/",verifyToken, createEnquiry);
router.get("/",verifyToken, fetchEnquiry);
router.put("/:id",verifyToken, updateEnquiry);
router.delete("/:id",verifyToken, deleteEnquiry);

export default router;
