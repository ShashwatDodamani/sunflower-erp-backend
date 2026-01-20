const express = require("express");
const router = express.Router();
const Purchase = require("../models/Purchase");
const authMiddleware = require("../middleware/authMiddleware");

// Add Purchase
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { supplierName, itemName, quantity, pricePerUnit } = req.body;

    const totalAmount = quantity * pricePerUnit;

    const purchase = new Purchase({
      supplierName,
      itemName,
      quantity,
      pricePerUnit,
      totalAmount,
    });

    await purchase.save();
    res.json(purchase);
  } catch (err) {
    res.status(500).json({ message: "Purchase failed" });
  }
});

// Get Purchases
router.get("/", authMiddleware, async (req, res) => {
  const purchases = await Purchase.find().sort({ purchaseDate: -1 });
  res.json(purchases);
});

module.exports = router;
