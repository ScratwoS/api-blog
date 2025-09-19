const PostLogService = require('../services/postLogService');

exports.createPost = async (req, res) => {
  const { title, content, tags } = req.body;

  try {
    const postData = { title, content, tags };
    const post = await PostLogService.createPostWithLog(postData); 
    res.status(201).json(post); 
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creating post' });
  }
};