// GET /api/admin/stats - Get dashboard statistics

interface Env {
  DB: D1Database;
  ADMIN_SECRET?: string;
}

export async function onRequestGet(context: any) {
  const { request, env } = context;
  const db: D1Database = env.DB;

  try {
    // Basic authentication check
    // In production, use Cloudflare Access or proper auth
    const authHeader = request.headers.get('Authorization');
    if (env.ADMIN_SECRET && authHeader !== `Bearer ${env.ADMIN_SECRET}`) {
      return jsonResponse({ success: false, error: 'Unauthorized' }, 401);
    }

    // Get total visits
    const totalVisitsResult = await db
      .prepare('SELECT COUNT(*) as count FROM visits')
      .first();
    const totalVisits = totalVisitsResult?.count || 0;

    // Get unique visitors
    const uniqueVisitorsResult = await db
      .prepare('SELECT COUNT(DISTINCT visitor_id) as count FROM visits')
      .first();
    const uniqueVisitors = uniqueVisitorsResult?.count || 0;

    // Get total YES clicks
    const totalYesClicksResult = await db
      .prepare("SELECT COUNT(*) as count FROM click_events WHERE event_type = 'yes_click'")
      .first();
    const totalYesClicks = totalYesClicksResult?.count || 0;

    // Get total NO clicks
    const totalNoClicksResult = await db
      .prepare("SELECT COUNT(*) as count FROM click_events WHERE event_type = 'no_click'")
      .first();
    const totalNoClicks = totalNoClicksResult?.count || 0;

    // Get completed questionnaires
    const completedQuestionnairesResult = await db
      .prepare("SELECT COUNT(*) as count FROM visits WHERE status = 'completed'")
      .first();
    const completedQuestionnaires = completedQuestionnairesResult?.count || 0;

    // Get date submissions
    const dateSubmissionsResult = await db
      .prepare('SELECT COUNT(*) as count FROM date_submissions')
      .first();
    const dateSubmissions = dateSubmissionsResult?.count || 0;

    return jsonResponse({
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
    return jsonResponse({ success: false, error: error.message }, 500);
  }
}

function jsonResponse(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
