const getOrderById = require("../src/application/getOrderById");

describe("getOrderById use case", () => {
  it("returns order from repository", async () => {
    const order = { id: "1" };
    const repository = {
      findById: jest.fn().mockResolvedValue(order),
    };

    await expect(getOrderById({ repository }, "1")).resolves.toBe(order);
  });
});
