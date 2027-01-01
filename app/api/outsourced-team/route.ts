/**
 * Deprecated. Superseded by POST /api/enquiries/product-team in TASK-073.
 *
 * Forwards rather than duplicating, for the same reason as the engagement
 * alias: one implementation, and a log line so the old path can be retired
 * once nothing is calling it.
 */
import { POST as handleProductTeam } from '../enquiries/product-team/route';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  console.warn('[deprecated] POST /api/outsourced-team — use /api/enquiries/product-team');
  return handleProductTeam(req);
}
