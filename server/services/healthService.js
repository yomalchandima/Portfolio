import { env } from '../config/env.js';
import { getDatabaseStatus } from '../config/db.js';

export function buildHealthReport() {
  return {
    success: true,
    status: 'ok',
    service: 'yomal-peiris-portfolio-api',
    environment: env.nodeEnv,
    timestamp: new Date().toISOString(),
    database: getDatabaseStatus(),
  };
}
