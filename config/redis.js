import { createClient } from 'redis';

const client = createClient({
  url: process.env.REDIS_URL,
  socket: {
    tls: true,                 // ✅ Redis Cloud yêu cầu TLS
    rejectUnauthorized: false, // dev/test: bỏ verify cert
  }
});

client.on('connect', () => console.log('✅ Redis Client connecting...'));
client.on('ready', () => console.log('✅ Redis Client ready!'));
client.on('error', (err) => console.error('❌ Redis Client Error', err));

async function initRedis() {
  if (!client.isOpen) {
    await client.connect();
  }
  return client;
}

module.exports = { client, initRedis };
