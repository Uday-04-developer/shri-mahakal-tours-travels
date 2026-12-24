import {
  createSession,
  isValidEmail,
  publicUser,
  sessionCookie,
  verifyPassword,
} from '../../../_lib/auth.js';
import { error, json, readJson, requireDb, trimString } from '../../../_lib/http.js';

export async function onRequestPost(context) {
  const missing = requireDb(context.env);
  if (missing) return missing;

  const parsed = await readJson(context.request);
  if (!parsed.ok) return parsed.response;

  const email = trimString(parsed.body.email).toLowerCase();
  const password = typeof parsed.body.password === 'string' ? parsed.body.password : '';
  if (!email || !password) return error('Email and password are required');
  if (!isValidEmail(email)) return error('Invalid email or password', 401);

  const user = await context.env.DB.prepare(
    'SELECT id, email, role, active, password_hash FROM staff_users WHERE email = ?',
  )
    .bind(email)
    .first();

  const valid = user && user.active === 1 && (await verifyPassword(password, user.password_hash));
  if (!valid) return error('Invalid email or password', 401);

  const session = await createSession(context.env.DB, user.id);
  return json(
    { user: publicUser(user) },
    200,
    { 'Set-Cookie': sessionCookie(session.token, context.request, session.maxAgeSeconds) },
  );
}
