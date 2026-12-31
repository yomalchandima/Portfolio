import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { AdminUser } from '../models/AdminUser.js';
import { asyncHandler, createHttpError } from '../middleware/asyncHandler.js';
import {
  getClearCookieOptions,
  getSessionCookieOptions,
  signAdminToken,
} from '../middleware/authMiddleware.js';

// Precomputed bcrypt hash used for constant-time comparison when email does not exist
const DUMMY_BCRYPT_HASH =
  '$2a$12$K9p8xY2mV6nL4qR7tW1uZeO3aB5cD7eF9gH1iJ3kL5mN7oP9qR1sT';

export const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const adminUser = await AdminUser.findOne({ email }).select('+passwordHash');

  if (!adminUser) {
    await bcrypt.compare(String(password), DUMMY_BCRYPT_HASH);
    throw createHttpError(401, 'Invalid email or password.');
  }

  const isPasswordValid = await adminUser.verifyPassword(password);
  if (!isPasswordValid) {
    throw createHttpError(401, 'Invalid email or password.');
  }

  adminUser.lastLoginAt = new Date();
  await adminUser.save();

  const token = signAdminToken(adminUser);
  res.cookie(env.cookieName, token, getSessionCookieOptions());

  res.status(200).json({
    success: true,
    message: 'Signed in successfully.',
    data: {
      admin: adminUser.toJSON(),
    },
  });
});

export const logoutAdmin = asyncHandler(async (_req, res) => {
  res.clearCookie(env.cookieName, getClearCookieOptions());

  res.status(200).json({
    success: true,
    message: 'Signed out successfully.',
  });
});

export const getAdminSession = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      authenticated: true,
      admin: req.admin.toJSON(),
    },
  });
});
