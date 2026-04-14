require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { PORT } = require("./config");
const inventoryRoutes = require("./routes/inventoryRoutes");
const requestLogger = require("./middleware/requestLogger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get("/api/health", (req, res) => {
  res.json({
    message: "Inventory API is running",
  });
});

app.use("/api/inventory", inventoryRoutes);
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Inventory API server is listening on port ${PORT}`);
});
