const createHttpError = require("http-errors");
const createOrder = require("../../../application/createOrder");
const getOrderById = require("../../../application/getOrderById");
const updateOrderStatus = require("../../../application/updateOrderStatus");

function toHttpError(error) {
  if (error.status || error.statusCode) return error;
  return createHttpError(400, error.message);
}

function buildOrderController({ repository, messageBus, logger }) {
  return {
    async create(req, res, next) {
      try {
        const order = await createOrder({ repository, messageBus }, req.body);
        res.status(201).json(order);
      } catch (error) {
        const httpError = toHttpError(error);
        logger?.error({ err: httpError, body: req.body }, "Failed to create order");
        next(httpError);
      }
    },

    async getById(req, res, next) {
      try {
        const order = await getOrderById({ repository }, req.params.id);
        if (!order) {
          return res.status(404).json({ message: "Order not found" });
        }
        res.json(order);
      } catch (error) {
        const httpError = toHttpError(error);
        logger?.error({ err: httpError, params: req.params }, "Failed to fetch order");
        next(httpError);
      }
    },

    async updateStatus(req, res, next) {
      try {
        const order = await updateOrderStatus(
          { repository, messageBus },
          req.params.id,
          req.body.status
        );
        res.json(order);
      } catch (error) {
        const httpError = toHttpError(error);
        logger?.error({ err: httpError, params: req.params, body: req.body }, "Failed to update status");
        next(httpError);
      }
    },
  };
}

module.exports = buildOrderController;
