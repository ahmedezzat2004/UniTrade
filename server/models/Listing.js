const mongoose = require("mongoose");

const listingSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: { type: String, required: true, enum: ["Books", "Electronics", "Supplies", "Clothing", "Home & Furniture", "Other"] },
  condition: { type: String, required: true, enum: ["New", "Like New", "Good", "Fair"] },
  price: { type: Number, required: true, min: 0 },
  images: { type: [String], validate: [(value) => value.length >= 1 && value.length <= 3, "A listing needs 1 to 3 images"] },
  status: { type: String, enum: ["available", "sold"], default: "available" },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  ratingAverage: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 }
}, { timestamps: true });

listingSchema.index({ title: "text", description: "text" });

module.exports = mongoose.model("Listing", listingSchema);
