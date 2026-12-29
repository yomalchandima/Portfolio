import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { connectDatabase } from './config/db.js';
import apiRoutes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';

const app = express();

// Security & HTTP headers
app.use(helmet());

// CORS policy
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow same-origin / server-to-server requests (no Origin header) and configured client origins
      if (!origin || env.clientOrigins.includes(origin) || !env.isProduction) {
        return callback(null, true);
      }
      const corsError = new Error('Origin not allowed by CORS policy');
      corsError.statusCode = 403;
      return callback(corsError);
    },
    credentials: true,
  })
);

// Request body parsing
app.use(express.json({ limit: '16kb' }));
app.use(express.urlencoded({ extended: false }));

// Ensure cached database connection on serverless requests ONLY when MONGODB_URI is provided
app.use('/api', async (req, res, next) => {
  if (!env.mongoUri || req.path === '/health') {
    return next();
  }
  try {
    await connectDatabase();
    return next();
  } catch (error) {
    return next(error);
  }
});

// Mount API routes
app.use('/api', apiRoutes);

// 404 & centralized error handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
