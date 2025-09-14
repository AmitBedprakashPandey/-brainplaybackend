import express from "express";
import * as controller from "../controllers/orderController.js";
import{ verifyToken} from "../controllers/MildelwarController/authMiddleware.js";
const router = express.Router();

// Create order route
router.post("/create",   controller.createOrder);
router.get("/get",verifyToken,controller.getAllOrders);

export default router;
