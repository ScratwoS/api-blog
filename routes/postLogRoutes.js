const express = require('express');
const router = express.Router();
const PostLogController = require('../controllers/postLogController');

router.post('/posts', PostLogController.createPost);

module.exports = router;