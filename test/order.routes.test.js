const request = require("supertest");
const buildApp = require("../src/infrastructure/web/app");
const { Order } = require("../src/domain/Order");

class InMemoryOrderRepository {
  constructor() {
    this.data = new Map();
    this.sequence = 1;
  }

  async create(order) {
    const id = (this.sequence++).toString();
    const entity = new Order({ ...order, id });
    this.data.set(id, entity);
    return entity;
  }

  async findById(id) {
    return this.data.get(id) || null;
  }

  async updateStatus(id, status) {
    const order = this.data.get(id);
    if (!order) return null;
    order.updateStatus(status);
    return order;
  }
}

describe("Order routes", () => {
  let repository;
  let messageBus;
  let app;

  beforeEach(() => {
    repository = new InMemoryOrderRepository();
    messageBus = { publish: jest.fn().mockResolvedValue() };
    app = buildApp({ repository, messageBus, logger: { error: jest.fn() } });
  });

  it("creates order", async () => {
    const response = await request(app)
      .post("/orders")
      .send({
        customerId: "cust-1",
        items: [{ sku: "sku", quantity: 1, price: 10 }],
      })
      .expect(201);

    expect(response.body.customerId).toBe("cust-1");
    expect(messageBus.publish).toHaveBeenCalledWith(
      "order.created",
      expect.objectContaining({ orderId: expect.any(String) })
    );
  });

  it("returns 400 when payload invalid", async () => {
    const response = await request(app).post("/orders").send({}).expect(400);
    expect(response.body.message).toMatch(/required/);
  });

  it("gets order by id", async () => {
    const created = await repository.create(
      new Order({ customerId: "cust-2", items: [{ sku: "sku", quantity: 1, price: 1 }] })
    );

    const response = await request(app).get(`/orders/${created.id}`).expect(200);
    expect(response.body.id).toBe(created.id);
  });

  it("returns 404 for unknown order", async () => {
    const response = await request(app).get("/orders/999").expect(404);
    expect(response.body.message).toBe("Order not found");
  });

  it("updates order status", async () => {
    const created = await repository.create(
      new Order({ customerId: "cust-3", items: [{ sku: "sku", quantity: 1, price: 1 }] })
    );

    const response = await request(app)
      .patch(`/orders/${created.id}/status`)
      .send({ status: "processing" })
      .expect(200);

    expect(response.body.status).toBe("processing");
    expect(messageBus.publish).toHaveBeenCalledWith("order.status.updated", {
      orderId: created.id,
      status: "processing",
    });
  });
});
