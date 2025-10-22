const createHttpError = require("http-errors");

async function updateOrderStatus({ repository, messageBus }, id, status) {
  const order = await repository.findById(id);
  if (!order) {
    throw createHttpError(404, "Order not found");
  }
  order.updateStatus(status);
  const updated = await repository.updateStatus(id, order.status);
  await messageBus.publish("order.status.updated", {
    orderId: updated.id,
    status: updated.status,
  });
  return updated;
}

module.exports = updateOrderStatus;
