const createHttpError = require("http-errors");
const updateOrderStatus = require("../src/application/updateOrderStatus");
const { Order } = require("../src/domain/Order");

describe("updateOrderStatus use case", () => {
  const baseOrder = new Order({
    id: "1",
    customerId: "cust",
    items: [{ sku: "sku", quantity: 1, price: 10 }],
  });

  it("throws when order not found", async () => {
    const repository = {
      findById: jest.fn().mockResolvedValue(null),
      updateStatus: jest.fn(),
    };
    const messageBus = { publish: jest.fn() };

    await expect(
      updateOrderStatus({ repository, messageBus }, "missing", "delivered")
    ).rejects.toEqual(createHttpError(404, "Order not found"));
  });

  it("updates status and publishes event", async () => {
    const updatedOrder = new Order({ ...baseOrder, status: "shipped" });

    const repository = {
      findById: jest.fn().mockResolvedValue(baseOrder),
      updateStatus: jest.fn().mockResolvedValue(updatedOrder),
    };
    const messageBus = { publish: jest.fn().mockResolvedValue() };

    const result = await updateOrderStatus(
      { repository, messageBus },
      baseOrder.id,
      "shipped"
    );

    expect(repository.updateStatus).toHaveBeenCalledWith(baseOrder.id, "shipped");
    expect(messageBus.publish).toHaveBeenCalledWith("order.status.updated", {
      orderId: updatedOrder.id,
      status: "shipped",
    });
    expect(result).toBe(updatedOrder);
  });
});
