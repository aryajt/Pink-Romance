// GET /api/admin/export - Export visits as CSV

import type { PagesFunction, Env } from '../../types';

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const db = env.DB;

  try {
    // Basic authentication check
    const authHeader = request.headers.get('Authorization');
    if (env.ADMIN_SECRET && authHeader !== `Bearer ${env.ADMIN_SECRET}`) {
      return new Response('Unauthorized', { status: 401 });
    }

    // Get all visits with details
    const query = `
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

    const result = await db.prepare(query).all();
    const visits = result.results || [];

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

    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="pink-romance-export.csv"',
      },
    });
  } catch (error: any) {
    console.error('Error exporting CSV:', error);
    return new Response('Export failed', { status: 500 });
  }
};
