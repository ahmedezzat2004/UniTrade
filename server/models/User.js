const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["student", "moderator"], default: "student" },
  phone: { type: String, default: "" },
  university: { type: String, default: "" },
  faculty: { type: String, default: "" },
  studentId: { type: String, default: "" },
  bio: { type: String, default: "" },
  avatarUrl: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
