const mongoose = require("mongoose");
const Listing = require("../models/Listing");
const Review = require("../models/Review");
const asyncHandler = require("../middleware/asyncHandler");

async function recalculate(listingId) {
  const result = await Review.aggregate([
    { $match: { listing: new mongoose.Types.ObjectId(listingId) } },
    { $group: { _id: "$listing", average: { $avg: "$rating" }, count: { $sum: 1 } } }
  ]);
  await Listing.findByIdAndUpdate(listingId, {
    ratingAverage: result[0] ? Number(result[0].average.toFixed(1)) : 0,
    ratingCount: result[0] ? result[0].count : 0
  });
}

// GetReviews lists reviews for a listing. Everyone may call it.
exports.getReviews = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return res.status(400).json({ message: "Invalid ID" });
  const reviews = await Review.find({ listing: req.params.id }).populate("user", "name avatarUrl").sort({ createdAt: -1 });
  res.json(reviews);
});

// CreateReview adds one review by a logged-in buyer who is not the seller.
exports.createReview = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return res.status(400).json({ message: "Invalid ID" });
  const listing = await Listing.findById(req.params.id);
  if (!listing) return res.status(404).json({ message: "Listing not found" });
  if (listing.seller.toString() === req.user._id.toString()) return res.status(403).json({ message: "A seller cannot review their own listing" });
  const existing = await Review.findOne({ listing: listing._id, user: req.user._id });
  if (existing) return res.status(409).json({ message: "You have already reviewed this listing" });
  const review = await Review.create({ listing: listing._id, user: req.user._id, rating: req.body.rating, comment: req.body.comment });
  await recalculate(listing._id);
  res.status(201).json(review);
});

// UpdateReview edits a review for its owner or a moderator and recalculates the listing rating.
exports.updateReview = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return res.status(400).json({ message: "Invalid ID" });
  const review = await Review.findById(req.params.id);
  if (!review) return res.status(404).json({ message: "Review not found" });
  if (req.user.role !== "moderator" && review.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: "You cannot edit this review" });
  Object.assign(review, req.body);
  await review.save();
  await recalculate(review.listing);
  res.json(review);
});

// DeleteReview removes a review for its owner or a moderator and recalculates the listing rating.
exports.deleteReview = asyncHandler(async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) return res.status(400).json({ message: "Invalid ID" });
  const review = await Review.findById(req.params.id);
  if (!review) return res.status(404).json({ message: "Review not found" });
  if (req.user.role !== "moderator" && review.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: "You cannot delete this review" });
  await review.deleteOne();
  await recalculate(review.listing);
  res.json({ message: "Review deleted" });
});
