const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const User = require("../models/User");
const Listing = require("../models/Listing");
const asyncHandler = require("../middleware/asyncHandler");

// UpdateMe edits profile fields for the logged-in account and returns the updated user.
exports.updateMe = asyncHandler(async (req, res) => {
  Object.assign(req.user, req.body);
  await req.user.save();
  res.json(req.user);
});

// ChangePassword checks the current password and replaces it for the logged-in account.
exports.changePassword = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("+password");
  if (!(await bcrypt.compare(req.body.currentPassword, user.password))) {
    return res.status(400).json({ message: "Current password is incorrect" });
  }
  user.password = await bcrypt.hash(req.body.newPassword, 10);
  await user.save();
  res.json({ message: "Password changed" });
});

// GetSeller exposes a public seller profile and available listings. Phone is included only for logged-in callers.
exports.getSeller = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return res.status(400).json({ message: "Invalid ID" });
  const seller = await User.findById(req.params.id).select("name university faculty studentId bio avatarUrl phone");
  if (!seller) return res.status(404).json({ message: "Seller not found" });
  const listings = await Listing.find({ seller: seller._id, status: "available" }).sort({ createdAt: -1 });
  const profile = seller.toObject();
  if (!req.user) delete profile.phone;
  res.json({ ...profile, listings });
});
