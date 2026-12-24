import { json } from '../../../_lib/http.js';

export async function onRequestGet(context) {
  const includeInactive = new URL(context.request.url).searchParams.get('include_inactive') === '1';
  const sql = includeInactive
    ? `SELECT id, model, plate, seats_label, image_key, active, sort_order
       FROM vehicles
       ORDER BY sort_order ASC, plate ASC`
    : `SELECT id, model, plate, seats_label, image_key, active, sort_order
       FROM vehicles
       WHERE active = 1
       ORDER BY sort_order ASC, plate ASC`;

  const { results } = await context.env.DB.prepare(sql).run();
  return json({ vehicles: results ?? [] });
}
