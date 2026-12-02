// POST /api/visits - Create a new visit
// POST /api/visits/complete - Mark visit as complete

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
    // Check if this is a completion request
    if (req.url?.endsWith('/complete')) {
      return await handleComplete(req, res);
    }

    // Handle create visit
    return await handleCreate(req, res);
  } catch (error: any) {
    console.error('Error in visits API:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}

async function handleCreate(req: VercelRequest, res: VercelResponse) {
  const { sessionId, visitorId, visitorName } = req.body;

  // Validate input
  if (!sessionId || !visitorId || !visitorName) {
    return res.status(400).json({ success: false, error: 'Missing required fields' });
  }

  // Insert visit
  await sql`
    INSERT INTO visits (session_id, visitor_id, visitor_name, started_at, status)
    VALUES (${sessionId}, ${visitorId}, ${visitorName}, CURRENT_TIMESTAMP, 'in_progress')
  `;

  return res.status(200).json({ success: true });
}

async function handleComplete(req: VercelRequest, res: VercelResponse) {
  const { sessionId } = req.body;

  if (!sessionId) {
    return res.status(400).json({ success: false, error: 'Missing sessionId' });
  }

  await sql`
    UPDATE visits 
    SET completed_at = CURRENT_TIMESTAMP, 
        status = 'completed',
        updated_at = CURRENT_TIMESTAMP
    WHERE session_id = ${sessionId}
  `;

  return res.status(200).json({ success: true });
}
