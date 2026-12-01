const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const app = require("./app");
const connectDB = require("./config/db");

const required = ["MONGODB_URI", "JWT_SECRET", "CLIENT_ORIGIN"];
const missing = required.filter((name) => !process.env[name]);
if (missing.length) {
  console.error(`Missing required environment variable(s): ${missing.join(", ")}`);
  process.exit(1);
}

connectDB()
  .then(() => app.listen(process.env.PORT || 5000, () => {
    console.log(`UniTrade server listening on port ${process.env.PORT || 5000}`);
  }))
  .catch((error) => {
    console.error(`Database connection failed: ${error.message}`);
    process.exit(1);
  });
