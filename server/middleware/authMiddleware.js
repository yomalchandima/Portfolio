import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AdminUser } from '../models/AdminUser.js';
import { asyncHandler, createHttpError } from './asyncHandler.js';

function parseExpiryToMs(expiresIn = '1d') {
  const match = /^(\d+)\s*([smhd])$/i.exec(String(expiresIn).trim());
  if (!match) {
    return 24 * 60 * 60 * 1000;
  }
  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  const multipliers = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };
  return amount * (multipliers[unit] || 24 * 60 * 60 * 1000);
}

function assertJwtSecret() {
  if (!env.jwtSecret || env.jwtSecret.length < 16) {
    throw createHttpError(
      500,
      'Authentication service is not configured properly on the server.'
    );
  }
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'lax',
    path: '/',
    maxAge: parseExpiryToMs(env.jwtExpiresIn),
  };
}

export function getClearCookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction,
    sameSite: 'lax',
    path: '/',
  };
}

export function signAdminToken(adminUser) {
  assertJwtSecret();
  return jwt.sign(
    {
      sub: String(adminUser._id),
      role: adminUser.role || 'admin',
    },
    env.jwtSecret,
    {
      expiresIn: env.jwtExpiresIn,
      algorithm: 'HS256',
    }
  );
}

export function extractTokenFromRequest(req) {
  const cookieToken = req.cookies?.[env.cookieName];
  if (cookieToken && typeof cookieToken === 'string') {
    return cookieToken;
  }

  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }

  return null;
}

/**
 * Requires a valid, unexpired administrator session cookie (or Bearer token).
 */
export const requireAdminAuth = asyncHandler(async (req, res, next) => {
  assertJwtSecret();
  const token = extractTokenFromRequest(req);

  if (!token) {
    throw createHttpError(401, 'Authentication required. Please sign in.');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
  } catch (err) {
    res.clearCookie(env.cookieName, getClearCookieOptions());
    throw err;
  }

  if (!decoded?.sub || decoded.role !== 'admin') {
    res.clearCookie(env.cookieName, getClearCookieOptions());
    throw createHttpError(403, 'Insufficient permissions for this resource.');
  }

  const adminUser = await AdminUser.findById(decoded.sub);
  if (!adminUser || adminUser.role !== 'admin') {
    res.clearCookie(env.cookieName, getClearCookieOptions());
    throw createHttpError(401, 'Administrator account is no longer active.');
  }

  req.admin = adminUser;
  next();
});

/**
 * Attaches req.admin if a valid admin session cookie is present without rejecting public requests.
 */
export const optionalAdminAuth = asyncHandler(async (req, _res, next) => {
  if (!env.jwtSecret || env.jwtSecret.length < 16) {
    return next();
  }

  const token = extractTokenFromRequest(req);
  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] });
    if (decoded?.sub && decoded.role === 'admin') {
      const adminUser = await AdminUser.findById(decoded.sub);
      if (adminUser) {
        req.admin = adminUser;
      }
    }
  } catch {
    // Ignore invalid/expired token on public read endpoints
  }

  return next();
});
