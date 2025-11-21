const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async function (req, res, next) {
  try {
    // Get token from header
    let token = req.header("Authorization") || req.header("authorization");
    if (!token) {
      return res.status(401).json({ msg: "No token provided" });
    }

    // If token has "Bearer token", extract actual token
    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Set user id in req object
    req.user = { id: decoded.id };

    // Optional: load user data if needed
    req.userData = await User.findById(decoded.id).select("-password");

    next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    res.status(401).json({ msg: "Invalid or expired token" });
  }
};
