const jwt = require("jsonwebtoken");
const User = require("../models/User");

async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: "Authentication required" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    if (!req.user) return res.status(401).json({ message: "User no longer exists" });
    next();
  } catch (error) {
    res.status(401).json({ message: "Authentication required" });
  }
}

function moderatorOnly(req, res, next) {
  if (req.user.role !== "moderator") return res.status(403).json({ message: "Moderator access required" });
  next();
}

async function optional(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) return next();
  try {
    const decoded = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
  } catch (error) {}
  next();
}

module.exports = { protect, moderatorOnly, optional };
