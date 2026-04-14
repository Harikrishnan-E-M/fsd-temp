const parseNumber = (value) => {
  const num = Number(value);
  return Number.isFinite(num) ? num : NaN;
};

const normalizeBody = (body) => ({
  sku: typeof body.sku === "string" ? body.sku.trim() : "",
  name: typeof body.name === "string" ? body.name.trim() : "",
  category: typeof body.category === "string" ? body.category.trim() : "",
  quantity: parseNumber(body.quantity),
  price: parseNumber(body.price),
});

const validateCreateInventory = (req, res, next) => {
  const normalized = normalizeBody(req.body);
  const errors = [];

  if (!normalized.sku) errors.push("sku is required");
  if (!normalized.name) errors.push("name is required");
  if (!normalized.category) errors.push("category is required");
  if (!Number.isInteger(normalized.quantity) || normalized.quantity < 0) {
    errors.push("quantity must be an integer greater than or equal to 0");
  }
  if (Number.isNaN(normalized.price) || normalized.price < 0) {
    errors.push("price must be a number greater than or equal to 0");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: "Validation failed",
      errors,
    });
  }

  req.inventoryBody = normalized;
  return next();
};

const validateUpdateInventory = (req, res, next) => {
  const normalized = normalizeBody(req.body);
  const hasAnyField = ["sku", "name", "category", "quantity", "price"].some(
    (field) => req.body[field] !== undefined
  );

  if (!hasAnyField) {
    return res.status(400).json({
      message: "Validation failed",
      errors: ["At least one field must be provided for update"],
    });
  }

  const errors = [];
  const updates = {};

  if (req.body.sku !== undefined) {
    if (!normalized.sku) errors.push("sku cannot be empty");
    else updates.sku = normalized.sku;
  }

  if (req.body.name !== undefined) {
    if (!normalized.name) errors.push("name cannot be empty");
    else updates.name = normalized.name;
  }

  if (req.body.category !== undefined) {
    if (!normalized.category) errors.push("category cannot be empty");
    else updates.category = normalized.category;
  }

  if (req.body.quantity !== undefined) {
    if (!Number.isInteger(normalized.quantity) || normalized.quantity < 0) {
      errors.push("quantity must be an integer greater than or equal to 0");
    } else {
      updates.quantity = normalized.quantity;
    }
  }

  if (req.body.price !== undefined) {
    if (Number.isNaN(normalized.price) || normalized.price < 0) {
      errors.push("price must be a number greater than or equal to 0");
    } else {
      updates.price = normalized.price;
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: "Validation failed",
      errors,
    });
  }

  req.inventoryUpdates = updates;
  return next();
};

module.exports = {
  validateCreateInventory,
  validateUpdateInventory,
};
