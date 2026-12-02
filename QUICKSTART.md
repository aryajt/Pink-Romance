# ⚡ Quick Start Guide

Get Pink Romance up and running in 5 minutes!

## 1️⃣ Install Dependencies

```bash
npm install
```

## 2️⃣ Create Database

```bash
# Install wrangler globally if not installed
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Create D1 database
wrangler d1 create pink-romance-db
```

**Important:** Copy the `database_id` from the output and update `wrangler.jsonc`

## 3️⃣ Run Migrations

```bash
wrangler d1 migrations apply pink-romance-db
```

## 4️⃣ Start Development

```bash
npm run dev
```

Visit: `http://localhost:3000/?id=1&name=تست`

## 5️⃣ Deploy to Production

```bash
# Build
npm run build

# Deploy
wrangler pages deploy dist --project-name=pink-romance
```

Then:
1. Go to Cloudflare Dashboard
2. Add D1 binding (name: `DB`, database: `pink-romance-db`)
3. Redeploy

## 🎉 Done!

Your app is live at: `https://pink-romance.pages.dev`

### Test URLs

**Visitor URL:**
```
https://pink-romance.pages.dev/?id=1&name=الینا
```

**Admin Dashboard:**
```
https://pink-romance.pages.dev/report
```

## 📚 More Info

- Full guide: See `README.md`
- Deployment: See `DEPLOYMENT.md`
- Issues: Check troubleshooting section in README

---

Need help? Check the README or Cloudflare documentation! 💗
