import { error, nowIso } from './http.js';

const COOKIE_NAME = 'staff_session';
const SESSION_DAYS = 14;
const PBKDF2_ITERATIONS = 100000;
const encoder = new TextEncoder();

function bytesToHex(bytes) {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i += 1) {
    bytes[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

async function pbkdf2(password, salt, iterations) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt,
      iterations,
    },
    key,
    256,
  );
  return new Uint8Array(bits);
}

export async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await pbkdf2(password, salt, PBKDF2_ITERATIONS);
  return `pbkdf2$${PBKDF2_ITERATIONS}$${bytesToHex(salt)}$${bytesToHex(hash)}`;
}

export async function verifyPassword(password, stored) {
  const parts = String(stored ?? '').split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2') return false;

  const iterations = Number(parts[1]);
  if (!Number.isInteger(iterations) || iterations < 1) return false;

  const salt = hexToBytes(parts[2]);
  const expected = hexToBytes(parts[3]);
  const actual = await pbkdf2(password, salt, iterations);
  if (actual.length !== expected.length) return false;

  const actualHash = await crypto.subtle.digest('SHA-256', actual);
  const expectedHash = await crypto.subtle.digest('SHA-256', expected);
  return crypto.subtle.timingSafeEqual(actualHash, expectedHash);
}

function cookieSecure(request) {
  return new URL(request.url).protocol === 'https:';
}

export function sessionCookie(token, request, maxAgeSeconds) {
  const parts = [
    `${COOKIE_NAME}=${token}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (cookieSecure(request)) parts.push('Secure');
  return parts.join('; ');
}

export function clearSessionCookie(request) {
  return sessionCookie('', request, 0);
}

export function readSessionToken(request) {
  const header = request.headers.get('Cookie') || '';
  const cookies = header.split(';');
  for (const cookie of cookies) {
    const [name, ...rest] = cookie.trim().split('=');
    if (name === COOKIE_NAME) return rest.join('=');
  }
  return null;
}

export function publicUser(row) {
  return {
    id: row.id,
    email: row.email,
    role: row.role,
  };
}

export async function createSession(db, userId) {
  const token = bytesToHex(crypto.getRandomValues(new Uint8Array(32)));
  const createdAt = nowIso();
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await db
    .prepare(
      'INSERT INTO staff_sessions (id, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)',
    )
    .bind(token, userId, expires.toISOString(), createdAt)
    .run();
  return { token, maxAgeSeconds: SESSION_DAYS * 24 * 60 * 60 };
}

export async function deleteSession(db, token) {
  if (!token) return;
  await db.prepare('DELETE FROM staff_sessions WHERE id = ?').bind(token).run();
}

export async function getSessionUser(db, request) {
  const token = readSessionToken(request);
  if (!token) return null;

  const row = await db
    .prepare(
      `SELECT u.id, u.email, u.role, u.active, s.expires_at
       FROM staff_sessions s
       JOIN staff_users u ON u.id = s.user_id
       WHERE s.id = ?`,
    )
    .bind(token)
    .first();

  if (!row || row.active !== 1) return null;
  if (row.expires_at <= nowIso()) {
    await deleteSession(db, token);
    return null;
  }

  return { token, user: publicUser(row) };
}

export async function requireUser(context) {
  const missing = !context.env.DB ? error('Database binding DB is not configured', 503) : null;
  if (missing) return { response: missing };

  const session = await getSessionUser(context.env.DB, context.request);
  if (!session) return { response: error('Authentication required', 401) };
  return session;
}

export function requireOwner(user) {
  if (!user || user.role !== 'owner') {
    return error('Owner access required', 403);
  }
  return null;
}

export async function revokeUserSessions(db, userId) {
  await db.prepare('DELETE FROM staff_sessions WHERE user_id = ?').bind(userId).run();
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
