import { env } from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../config/db.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Profile } from '../models/Profile.js';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
} from '../services/defaultPortfolioData.js';
import { ensureInitialAdmin } from './initAdmin.js';

async function seedDevelopmentDatabase() {
  if (env.isProduction) {
    throw new Error('Refusing to run development seed script in production mode.');
  }

  if (!env.mongoUri) {
    throw new Error('MONGODB_URI is not configured in .env.');
  }

  const { connection } = await connectDatabase();
  const db = connection.connection.db;
  const dbName = connection.connection.name;

  if (dbName !== 'portfolio_dev') {
    throw new Error(
      `Safety guard: seedDevData only runs against "portfolio_dev", but connected to "${dbName}".`
    );
  }

  const existingCollections = await db.listCollections().toArray();
  console.log(
    `[SEED_DEV] Connected to "${dbName}". Existing collections: ${
      existingCollections.length > 0
        ? existingCollections.map((c) => c.name).join(', ')
        : '(none)'
    }`
  );

  // 1. Ensure initial administrator (non-destructive)
  if (env.adminEmail && env.adminPassword) {
    const adminResult = await ensureInitialAdmin({ updatePassword: false });
    console.log(`[SEED_DEV] Admin user status: ${adminResult.status}`);
  }

  // 2. Seed primary Profile document ONLY if absent
  const profileCount = await Profile.countDocuments();
  if (profileCount === 0) {
    await Profile.create(DEFAULT_PROFILE);
    console.log('[SEED_DEV] Seeded primary Profile document.');
  } else {
    console.log(
      `[SEED_DEV] Profile collection already has ${profileCount} document(s) — preserved untouched.`
    );
  }

  // 3. Seed default Projects ONLY if collection is empty
  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany(DEFAULT_PROJECTS);
    console.log(`[SEED_DEV] Seeded ${DEFAULT_PROJECTS.length} initial projects.`);
  } else {
    console.log(
      `[SEED_DEV] Projects collection already has ${projectCount} document(s) — preserved untouched.`
    );
  }

  // 4. Seed default Skills ONLY if collection is empty
  const skillCount = await Skill.countDocuments();
  if (skillCount === 0) {
    await Skill.insertMany(DEFAULT_SKILLS);
    console.log(`[SEED_DEV] Seeded ${DEFAULT_SKILLS.length} initial skills.`);
  } else {
    console.log(
      `[SEED_DEV] Skills collection already has ${skillCount} document(s) — preserved untouched.`
    );
  }
}

(async () => {
  try {
    await seedDevelopmentDatabase();
    console.log('[SEED_DEV] Development database initialization complete.');
  } catch (error) {
    console.error('[SEED_DEV_ERROR]', error.message);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
})();
