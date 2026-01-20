const express = require("express");
const router = express.Router();
const Sales = require("../models/Sales");
const authMiddleware = require("../middleware/authMiddleware");

/* ================= ADD SALE ================= */
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { customerName, productName, quantity, pricePerUnit } = req.body;

    if (!customerName || !productName || !quantity || !pricePerUnit) {
      return res.status(400).json({ message: "All fields required" });
    }

    const sale = new Sales({
      customerName,
      productName,
      quantity,
      pricePerUnit,
      totalAmount: quantity * pricePerUnit,
    });

    await sale.save();
    res.status(201).json(sale);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ================= GET SALES ================= */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const sales = await Sales.find().sort({ saleDate: -1 });
    res.json(sales);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
