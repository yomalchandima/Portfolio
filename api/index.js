import app from '../server/app.js';

/**
 * Vercel Serverless Function Entry Point.
 * Delegates incoming /api/* requests directly to the Express application
 * without binding a persistent TCP listener.
 */
export default app;
