const express = require("express");
const {
  listItems,
  findById,
  findBySku,
  createItem,
  updateItem,
  deleteItem,
} = require("../data/inventoryStore");
const {
  validateCreateInventory,
  validateUpdateInventory,
} = require("../middleware/validateInventory");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    data: listItems(),
  });
});

router.get("/:id", (req, res) => {
  const item = findById(req.params.id);

  if (!item) {
    return res.status(404).json({
      message: "Inventory item not found",
    });
  }

  return res.json({ data: item });
});

router.post("/", validateCreateInventory, (req, res) => {
  const existing = findBySku(req.inventoryBody.sku);

  if (existing) {
    return res.status(409).json({
      message: "Inventory item with this sku already exists",
    });
  }

  const item = createItem(req.inventoryBody);
  return res.status(201).json({ data: item });
});

router.put("/:id", validateUpdateInventory, (req, res) => {
  const current = findById(req.params.id);

  if (!current) {
    return res.status(404).json({
      message: "Inventory item not found",
    });
  }

  if (req.inventoryUpdates.sku) {
    const duplicate = findBySku(req.inventoryUpdates.sku);
    if (duplicate && duplicate.id !== req.params.id) {
      return res.status(409).json({
        message: "Inventory item with this sku already exists",
      });
    }
  }

  const updated = updateItem(req.params.id, req.inventoryUpdates);
  return res.json({ data: updated });
});

router.delete("/:id", (req, res) => {
  const removed = deleteItem(req.params.id);

  if (!removed) {
    return res.status(404).json({
      message: "Inventory item not found",
    });
  }

  return res.json({
    message: "Inventory item deleted",
    data: removed,
  });
});

module.exports = router;
