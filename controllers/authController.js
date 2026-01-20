// backend/controllers/authController.js

import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // validation
    if (!username || !password) {
      return res.status(400).json({ message: "Missing credentials" });
    }

    // TEMP ADMIN LOGIN (Phase 1 ERP)
    if (username === "admin" && password === "admin123") {
      const token = jwt.sign(
        { username: "admin", role: "admin" },
        process.env.JWT_SECRET || "secret123",
        { expiresIn: "1d" }
      );

      return res.status(200).json({
        token,
        user: {
          username: "admin",
          role: "admin",
        },
      });
    }

    return res.status(401).json({ message: "Invalid username or password" });

  } catch (error) {
    console.error("Auth Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
