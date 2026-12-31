import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { connectDatabase } from './config/db.js';
import apiRoutes from './routes/index.js';
import {
  generalApiLimiter,
  sanitizeInputs,
} from './middleware/securityMiddleware.js';
import { createHttpError } from './middleware/asyncHandler.js';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';

const app = express();

// Trust first proxy hop (Vercel / reverse proxies) so req.ip and secure cookies work properly
app.set('trust proxy', 1);

// Security & HTTP headers
app.use(helmet());

// CORS policy with HTTP-only cookie credential support
app.use(
  cors({
    origin: (origin, callback) => {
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

// Cookie & body parsing
app.use(cookieParser());
app.use(express.json({ limit: '64kb' }));
app.use(express.urlencoded({ extended: false, limit: '64kb' }));

// Strip dangerous NoSQL injection operators & apply baseline API rate limiting
app.use('/api', sanitizeInputs, generalApiLimiter);

// Ensure cached database connection for all data endpoints
app.use('/api', async (req, _res, next) => {
  if (req.path === '/' || req.path === '/health') {
    if (env.mongoUri) {
      try {
        await connectDatabase();
      } catch {
        // Health endpoint still reports degraded/disconnected status cleanly
      }
    }
    return next();
  }

  if (!env.mongoUri) {
    return next(
      createHttpError(
        503,
        'Database connection is not configured on the server.'
      )
    );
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
