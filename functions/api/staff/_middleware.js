import { error } from '../../_lib/http.js';
import { getSessionUser } from '../../_lib/auth.js';

const PUBLIC_PATHS = new Set([
  '/api/staff/auth/login',
  '/api/staff/auth/setup',
  '/api/staff/auth/logout',
  '/api/staff/auth/me',
]);

function normalizePath(pathname) {
  if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1);
  return pathname;
}

export async function onRequest(context) {
  const path = normalizePath(new URL(context.request.url).pathname);
  if (PUBLIC_PATHS.has(path)) {
    return context.next();
  }

  if (!context.env.DB) {
    return error('Database binding DB is not configured', 503);
  }

  const session = await getSessionUser(context.env.DB, context.request);
  if (!session) {
    return error('Authentication required', 401);
  }

  context.data.user = session.user;
  context.data.sessionToken = session.token;
  return context.next();
}
