# Vercel Deployment Guide | راهنمای استقرار در Vercel

This guide walks you through deploying the Pink Romance dating application to Vercel with PostgreSQL database.

این راهنما شما را در استقرار اپلیکیشن Pink Romance در Vercel با پایگاه داده PostgreSQL همراهی می‌کند.

---

## Prerequisites | پیش‌نیازها

- Node.js 18+ installed | نصب Node.js نسخه 18 یا بالاتر
- Git repository (GitHub, GitLab, or Bitbucket) | مخزن Git (GitHub، GitLab یا Bitbucket)
- Vercel account (free) | حساب کاربری Vercel (رایگان)

---

## Step 1: Create Vercel Account | مرحله 1: ایجاد حساب Vercel

1. Go to [vercel.com](https://vercel.com) | به [vercel.com](https://vercel.com) بروید
2. Sign up with GitHub, GitLab, or Bitbucket | با GitHub، GitLab یا Bitbucket ثبت نام کنید
3. Authorize Vercel to access your repositories | به Vercel اجازه دسترسی به مخازن خود را بدهید

---

## Step 2: Push Code to Git | مرحله 2: ارسال کد به Git

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit changes
git commit -m "feat: migrate to Vercel"

# Add remote (replace with your repository URL)
git remote add origin https://github.com/your-username/your-repo.git

# Push to GitHub
git push -u origin main
```

**Persian:**
```bash
# اگر Git را راه‌اندازی نکرده‌اید
git init

# اضافه کردن همه فایل‌ها
git add .

# ثبت تغییرات
git commit -m "feat: migrate to Vercel"

# اضافه کردن مخزن از راه دور (URL مخزن خود را جایگزین کنید)
git remote add origin https://github.com/your-username/your-repo.git

# ارسال به GitHub
git push -u origin main
```

---

## Step 3: Import Project to Vercel | مرحله 3: وارد کردن پروژه به Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard) | به [داشبورد Vercel](https://vercel.com/dashboard) بروید
2. Click **"Add New Project"** | روی **"Add New Project"** کلیک کنید
3. Select your Git repository | مخزن Git خود را انتخاب کنید
4. Configure project:
   - **Framework Preset:** Other | **Framework Preset:** Other
   - **Build Command:** `npm run build` | **Build Command:** `npm run build`
   - **Output Directory:** `dist` | **Output Directory:** `dist`
5. Click **"Deploy"** | روی **"Deploy"** کلیک کنید

**Note:** First deployment will fail because database is not set up yet. This is expected.

**توجه:** اولین استقرار با خطا مواجه خواهد شد چون پایگاه داده هنوز راه‌اندازی نشده است. این طبیعی است.

---

## Step 4: Create Vercel Postgres Database | مرحله 4: ایجاد پایگاه داده Postgres در Vercel

1. In your Vercel project dashboard, go to **Storage** tab | در داشبورد پروژه Vercel، به تب **Storage** بروید
2. Click **"Create Database"** | روی **"Create Database"** کلیک کنید
3. Select **"Postgres"** | **"Postgres"** را انتخاب کنید
4. Choose a name for your database (e.g., `pink-romance-db`) | یک نام برای پایگاه داده انتخاب کنید
5. Select the same region as your project | منطقه را مشابه پروژه خود انتخاب کنید
6. Click **"Create"** | روی **"Create"** کلیک کنید
7. Connect the database to your project | پایگاه داده را به پروژه خود متصل کنید

**Vercel will automatically set these environment variables:**
- `POSTGRES_URL` - Connection string with pooling
- `POSTGRES_URL_NON_POOLING` - Direct connection (for migrations)
- `POSTGRES_USER`, `POSTGRES_HOST`, `POSTGRES_PASSWORD`, `POSTGRES_DATABASE`

**Vercel به صورت خودکار این متغیرهای محیطی را تنظیم می‌کند:**
- `POSTGRES_URL` - رشته اتصال با pooling
- `POSTGRES_URL_NON_POOLING` - اتصال مستقیم (برای مهاجرت‌ها)

---

## Step 5: Run Database Migrations | مرحله 5: اجرای مهاجرت‌های پایگاه داده

### Option A: Using Vercel CLI (Recommended) | گزینه الف: با Vercel CLI (توصیه می‌شود)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Link your local project to Vercel project
vercel link

# Pull environment variables (including POSTGRES_URL)
vercel env pull .env.local

# Run migrations
node scripts/run-migrations.js
```

**Persian:**
```bash
# نصب Vercel CLI به صورت سراسری
npm install -g vercel

# ورود به Vercel
vercel login

# اتصال پروژه محلی به پروژه Vercel
vercel link

# دریافت متغیرهای محیطی (شامل POSTGRES_URL)
vercel env pull .env.local

# اجرای مهاجرت‌ها
node scripts/run-migrations.js
```

### Option B: Using Vercel Postgres Dashboard | گزینه ب: با داشبورد Postgres Vercel

1. Go to your Vercel project → **Storage** → Your Postgres database
2. Click **"Query"** tab
3. Copy contents of `migrations/apply-migrations.sql`
4. Paste into the query editor
5. Click **"Run Query"**

**Persian:**
1. به پروژه Vercel خود بروید → **Storage** → پایگاه داده Postgres شما
2. روی تب **"Query"** کلیک کنید
3. محتویات `migrations/apply-migrations.sql` را کپی کنید
4. در ویرایشگر کوئری پیست کنید
5. روی **"Run Query"** کلیک کنید

### Option C: Using psql (Advanced) | گزینه ج: با psql (پیشرفته)

```bash
# Get your POSTGRES_URL from Vercel Dashboard → Storage → Your DB → .env.local tab
# Copy the POSTGRES_URL_NON_POOLING value

# Run migration
psql "YOUR_POSTGRES_URL_NON_POOLING" -f migrations/apply-migrations.sql
```

---

## Step 6: Configure Environment Variables (Optional) | مرحله 6: پیکربندی متغیرهای محیطی (اختیاری)

If you want to protect the admin dashboard with a password:

اگر می‌خواهید داشبورد مدیریت را با رمز عبور محافظت کنید:

1. Go to your Vercel project → **Settings** → **Environment Variables**
2. Add a new variable:
   - **Name:** `ADMIN_SECRET`
   - **Value:** `your-secret-password-here` (choose a strong password)
   - **Environment:** Production, Preview, Development
3. Click **"Save"**

---

## Step 7: Redeploy | مرحله 7: استقرار مجدد

After setting up the database and migrations:

پس از راه‌اندازی پایگاه داده و مهاجرت‌ها:

1. Go to your Vercel project → **Deployments**
2. Click **"Redeploy"** on the latest deployment
3. Wait for deployment to complete

Or push a new commit to trigger automatic deployment:

یا یک commit جدید ارسال کنید تا استقرار خودکار شروع شود:

```bash
git commit --allow-empty -m "chore: redeploy after database setup"
git push
```

---

## Step 8: Test Your Application | مرحله 8: تست اپلیکیشن

1. Visit your Vercel URL: `https://your-project.vercel.app`
2. Test the setup page: `https://your-project.vercel.app/setup`
3. Create a user and test the questionnaire flow
4. Test the admin dashboard: `https://your-project.vercel.app/report`

---

## Verification Checklist | چک‌لیست تایید

- ✅ Homepage loads correctly | صفحه اصلی به درستی بارگذاری می‌شود
- ✅ Setup page works (create user) | صفحه راه‌اندازی کار می‌کند (ایجاد کاربر)
- ✅ Questionnaire flow works | فرایند پرسشنامه کار می‌کند
- ✅ Date selection works | انتخاب تاریخ کار می‌کند
- ✅ Thank you page appears | صفحه تشکر نمایش داده می‌شود
- ✅ Admin dashboard shows stats | داشبورد مدیریت آمار را نمایش می‌دهد
- ✅ CSV export works | خروجی CSV کار می‌کند

---

## Troubleshooting | عیب‌یابی

### Database Connection Error | خطای اتصال به پایگاه داده

**Error:** `Error: connect ETIMEDOUT` or `Database connection failed`

**Solution:**
1. Verify database is connected to your project in Vercel Dashboard
2. Check that migrations have been run successfully
3. Redeploy the project

### API Routes Not Working | مسیرهای API کار نمی‌کنند

**Error:** 404 on `/api/*` endpoints

**Solution:**
1. Ensure `vercel.json` exists in project root
2. Check that `api/` folder is committed to Git
3. Redeploy the project

### Admin Dashboard Unauthorized | داشبورد مدیریت غیرمجاز

**Error:** `Unauthorized` when accessing `/report`

**Solution:**
1. If `ADMIN_SECRET` is set, you need to add it to the URL: `/report?secret=your-secret`
2. Or remove `ADMIN_SECRET` from environment variables for open access (not recommended for production)

### Build Fails | خطای ساخت

**Error:** TypeScript compilation errors

**Solution:**
```bash
# Install dependencies
npm install

# Check for TypeScript errors locally
npm run build

# Fix any errors, then push
git add .
git commit -m "fix: resolve build errors"
git push
```

---

## Local Development | توسعه محلی

To run the project locally with Vercel:

برای اجرای پروژه به صورت محلی با Vercel:

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Link project
vercel link

# Pull environment variables
vercel env pull .env.local

# Run dev server
npm run dev

# In another terminal, run Vercel dev (for API routes)
vercel dev
```

**Note:** `npm run dev` runs Vite (frontend), `vercel dev` runs API routes. You need both for full local development.

**توجه:** `npm run dev` فرانت‌اند را اجرا می‌کند، `vercel dev` مسیرهای API را اجرا می‌کند. برای توسعه کامل محلی به هر دو نیاز دارید.

---

## Alternative: Using Neon.tech (Free Postgres)

If you prefer a different Postgres provider:

1. Create account at [neon.tech](https://neon.tech)
2. Create a new Postgres database
3. Copy the connection string
4. Add to Vercel environment variables:
   - `POSTGRES_URL=your-neon-connection-string`
5. Run migrations using the connection string
6. Redeploy

**Same steps apply, just use Neon connection string instead of Vercel Postgres.**

---

## Costs | هزینه‌ها

- **Vercel:** Free for hobby projects (100GB bandwidth, unlimited sites)
- **Vercel Postgres:** Free tier includes 256MB storage, 60 hours compute per month
- **Upgrades:** Available if you exceed free tier limits

**Both are free for small to medium traffic.**

**هر دو برای ترافیک کم تا متوسط رایگان هستند.**

---

## Support | پشتیبانی

- Vercel Documentation: https://vercel.com/docs
- Vercel Postgres: https://vercel.com/docs/storage/vercel-postgres
- Vercel Support: https://vercel.com/support

---

## Summary | خلاصه

**English:**
1. Push code to Git repository
2. Import project to Vercel
3. Create Vercel Postgres database
4. Run migrations
5. Redeploy
6. Test application

**Persian:**
1. کد را به مخزن Git ارسال کنید
2. پروژه را به Vercel وارد کنید
3. پایگاه داده Postgres Vercel ایجاد کنید
4. مهاجرت‌ها را اجرا کنید
5. استقرار مجدد کنید
6. اپلیکیشن را تست کنید

---

**Congratulations! Your Pink Romance application is now live on Vercel! 🎉**

**تبریک! اپلیکیشن Pink Romance شما اکنون در Vercel زنده است! 🎉**
