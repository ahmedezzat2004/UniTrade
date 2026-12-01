const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Listing = require("../models/Listing");
const asyncHandler = require("../middleware/asyncHandler");

// GetCart returns the logged-in user's persisted list of listings.
exports.getCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate({
    path: "listings",
    populate: { path: "seller", select: "name phone university faculty avatarUrl" }
  });
  res.json(cart ? cart.listings : []);
});

// AddToCart adds a listing once and rejects adding the user's own listing.
exports.addToCart = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.listingId)) return res.status(400).json({ message: "Invalid ID" });
  const listing = await Listing.findById(req.params.listingId);
  if (!listing) return res.status(404).json({ message: "Listing not found" });
  if (listing.seller.toString() === req.user._id.toString()) return res.status(403).json({ message: "You cannot add your own listing" });
  const cart = await Cart.findOneAndUpdate(
    { user: req.user._id },
    { $addToSet: { listings: listing._id } },
    { upsert: true, new: true }
  );
  res.json(cart);
});

// RemoveFromCart removes one listing from the logged-in user's cart.
exports.removeFromCart = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.listingId)) return res.status(400).json({ message: "Invalid ID" });
  await Cart.updateOne({ user: req.user._id }, { $pull: { listings: req.params.listingId } });
  res.json({ message: "Listing removed" });
});

// ClearCart removes every listing from the logged-in user's cart.
exports.clearCart = asyncHandler(async (req, res) => {
  await Cart.updateOne({ user: req.user._id }, { $set: { listings: [] } });
  res.json({ message: "Cart cleared" });
});
