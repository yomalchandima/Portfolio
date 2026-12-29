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

export function getDatabaseStatus() {
  const configured = Boolean(env.mongoUri);
  const readyState = mongoose.connection.readyState;

  return {
    configured,
    state: configured ? READY_STATES[readyState] || 'unknown' : 'unconfigured',
  };
}

/**
 * Connects to MongoDB only when MONGODB_URI is explicitly configured.
 * Safely skips connection during foundational setup when no credentials exist yet.
 */
export async function connectDatabase() {
  if (!env.mongoUri) {
    return { configured: false, connection: null };
  }

  if (cache.conn && mongoose.connection.readyState === 1) {
    return { configured: true, connection: cache.conn };
  }

  if (!cache.promise) {
    cache.promise = mongoose
      .connect(env.mongoUri, {
        bufferCommands: false,
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
      })
      .then((mongooseInstance) => mongooseInstance)
      .catch((error) => {
        cache.promise = null;
        throw error;
      });
  }

  cache.conn = await cache.promise;
  return { configured: true, connection: cache.conn };
}
