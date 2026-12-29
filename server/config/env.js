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

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
  mongoUri: (process.env.MONGODB_URI || '').trim(),
};
