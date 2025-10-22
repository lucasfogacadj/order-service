const { Order } = require("../domain/Order");

async function createOrder({ repository, messageBus }, orderData) {
  const order = new Order(orderData);
  const savedOrder = await repository.create(order);
  await messageBus.publish("order.created", {
    orderId: savedOrder.id,
    customerId: savedOrder.customerId,
    status: savedOrder.status,
  });
  return savedOrder;
}

module.exports = createOrder;
