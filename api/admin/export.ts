// GET /api/admin/export - Export visits as CSV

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
      return res.status(401).send('Unauthorized');
    }

    // Get all visits with details
    const result = await sql`
      SELECT 
        v.visitor_id,
        v.visitor_name,
        v.session_id,
        v.started_at,
        v.completed_at,
        v.status,
        (SELECT COUNT(*) FROM click_events WHERE session_id = v.session_id AND event_type = 'yes_click') as yes_clicks,
        (SELECT COUNT(*) FROM click_events WHERE session_id = v.session_id AND event_type = 'no_click') as no_clicks,
        ds.selected_date,
        ds.selected_time,
        ds.submitted_at
      FROM visits v
      LEFT JOIN date_submissions ds ON v.session_id = ds.session_id
      ORDER BY v.started_at DESC
    `;

    const visits = result.rows;

    // Build CSV
    const headers = [
      'Visitor ID',
      'Visitor Name',
      'Session ID',
      'Started At',
      'Completed At',
      'Status',
      'YES Clicks',
      'NO Clicks',
      'Selected Date',
      'Selected Time',
      'Submitted At',
    ];

    let csv = headers.join(',') + '\n';

    for (const visit of visits) {
      const row = [
        visit.visitor_id,
        `"${visit.visitor_name}"`,
        visit.session_id,
        visit.started_at,
        visit.completed_at || '',
        visit.status,
        visit.yes_clicks || 0,
        visit.no_clicks || 0,
        visit.selected_date || '',
        visit.selected_time || '',
        visit.submitted_at || '',
      ];
      csv += row.join(',') + '\n';
    }

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="pink-romance-export.csv"');
    return res.status(200).send(csv);
  } catch (error: any) {
    console.error('Error exporting CSV:', error);
    return res.status(500).send('Export failed');
  }
}
