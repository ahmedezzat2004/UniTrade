const router = require("express").Router();
const { z } = require("zod");
const validate = require("../middleware/validate");
const { protect } = require("../middleware/auth");
const auth = require("../controllers/authController");

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().regex(/^01\d{9}$/),
  university: z.string().min(1),
  faculty: z.string().min(1),
  password: z.string().min(8).regex(/[A-Za-z]/).regex(/\d/)
});
const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1) });

router.post("/register", validate(registerSchema), auth.register);
router.post("/login", validate(loginSchema), auth.login);
router.get("/me", protect, auth.me);
module.exports = router;
