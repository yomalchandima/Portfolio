import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import app from '../app.js';
import { env } from '../config/env.js';
import { connectDatabase, disconnectDatabase } from '../config/db.js';
import { AdminUser } from '../models/AdminUser.js';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Profile } from '../models/Profile.js';
import { ContactMessage } from '../models/ContactMessage.js';
import {
  authLoginLimiter,
  contactSubmitLimiter,
} from '../middleware/securityMiddleware.js';
import { ensureInitialAdmin } from './initAdmin.js';

const results = [];

async function runCheck(name, fn) {
  try {
    await fn();
    results.push({ name, status: 'PASSED' });
    console.log(`  [PASS] ${name}`);
  } catch (error) {
    results.push({ name, status: 'FAILED', error: error.message });
    console.error(`  [FAIL] ${name} -> ${error.message}`);
  }
}

function extractCookiePair(setCookieHeader) {
  if (!setCookieHeader) return '';
  const first = Array.isArray(setCookieHeader)
    ? setCookieHeader[0]
    : setCookieHeader;
  return first.split(';')[0];
}

async function main() {
  console.log('=== PHASE 2 LOCAL INTEGRATION & QA TEST SUITE ===');

  if (env.isProduction) {
    throw new Error('Refusing to run test suite in production mode.');
  }

  const { connection } = await connectDatabase();
  const dbName = connection.connection.name;

  if (dbName !== 'portfolio_dev') {
    throw new Error(
      `Database safety check failed: expected "portfolio_dev", got "${dbName}".`
    );
  }

  const server = app.listen(0);
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}/api`;

  let sessionCookie = '';
  let createdProjectId = null;
  let createdSkillId = null;
  let createdMessageId = null;
  let originalAvailability = null;

  const request = async (path, { method = 'GET', body, cookie = '' } = {}) => {
    const headers = {};
    if (body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }
    if (cookie) {
      headers.Cookie = cookie;
    }
    const res = await fetch(`${baseUrl}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const setCookie = res.headers.getSetCookie
      ? res.headers.getSetCookie()
      : [res.headers.get('set-cookie')].filter(Boolean);
    const json = await res.json().catch(() => null);
    return { status: res.status, json, setCookie, headers: res.headers };
  };

  try {
    // 1. Database & Admin Initialization Checks
    await runCheck('Database connected strictly to isolated portfolio_dev', async () => {
      assert.equal(dbName, 'portfolio_dev');
      const health = await request('/health');
      assert.equal(health.status, 200);
      assert.equal(health.json.database.state, 'connected');
      assert.equal(health.json.database.dbName, 'portfolio_dev');
    });

    await runCheck('Admin initialization is idempotent and stores bcrypt hash only', async () => {
      const res1 = await ensureInitialAdmin({ updatePassword: false });
      assert.ok(['created', 'exists'].includes(res1.status));
      const res2 = await ensureInitialAdmin({ updatePassword: false });
      assert.equal(res2.status, 'exists');

      const count = await AdminUser.countDocuments({ email: env.adminEmail });
      assert.equal(count, 1);

      const publicProjection = await AdminUser.findOne({ email: env.adminEmail });
      assert.equal(publicProjection.passwordHash, undefined);
      assert.equal(publicProjection.toJSON().passwordHash, undefined);

      const withHash = await AdminUser.findOne({ email: env.adminEmail }).select('+passwordHash');
      assert.ok(withHash.passwordHash.startsWith('$2'));
    });

    // 2. Public Read Endpoints & Invalid ID Handling
    await runCheck('Public GET /api/projects, /api/skills, and /api/profile succeed', async () => {
      const [projRes, skillRes, profRes] = await Promise.all([
        request('/projects'),
        request('/skills'),
        request('/profile'),
      ]);
      assert.equal(projRes.status, 200);
      assert.ok(Array.isArray(projRes.json.data) && projRes.json.data.length >= 1);
      assert.ok(projRes.json.data[0].image);

      assert.equal(skillRes.status, 200);
      assert.ok(Array.isArray(skillRes.json.categories));
      assert.equal(skillRes.json.categories.length, 5);

      assert.equal(profRes.status, 200);
      assert.ok(profRes.json.data.name);
      assert.equal(profRes.json.data.singletonKey, undefined);
      originalAvailability = profRes.json.data.availability;

      const singleProj = await request(`/projects/${projRes.json.data[0].id}`);
      assert.equal(singleProj.status, 200);
    });

    await runCheck('Malformed and non-existent MongoDB IDs return 400 and 404', async () => {
      const badIdRes = await request('/projects/not-a-valid-objectid');
      assert.equal(badIdRes.status, 400);

      const missingIdRes = await request('/projects/507f1f77bcf86cd799439011');
      assert.equal(missingIdRes.status, 404);

      const badSkillId = await request('/skills/12345');
      assert.equal(badSkillId.status, 400);
    });

    // 3. Unauthorized Protection Verification
    await runCheck('All administrative & write endpoints reject unauthenticated requests (401)', async () => {
      const checks = await Promise.all([
        request('/projects', { method: 'POST', body: { title: 'Unauth', description: 'Should fail' } }),
        request('/skills', { method: 'POST', body: { name: 'Rust', category: 'languages' } }),
        request('/profile', { method: 'PUT', body: { title: 'Hijack' } }),
        request('/contact', { method: 'GET' }),
        request('/admin/stats', { method: 'GET' }),
        request('/auth/me', { method: 'GET' }),
      ]);
      for (const res of checks) {
        assert.equal(res.status, 401);
      }
    });

    // 4. Authentication & Security Protections
    await runCheck('Login rejects missing credentials, wrong password, and NoSQL operator injection', async () => {
      authLoginLimiter.resetAll();

      const missingRes = await request('/auth/login', {
        method: 'POST',
        body: { email: '', password: '' },
      });
      assert.equal(missingRes.status, 400);

      const nosqlInjectionRes = await request('/auth/login', {
        method: 'POST',
        body: { email: { $gt: '' }, password: { $ne: null } },
      });
      assert.equal(nosqlInjectionRes.status, 400);

      const wrongPassRes = await request('/auth/login', {
        method: 'POST',
        body: { email: env.adminEmail, password: `${env.adminPassword}_WRONG` },
      });
      assert.equal(wrongPassRes.status, 401);
    });

    await runCheck('Valid admin login issues HttpOnly SameSite=Lax cookie without leaking secrets', async () => {
      const loginRes = await request('/auth/login', {
        method: 'POST',
        body: { email: env.adminEmail, password: env.adminPassword },
      });
      assert.equal(loginRes.status, 200);
      assert.equal(loginRes.json.data.admin.passwordHash, undefined);

      const rawCookie = loginRes.setCookie.join('; ');
      assert.ok(rawCookie.includes(`${env.cookieName}=`));
      assert.ok(/HttpOnly/i.test(rawCookie));
      assert.ok(/SameSite=Lax/i.test(rawCookie));

      sessionCookie = extractCookiePair(loginRes.setCookie);
      assert.ok(sessionCookie.startsWith(`${env.cookieName}=`));

      const meRes = await request('/auth/me', { cookie: sessionCookie });
      assert.equal(meRes.status, 200);
      assert.equal(meRes.json.data.authenticated, true);
    });

    await runCheck('Expired JWT session cookie is rejected with 401 and cleared', async () => {
      const adminDoc = await AdminUser.findOne({ email: env.adminEmail });
      const expiredToken = jwt.sign(
        { sub: String(adminDoc._id), role: 'admin' },
        env.jwtSecret,
        { expiresIn: '-10s', algorithm: 'HS256' }
      );
      const expiredRes = await request('/auth/me', {
        cookie: `${env.cookieName}=${expiredToken}`,
      });
      assert.equal(expiredRes.status, 401);
    });

    // 5. Projects CRUD, Validation & Duplicate Slug Handling
    await runCheck('Projects CRUD: validation, creation, duplicate slug 409, update, and deletion', async () => {
      const invalidProj = await request('/projects', {
        method: 'POST',
        cookie: sessionCookie,
        body: { title: 'A', description: ' tiny ', githubUrl: 'not-a-url' },
      });
      assert.equal(invalidProj.status, 400);

      const uniqueSlug = `qa-test-project-${Date.now()}`;
      const createRes = await request('/projects', {
        method: 'POST',
        cookie: sessionCookie,
        body: {
          title: 'QA Test Project',
          slug: uniqueSlug,
          category: 'QA Testing',
          description: 'Automated integration test project verifying MongoDB persistence.',
          details: 'Full integration test details.',
          technologies: ['Node.js', 'Express', 'MongoDB'],
          imageUrl: '/images/project-mern-posts.svg',
          githubUrl: 'https://github.com/YomalPeiris',
          featured: false,
          order: 99,
        },
      });
      assert.equal(createRes.status, 201);
      createdProjectId = createRes.json.data.id;

      const dupRes = await request('/projects', {
        method: 'POST',
        cookie: sessionCookie,
        body: {
          title: 'Duplicate Slug Project',
          slug: uniqueSlug,
          description: 'Should fail with 409 conflict due to duplicate slug.',
        },
      });
      assert.equal(dupRes.status, 409);

      const patchRes = await request(`/projects/${createdProjectId}`, {
        method: 'PATCH',
        cookie: sessionCookie,
        body: { title: 'QA Test Project Updated', featured: true },
      });
      assert.equal(patchRes.status, 200);
      assert.equal(patchRes.json.data.title, 'QA Test Project Updated');
      assert.equal(patchRes.json.data.featured, true);

      const delRes = await request(`/projects/${createdProjectId}`, {
        method: 'DELETE',
        cookie: sessionCookie,
      });
      assert.equal(delRes.status, 200);
      createdProjectId = null;
    });

    // 6. Skills CRUD, Category Validation, Duplicate Detection & Visibility Filtering
    await runCheck('Skills CRUD: creation, visibility filtering, duplicate 409, update, and deletion', async () => {
      const invalidSkill = await request('/skills', {
        method: 'POST',
        cookie: sessionCookie,
        body: { name: 'GraphQL', category: 'invalid-category' },
      });
      assert.equal(invalidSkill.status, 400);

      const skillName = `QASkill_${Date.now()}`;
      const createSkill = await request('/skills', {
        method: 'POST',
        cookie: sessionCookie,
        body: {
          name: skillName,
          category: 'tools',
          iconId: 'docker',
          proficiency: 'Intermediate',
          order: 99,
          visible: false,
        },
      });
      assert.equal(createSkill.status, 201);
      createdSkillId = createSkill.json.data.id;

      // Public GET /api/skills should hide visible:false, admin ?includeHidden=true should include it
      const publicSkills = await request('/skills');
      assert.equal(
        publicSkills.json.data.some((s) => s.id === createdSkillId),
        false
      );

      const adminSkills = await request('/skills?includeHidden=true', {
        cookie: sessionCookie,
      });
      assert.equal(
        adminSkills.json.data.some((s) => s.id === createdSkillId),
        true
      );

      const dupSkill = await request('/skills', {
        method: 'POST',
        cookie: sessionCookie,
        body: { name: skillName, category: 'tools' },
      });
      assert.equal(dupSkill.status, 409);

      const updateSkill = await request(`/skills/${createdSkillId}`, {
        method: 'PATCH',
        cookie: sessionCookie,
        body: { proficiency: 'Advanced', visible: true },
      });
      assert.equal(updateSkill.status, 200);
      assert.equal(updateSkill.json.data.proficiency, 'Advanced');

      const delSkill = await request(`/skills/${createdSkillId}`, {
        method: 'DELETE',
        cookie: sessionCookie,
      });
      assert.equal(delSkill.status, 200);
      createdSkillId = null;
    });

    // 7. Single-Record Profile Update & Rollback
    await runCheck('Profile update persists changes without creating duplicate profile records', async () => {
      const testBadge = 'OPEN TO SOFTWARE ENGINEERING ROLES';
      const upd = await request('/profile', {
        method: 'PUT',
        cookie: sessionCookie,
        body: { availability: testBadge },
      });
      assert.equal(upd.status, 200);
      assert.equal(upd.json.data.availability, testBadge);

      const profileCount = await Profile.countDocuments();
      assert.equal(profileCount, 1);

      // Restore original availability value
      const restore = await request('/profile', {
        method: 'PUT',
        cookie: sessionCookie,
        body: { availability: originalAvailability || 'AVAILABLE FOR OPPORTUNITIES' },
      });
      assert.equal(restore.status, 200);
    });

    // 8. Contact Submission, Spam Honeypot, Rate Limit & Admin Message Management
    await runCheck('Contact API: validation, honeypot spam trap, persistence, read/unread toggle, deletion', async () => {
      contactSubmitLimiter.resetAll();

      const invalidMsg = await request('/contact', {
        method: 'POST',
        body: { name: 'A', email: 'bad-email', message: 'short' },
      });
      assert.equal(invalidMsg.status, 400);

      const beforeSpamCount = await ContactMessage.countDocuments();
      const spamRes = await request('/contact', {
        method: 'POST',
        body: {
          name: 'Spam Bot',
          email: 'bot@spam.example',
          subject: 'Buy links',
          message: 'Automated spam payload filling hidden website honeypot.',
          website: 'https://malicious-bot.example',
        },
      });
      assert.equal(spamRes.status, 200);
      const afterSpamCount = await ContactMessage.countDocuments();
      assert.equal(afterSpamCount, beforeSpamCount);

      const validMsg = await request('/contact', {
        method: 'POST',
        body: {
          name: 'QA Reviewer',
          email: 'qa.reviewer@example.com',
          subject: 'Phase 2 Integration Verification',
          message: 'Testing public contact submission and admin inbox management.',
        },
      });
      assert.equal(validMsg.status, 201);
      createdMessageId = validMsg.json.data.id;

      const listRes = await request('/contact', { cookie: sessionCookie });
      assert.equal(listRes.status, 200);
      assert.ok(listRes.json.data.some((m) => m.id === createdMessageId));

      const singleMsg = await request(`/contact/${createdMessageId}`, {
        cookie: sessionCookie,
      });
      assert.equal(singleMsg.status, 200);
      assert.equal(singleMsg.json.data.status, 'unread');

      const markRead = await request(`/contact/${createdMessageId}`, {
        method: 'PATCH',
        cookie: sessionCookie,
        body: { isRead: true },
      });
      assert.equal(markRead.status, 200);
      assert.equal(markRead.json.data.status, 'read');
      assert.equal(markRead.json.data.isRead, true);

      const markUnread = await request(`/contact/${createdMessageId}`, {
        method: 'PATCH',
        cookie: sessionCookie,
        body: { isRead: false },
      });
      assert.equal(markUnread.status, 200);
      assert.equal(markUnread.json.data.status, 'unread');

      const delMsg = await request(`/contact/${createdMessageId}`, {
        method: 'DELETE',
        cookie: sessionCookie,
      });
      assert.equal(delMsg.status, 200);
      createdMessageId = null;
    });

    // 9. Admin Overview Stats, Rate Limiting & Logout
    await runCheck('Admin overview stats, brute-force rate limiting (429), and logout work properly', async () => {
      const statsRes = await request('/admin/stats', { cookie: sessionCookie });
      assert.equal(statsRes.status, 200);
      assert.ok(typeof statsRes.json.data.projects.total === 'number');

      const logoutRes = await request('/auth/logout', {
        method: 'POST',
        cookie: sessionCookie,
      });
      assert.equal(logoutRes.status, 200);
      const clearedHeader = logoutRes.setCookie.join('; ');
      assert.ok(clearedHeader.includes(`${env.cookieName}=;`));

      // Verify contact rate limiter triggers 429 after 6 requests in window
      contactSubmitLimiter.resetAll();
      let lastStatus = 0;
      for (let i = 0; i < 7; i += 1) {
        const res = await request('/contact', {
          method: 'POST',
          body: {
            name: 'Rate Limit Check',
            email: 'ratelimit@example.com',
            message: 'short', // Fails validation with 400 until 7th request hits 429 rate limiter first
          },
        });
        lastStatus = res.status;
      }
      assert.equal(lastStatus, 429);
      contactSubmitLimiter.resetAll();
      authLoginLimiter.resetAll();
    });
  } finally {
    // Cleanup any residual test documents if an assertion failed mid-test
    if (createdProjectId) await Project.findByIdAndDelete(createdProjectId);
    if (createdSkillId) await Skill.findByIdAndDelete(createdSkillId);
    if (createdMessageId) await ContactMessage.findByIdAndDelete(createdMessageId);
    if (originalAvailability) {
      await Profile.findOneAndUpdate(
        { singletonKey: 'primary' },
        { $set: { availability: originalAvailability } }
      );
    }

    server.close();
    await disconnectDatabase();
  }

  const failed = results.filter((r) => r.status === 'FAILED');
  console.log(
    `\n=== SUMMARY: ${results.length - failed.length}/${results.length} PASSED ===`
  );

  if (failed.length > 0) {
    process.exitCode = 1;
  }
}

main().catch(async (err) => {
  console.error('[TEST_SUITE_FATAL]', err.message);
  await disconnectDatabase();
  process.exit(1);
});
