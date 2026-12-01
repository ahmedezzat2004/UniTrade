const router = require("express").Router();
const { protect } = require("../middleware/auth");
const cart = require("../controllers/cartController");

router.get("/", protect, cart.getCart);
router.post("/:listingId", protect, cart.addToCart);
router.delete("/:listingId", protect, cart.removeFromCart);
router.delete("/", protect, cart.clearCart);
module.exports = router;
