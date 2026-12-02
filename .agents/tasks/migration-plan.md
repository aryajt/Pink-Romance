# Implementation Plan: Cloudflare to Vercel Migration

## Migration Overview

This plan migrates the Pink Romance dating application from Cloudflare (Pages Functions + D1) to Vercel (Serverless Functions + Postgres). The migration preserves all features: questionnaire flow, date submissions, admin dashboard, and Persian/RTL support.

**Key Architecture Changes:**
- Database: Cloudflare D1 (SQLite) → Vercel Postgres (PostgreSQL)
- API Functions: Cloudflare Pages Functions → Vercel API Routes
- Deployment: Cloudflare Pages → Vercel
- Frontend: No changes (React + Vite + TypeScript)

---

## Implementation Plan

- [ ] 1. **Install Vercel Postgres dependencies and create database connection utility**
      
      Install `@vercel/postgres` package and create a reusable database client module that uses connection pooling via environment variables (`POSTGRES_URL`).
      
      **Files:**
      - Create: `/home/arya/Desktop/Dating Flirt/lib/db.ts` (Postgres client with connection pooling)
      - Modify: `/home/arya/Desktop/Dating Flirt/package.json` (add `@vercel/postgres` dependency)
      
      **Verify:** Run `npm install` and confirm `@vercel/postgres` is installed. Run `tsc --noEmit` to verify the TypeScript compiles without errors.

- [ ] 2. **Convert D1/SQLite migrations to Postgres SQL syntax**
      
      Rewrite migration files to use Postgres syntax: replace `INTEGER PRIMARY KEY AUTOINCREMENT` with `SERIAL PRIMARY KEY`, change `datetime('now')` to `CURRENT_TIMESTAMP`, update `TEXT` columns to appropriate Postgres types (`VARCHAR`, `TEXT`, `TIMESTAMP WITH TIME ZONE`), and ensure all foreign key constraints are compatible.
      
      **Files:**
      - Modify: `/home/arya/Desktop/Dating Flirt/migrations/0001_initial_schema.sql`
      - Modify: `/home/arya/Desktop/Dating Flirt/migrations/0002_add_users_table.sql`
      - Create: `/home/arya/Desktop/Dating Flirt/migrations/apply-migrations.sql` (combined migration file for Vercel Postgres)
      
      **Verify:** Use a Postgres SQL validator or run the SQL against a local Postgres instance using `psql` to confirm syntax is valid. Expected output: tables created without errors.

- [ ] 3. **Create Vercel API route for user management (POST /api/users and GET /api/users/[id])**
      
      Convert `/home/arya/Desktop/Dating Flirt/functions/api/users.ts` from Cloudflare Pages Function format to Vercel API route. Replace D1 `env.DB` with Postgres `sql` from `@vercel/postgres`. Use Vercel's `NextRequest` and `NextResponse` or standard Node.js request/response handlers. Keep the same logic: upsert user on POST, fetch user on GET.
      
      **Files:**
      - Create: `/home/arya/Desktop/Dating Flirt/api/users.ts` (POST handler for user creation/update)
      - Create: `/home/arya/Desktop/Dating Flirt/api/users/[id].ts` (GET handler for user retrieval)
      
      **Verify:** Run `tsc --noEmit` to confirm TypeScript compiles. Deploy to Vercel preview and test with `curl -X POST https://preview-url.vercel.app/api/users -H "Content-Type: application/json" -d '{"userId":"test1","userName":"تست"}'` and `curl https://preview-url.vercel.app/api/users/test1`.

- [ ] 4. **Create Vercel API route for visits (POST /api/visits and POST /api/visits/complete)**
      
      Convert `/home/arya/Desktop/Dating Flirt/functions/api/visits.ts` to Vercel format. Handle both create visit and complete visit endpoints. Replace D1 queries with Postgres parameterized queries using `sql` tagged template.
      
      **Files:**
      - Create: `/home/arya/Desktop/Dating Flirt/api/visits.ts` (POST handler)
      - Create: `/home/arya/Desktop/Dating Flirt/api/visits/complete.ts` (POST handler for completion)
      
      **Verify:** Run `tsc --noEmit`. Deploy to Vercel preview and test creating a visit with curl, then completing it.

