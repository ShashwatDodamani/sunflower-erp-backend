const express = require("express");
const router = express.Router();
const Sales = require("../models/Sales");
const Purchase = require("../models/Purchase");
const authMiddleware = require("../middleware/authMiddleware");
const { Parser } = require("json2csv");

/* =========================
   SALES CSV EXPORT
========================= */
router.get("/sales/csv", authMiddleware, async (req, res) => {
  try {
    const sales = await Sales.find().lean();

    const fields = [
      { label: "Customer", value: "customerName" },
      { label: "Product", value: "productName" },
      { label: "Quantity", value: "quantity" },
      { label: "Price Per Unit", value: "pricePerUnit" },
      { label: "Total Amount", value: "totalAmount" },
      {
        label: "Date",
        value: (row) =>
          new Date(row.saleDate).toLocaleDateString(),
      },
    ];

    const parser = new Parser({ fields });
    const csv = parser.parse(sales);

    res.header("Content-Type", "text/csv");
    res.attachment("sales_report.csv");
    return res.send(csv);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Sales CSV export failed" });
  }
});

/* =========================
   PURCHASE CSV EXPORT
========================= */
router.get("/purchases/csv", authMiddleware, async (req, res) => {
  try {
    const purchases = await Purchase.find().lean();

    const fields = [
      { label: "Supplier", value: "supplierName" },
      { label: "Item", value: "itemName" },
      { label: "Quantity", value: "quantity" },
      { label: "Price Per Unit", value: "pricePerUnit" },
      { label: "Total Amount", value: "totalAmount" },
      {
        label: "Date",
        value: (row) =>
          new Date(row.purchaseDate).toLocaleDateString(),
      },
    ];

    const parser = new Parser({ fields });
    const csv = parser.parse(purchases);

    res.header("Content-Type", "text/csv");
    res.attachment("purchases_report.csv");
    return res.send(csv);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Purchases CSV export failed" });
  }
});

module.exports = router;
