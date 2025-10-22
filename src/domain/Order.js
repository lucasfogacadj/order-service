const VALID_STATUSES = ["created", "processing", "shipped", "delivered"];

class Order {
  constructor({ id, customerId, items, status = "created", createdAt = new Date() }) {
    if (!customerId) {
      throw new Error("customerId is required");
    }
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("items must be a non-empty array");
    }
    if (!VALID_STATUSES.includes(status)) {
      throw new Error("Invalid status");
    }

    this.id = id;
    this.customerId = customerId;
    this.items = items;
    this.status = status;
    this.createdAt = createdAt;
  }

  updateStatus(newStatus) {
    if (!VALID_STATUSES.includes(newStatus)) {
      throw new Error("Invalid status");
    }
    this.status = newStatus;
  }
}

module.exports = {
  Order,
  VALID_STATUSES,
};