- [ ] 5. **Create Vercel API routes for answers, events, and date submissions**
      
      Convert the remaining simple POST endpoints from Cloudflare format to Vercel format, using the same pattern as previous steps. These are straightforward INSERT operations.
      
      **Files:**
      - Create: `/home/arya/Desktop/Dating Flirt/api/answers.ts` (from `/functions/api/answers.ts`)
      - Create: `/home/arya/Desktop/Dating Flirt/api/events.ts` (from `/functions/api/events.ts`)
      - Create: `/home/arya/Desktop/Dating Flirt/api/date-submissions.ts` (from `/functions/api/date-submissions.ts`)
      
      **Verify:** Run `tsc --noEmit`. Deploy to Vercel preview and test each endpoint with sample POST data using curl.

- [ ] 6. **Create Vercel API routes for admin endpoints (stats, visits, export)**
      
      Convert admin endpoints from `/home/arya/Desktop/Dating Flirt/functions/api/admin/*.ts` to Vercel format. Keep authentication logic using `ADMIN_SECRET` from environment variables. Update SQL queries to Postgres syntax (especially aggregate queries and LEFT JOINs). For export.ts, generate CSV the same way.
      
      **Files:**
      - Create: `/home/arya/Desktop/Dating Flirt/api/admin/stats.ts` (from `/functions/api/admin/stats.ts`)
      - Create: `/home/arya/Desktop/Dating Flirt/api/admin/visits.ts` (from `/functions/api/admin/visits.ts`)
      - Create: `/home/arya/Desktop/Dating Flirt/api/admin/visits/[sessionId].ts` (GET specific visit details)
      - Create: `/home/arya/Desktop/Dating Flirt/api/admin/export.ts` (from `/functions/api/admin/export.ts`)
      
      **Verify:** Run `tsc --noEmit`. Deploy to Vercel preview and test admin endpoints with Authorization header: `curl https://preview-url.vercel.app/api/admin/stats -H "Authorization: Bearer test-secret"`.

- [ ] 7. **Create vercel.json configuration for routing and CORS**
      
      Create `vercel.json` to handle SPA routing (serve `index.html` for all non-API routes), configure CORS headers to match the existing `_middleware.ts` behavior, and set appropriate cache headers.
      
      **Files:**
      - Create: `/home/arya/Desktop/Dating Flirt/vercel.json`
      
      **Verify:** Validate JSON syntax with `cat vercel.json | jq .`. After deployment, test that navigating to `/report` or `/?id=1` serves the SPA correctly, and that CORS headers are present on API responses.

- [ ] 8. **Update environment variables documentation and .env.example**
      
      Replace Cloudflare-specific environment variable documentation with Vercel/Postgres equivalents. Document `POSTGRES_URL`, `POSTGRES_URL_NON_POOLING`, and `ADMIN_SECRET`. Provide setup instructions for connecting Vercel Postgres.
      
      **Files:**
      - Modify: `/home/arya/Desktop/Dating Flirt/.env.example`
      
      **Verify:** Read the file to confirm all required variables are documented with clear descriptions.

- [ ] 9. **Update package.json scripts for Vercel deployment**
      
      Remove Cloudflare-specific scripts (`deploy`, `d1:*`, `worker:*`). Add Vercel-specific scripts if needed (e.g., `vercel:dev` for local testing with `vercel dev`). Keep existing `dev`, `build`, and `preview` scripts as they work with Vercel.
      
      **Files:**
      - Modify: `/home/arya/Desktop/Dating Flirt/package.json`
      
      **Verify:** Run `npm run build` to confirm the build still works. Run `npm run dev` to confirm Vite dev server starts.

