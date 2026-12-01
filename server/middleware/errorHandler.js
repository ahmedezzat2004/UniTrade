module.exports = (error, req, res, next) => {
  let status = error.status || 500;
  let message = error.message || "Server error";
  if (error.name === "CastError") {
    status = 400;
    message = "Invalid ID";
  }
  if (error.code === 11000) {
    status = 409;
    message = "This value already exists";
  }
  res.status(status).json({ message });
};
