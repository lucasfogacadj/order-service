const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("../../config/swagger");
const buildOrderController = require("./controllers/orderController");
const buildOrderRoutes = require("./routes/orderRoutes");
const { notFoundHandler, errorHandler } = require("./middlewares/errorHandler");

function buildApp({ repository, messageBus, logger }) {
  const app = express();
  app.use(express.json());

  const controller = buildOrderController({ repository, messageBus, logger });
  const orderRoutes = buildOrderRoutes({ controller });

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.get("/health", (_req, res) => res.json({ status: "ok" }));
  app.use("/orders", orderRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = buildApp;