- [ ] 10. **Create VERCEL_DEPLOYMENT.md with complete deployment guide**
       
       Write a comprehensive deployment guide in both English and Persian. Include: 1) Creating a Vercel account and installing Vercel CLI, 2) Creating Vercel Postgres database and running migrations, 3) Connecting GitHub repo to Vercel, 4) Configuring environment variables, 5) Testing the deployed application, 6) Troubleshooting common issues.
       
       **Files:**
       - Create: `/home/arya/Desktop/Dating Flirt/VERCEL_DEPLOYMENT.md`
       
       **Verify:** Read through the guide to ensure all steps are clear and complete. Verify migration SQL commands are correct.

- [ ] 11. **Update README.md with Vercel deployment information**
       
       Update the main README to reflect Vercel as the deployment target. Replace Cloudflare references with Vercel equivalents. Update tech stack section. Add a note about the migration from Cloudflare. Keep existing feature descriptions.
       
       **Files:**
       - Modify: `/home/arya/Desktop/Dating Flirt/README.md`
       
       **Verify:** Read the updated README to ensure consistency and clarity.

- [ ] 12. **Archive Cloudflare-specific files**
       
       Move `wrangler.toml`, `wrangler.jsonc.backup`, and Cloudflare deployment docs to an `archive/` directory for reference. Remove the `functions/` directory and `functions/types.ts` as they're replaced by the `api/` directory.
       
       **Files:**
       - Create: `/home/arya/Desktop/Dating Flirt/archive/` directory
       - Move: `wrangler.toml`, `wrangler.jsonc.backup`, `CLOUDFLARE_PAGES_DEPLOYMENT.md` to `archive/`
       - Remove: `/home/arya/Desktop/Dating Flirt/functions/` directory (after confirming all functions are converted)
       
       **Verify:** Run `ls functions/` to confirm it no longer exists. Run `ls archive/` to confirm Cloudflare files are preserved.

- [ ] 13. **Update TypeScript configuration for Vercel API routes**
       
       Update `tsconfig.json` to include the new `api/` directory and ensure Node.js types are available for API route handlers. Remove `@cloudflare/workers-types` and add Node.js types if needed.
       
       **Files:**
       - Modify: `/home/arya/Desktop/Dating Flirt/tsconfig.json`
       - Modify: `/home/arya/Desktop/Dating Flirt/package.json` (remove `@cloudflare/workers-types`, add `@types/node` if needed)
       
       **Verify:** Run `tsc --noEmit` to confirm all TypeScript in both `src/` and `api/` compiles without errors.

- [ ] 14. **Create migration execution script for Vercel Postgres**
       
       Create a Node.js script that connects to Vercel Postgres and executes the migration SQL. This can be run locally or via Vercel CLI to set up the database schema.
       
       **Files:**
       - Create: `/home/arya/Desktop/Dating Flirt/scripts/run-migrations.js`
       
       **Verify:** Run the script locally against a test Postgres database (if available) or validate the SQL syntax and connection logic by code review. Expected: script connects, runs migrations, reports success.

- [ ] 15. **Final build verification and deployment checklist**
       
       Run the complete build process (`npm run build`) and verify the output. Check that all TypeScript compiles, all dependencies are installed, and the dist folder is generated correctly. Create a deployment checklist document.
       
       **Files:**
       - Create: `/home/arya/Desktop/Dating Flirt/DEPLOYMENT_CHECKLIST_VERCEL.md`
       
       **Verify:** Run `npm run build` and confirm exit code 0. Check `dist/` contains `index.html` and bundled assets. Run `tsc --noEmit` to confirm no TypeScript errors across the entire project.

---

## Database Migration Strategy

### SQLite to Postgres Conversion Rules

