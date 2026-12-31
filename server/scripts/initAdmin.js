import { env } from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../config/db.js';
import { AdminUser } from '../models/AdminUser.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function ensureInitialAdmin({ updatePassword = false } = {}) {
  if (env.isProduction) {
    throw new Error(
      'Refusing to run automatic administrator initialization in production mode.'
    );
  }

  if (!env.adminEmail || !EMAIL_REGEX.test(env.adminEmail)) {
    throw new Error(
      'Valid ADMIN_EMAIL environment variable is required in .env to initialize the administrator.'
    );
  }

  if (!env.adminPassword || env.adminPassword.length < 8) {
    throw new Error(
      'ADMIN_PASSWORD environment variable (minimum 8 characters) is required in .env.'
    );
  }

  const existing = await AdminUser.findOne({ email: env.adminEmail }).select(
    '+passwordHash'
  );

  if (existing) {
    if (updatePassword) {
      existing.passwordHash = await AdminUser.hashPassword(env.adminPassword);
      await existing.save();
      return { status: 'updated', adminId: String(existing._id) };
    }
    return { status: 'exists', adminId: String(existing._id) };
  }

  const passwordHash = await AdminUser.hashPassword(env.adminPassword);
  const created = await AdminUser.create({
    email: env.adminEmail,
    passwordHash,
    name: 'Yomal Peiris',
    role: 'admin',
  });

  return { status: 'created', adminId: String(created._id) };
}

// Execute when invoked directly via `npm run seed:admin`
const isDirectRun =
  process.argv[1] &&
  import.meta.url.endsWith(
    process.argv[1].replace(/\\/g, '/').split('/').slice(-2).join('/')
  );

if (isDirectRun) {
  const shouldUpdatePassword = process.argv.includes('--update-password');

  (async () => {
    try {
      if (!env.mongoUri) {
        throw new Error('MONGODB_URI is not configured in .env.');
      }
      const { connection } = await connectDatabase();
      const dbName = connection.connection.name;

      if (dbName !== 'portfolio_dev') {
        throw new Error(
          `Safety check failed: expected "portfolio_dev" database, got "${dbName}".`
        );
      }

      const result = await ensureInitialAdmin({
        updatePassword: shouldUpdatePassword,
      });

      if (result.status === 'created') {
        console.log(
          `[INIT_ADMIN] Created initial administrator in "${dbName}" (id: ${result.adminId}).`
        );
      } else if (result.status === 'updated') {
        console.log(
          `[INIT_ADMIN] Updated administrator password hash in "${dbName}" (id: ${result.adminId}).`
        );
      } else {
        console.log(
          `[INIT_ADMIN] Administrator already exists in "${dbName}" (id: ${result.adminId}) — skipped duplicate creation.`
        );
      }
    } catch (error) {
      console.error('[INIT_ADMIN_ERROR]', error.message);
      process.exitCode = 1;
    } finally {
      await disconnectDatabase();
    }
  })();
}
