const db = require('../config/db.js');

const createPostSchema = `
  CREATE TABLE IF NOT EXISTS posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    tags TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`;

const createActivityLogSchema = `
  CREATE TABLE IF NOT EXISTS activity_logs (
    id SERIAL PRIMARY KEY,
    action VARCHAR NOT NULL,
    post_id INTEGER REFERENCES posts(id),
    logged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`;

const createSchema = async () => {
  try {
    await db.query(createPostSchema);
    await db.query(createActivityLogSchema);
    console.log('Schema created successfully');
  } catch (err) {
    console.error('Error creating schema:', err);
  }
};

module.exports = {
  createSchema
};
