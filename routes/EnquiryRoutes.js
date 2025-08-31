import express from "express";
import {createEnquiry,deleteEnquiry,fetchEnquiry,updateEnquiry} from "../controllers/EnquiryController.js";
import apiKeyAuth from "../controllers/MildelwarController/apiKeyMiddleware.js";

const router = express.Router();

router.post("/save", apiKeyAuth,createEnquiry);

router.post("/", createEnquiry);
router.get("/", fetchEnquiry);
router.put("/:id", updateEnquiry);
router.delete("/:id", deleteEnquiry);

export default router;
