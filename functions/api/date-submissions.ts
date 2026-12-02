// POST /api/date-submissions - Submit date selection

import type { PagesFunction, Env } from '../types';

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const db = env.DB;

  try {
    const body = await request.json() as any;
    const { sessionId, visitorId, visitorName, selectedDate, selectedTime } = body;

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
};

function jsonResponse(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
