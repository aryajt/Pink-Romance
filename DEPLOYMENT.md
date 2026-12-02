# 🚀 Deployment Guide - Pink Romance

Complete step-by-step guide to deploy Pink Romance on Cloudflare.

## Prerequisites

- Node.js 18+ installed
- Cloudflare account (free tier works!)
- Git installed
- Wrangler CLI installed (`npm install -g wrangler`)

## Step 1: Prepare Your Project

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Login to Cloudflare**
   ```bash
   wrangler login
   ```
   This will open a browser window to authenticate.

## Step 2: Create D1 Database

1. **Create the database**
   ```bash
   wrangler d1 create pink-romance-db
   ```

2. **Copy the output**, which looks like:
   ```
   ✅ Successfully created DB 'pink-romance-db'
   
   [[d1_databases]]
   binding = "DB"
   database_name = "pink-romance-db"
   database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
   ```

3. **Update `wrangler.jsonc`** with your database ID:
   ```jsonc
   "d1_databases": [
     {
       "binding": "DB",
       "database_name": "pink-romance-db",
       "database_id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"  // Your ID here
     }
   ]
   ```

## Step 3: Run Database Migrations

```bash
wrangler d1 migrations apply pink-romance-db
```

You should see:
```
✅ Successfully applied 1 migration
```

## Step 4: Build the Application

```bash
npm run build
```

This creates the `dist/` folder with your built application.

## Step 5: Deploy to Cloudflare Pages

### Option A: Deploy via Wrangler (Recommended)

```bash
wrangler pages deploy dist --project-name=pink-romance
```

Follow the prompts to create your project.

### Option B: Deploy via Cloudflare Dashboard

1. **Go to Cloudflare Dashboard**
   - Navigate to "Workers & Pages"
   - Click "Create application"
   - Choose "Pages" > "Connect to Git"

2. **Connect your repository**
   - Authorize GitHub/GitLab
   - Select your repository
   - Click "Begin setup"

3. **Configure build settings**
   - Framework preset: `None`
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`

4. **Click "Save and Deploy"**

## Step 6: Bind D1 Database to Pages

1. **Go to your Pages project**
   - Workers & Pages > pink-romance

2. **Navigate to Settings**
   - Settings > Functions

3. **Add D1 binding**
   - Scroll to "D1 database bindings"
   - Click "Add binding"
   - Variable name: `DB`
   - D1 database: Select `pink-romance-db`
   - Click "Save"

4. **Redeploy** (if already deployed)
   - Go to "Deployments"
   - Click "Retry deployment" on latest deployment

## Step 7: Configure Custom Domain (Optional)

1. **Go to Custom domains**
   - Settings > Custom domains
   - Click "Set up a custom domain"

2. **Enter your domain**
   - Example: `romance.yourdomain.com`
   - Cloudflare will configure DNS automatically if your domain is on Cloudflare

## Step 8: Set Up Admin Authentication

### Option A: Cloudflare Access (Recommended for Production)

1. **Enable Cloudflare Access**
   - Go to Zero Trust dashboard
   - Create an application
   - Path: `example.com/report`
   - Configure authentication (email, Google, GitHub, etc.)

### Option B: Simple Secret Token

1. **Add environment variable**
   - Settings > Environment variables
   - Variable name: `ADMIN_SECRET`
   - Value: Your secret token (generate a strong one)
   - Apply to: Production and Preview

2. **Access admin dashboard**
   - Add header: `Authorization: Bearer YOUR_SECRET`
   - Or modify code to use query parameter authentication

### Option C: No Authentication (Development Only)

For testing only - skip authentication setup.

## Step 9: Test Your Deployment

### Test Visitor Flow

1. Visit with query parameters:
   ```
   https://your-domain.pages.dev/?id=1&name=تست
   ```

2. Complete the questionnaire

3. Verify data is saved

### Test Admin Dashboard

1. Visit admin page:
   ```
   https://your-domain.pages.dev/report
   ```

2. Verify statistics appear

3. Check visit details

## Step 10: Verify Database

Check that data is being saved:

```bash
wrangler d1 execute pink-romance-db --command "SELECT COUNT(*) FROM visits"
```

## Common Issues

### 1. "Database not found" error

**Solution:**
- Verify database ID in `wrangler.jsonc`
- Ensure D1 binding is added to Pages project
- Redeploy after adding binding

### 2. "Module not found" in Functions

**Solution:**
- Ensure `functions/` directory is included in deployment
- Check that all required dependencies are in `package.json`
- Verify build output includes `functions/` folder

### 3. CORS errors

**Solution:**
- Check `functions/_middleware.ts` is deployed
- Verify CORS headers in middleware
- Clear browser cache

### 4. Admin page not authenticating

**Solution:**
- Verify `ADMIN_SECRET` environment variable
- Check header format: `Authorization: Bearer TOKEN`
- Or set up Cloudflare Access

### 5. Build fails with TypeScript errors

**Solution:**
```bash
npm install --save-dev @types/react @types/react-dom typescript
npm run build
```

## Production Checklist

Before going live:

- [ ] Database created and migrated
- [ ] D1 binding added to Pages project
- [ ] Custom domain configured (optional)
- [ ] Admin authentication set up
- [ ] Test visitor flow end-to-end
- [ ] Test admin dashboard
- [ ] Verify data persistence
- [ ] Check mobile responsiveness
- [ ] Test with Persian characters
- [ ] Set up monitoring/alerts (optional)

## Monitoring

### View Logs

```bash
wrangler pages deployment tail
```

### View Analytics

- Go to your Pages project
- Navigate to "Analytics"
- Monitor requests, errors, and performance

### Database Usage

```bash
# Check row counts
wrangler d1 execute pink-romance-db --command "SELECT COUNT(*) FROM visits"
wrangler d1 execute pink-romance-db --command "SELECT COUNT(*) FROM click_events"

# View recent visits
wrangler d1 execute pink-romance-db --command "SELECT * FROM visits ORDER BY started_at DESC LIMIT 5"
```

## Scaling Considerations

### Free Tier Limits

- **Pages Functions**: 100,000 requests/day
- **D1 Database**: 5GB storage, 5M reads/day, 100K writes/day
- **Pages Builds**: 500 builds/month

### When to Upgrade

Consider paid plans if you exceed:
- 100+ concurrent visitors
- 10,000+ visits per day
- 1M+ database rows

## Backup Strategy

### Export Data Regularly

```bash
# Export visits
wrangler d1 export pink-romance-db --output backup.sql

# Or use the CSV export from admin dashboard
```

### Automated Backups

Consider setting up:
- Daily CSV exports via GitHub Actions
- Database snapshots (Cloudflare Workers Cron)
- Off-site backup storage

## Updates and Maintenance

### Update Dependencies

```bash
npm update
npm audit fix
```

### Redeploy

```bash
npm run build
wrangler pages deploy dist
```

### Database Migrations

Create new migration files in `migrations/` folder:

```bash
# Example: migrations/0002_add_new_field.sql
ALTER TABLE visits ADD COLUMN new_field TEXT;
```

Apply migrations:
```bash
wrangler d1 migrations apply pink-romance-db
```

## Support

For issues:
1. Check this deployment guide
2. Review README.md
3. Check Cloudflare documentation
4. Review Wrangler logs

---

🎉 **Congratulations!** Your Pink Romance application is now live! 💗
