import { hashPassword, isValidEmail, requireOwner } from '../../../_lib/auth.js';
import { error, json, newId, nowIso, readJson, trimString } from '../../../_lib/http.js';

const USER_COLUMNS = 'id, email, role, active, created_at';

export async function onRequestGet(context) {
  const denied = requireOwner(context.data.user);
  if (denied) return denied;

  const { results } = await context.env.DB.prepare(
    `SELECT ${USER_COLUMNS} FROM staff_users ORDER BY role ASC, email ASC`,
  ).run();

  return json({ users: results ?? [] });
}

export async function onRequestPost(context) {
  const denied = requireOwner(context.data.user);
  if (denied) return denied;

  const parsed = await readJson(context.request);
  if (!parsed.ok) return parsed.response;

  const email = trimString(parsed.body.email).toLowerCase();
  const password = typeof parsed.body.password === 'string' ? parsed.body.password : '';
  if (!isValidEmail(email)) return error('Valid email is required');
  if (password.length < 8) return error('Password must be at least 8 characters');

  const existing = await context.env.DB.prepare(
    `SELECT ${USER_COLUMNS} FROM staff_users WHERE email = ?`,
  )
    .bind(email)
    .first();

  if (existing?.active === 1) {
    return error('That email already has a staff account', 409);
  }

  const passwordHash = await hashPassword(password);

  if (existing) {
    if (existing.role === 'owner') {
      return error('Owner accounts cannot be recreated from this screen', 409);
    }

    await context.env.DB.prepare(
      'UPDATE staff_users SET password_hash = ?, active = 1 WHERE id = ?',
    )
      .bind(passwordHash, existing.id)
      .run();

    const user = await context.env.DB.prepare(
      `SELECT ${USER_COLUMNS} FROM staff_users WHERE id = ?`,
    )
      .bind(existing.id)
      .first();

    return json({ user }, 200);
  }

  const user = {
    id: newId(),
    email,
    role: 'staff',
    active: 1,
    created_at: nowIso(),
  };

  try {
    await context.env.DB.prepare(
      `INSERT INTO staff_users (id, email, password_hash, role, active, created_at)
       VALUES (?, ?, ?, 'staff', 1, ?)`,
    )
      .bind(user.id, user.email, passwordHash, user.created_at)
      .run();
  } catch (err) {
    if (String(err).includes('UNIQUE')) {
      return error('That email already has a staff account', 409);
    }
    throw err;
  }

  return json({ user }, 201);
}
