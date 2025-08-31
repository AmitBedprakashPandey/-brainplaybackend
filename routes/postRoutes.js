import express from "express";
import * as controller from "../controllers/postController.js";
import apiKey from "../controllers/MildelwarController/apiKeyMiddleware.js";

const router = express.Router();

router.get("/get", apiKey, controller.getPosts);

router.post("/", controller.createPost);
router.get("/", controller.getPosts);
router.get("/:id", controller.getPost);
router.put("/:id", controller.updatePost);
router.delete("/:id", controller.deletePost);
router.get("/category/:category", controller.getPostsByCategory);
router.get("/featured", controller.getFeaturedPosts);
router.get("/status/active", controller.getActivePosts);
router.patch("/:id/views", controller.incrementViewCount);

export default router;
