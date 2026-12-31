/**
 * Recursively strips dangerous NoSQL operator keys (starting with `$` or containing `.`)
 * and removes null bytes from string inputs.
 */
function cleanValue(value) {
  if (typeof value === 'string') {
    return value.replace(/\0/g, '');
  }

  if (Array.isArray(value)) {
    return value.map(cleanValue);
  }

  if (value !== null && typeof value === 'object') {
    const cleaned = {};
    for (const [key, nested] of Object.entries(value)) {
      if (
        key.startsWith('$') ||
        key.includes('.') ||
        key === '__proto__' ||
        key === 'constructor' ||
        key === 'prototype'
      ) {
        continue;
      }
      cleaned[key] = cleanValue(nested);
    }
    return cleaned;
  }

  return value;
}

export function sanitizeInputs(req, _res, next) {
  if (req.body && typeof req.body === 'object') {
    req.body = cleanValue(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    const sanitizedQuery = cleanValue(req.query);
    for (const key of Object.keys(req.query)) {
      delete req.query[key];
    }
    Object.assign(req.query, sanitizedQuery);
  }
  if (req.params && typeof req.params === 'object') {
    req.params = cleanValue(req.params);
  }
  next();
}

/**
 * Lightweight fixed-window rate limiter per IP + route prefix.
 * Suitable for both local Express server and warm Vercel serverless instances.
 */
export function createRateLimiter({
  windowMs = 15 * 60 * 1000,
  max = 20,
  message = 'Too many requests. Please try again later.',
  keyPrefix = 'global',
} = {}) {
  const buckets = new Map();

  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, record] of buckets.entries()) {
      if (record.resetAt <= now) {
        buckets.delete(key);
      }
    }
  }, Math.min(windowMs, 60 * 1000));

  if (typeof cleanupTimer.unref === 'function') {
    cleanupTimer.unref();
  }

  const limiter = (req, res, next) => {
    const forwardedFor = req.headers['x-forwarded-for'];
    const clientIp =
      (typeof forwardedFor === 'string'
        ? forwardedFor.split(',')[0].trim()
        : null) ||
      req.ip ||
      req.socket?.remoteAddress ||
      'unknown';

    const bucketKey = `${keyPrefix}:${clientIp}`;
    const now = Date.now();
    let record = buckets.get(bucketKey);

    if (!record || record.resetAt <= now) {
      record = { count: 0, resetAt: now + windowMs };
      buckets.set(bucketKey, record);
    }

    record.count += 1;

    const remaining = Math.max(0, max - record.count);
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((record.resetAt - now) / 1000)
    );

    res.setHeader('X-RateLimit-Limit', String(max));
    res.setHeader('X-RateLimit-Remaining', String(remaining));
    res.setHeader('X-RateLimit-Reset', String(Math.ceil(record.resetAt / 1000)));

    if (record.count > max) {
      res.setHeader('Retry-After', String(retryAfterSeconds));
      return res.status(429).json({
        success: false,
        message,
      });
    }

    return next();
  };

  limiter.resetAll = () => buckets.clear();
  return limiter;
}

export const authLoginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  keyPrefix: 'auth-login',
  message: 'Too many login attempts. Please wait 15 minutes before trying again.',
});

export const contactSubmitLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 6,
  keyPrefix: 'contact-submit',
  message: 'Too many messages submitted recently. Please try again later.',
});

export const generalApiLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 240,
  keyPrefix: 'api-general',
  message: 'Rate limit exceeded. Please slow down requests.',
});
