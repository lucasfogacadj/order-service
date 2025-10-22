const OrderModel = require("./orderModel");
const { Order } = require("../../domain/Order");

function toDomain(document) {
  if (!document) return null;
  
  return new Order({
    id: document.id || document._id.toString(),
    customerId: document.customerId,
    items: document.items.map((item) => ({ ...item })),
    status: document.status,
    createdAt: document.createdAt,
  });
}

async function create(order) {
  const { customerId, items, status, createdAt } = order;
  const created = await OrderModel.create({ customerId, items, status, createdAt });
  return toDomain(created.toJSON());
}

async function findById(id) {
  const document = await OrderModel.findById(id).lean();
  if (!document) return null;
  return toDomain({ id: document._id.toString(), ...document });
}

async function updateStatus(id, status) {
  const updated = await OrderModel.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  ).lean();
  if (!updated) return null;
  return toDomain({ id: updated._id.toString(), ...updated });
}

module.exports = {
  create,
  findById,
  updateStatus,
};
