const mongoose = require("mongoose");
const { VALID_STATUSES } = require("../../domain/Order");

const itemSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customerId: { type: String, required: true },
    items: { type: [itemSchema], required: true },
    status: { type: String, enum: VALID_STATUSES, default: "created" },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

orderSchema.set("toJSON", {
  transform: (_, doc) => {
    const { _id, ...rest } = doc;
    return { id: _id.toString(), ...rest };
  },
});

const OrderModel = mongoose.model("Order", orderSchema);

module.exports = OrderModel;
