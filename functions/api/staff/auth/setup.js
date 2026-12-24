import {
  createSession,
  hashPassword,
  isValidEmail,
  publicUser,
  sessionCookie,
} from '../../../_lib/auth.js';
import { error, json, newId, nowIso, readJson, requireDb, trimString } from '../../../_lib/http.js';

async function staffUserCount(db) {
  const existing = await db.prepare('SELECT COUNT(*) AS count FROM staff_users').first();
  return existing?.count ?? 0;
}

export async function onRequestGet(context) {
  const missing = requireDb(context.env);
  if (missing) return missing;

  return json({
    needsSetup: (await staffUserCount(context.env.DB)) === 0,
    setupTokenRequired: Boolean(context.env.SETUP_TOKEN),
  });
}

export async function onRequestPost(context) {
  const missing = requireDb(context.env);
  if (missing) return missing;

  const setupToken = context.env.SETUP_TOKEN;
  if (setupToken) {
    const provided = context.request.headers.get('X-Setup-Token') || '';
    if (provided !== setupToken) {
      return error('Setup token required', 403);
    }
  }

  const parsed = await readJson(context.request);
  if (!parsed.ok) return parsed.response;

  const email = trimString(parsed.body.email).toLowerCase();
  const password = typeof parsed.body.password === 'string' ? parsed.body.password : '';
  if (!isValidEmail(email)) return error('Valid email is required');
  if (password.length < 8) return error('Password must be at least 8 characters');

  if ((await staffUserCount(context.env.DB)) > 0) {
    return error('Owner account already exists', 409);
  }

  const user = {
    id: newId(),
    email,
    role: 'owner',
  };

  try {
    const result = await context.env.DB.prepare(
      `INSERT INTO staff_users (id, email, password_hash, role, active, created_at)
       SELECT ?, ?, ?, 'owner', 1, ?
       WHERE NOT EXISTS (SELECT 1 FROM staff_users)`,
    )
      .bind(user.id, user.email, await hashPassword(password), nowIso())
      .run();

    if (!result.meta?.changes) {
      return error('Owner account already exists', 409);
    }
  } catch (err) {
    if (String(err).includes('UNIQUE')) {
      return error('Owner account already exists', 409);
    }
    throw err;
  }

  const session = await createSession(context.env.DB, user.id);
  return json(
    { user: publicUser(user) },
    201,
    { 'Set-Cookie': sessionCookie(session.token, context.request, session.maxAgeSeconds) },
  );
}
