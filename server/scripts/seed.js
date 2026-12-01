const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");
const User = require("../models/User");
const Listing = require("../models/Listing");
const Review = require("../models/Review");
const Cart = require("../models/Cart");

async function seed() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required");
  await connectDB();
  await Promise.all([User.deleteMany({}), Listing.deleteMany({}), Review.deleteMany({}), Cart.deleteMany({})]);
  const password = await bcrypt.hash("Password1", 10);
  const users = await User.insertMany([
    { name: "Mariam Hassan", email: "student1@unitrade.edu", password, role: "student", phone: "01012345678", university: "Cairo University", faculty: "Engineering", bio: "Selling useful engineering books." },
    { name: "Omar Khaled", email: "student2@unitrade.edu", password, role: "student", phone: "01123456789", university: "Ain Shams University", faculty: "Science", bio: "Campus electronics and supplies." },
    { name: "Demo Moderator", email: "moderator@unitrade.edu", password, role: "moderator", phone: "01234567890", university: "Alexandria University", faculty: "Commerce", bio: "UniTrade moderator." }
  ]);
  const categories = ["Books", "Electronics", "Supplies", "Clothing", "Home & Furniture", "Other"];
  const conditions = ["New", "Like New", "Good", "Fair"];
  const titles = ["Calculus Textbook", "Mechanical Keyboard", "Scientific Calculator", "Lab Coat", "Desk Lamp", "Backpack", "Bluetooth Speaker", "Chemistry Notes", "Monitor Stand", "Laptop Sleeve", "Drawing Kit", "Mini Printer", "Whiteboard", "Study Chair", "USB-C Hub"];
  const listings = titles.map((title, index) => ({
    title, description: `A carefully used ${title.toLowerCase()} ready for another semester at campus.`,
    category: categories[index % categories.length], condition: conditions[index % conditions.length],
    price: [350, 600, 900, 180, 420, 250, 750, 120, 300, 200, 280, 1100, 500, 1500, 450][index],
    images: ["https://picsum.photos/seed/unitrade-" + index + "/800/600"],
    seller: users[index % 2]._id
  }));
  await Listing.insertMany(listings);
  console.log("Seeded 3 users and 15 listings");
  process.exit(0);
}

seed().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
