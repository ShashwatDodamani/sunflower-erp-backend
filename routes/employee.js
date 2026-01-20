const express = require("express");
const Employee = require("../models/Employee");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ADD EMPLOYEE
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const employee = new Employee(req.body);
    await employee.save();
    res.json("Employee added successfully ✅");
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// GET ALL EMPLOYEES
router.get("/", authMiddleware, async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// UPDATE EMPLOYEE
router.put("/update/:id", authMiddleware, async (req, res) => {
  try {
    await Employee.findByIdAndUpdate(req.params.id, req.body);
    res.json("Employee updated successfully ✅");
  } catch (error) {
    res.status(500).json(error.message);
  }
});

// DELETE EMPLOYEE
router.delete("/delete/:id", authMiddleware, async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json("Employee deleted successfully ✅");
  } catch (error) {
    res.status(500).json(error.message);
  }
});

module.exports = router;
