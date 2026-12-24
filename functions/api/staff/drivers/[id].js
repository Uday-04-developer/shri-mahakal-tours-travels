import { asBoolInt, error, json, readJson, trimString } from '../../../_lib/http.js';

export async function onRequestGet(context) {
  const driver = await context.env.DB.prepare(
    'SELECT id, name, phone, active, created_at FROM drivers WHERE id = ?',
  )
    .bind(context.params.id)
    .first();
  if (!driver) return error('Driver not found', 404);
  return json({ driver });
}

export async function onRequestPatch(context) {
  const parsed = await readJson(context.request);
  if (!parsed.ok) return parsed.response;

  const current = await context.env.DB.prepare('SELECT * FROM drivers WHERE id = ?')
    .bind(context.params.id)
    .first();
  if (!current) return error('Driver not found', 404);

  const name = parsed.body.name === undefined ? current.name : trimString(parsed.body.name);
  const phone = parsed.body.phone === undefined ? current.phone : trimString(parsed.body.phone);
  const active = asBoolInt(parsed.body.active, current.active);
  if (!name) return error('Driver name is required');
  if (!phone) return error('Driver phone is required');
  if (active === null) return error('active must be true or false');

  await context.env.DB.prepare('UPDATE drivers SET name = ?, phone = ?, active = ? WHERE id = ?')
    .bind(name, phone, active, current.id)
    .run();

  const driver = await context.env.DB.prepare(
    'SELECT id, name, phone, active, created_at FROM drivers WHERE id = ?',
  )
    .bind(current.id)
    .first();

  return json({ driver });
}
