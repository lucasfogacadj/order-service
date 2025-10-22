const { Order } = require("../src/domain/Order");

describe("Order entity", () => {
  const validPayload = {
    customerId: "cust-1",
    items: [
      { sku: "sku-1", quantity: 1, price: 9.9 },
      { sku: "sku-2", quantity: 2, price: 4.5 },
    ],
  };

  it("creates with default status", () => {
    const order = new Order(validPayload);
    expect(order.status).toBe("created");
    expect(order.items).toHaveLength(2);
  });

  it("throws when invalid status", () => {
    expect(
      () =>
        new Order({
          ...validPayload,
          status: "unknown",
        })
    ).toThrow("Invalid status");
  });

  it("updates status when valid", () => {
    const order = new Order(validPayload);
    order.updateStatus("shipped");
    expect(order.status).toBe("shipped");
  });

  it("rejects empty items", () => {
    expect(() => new Order({ customerId: "1", items: [] })).toThrow(
      "items must be a non-empty array"
    );
  });
});
