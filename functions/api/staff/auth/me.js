import { getSessionUser } from '../../../_lib/auth.js';
import { error, json, requireDb } from '../../../_lib/http.js';

export async function onRequestGet(context) {
  const missing = requireDb(context.env);
  if (missing) return missing;

  const session = await getSessionUser(context.env.DB, context.request);
  if (!session) return error('Authentication required', 401);
  return json({ user: session.user });
}
