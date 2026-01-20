const express = require("express");
const router = express.Router();

const Employee = require("../models/Employee");
const Attendance = require("../models/Attendance");
const Sales = require("../models/Sales");
const Purchase = require("../models/Purchase");

const authMiddleware = require("../middleware/authMiddleware");

router.get("/stats", authMiddleware, async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayAttendance = await Attendance.countDocuments({
      date: { $gte: today }
    });

    const totalSalesAgg = await Sales.aggregate([
      { $group: { _id: null, total: { $sum: "$total" } } }
    ]);

    const totalPurchaseAgg = await Purchase.aggregate([
      { $group: { _id: null, total: { $sum: "$total" } } }
    ]);

    const totalSales = totalSalesAgg[0]?.total || 0;
    const totalPurchases = totalPurchaseAgg[0]?.total || 0;

    res.json({
      totalEmployees,
      todayAttendance,
      totalSales,
      totalPurchases,
      profit: totalSales - totalPurchases
    });
  } catch (err) {
    res.status(500).json({ message: "Dashboard stats error" });
  }
});

module.exports = router;
