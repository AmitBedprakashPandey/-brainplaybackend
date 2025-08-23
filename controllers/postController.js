const Post = require("../Model/Post");

// CREATE Post
exports.createPost = async (req, res) => {
  try {    
    const post = new Post(req.body); 
   await  Post.create(post)
    res.status(201).json(post);
  } catch (err) {
    
    res.status(400).json({ error: err.message });
  }
};

// READ - Get all posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPostsByStatus = async (req, res) => {
  try {
    const posts = await Post.find({status : "active"});
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ - Get single post
exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE Post
exports.updatePost = async (req, res) => {
  try {
    
    const updated = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Post not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE Post
exports.deletePost = async (req, res) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Post not found" });
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get posts by category
exports.getPostsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const posts = await Post.find({ category });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get featured posts
exports.getFeaturedPosts = async (req, res) => {
  try {
    const posts = await Post.find({ featured: true });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get active posts
exports.getActivePosts = async (req, res) => {
  try {
    const posts = await Post.find({ status: "active" });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Increment view count
exports.incrementViewCount = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};