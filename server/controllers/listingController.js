const mongoose = require("mongoose");
const Listing = require("../models/Listing");
const Review = require("../models/Review");
const Cart = require("../models/Cart");
const asyncHandler = require("../middleware/asyncHandler");

function isListingOwnerOrModerator(req, listing) {
  return req.user.role === "moderator" || listing.seller.toString() === req.user._id.toString();
}

// List searches, filters, sorts, and paginates listings on the server. Everyone may call it.
exports.listListings = asyncHandler(async (req, res) => {
  const { q, category, condition, minPrice, maxPrice, seller, status = "available", sort = "newest", page = 1, limit = 12 } = req.query;
  const filter = {};
  if (q) filter.$text = { $search: q };
  if (category) filter.category = category;
  if (condition) filter.condition = condition;
  if (seller) {
    if (!mongoose.Types.ObjectId.isValid(seller)) return res.status(400).json({ message: "Invalid seller ID" });
    filter.seller = seller;
  }
  if (status && status !== "all") filter.status = status;
  if (minPrice || maxPrice) filter.price = {};
  if (minPrice) filter.price.$gte = Number(minPrice);
  if (maxPrice) filter.price.$lte = Number(maxPrice);
  const sortOptions = sort === "price_low" ? { price: 1 } :
    sort === "price_high" ? { price: -1 } :
    sort === "top_rated" ? { ratingAverage: -1 } : { createdAt: -1 };
  const numericPage = Math.max(1, Number(page));
  const numericLimit = Math.min(50, Math.max(1, Number(limit)));
  const [data, total] = await Promise.all([
    Listing.find(filter).populate("seller", "name university faculty avatarUrl").sort(sortOptions).skip((numericPage - 1) * numericLimit).limit(numericLimit),
    Listing.countDocuments(filter)
  ]);
  res.json({ data, page: numericPage, totalPages: Math.ceil(total / numericLimit) });
});

// GetListing returns one listing and its seller. Everyone may call it.
exports.getListing = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return res.status(400).json({ message: "Invalid ID" });
  const listing = await Listing.findById(req.params.id).populate("seller", "name phone university faculty avatarUrl");
  if (!listing) return res.status(404).json({ message: "Listing not found" });
  res.json(listing);
});

// CreateListing creates a listing for the logged-in seller.
exports.createListing = asyncHandler(async (req, res) => {
  const listing = await Listing.create({ ...req.body, seller: req.user._id });
  res.status(201).json(listing);
});

// UpdateListing edits a listing when called by its owner or a moderator.
exports.updateListing = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return res.status(400).json({ message: "Invalid ID" });
  const listing = await Listing.findById(req.params.id);
  if (!listing) return res.status(404).json({ message: "Listing not found" });
  if (!isListingOwnerOrModerator(req, listing)) return res.status(403).json({ message: "You cannot edit this listing" });
  Object.assign(listing, req.body);
  await listing.save();
  res.json(listing);
});

// DeleteListing removes a listing, its reviews, and its cart references. Owner or moderator may call it.
exports.deleteListing = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return res.status(400).json({ message: "Invalid ID" });
  const listing = await Listing.findById(req.params.id);
  if (!listing) return res.status(404).json({ message: "Listing not found" });
  if (!isListingOwnerOrModerator(req, listing)) return res.status(403).json({ message: "You cannot delete this listing" });
  await Promise.all([
    Review.deleteMany({ listing: listing._id }),
    Cart.updateMany({}, { $pull: { listings: listing._id } }),
    Listing.deleteOne({ _id: listing._id })
  ]);
  res.json({ message: "Listing deleted" });
});