1. **Primary Keys:**
   - SQLite: `INTEGER PRIMARY KEY AUTOINCREMENT`
   - Postgres: `SERIAL PRIMARY KEY` or `BIGSERIAL PRIMARY KEY`

2. **Timestamps:**
   - SQLite: `TEXT` with `datetime('now')`
   - Postgres: `TIMESTAMP WITH TIME ZONE` with `CURRENT_TIMESTAMP`

3. **Text Fields:**
   - SQLite: `TEXT` (unlimited)
   - Postgres: `TEXT` (unlimited) or `VARCHAR(n)` (limited)
   - Use `TEXT` for user-generated content, `VARCHAR` for IDs and names

4. **Indexes:**
   - Syntax is compatible, but verify index names don't conflict

5. **Foreign Keys:**
   - Both support `FOREIGN KEY` constraints, syntax is compatible

### Migration Execution Plan

1. Create Vercel Postgres database via Vercel dashboard
2. Get connection string (`POSTGRES_URL`)
3. Run combined migration file using Vercel CLI or psql:
   ```bash
   psql $POSTGRES_URL -f migrations/apply-migrations.sql
   ```
4. Verify tables exist:
   ```sql
   SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
   ```

---

## API Conversion Strategy

### Cloudflare to Vercel Handler Pattern

**Cloudflare Pages Function:**
```typescript
import type { PagesFunction, Env } from '../types';

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const db = env.DB;
  // D1 queries...
};
```

**Vercel API Route:**
```typescript
import { sql } from '@vercel/postgres';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  // Postgres queries...
}
```

### Key Differences

1. **Request/Response:**
   - Cloudflare: Web-standard `Request`/`Response` objects
   - Vercel: Express-style `req`/`res` objects (or standard Node.js http)

2. **Database Access:**
   - Cloudflare: `env.DB.prepare().bind().run()`
   - Vercel: `await sql\`SELECT ...\`` (tagged template)

3. **Environment Variables:**
   - Cloudflare: `env.VARIABLE_NAME`
   - Vercel: `process.env.VARIABLE_NAME`

4. **Routing:**
   - Cloudflare: `onRequestGet`, `onRequestPost` exports
   - Vercel: Check `req.method` or use Next.js API route handlers

---

## Files to Create

### New API Routes (in /api directory)
- `/api/users.ts` - User upsert (POST)
- `/api/users/[id].ts` - User retrieval (GET)
- `/api/visits.ts` - Visit creation (POST)
- `/api/visits/complete.ts` - Visit completion (POST)
- `/api/answers.ts` - Answer submission (POST)
- `/api/events.ts` - Event tracking (POST)
- `/api/date-submissions.ts` - Date submission (POST)
- `/api/admin/stats.ts` - Admin statistics (GET)
- `/api/admin/visits.ts` - Admin visits list (GET)
- `/api/admin/visits/[sessionId].ts` - Visit details (GET)
- `/api/admin/export.ts` - CSV export (GET)

### New Configuration Files
- `/lib/db.ts` - Postgres connection utility
- `/vercel.json` - Vercel platform configuration
- `/scripts/run-migrations.js` - Migration execution script

### New Documentation Files
- `/VERCEL_DEPLOYMENT.md` - Vercel deployment guide
- `/DEPLOYMENT_CHECKLIST_VERCEL.md` - Deployment checklist
- `/archive/` - Archive directory for Cloudflare files

---

## Files to Modify

- `/package.json` - Update dependencies and scripts
- `/tsconfig.json` - Update types and includes
- `/.env.example` - Update environment variable documentation
- `/README.md` - Update deployment information
- `/migrations/0001_initial_schema.sql` - Convert to Postgres syntax
- `/migrations/0002_add_users_table.sql` - Convert to Postgres syntax

---

## Files to Remove/Archive

