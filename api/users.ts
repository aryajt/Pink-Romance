// POST /api/users - Create or update user
// GET /api/users/:id - Get user by ID

import { sql } from '@vercel/postgres';
import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(200).end();
  }

  // Set CORS headers for all requests
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  try {
    if (req.method === 'POST') {
      return await handlePost(req, res);
    } else if (req.method === 'GET') {
      return await handleGet(req, res);
    } else {
      return res.status(405).json({ success: false, error: 'Method not allowed' });
    }
  } catch (error: any) {
    console.error('Error in users API:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
}

async function handlePost(req: VercelRequest, res: VercelResponse) {
  const { userId, userName } = req.body;

  // Validate input
  if (!userId || !userName) {
    return res.status(400).json({ success: false, error: 'Missing userId or userName' });
  }

  // Check if user exists
  const existingUser = await sql`
    SELECT * FROM users WHERE user_id = ${userId}
  `;

  if (existingUser.rows.length > 0) {
    // Update existing user
    await sql`
      UPDATE users 
      SET user_name = ${userName}, 
          updated_at = CURRENT_TIMESTAMP
      WHERE user_id = ${userId}
    `;
  } else {
    // Insert new user
    await sql`
      INSERT INTO users (user_id, user_name)
      VALUES (${userId}, ${userName})
    `;
  }

  return res.status(200).json({
    success: true,
    data: { userId, userName },
  });
}

async function handleGet(req: VercelRequest, res: VercelResponse) {
  // Handle both /api/users/:id and /api/users?id=xxx
  const pathParts = req.url?.split('/') || [];
  const idFromPath = pathParts[pathParts.length - 1];
  const idFromQuery = req.query.id;
  
  const userId = typeof idFromQuery === 'string' ? idFromQuery : 
                 (idFromPath !== 'users' && idFromPath) ? idFromPath : undefined;

  if (!userId) {
    return res.status(400).json({ success: false, error: 'Missing user ID' });
  }

  // Get user from database
  const result = await sql`
    SELECT * FROM users WHERE user_id = ${userId}
  `;

  if (result.rows.length === 0) {
    return res.status(404).json({ success: false, error: 'User not found' });
  }

  const user = result.rows[0];

  return res.status(200).json({
    success: true,
    data: {
      userId: user.user_id,
      userName: user.user_name,
    },
  });
}
