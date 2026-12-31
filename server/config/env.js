import dotenv from 'dotenv';

dotenv.config();

const parseOrigins = (rawOrigins) => {
  if (!rawOrigins) {
    return ['http://localhost:5173'];
  }
  return rawOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

const nodeEnv = process.env.NODE_ENV || 'development';
const isProduction = nodeEnv === 'production';

export const env = {
  nodeEnv,
  isProduction,
  port: Number(process.env.PORT || process.env.API_PORT) || 5000,
  clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
  mongoUri: (process.env.MONGODB_URI || '').trim(),
  mongoDbName: (
    process.env.MONGODB_DB_NAME || (isProduction ? '' : 'portfolio_dev')
  ).trim(),
  jwtSecret: (process.env.JWT_SECRET || '').trim(),
  jwtExpiresIn: (process.env.JWT_EXPIRES_IN || '1d').trim(),
  cookieName: 'yp_admin_session',
  adminEmail: (process.env.ADMIN_EMAIL || '').trim().toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD || '',
};