- `/functions/` - Entire directory (replaced by `/api`)
- `/wrangler.toml` - Cloudflare configuration
- `/wrangler.jsonc.backup` - Cloudflare configuration backup
- Remove `@cloudflare/workers-types` from package.json
- Archive (don't delete): `/CLOUDFLARE_PAGES_DEPLOYMENT.md`

---

## Frontend Changes

**NO frontend changes required!** The API contract remains identical:
- All endpoints stay at `/api/*` paths
- Request/response formats unchanged
- API service layer (`/src/services/api.ts`) works without modification

---

## Testing Strategy

After each step, verify:

1. **TypeScript compilation:** `tsc --noEmit`
2. **Build success:** `npm run build`
3. **Local development:** `npm run dev` (Vite still works)
4. **API testing:** Deploy to Vercel preview, test with curl/Postman
5. **Full flow testing:** Test questionnaire → date submission → admin view

---

## Deployment Checklist

### Prerequisites
- [ ] Vercel account created
- [ ] Vercel CLI installed (`npm i -g vercel`)
- [ ] GitHub repo connected to Vercel

### Database Setup
- [ ] Vercel Postgres database created
- [ ] `POSTGRES_URL` obtained from Vercel dashboard
- [ ] Migrations executed successfully
- [ ] Tables verified in Vercel Postgres dashboard

### Environment Variables (Set in Vercel Dashboard)
- [ ] `POSTGRES_URL` (automatically set by Vercel Postgres)
- [ ] `ADMIN_SECRET` (optional, for admin auth)

### Deployment
- [ ] Code pushed to GitHub
- [ ] Vercel automatically builds and deploys
- [ ] Build succeeds
- [ ] Environment variables configured

### Verification
- [ ] Homepage loads: `https://your-app.vercel.app`
- [ ] Setup page works: `https://your-app.vercel.app/setup`
- [ ] User creation works
- [ ] Questionnaire flow works
- [ ] Admin dashboard works: `https://your-app.vercel.app/report`
- [ ] CSV export works

---

## Migration Risks and Mitigations

### Risk 1: SQL Syntax Incompatibility
**Mitigation:** Test all converted SQL against a local Postgres instance before deploying.

### Risk 2: Postgres Connection Pooling
**Mitigation:** Use `@vercel/postgres` which handles pooling automatically. For serverless functions, connections are managed per request.

### Risk 3: Response Time Differences
**Mitigation:** D1 is SQLite (local), Postgres is remote. Expect slightly higher latency. Use connection pooling and optimize queries.

### Risk 4: Date/Time Format Differences
**Mitigation:** Test date parsing carefully. Postgres `TIMESTAMP WITH TIME ZONE` stores UTC; convert to local time in application if needed.

### Risk 5: Transaction Handling
**Mitigation:** Current code doesn't use transactions. If adding transactions later, Postgres syntax is straightforward.

---

## Success Criteria

The migration is successful when:

1. ✅ All TypeScript compiles without errors
2. ✅ `npm run build` completes successfully
3. ✅ Vercel deployment succeeds
4. ✅ All API endpoints respond correctly
5. ✅ Database queries execute without errors
6. ✅ Full user flow works: setup → questionnaire → date selection → completion
7. ✅ Admin dashboard shows correct data
8. ✅ CSV export generates valid data
9. ✅ No Cloudflare dependencies remain
10. ✅ Documentation is complete and accurate

---

## Notes

- **Persian/Farsi Support:** No changes needed - frontend handles RTL layout
- **Free Tier:** Vercel free tier is generous for hobby projects
- **Alternative to Vercel Postgres:** Can use Neon.tech (Postgres) free tier with same `pg` client approach
- **Migration Tool:** No need for data migration tool since this is a new deployment (no existing production data to migrate)

---

## Next Steps After Migration

1. Test thoroughly in Vercel preview environment
2. Run through complete user flow multiple times
3. Test admin dashboard with sample data
4. Verify CSV export format is correct
5. Update any external documentation or links
6. Celebrate successful migration! 🎉
