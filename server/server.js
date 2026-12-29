import app from './app.js';
import { env } from './config/env.js';
import { connectDatabase } from './config/db.js';

async function startLocalServer() {
  if (env.mongoUri) {
    try {
      await connectDatabase();
      console.log('[DB] Connected to MongoDB successfully.');
    } catch (error) {
      console.error('[DB] Failed to connect to MongoDB:', error.message);
    }
  } else {
    console.log(
      '[DB] MONGODB_URI not set — skipping database connection (foundation mode).'
    );
  }

  const server = app.listen(env.port, () => {
    console.log(
      `[SERVER] Express API running locally at http://localhost:${env.port}/api/health (${env.nodeEnv})`
    );
  });

  const shutdown = (signal) => {
    console.log(`\n[SERVER] Received ${signal}. Shutting down gracefully...`);
    server.close(() => {
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

startLocalServer();
