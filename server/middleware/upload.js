const multer = require("multer");

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
      return cb(Object.assign(new Error("Only JPG, PNG, and WEBP images are allowed"), { status: 400 }));
    }
    cb(null, true);
  }
});

module.exports = upload;
