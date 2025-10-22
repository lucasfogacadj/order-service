const express = require("express");

function buildOrderRoutes({ controller }) {
  const router = express.Router();

  router.post("/", controller.create);
  router.get("/:id", controller.getById);
  router.patch("/:id/status", controller.updateStatus);

  return router;
}

module.exports = buildOrderRoutes;