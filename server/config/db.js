import mongoose from 'mongoose';
import { env } from './env.js';

const READY_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

// Cache connection across warm Vercel serverless invocations
if (!globalThis.__mongooseCache) {
  globalThis.__mongooseCache = { conn: null, promise: null };
}

const cache = globalThis.__mongooseCache;

/**
 * Strips any MongoDB URI credentials from driver error messages so secrets never leak to logs.
 */
export function sanitizeDbErrorMessage(message = '') {
  return String(message).replace(
    /mongodb(?:\+srv)?:\/\/[^\s@]+@/gi,
    'mongodb+srv://<redacted>@'
  );
}

export function getDatabaseStatus() {
  const configured = Boolean(env.mongoUri);
  const readyState = mongoose.connection.readyState;

  return {
    configured,
    state: configured ? READY_STATES[readyState] || 'unknown' : 'unconfigured',
    dbName:
      readyState === 1
        ? mongoose.connection.name
        : env.mongoDbName || null,
  };
}

/**
 * Connects to MongoDB using environment variables and serverless connection caching.
 */
export async function connectDatabase() {
  if (!env.mongoUri) {
    return { configured: false, connection: null };
  }

  if (cache.conn && mongoose.connection.readyState === 1) {
    return { configured: true, connection: cache.conn };
  }

  if (!cache.promise) {
    const connectOptions = {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
      ...(env.mongoDbName ? { dbName: env.mongoDbName } : {}),
    };

    cache.promise = mongoose
      .connect(env.mongoUri, connectOptions)
      .then((mongooseInstance) => mongooseInstance)
      .catch((error) => {
        cache.promise = null;
        const safeError = new Error(
          `Database connection failed: ${sanitizeDbErrorMessage(error.message)}`
        );
        safeError.statusCode = 503;
        safeError.code = 'DB_CONNECTION_FAILED';
        throw safeError;
      });
  }

  cache.conn = await cache.promise;
  return { configured: true, connection: cache.conn };
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  cache.conn = null;
  cache.promise = null;
}
