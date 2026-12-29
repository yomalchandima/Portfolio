import { buildHealthReport } from '../services/healthService.js';

export function getHealth(req, res) {
  const report = buildHealthReport();
  res.status(200).json(report);
}
