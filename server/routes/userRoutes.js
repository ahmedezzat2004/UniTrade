const router = require("express").Router();
const { z } = require("zod");
const validate = require("../middleware/validate");
const { protect, optional } = require("../middleware/auth");
const users = require("../controllers/userController");

router.put("/me", protect, validate(z.object({
  name: z.string().min(2).optional(), phone: z.string().regex(/^01\d{9}$/).optional(),
  university: z.string().optional(), faculty: z.string().optional(), studentId: z.string().optional(),
  bio: z.string().max(500).optional(), avatarUrl: z.string().optional()
}).partial()), users.updateMe);
router.put("/me/password", protect, validate(z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).regex(/[A-Za-z]/).regex(/\d/)
})), users.changePassword);
router.get("/:id", optional, users.getSeller);
module.exports = router;
