const createHttpError = require("http-errors");

function notFoundHandler(req, res, next) {
  next(createHttpError(404, "Resource not found"));
}

function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  const payload = { message: err.message || "Internal server error" };
  
  if (err.errors) {
    payload.details = err.errors;
  }
  
  res.status(status).json(payload);
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
