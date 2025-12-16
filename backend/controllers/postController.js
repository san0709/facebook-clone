const Post = require("../models/Post");

// CREATE POST
const createPost = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({ message: "Post text required" });
        }

        const post = await Post.create({
            user: req.user._id,
            text,
        });

        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createPost };
