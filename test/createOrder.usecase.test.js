const createOrder = require("../src/application/createOrder");
const { Order } = require("../src/domain/Order");

describe("createOrder use case", () => {
  it("persists order and publishes event", async () => {
    const savedOrder = new Order({
      id: "order-1",
      customerId: "cust-1",
      items: [{ sku: "sku", quantity: 1, price: 10 }],
    });

    const repository = {
      create: jest.fn().mockResolvedValue(savedOrder),
    };
    const messageBus = {
      publish: jest.fn().mockResolvedValue(),
    };

    const payload = {
      customerId: "cust-1",
      items: [{ sku: "sku", quantity: 1, price: 10 }],
    };

    const result = await createOrder({ repository, messageBus }, payload);

    expect(repository.create).toHaveBeenCalled();
    expect(messageBus.publish).toHaveBeenCalledWith("order.created", expect.any(Object));
    expect(result).toBe(savedOrder);
  });
});
