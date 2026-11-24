const express = require("express");
const User = require("../models/User");
const { AppError } = require("../middlewares/errorHandler");
const { verifyToken } = require("../middlewares/verifyToken");

const router = express.Router();

// GET /api/users/search?email=someone@example.com
// Search for a user by email — used to add project members
router.get("/search", verifyToken, async (req, res, next) => {
  try {
    const { email } = req.query;

    if (!email || email.trim().length < 3) {
      return res.status(400).json({
        success: false,
        message: "Enter at least 3 characters to search",
      });
    }

    // Case-insensitive partial match on email
    const users = await User.find({
      email: { $regex: email.trim(), $options: "i" },
      _id: { $ne: req.user.id }, // exclude the searching user
    })
      .select("name email _id")  // never return password
      .limit(5);                 // max 5 results

    res.status(200).json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
});

module.exports = router;