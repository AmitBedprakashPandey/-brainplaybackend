const express = require('express');
const controller = require('../controllers/postController');
const router = express.Router();
const apiKey = require("../controllers/MildelwarController/apiKeyMiddleware")



router.post('/', controller.createPost);
router.get('/', controller.getPosts);
router.get('/get', apiKey, controller.getPostsByStatus);
router.get('/:id', controller.getPost);
router.put('/:id', controller.updatePost);
router.delete('/:id', controller.deletePost);
router.get('/category/:category', controller.getPostsByCategory);
router.get('/featured', controller.getFeaturedPosts);
router.get('/status/active', controller.getActivePosts);
router.patch('/:id/views', controller.incrementViewCount);

module.exports = router;