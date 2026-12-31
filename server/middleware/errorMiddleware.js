import { sanitizeDbErrorMessage } from '../config/db.js';

/**
 * Handles requests to undefined API routes.
 */
export function notFoundHandler(req, _res, next) {
  const error = new Error(`API route not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
}

/**
 * Centralized Express error-handling middleware.
 * Normalizes database, validation, authentication, and unexpected errors
 * without leaking internal stack traces or credentials to clients.
 */
export function errorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Internal Server Error';
  let errors = Array.isArray(err.details) ? err.details : undefined;

  // Malformed JSON request body
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Malformed JSON request payload.';
  }
  // Mongoose schema validation error
  else if (err.name === 'ValidationError') {
    statusCode = 400;
    const messages = Object.values(err.errors || {}).map((item) => item.message);
    message = messages[0] || 'Validation failed.';
    errors = messages;
  }
  // Invalid MongoDB ObjectId / type cast
  else if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }
  // MongoDB duplicate key error (E11000)
  else if (err.code === 11000) {
    statusCode = 409;
    const duplicateFields = Object.keys(err.keyPattern || err.keyValue || {});
    const fieldLabel = duplicateFields.length > 0 ? duplicateFields.join(', ') : 'record';
    message = `A record with that ${fieldLabel} already exists.`;
  }
  // JWT verification failures
  else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid authentication session. Please sign in again.';
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Your session has expired. Please sign in again.';
  }
  // MongoDB connectivity / topology errors
  else if (
    err.name === 'MongooseServerSelectionError' ||
    err.name === 'MongoNetworkError' ||
    err.code === 'DB_CONNECTION_FAILED'
  ) {
    statusCode = 503;
    message = 'Database service is temporarily unavailable.';
  }

  // Never leak raw 500 internal details or connection strings to clients
  if (statusCode >= 500) {
    console.error('[API_ERROR]', sanitizeDbErrorMessage(err.message));
    if (statusCode === 500) {
      message = 'An unexpected server error occurred.';
    }
  } else {
    message = sanitizeDbErrorMessage(message);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors ? { errors } : {}),
  });
}
