// Catch-all route for client-side routing
// This ensures React Router works properly with Cloudflare Pages

export async function onRequest(context: any) {
  const { request, env, next } = context;
  const url = new URL(request.url);

  // Let API routes pass through
  if (url.pathname.startsWith('/api/')) {
    return next();
  }

  // For all other routes, serve the index.html (SPA routing)
  try {
    // Try to fetch the asset first
    const response = await env.ASSETS.fetch(request);
    
    // If asset found, return it
    if (response.status < 400) {
      return response;
    }

    // Otherwise serve index.html for client-side routing
    const indexResponse = await env.ASSETS.fetch(new URL('/', request.url));
    return new Response(indexResponse.body, {
      headers: {
        'Content-Type': 'text/html',
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error) {
    // If anything fails, try to serve index.html
    return env.ASSETS.fetch(new URL('/', request.url));
  }
}
