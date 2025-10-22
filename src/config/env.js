const dotenv = require("dotenv");

dotenv.config();

const config = {
  env: process.env.NODE_ENV || "development",
  app: {
    port: Number(process.env.PORT) || 3000,
  },
  mongo: {
    url: process.env.MONGO_URL || "mongodb://mongo:27017/orders",
  },
  rabbitmq: {
    url: process.env.RABBITMQ_URL || "amqp://rabbitmq:5672",
  },
  logging: {
    level: process.env.LOG_LEVEL || "info",
  },
};

module.exports = config;
