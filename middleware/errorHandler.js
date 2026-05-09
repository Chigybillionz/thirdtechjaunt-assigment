// Global Error Handling Middleware
const errorHandler = (err, req, res, next) => {
  // Mongoose Duplicate Email Error
  if (err.code === 11000 && err.keyPattern.email) {
    return res.status(409).json({
      success: false,
      message: "Profile already exists with this email",
    });
  }

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((error) => error.message);
    return res.status(400).json({
      success: false,
      message: "Validation Error",
      errors: messages,
    });
  }

  // Mongoose Cast Error
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid provider ID",
    });
  }

  // 404 Not Found (if route not matched)
  if (res.statusCode === 404 || err.statusCode === 404) {
    return res.status(404).json({
      success: false,
      message: "Resource not found",
    });
  }

  // 500 Server Error
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorHandler;
