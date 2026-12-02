// POST /api/visits - Create a new visit
// POST /api/visits/complete - Mark visit as complete

import type { PagesFunction, Env } from '../types';

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const db = env.DB;

  try {
    const url = new URL(request.url);
    
    // Handle completion endpoint
    if (url.pathname.endsWith('/complete')) {
      const body = await request.json() as any;
      const { sessionId } = body;

      if (!sessionId) {
        return jsonResponse({ success: false, error: 'Missing sessionId' }, 400);
      }

      await db
        .prepare(
          `UPDATE visits 
           SET completed_at = datetime('now'), 
               status = 'completed',
               updated_at = datetime('now')
           WHERE session_id = ?`
        )
        .bind(sessionId)
        .run();

      return jsonResponse({ success: true });
    }

    // Handle create endpoint
    const body = await request.json() as any;
    const { sessionId, visitorId, visitorName } = body;

    // Validate input
    if (!sessionId || !visitorId || !visitorName) {
      return jsonResponse({ success: false, error: 'Missing required fields' }, 400);
    }

    // Insert visit
    await db
      .prepare(
        `INSERT INTO visits (session_id, visitor_id, visitor_name, started_at, status)
         VALUES (?, ?, ?, datetime('now'), 'in_progress')`
      )
      .bind(sessionId, visitorId, visitorName)
      .run();

    return jsonResponse({ success: true });
  } catch (error: any) {
    console.error('Error creating visit:', error);
    return jsonResponse({ success: false, error: error.message }, 500);
  }
};

function jsonResponse(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
