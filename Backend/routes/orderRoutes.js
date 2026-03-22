const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getOrders,
} = require("../controllers/orderControllers");

// Create order
router.post("/", createOrder);

// Get logged-in user orders
router.get("/my", getMyOrders);

// Get all orders (admin)
router.get("/", getOrders);

module.exports = router;