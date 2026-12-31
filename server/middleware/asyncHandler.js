/**
 * Wraps asynchronous Express route handlers and forwards rejected promises to centralized error handling.
 */
export function asyncHandler(fn) {
  return function wrappedHandler(req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

/**
 * Creates an operational HTTP Error with a specific status code and optional validation details.
 */
export function createHttpError(statusCode, message, details = null) {
  const error = new Error(message);
  error.statusCode = statusCode;
  if (details) {
    error.details = details;
  }
  return error;
}
