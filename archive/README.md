# Archived Cloudflare Configuration

This directory contains the original Cloudflare deployment configuration files that were used before migrating to Vercel.

## Files

- `wrangler.toml` - Cloudflare Workers/Pages configuration
- `wrangler.jsonc.backup` - Backup of Cloudflare configuration
- `CLOUDFLARE_PAGES_DEPLOYMENT.md` - Original Cloudflare deployment guide

## Migration

This project was migrated from:
- **Cloudflare Pages** → **Vercel**
- **Cloudflare D1 (SQLite)** → **Vercel Postgres (PostgreSQL)**
- **Cloudflare Workers** → **Vercel Serverless Functions**

The original `functions/` directory API routes have been converted to Vercel API routes in the `api/` directory.

## Why Keep These?

These files are preserved for:
1. Reference if you want to deploy back to Cloudflare
2. Understanding the migration path
3. Comparing Cloudflare vs Vercel configurations

## To Deploy on Cloudflare Again

1. Restore these files to the project root
2. Convert `api/` routes back to `functions/` format
3. Update database queries from Postgres to SQLite (D1) syntax
4. Run `npm run deploy` (after updating package.json scripts)

---

For current deployment instructions, see [VERCEL_DEPLOYMENT.md](../VERCEL_DEPLOYMENT.md) in the project root.
