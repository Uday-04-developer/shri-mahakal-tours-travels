import { clearSessionCookie, deleteSession, readSessionToken } from '../../../_lib/auth.js';
import { json, requireDb } from '../../../_lib/http.js';

export async function onRequestPost(context) {
  const missing = requireDb(context.env);
  if (missing) return missing;

  const token = readSessionToken(context.request);
  await deleteSession(context.env.DB, token);
  return json({ ok: true }, 200, { 'Set-Cookie': clearSessionCookie(context.request) });
}
