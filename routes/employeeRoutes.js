const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// GET all employees
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ADD employee
router.post("/", async (req, res) => {
  const { name, role, phone } = req.body;

  // Validation
  if (!name || !role || !phone) {
    return res.status(400).json({ message: "Invalid data" });
  }

  try {
    const newEmployee = new Employee({ name, role, phone });
    await newEmployee.save();
    res.status(201).json(newEmployee);
  } catch (err) {
    res.status(500).json({ message: "Failed to add employee" });
  }
});

module.exports = router;
