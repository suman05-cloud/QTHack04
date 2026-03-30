require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  JWT_SECRET: process.env.JWT_SECRET || 'your_jwt_secret_here',
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  DB: {
    HOST: process.env.DB_HOST || 'localhost',
    PORT: process.env.DB_PORT || 5432,
    NAME: process.env.DB_NAME || 'aiml_platform',
    USER: process.env.DB_USER || 'postgres',
    PASS: process.env.DB_PASS || 'postgres',
  },
  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',
  MINIO: {
    ENDPOINT: process.env.MINIO_ENDPOINT || 'localhost',
    PORT: parseInt(process.env.MINIO_PORT) || 9000,
    ACCESS_KEY: process.env.MINIO_ACCESS_KEY || 'minioadmin',
    SECRET_KEY: process.env.MINIO_SECRET_KEY || 'minioadmin',
    BUCKET: process.env.MINIO_BUCKET || 'aiml-artifacts',
  },
  ML_WORKER_URL: process.env.ML_WORKER_URL || 'http://localhost:8000',
};
