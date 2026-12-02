// POST /api/events - Record a click event

interface Env {
  DB: D1Database;
}

export async function onRequestPost(context: any) {
  const { request, env } = context;
  const db: D1Database = env.DB;

  try {
    const { sessionId, visitorId, visitorName, eventType, questionNumber, eventData } =
      await request.json();

    // Validate input
    if (!sessionId || !visitorId || !visitorName || !eventType) {
      return jsonResponse({ success: false, error: 'Missing required fields' }, 400);
    }

    // Insert event
    await db
      .prepare(
        `INSERT INTO click_events (session_id, visitor_id, visitor_name, event_type, question_number, event_data)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .bind(sessionId, visitorId, visitorName, eventType, questionNumber || null, eventData || null)
      .run();

    return jsonResponse({ success: true });
  } catch (error: any) {
    console.error('Error recording event:', error);
    return jsonResponse({ success: false, error: error.message }, 500);
  }
}

function jsonResponse(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
