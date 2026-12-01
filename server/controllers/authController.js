const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../middleware/asyncHandler");

function signToken(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

// Register creates a student account. Anyone may call it and receives the new user plus a token.
exports.register = asyncHandler(async (req, res) => {
  const { name, email, phone, university, faculty, password, studentId, bio } = req.body;
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) return res.status(409).json({ message: "Email is already registered" });
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, phone, university, faculty, password: hashed, studentId, bio });
  res.status(201).json({ token: signToken(user), user: { ...user.toObject(), password: undefined } });
});

// Login verifies email and password. Anyone may call it and receives a generic error on failure.
exports.login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email.toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(req.body.password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  res.json({ token: signToken(user), user: { ...user.toObject(), password: undefined } });
});

// Me returns the logged-in user's profile. Only authenticated users may call it.
exports.me = asyncHandler(async (req, res) => res.json(req.user));
