const crypto = require("crypto");
const path = require("path");
const fs = require("fs");
const asyncHandler = require("../middleware/asyncHandler");

// UploadImage saves one validated image with a random name and returns its URL. Logged-in users may call it.
exports.uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ message: "Image is required" });
  const extension = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" }[req.file.mimetype];
  const name = `${Date.now()}-${crypto.randomBytes(16).toString("hex")}${extension}`;
  const directory = path.join(__dirname, "..", "uploads");
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, name), req.file.buffer);
  res.status(201).json({ url: `/uploads/${name}` });
});
