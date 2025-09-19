const PostService = require('../services/postService');

exports.searchPostsByTag = async (req, res) => {
  const { tag } = req.query;
  try {
    const posts = await PostService.searchPostsByTag(tag);
    res.status(200).json(posts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching posts' });
  }
};
