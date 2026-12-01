const router = require("express").Router();
const { protect } = require("../middleware/auth");
const upload = require("../middleware/upload");
const { uploadImage } = require("../controllers/uploadController");

router.post("/image", protect, (req, res, next) => {
  upload.single("image")(req, res, (error) => {
    if (error) return res.status(error.status || 400).json({ message: error.message });
    next();
  });
}, uploadImage);
module.exports = router;
