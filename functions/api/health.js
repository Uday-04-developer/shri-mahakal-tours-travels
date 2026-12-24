import { error, json, requireDb } from '../_lib/http.js';

export async function onRequestGet(context) {
  const missing = requireDb(context.env);
  if (missing) return missing;

  try {
    await context.env.DB.prepare('SELECT 1 AS ok').first();
    const vehicles = await context.env.DB.prepare(
      'SELECT COUNT(*) AS count FROM vehicles',
    ).first();
    return json({
      ok: true,
      vehicles: vehicles?.count ?? 0,
    });
  } catch (err) {
    console.error(JSON.stringify({ message: 'health check failed', error: String(err) }));
    return error('Database is not ready', 503);
  }
}
