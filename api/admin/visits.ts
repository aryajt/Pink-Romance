// GET /api/admin/visits - Get all visits with details
// GET /api/admin/visits?sessionId=xxx - Get specific visit details

import { sql } from '@vercel/postgres';
import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    return res.status(200).end();
  }

  // Set CORS headers for all requests
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    // Basic authentication check
    const authHeader = req.headers['authorization'];
    if (process.env.ADMIN_SECRET && authHeader !== `Bearer ${process.env.ADMIN_SECRET}`) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    // Handle both /api/admin/visits/:id and /api/admin/visits?sessionId=xxx
    const pathParts = req.url?.split('/') || [];
    const idFromPath = pathParts[pathParts.length - 1];
    const sessionIdFromQuery = req.query.sessionId;
    
    const sessionId = typeof sessionIdFromQuery === 'string' ? sessionIdFromQuery : 
                     (idFromPath !== 'visits' && idFromPath && !idFromPath.includes('?')) ? idFromPath : undefined;

    // Get specific visit details
    if (sessionId) {
      return await getVisitDetails(sessionId, res);
    }

    // Get all visits with aggregated data
    const result = await sql`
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

    return res.status(200).json({
      success: true,
      data: result.rows,
    });
  } catch (error: any) {
    console.error('Error fetching visits:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}

async function getVisitDetails(sessionId: string, res: VercelResponse) {
  try {
    // Get visit info
    const visitResult = await sql`
      SELECT * FROM visits WHERE session_id = ${sessionId}
    `;

    if (visitResult.rows.length === 0) {
      return res.status(404).json({ success: false, error: 'Visit not found' });
    }

    const visit = visitResult.rows[0];

    // Get answers
    const answersResult = await sql`
      SELECT * FROM answers WHERE session_id = ${sessionId} ORDER BY question_number
    `;

    // Get date submission
    const dateSubmissionResult = await sql`
      SELECT * FROM date_submissions WHERE session_id = ${sessionId}
    `;

    // Get all events
    const eventsResult = await sql`
      SELECT * FROM click_events WHERE session_id = ${sessionId} ORDER BY created_at
    `;

    // Count YES and NO clicks
    const yesClicks = eventsResult.rows.filter((e: any) => e.event_type === 'yes_click').length;
    const noClicks = eventsResult.rows.filter((e: any) => e.event_type === 'no_click').length;

    const dateSubmission = dateSubmissionResult.rows[0] || null;

    return res.status(200).json({
      success: true,
      data: {
        ...visit,
        answers: answersResult.rows,
        selected_date: dateSubmission?.selected_date || null,
        selected_time: dateSubmission?.selected_time || null,
        events: eventsResult.rows,
        yes_clicks: yesClicks,
        no_clicks: noClicks,
      },
    });
  } catch (error: any) {
    console.error('Error fetching visit details:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}
