import { hashPassword, publicUser } from '../../../_lib/auth.js';
import { error, json, newId, nowIso, readJson, requireDb, trimString } from '../../../_lib/http.js';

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
  if (!email || !email.includes('@')) return error('Valid email is required');
  if (password.length < 8) return error('Password must be at least 8 characters');

  const existing = await context.env.DB.prepare('SELECT COUNT(*) AS count FROM staff_users').first();
  if ((existing?.count ?? 0) > 0) {
    return error('Owner account already exists', 409);
  }

  const user = {
    id: newId(),
    email,
    role: 'owner',
  };

  await context.env.DB.prepare(
    `INSERT INTO staff_users (id, email, password_hash, role, active, created_at)
     VALUES (?, ?, ?, 'owner', 1, ?)`,
  )
    .bind(user.id, user.email, await hashPassword(password), nowIso())
    .run();

  return json({ user: publicUser(user) }, 201);
}
