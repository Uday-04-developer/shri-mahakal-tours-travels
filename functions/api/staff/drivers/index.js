import { error, json, newId, nowIso, readJson, trimString } from '../../../_lib/http.js';

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const query = (url.searchParams.get('q') || '').trim();
  const includeInactive = url.searchParams.get('include_inactive') === '1';

  let sql = `SELECT id, name, phone, active, created_at FROM drivers WHERE 1 = 1`;
  const binds = [];
  if (!includeInactive) sql += ' AND active = 1';
  if (query) {
    sql += ' AND (name LIKE ? OR phone LIKE ?)';
    const like = `%${query}%`;
    binds.push(like, like);
  }
  sql += ' ORDER BY name ASC';

  const { results } = await context.env.DB.prepare(sql).bind(...binds).run();
  return json({ drivers: results ?? [] });
}

export async function onRequestPost(context) {
  const parsed = await readJson(context.request);
  if (!parsed.ok) return parsed.response;

  const name = trimString(parsed.body.name);
  const phone = trimString(parsed.body.phone);
  if (!name) return error('Driver name is required');
  if (!phone) return error('Driver phone is required');

  const driver = {
    id: newId(),
    name,
    phone,
    active: 1,
    created_at: nowIso(),
  };

  await context.env.DB.prepare(
    'INSERT INTO drivers (id, name, phone, active, created_at) VALUES (?, ?, ?, 1, ?)',
  )
    .bind(driver.id, driver.name, driver.phone, driver.created_at)
    .run();

  return json({ driver }, 201);
}
