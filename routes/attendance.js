const express = require("express");
const router = express.Router();

const Attendance = require("../models/Attendance");
const Employee = require("../models/Employee");
const authMiddleware = require("../middleware/authMiddleware");

/* =========================
   CHECK-IN
========================= */
router.post("/checkin", authMiddleware, async (req, res) => {
  try {
    const { employeeId } = req.body;

    if (!employeeId) {
      return res.status(400).json({ message: "Employee ID required" });
    }

    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const attendance = new Attendance({
      employee: employee._id,
      status: "Present",
      checkInTime: new Date(),
    });

    await attendance.save();
    res.status(201).json(attendance);
  } catch (err) {
    console.error("CHECK-IN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   CHECK-OUT
========================= */
router.post("/checkout/:id", authMiddleware, async (req, res) => {
  try {
    const record = await Attendance.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    record.checkOutTime = new Date();
    await record.save();

    res.json(record);
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   GET ATTENDANCE
========================= */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const attendance = await Attendance.find()
      .populate("employee", "name")
      .sort({ checkInTime: -1 });

    res.json(attendance);
  } catch (err) {
    console.error("Fetch attendance error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
