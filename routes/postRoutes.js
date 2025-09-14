import express from "express";
import * as controller from "../controllers/postController.js";
import { verifyToken } from "../controllers/MildelwarController/authMiddleware.js";

const router = express.Router();

router.get("/get",controller.getPosts);

router.post("/", verifyToken, controller.createPost);
router.get("/", verifyToken, controller.getPosts);
router.get("/:id", verifyToken, controller.getPost);
router.put("/:id", verifyToken, controller.updatePost);
router.delete("/:id", verifyToken, controller.deletePost);
router.get("/category/:category", verifyToken, controller.getPostsByCategory);
router.get("/featured", verifyToken, controller.getFeaturedPosts);
router.get("/status/active", verifyToken, controller.getActivePosts);
router.patch("/:id/views", verifyToken, controller.incrementViewCount);

export default router;
