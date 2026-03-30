const Redis = require('bull/node_modules/ioredis');
const config = require('./env');

const redisOptions = {
  maxRetriesPerRequest: null,
  enableReadyCheck: false,
};

// Bull uses ioredis internal
const redisClient = new Redis(config.REDIS_URL, redisOptions);

redisClient.on('connect', () => {
  console.log('Redis connected successfully.');
});

redisClient.on('error', (err) => {
  console.error('Redis connection error:', err);
});

module.exports = redisClient;
