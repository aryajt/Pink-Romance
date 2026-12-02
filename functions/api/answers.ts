// POST /api/answers - Save an answer

import type { PagesFunction, Env } from '../types';

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const db = env.DB;

  try {
    const body = await request.json() as any;
    const { sessionId, visitorId, visitorName, questionNumber, questionText, answer } = body;

    // Validate input
    if (!sessionId || !visitorId || !visitorName || !questionNumber || !questionText || !answer) {
      return jsonResponse({ success: false, error: 'Missing required fields' }, 400);
    }

    // Insert answer
    await db
      .prepare(
        `INSERT INTO answers (session_id, visitor_id, visitor_name, question_number, question_text, answer)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .bind(sessionId, visitorId, visitorName, questionNumber, questionText, answer)
      .run();

    return jsonResponse({ success: true });
  } catch (error: any) {
    console.error('Error saving answer:', error);
    return jsonResponse({ success: false, error: error.message }, 500);
  }
};

function jsonResponse(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
