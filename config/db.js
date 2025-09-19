const { Client } = require('pg');

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});


client.connect()
  .then(client => {
    console.log("✅ Connected to Neon PostgreSQL");
  })
  .catch(err => {
    console.error("❌ Database connection error", err.message);
  });

module.exports = client;

