// POST /api/users - Create or update user
// GET /api/users/:id - Get user by ID

import type { PagesFunction, Env } from '../types';

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const db = env.DB;

  try {
    const body = await request.json() as any;
    const { userId, userName } = body;

    // Validate input
    if (!userId || !userName) {
      return jsonResponse({ success: false, error: 'Missing userId or userName' }, 400);
    }

    // Check if user exists
    const existingUser = await db
      .prepare('SELECT * FROM users WHERE user_id = ?')
      .bind(userId)
      .first();

    if (existingUser) {
      // Update existing user
      await db
        .prepare(
          `UPDATE users 
           SET user_name = ?, 
               updated_at = datetime('now')
           WHERE user_id = ?`
        )
        .bind(userName, userId)
        .run();
    } else {
      // Insert new user
      await db
        .prepare(
          `INSERT INTO users (user_id, user_name)
           VALUES (?, ?)`
        )
        .bind(userId, userName)
        .run();
    }

    return jsonResponse({ 
      success: true, 
      data: { userId, userName } 
    });
  } catch (error: any) {
    console.error('Error saving user:', error);
    return jsonResponse({ success: false, error: error.message }, 500);
  }
};

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env, params } = context;
  const db = env.DB;

  try {
    const userId = typeof params?.id === 'string' ? params.id : undefined;

    if (!userId) {
      return jsonResponse({ success: false, error: 'Missing user ID' }, 400);
    }

    // Get user from database
    const user = await db
      .prepare('SELECT * FROM users WHERE user_id = ?')
      .bind(userId)
      .first();

    if (!user) {
      return jsonResponse({ success: false, error: 'User not found' }, 404);
    }

    return jsonResponse({
      success: true,
      data: {
        userId: user.user_id,
        userName: user.user_name,
      },
    });
  } catch (error: any) {
    console.error('Error fetching user:', error);
    return jsonResponse({ success: false, error: error.message }, 500);
  }
};

function jsonResponse(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
