const router = require("express").Router();
const { z } = require("zod");
const validate = require("../middleware/validate");
const { protect } = require("../middleware/auth");
const listings = require("../controllers/listingController");
const reviews = require("../controllers/reviewController");

const listingSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  category: z.enum(["Books", "Electronics", "Supplies", "Clothing", "Home & Furniture", "Other"]),
  condition: z.enum(["New", "Like New", "Good", "Fair"]),
  price: z.coerce.number().min(0),
  images: z.array(z.string()).min(1).max(3),
  status: z.enum(["available", "sold"]).optional()
});

router.get("/", listings.listListings);
router.get("/:id/reviews", reviews.getReviews);
router.post("/:id/reviews", protect, validate(z.object({ rating: z.number().int().min(1).max(5), comment: z.string().max(500).optional() })), reviews.createReview);
router.get("/:id", listings.getListing);
router.post("/", protect, validate(listingSchema), listings.createListing);
router.put("/:id", protect, validate(listingSchema.partial()), listings.updateListing);
router.delete("/:id", protect, listings.deleteListing);
module.exports = router;
