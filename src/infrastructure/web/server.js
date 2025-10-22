const http = require("http");
const pino = require("pino");
const config = require("../../config/env");
const { connectMongo } = require("../../config/db");
const repository = require("../database/orderRepository");
const RabbitMqPublisher = require("../messaging/rabbitmqPublisher");
const buildApp = require("./app");

async function createServer() {
  const logger = pino({ level: config.logging.level });
  await connectMongo(logger);
  const messageBus = new RabbitMqPublisher({ logger });

  const app = buildApp({ repository, messageBus, logger });
  const server = http.createServer(app);

  server.on("close", async () => {
    await messageBus.close().catch((error) => logger.error({ err: error }, "Close error"));
  });

  return { server, app, logger, messageBus };
}

async function start() {
  const { server, logger } = await createServer();
  return new Promise((resolve) => {
    server.listen(config.app.port, () => {
      logger.info({ port: config.app.port }, "HTTP server listening");
      resolve(server);
    });
  });
}

module.exports = {
  createServer,
  start,
};
