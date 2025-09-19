const PostModel = require('../models/posts.js');

exports.createSchema = async (req, res) => {
  try {
    await PostModel.createSchema();
    res.status(201).json({ message: 'Schema created successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error creating schema' });
  }
};
