const db = require('../config/db');

const searchPostsByTag = async (tag) => {
  const query = 'SELECT * FROM posts WHERE tags @> $1';
  const values = [`{${tag}}`];
  const result = await db.query(query, values);
  return result.rows;
};


module.exports = {
  searchPostsByTag
};
