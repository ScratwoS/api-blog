require('dotenv').config();
const { initRedis } = require('./config/redis');

(async () => {
  const redis = await initRedis();

  await redis.set('foo', 'bar', { EX: 30 });
  const val = await redis.get('foo');
  console.log('Got from Redis:', val);

  await redis.quit();
})();
