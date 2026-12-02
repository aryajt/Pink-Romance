// GET /api/admin/stats - Get dashboard statistics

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

    // Get total visits
    const totalVisitsResult = await sql`SELECT COUNT(*) as count FROM visits`;
    const totalVisits = Number(totalVisitsResult.rows[0]?.count) || 0;

    // Get unique visitors
    const uniqueVisitorsResult = await sql`SELECT COUNT(DISTINCT visitor_id) as count FROM visits`;
    const uniqueVisitors = Number(uniqueVisitorsResult.rows[0]?.count) || 0;

    // Get total YES clicks
    const totalYesClicksResult = await sql`SELECT COUNT(*) as count FROM click_events WHERE event_type = 'yes_click'`;
    const totalYesClicks = Number(totalYesClicksResult.rows[0]?.count) || 0;

    // Get total NO clicks
    const totalNoClicksResult = await sql`SELECT COUNT(*) as count FROM click_events WHERE event_type = 'no_click'`;
    const totalNoClicks = Number(totalNoClicksResult.rows[0]?.count) || 0;

    // Get completed questionnaires
    const completedQuestionnairesResult = await sql`SELECT COUNT(*) as count FROM visits WHERE status = 'completed'`;
    const completedQuestionnaires = Number(completedQuestionnairesResult.rows[0]?.count) || 0;

    // Get date submissions
    const dateSubmissionsResult = await sql`SELECT COUNT(*) as count FROM date_submissions`;
    const dateSubmissions = Number(dateSubmissionsResult.rows[0]?.count) || 0;

    return res.status(200).json({
      success: true,
      data: {
        totalVisits,
        uniqueVisitors,
        totalYesClicks,
        totalNoClicks,
        completedQuestionnaires,
        dateSubmissions,
      },
    });
  } catch (error: any) {
    console.error('Error fetching stats:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}
