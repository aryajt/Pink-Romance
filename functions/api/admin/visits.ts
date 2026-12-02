// GET /api/admin/visits - Get all visits with details
// GET /api/admin/visits/:sessionId - Get specific visit details

import type { PagesFunction, Env } from '../../types';

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { request, env, params } = context;
  const db = env.DB;

  try {
    // Basic authentication check
    const authHeader = request.headers.get('Authorization');
    if (env.ADMIN_SECRET && authHeader !== `Bearer ${env.ADMIN_SECRET}`) {
      return jsonResponse({ success: false, error: 'Unauthorized' }, 401);
    }

    const sessionId = typeof params?.sessionId === 'string' ? params.sessionId : undefined;

    // Get specific visit details
    if (sessionId) {
      return await getVisitDetails(db, sessionId);
    }

    // Get all visits with aggregated data
    const query = `
      SELECT 
        v.*,
        (SELECT COUNT(*) FROM click_events WHERE session_id = v.session_id AND event_type = 'yes_click') as yes_clicks,
        (SELECT COUNT(*) FROM click_events WHERE session_id = v.session_id AND event_type = 'no_click') as no_clicks,
        ds.selected_date,
        ds.selected_time
      FROM visits v
      LEFT JOIN date_submissions ds ON v.session_id = ds.session_id
      ORDER BY v.started_at DESC
    `;

    const result = await db.prepare(query).all();

    return jsonResponse({
      success: true,
      data: result.results || [],
    });
  } catch (error: any) {
    console.error('Error fetching visits:', error);
    return jsonResponse({ success: false, error: error.message }, 500);
  }
};

async function getVisitDetails(db: D1Database, sessionId: string) {
  try {
    // Get visit info
    const visit = await db
      .prepare('SELECT * FROM visits WHERE session_id = ?')
      .bind(sessionId)
      .first();

    if (!visit) {
      return jsonResponse({ success: false, error: 'Visit not found' }, 404);
    }

    // Get answers
    const answersResult = await db
      .prepare('SELECT * FROM answers WHERE session_id = ? ORDER BY question_number')
      .bind(sessionId)
      .all();

    // Get date submission
    const dateSubmission = await db
      .prepare('SELECT * FROM date_submissions WHERE session_id = ?')
      .bind(sessionId)
      .first();

    // Get all events
    const eventsResult = await db
      .prepare('SELECT * FROM click_events WHERE session_id = ? ORDER BY created_at')
      .bind(sessionId)
      .all();

    // Count YES and NO clicks
    const yesClicks = eventsResult.results?.filter((e: any) => e.event_type === 'yes_click').length || 0;
    const noClicks = eventsResult.results?.filter((e: any) => e.event_type === 'no_click').length || 0;

    return jsonResponse({
      success: true,
      data: {
        ...visit,
        answers: answersResult.results || [],
        selected_date: dateSubmission?.selected_date || null,
        selected_time: dateSubmission?.selected_time || null,
        events: eventsResult.results || [],
        yes_clicks: yesClicks,
        no_clicks: noClicks,
      },
    });
  } catch (error: any) {
    console.error('Error fetching visit details:', error);
    return jsonResponse({ success: false, error: error.message }, 500);
  }
}

function jsonResponse(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
