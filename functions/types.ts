// Types for Cloudflare Pages Functions

export interface Env {
  DB: D1Database;
  ADMIN_SECRET?: string;
  ASSETS: Fetcher;
}

export type PagesFunction<Env = any> = (context: EventContext<Env, any, any>) => Response | Promise<Response>;
