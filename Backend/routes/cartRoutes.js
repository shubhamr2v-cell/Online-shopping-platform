const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  getCart,
  addToCart,
  removeFromCart,
} = require("../controllers/cartController");

// (Protected routes later with middleware)

// Get cart
router.get("/", getCart);

// Add to cart
router.post("/", addToCart);

// Remove item
router.delete("/:productId", removeFromCart);

module.exports = router;