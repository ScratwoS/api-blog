const pool = require('../config/db');

const createGinIndex = `
  CREATE INDEX IF NOT EXISTS idx_tags ON posts USING GIN (tags);
`;

const createSchema = async () => {
  try {
    await pool.query(createGinIndex);  
    console.log('GIN index for tags created successfully');
  } catch (err) {
    console.error('Error creating index:', err);
  }
};

module.exports = {
  createSchema
};
