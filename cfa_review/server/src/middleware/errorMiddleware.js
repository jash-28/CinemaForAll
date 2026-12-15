const errorMiddleware = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  const statusCode = err.statusCode || (err.name === "ValidationError" ? 400 : err.name === "CastError" ? 400 : err.code === 11000 ? 409 : 500);
  if (statusCode >= 500) console.error("API error:", err);
  const message = statusCode >= 500 ? "Internal server error. Please try again later." : err.message;
  res.status(statusCode).json({ success: false, message });
};
export default errorMiddleware;
