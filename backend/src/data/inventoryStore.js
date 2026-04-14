const { randomUUID } = require("crypto");

const inventory = [];

const listItems = () => inventory;

const findById = (id) => inventory.find((item) => item.id === id);

const findBySku = (sku) =>
  inventory.find((item) => item.sku.toLowerCase() === sku.toLowerCase());

const createItem = ({ sku, name, quantity, price, category }) => {
  const now = new Date().toISOString();
  const item = {
    id: randomUUID(),
    sku,
    name,
    quantity,
    price,
    category,
    createdAt: now,
    updatedAt: now,
  };

  inventory.push(item);
  return item;
};

const updateItem = (id, changes) => {
  const item = findById(id);
  if (!item) {
    return null;
  }

  Object.assign(item, changes, { updatedAt: new Date().toISOString() });
  return item;
};

const deleteItem = (id) => {
  const index = inventory.findIndex((item) => item.id === id);
  if (index === -1) {
    return null;
  }

  const [deleted] = inventory.splice(index, 1);
  return deleted;
};

module.exports = {
  listItems,
  findById,
  findBySku,
  createItem,
  updateItem,
  deleteItem,
};
