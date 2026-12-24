import { requireOwner, revokeUserSessions } from '../../../_lib/auth.js';
import { error, json } from '../../../_lib/http.js';

const USER_COLUMNS = 'id, email, role, active, created_at';

export async function onRequestDelete(context) {
  const denied = requireOwner(context.data.user);
  if (denied) return denied;

  const userId = context.params.id;
  if (userId === context.data.user.id) {
    return error('You cannot remove your own account', 400);
  }

  const user = await context.env.DB.prepare(
    `SELECT ${USER_COLUMNS} FROM staff_users WHERE id = ?`,
  )
    .bind(userId)
    .first();

  if (!user) return error('Staff account not found', 404);
  if (user.role === 'owner') return error('Owner accounts cannot be removed', 403);

  if (user.active === 1) {
    await context.env.DB.prepare('UPDATE staff_users SET active = 0 WHERE id = ?').bind(user.id).run();
    await revokeUserSessions(context.env.DB, user.id);
  }

  const updated = await context.env.DB.prepare(
    `SELECT ${USER_COLUMNS} FROM staff_users WHERE id = ?`,
  )
    .bind(user.id)
    .first();

  return json({ user: updated });
}
