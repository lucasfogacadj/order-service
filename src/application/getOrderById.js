async function getOrderById({ repository }, id) {
  return repository.findById(id);
}

module.exports = getOrderById;
