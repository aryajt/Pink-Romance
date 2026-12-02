// POST /api/events - Record a click event

import { sql } from '@vercel/postgres';
import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  // Set CORS headers for all requests
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const { sessionId, visitorId, visitorName, eventType, questionNumber, eventData } = req.body;

    // Validate input
    if (!sessionId || !visitorId || !visitorName || !eventType) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    // Insert event
    await sql`
      INSERT INTO click_events (session_id, visitor_id, visitor_name, event_type, question_number, event_data)
      VALUES (${sessionId}, ${visitorId}, ${visitorName}, ${eventType}, ${questionNumber || null}, ${eventData || null})
    `;

    return res.status(200).json({ success: true });
  } catch (error: any) {
    console.error('Error recording event:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}
