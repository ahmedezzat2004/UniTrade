const router = require("express").Router();
const { z } = require("zod");
const validate = require("../middleware/validate");
const { protect } = require("../middleware/auth");
const reviews = require("../controllers/reviewController");

router.put("/:id", protect, validate(z.object({
  rating: z.number().int().min(1).max(5).optional(),
  comment: z.string().max(500).optional()
})), reviews.updateReview);
router.delete("/:id", protect, reviews.deleteReview);
module.exports = router;
