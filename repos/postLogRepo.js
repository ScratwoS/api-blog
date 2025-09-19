const db = require('../config/db');

const createPostWithLog = async (postData) => {
  try {
    await db.query('BEGIN');

    const insertPostQuery =
      'INSERT INTO posts (title, content, tags) VALUES ($1, $2, $3) RETURNING *';
    const resPost = await db.query(insertPostQuery, [
      postData.title,
      postData.content,
      postData.tags,
    ]);
    const postId = resPost.rows[0].id;

    const insertLogQuery =
      'INSERT INTO activity_logs (action, post_id) VALUES ($1, $2)';
    await db.query(insertLogQuery, ['new_post', postId]);

    await db.query('COMMIT');
    return resPost.rows[0];
  } catch (err) {
    await db.query('ROLLBACK');
    throw err;
  }
};
module.exports = {
  createPostWithLog,
};