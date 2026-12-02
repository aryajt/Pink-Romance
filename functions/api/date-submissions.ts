// POST /api/date-submissions - Submit date selection

interface Env {
  DB: D1Database;
}

export async function onRequestPost(context: any) {
  const { request, env } = context;
  const db: D1Database = env.DB;

  try {
    const { sessionId, visitorId, visitorName, selectedDate, selectedTime } =
      await request.json();

    // Validate input
    if (!sessionId || !visitorId || !visitorName || !selectedDate || !selectedTime) {
      return jsonResponse({ success: false, error: 'Missing required fields' }, 400);
    }

    // Insert date submission
    await db
      .prepare(
        `INSERT INTO date_submissions (session_id, visitor_id, visitor_name, selected_date, selected_time)
         VALUES (?, ?, ?, ?, ?)`
      )
      .bind(sessionId, visitorId, visitorName, selectedDate, selectedTime)
      .run();

    return jsonResponse({ success: true });
  } catch (error: any) {
    console.error('Error submitting date:', error);
    return jsonResponse({ success: false, error: error.message }, 500);
  }
}

function jsonResponse(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
