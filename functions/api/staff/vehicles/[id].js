import { asBoolInt, error, json, readJson, trimString } from '../../../_lib/http.js';

export async function onRequestGet(context) {
  const vehicle = await context.env.DB.prepare(
    `SELECT id, model, plate, seats_label, image_key, active, sort_order
     FROM vehicles WHERE id = ?`,
  )
    .bind(context.params.id)
    .first();

  if (!vehicle) return error('Vehicle not found', 404);
  return json({ vehicle });
}

export async function onRequestPatch(context) {
  const parsed = await readJson(context.request);
  if (!parsed.ok) return parsed.response;

  const current = await context.env.DB.prepare('SELECT * FROM vehicles WHERE id = ?')
    .bind(context.params.id)
    .first();
  if (!current) return error('Vehicle not found', 404);

  const plate =
    parsed.body.plate === undefined ? current.plate : trimString(parsed.body.plate).toUpperCase();
  if (!plate) return error('Plate is required');

  const active = asBoolInt(parsed.body.active, current.active);
  if (active === null) return error('active must be true or false');

  try {
    await context.env.DB.prepare('UPDATE vehicles SET plate = ?, active = ? WHERE id = ?')
      .bind(plate, active, current.id)
      .run();
  } catch (err) {
    if (String(err).includes('UNIQUE')) return error('That plate is already used', 409);
    throw err;
  }

  const vehicle = await context.env.DB.prepare(
    `SELECT id, model, plate, seats_label, image_key, active, sort_order
     FROM vehicles WHERE id = ?`,
  )
    .bind(current.id)
    .first();

  return json({ vehicle });
}
