/**
 * Deprecated. Superseded by POST /api/enquiries in TASK-073.
 *
 * Kept because anything already pointing here, a cached page or a bookmarked
 * integration, should not start failing silently. It forwards to the new
 * handler so there is exactly one implementation, and logs so the traffic
 * can be watched and the route eventually removed.
 */
import { POST as handleEngagement } from '../enquiries/route';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  console.warn('[deprecated] POST /api/start-engagement — use /api/enquiries');
  return handleEngagement(req);
}
