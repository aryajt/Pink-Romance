# Pink Romance 💗

A beautiful, personalized romantic web application built for Vercel with PostgreSQL.

> **Migration Note:** This project was originally built for Cloudflare (Workers, Pages, D1) and has been migrated to Vercel with PostgreSQL. See `archive/` folder for original Cloudflare configuration.

## 🌟 Features

- **Personalized URLs**: Each visitor gets a unique URL with their ID
- **Setup System**: Create user accounts with `/setup` - then share short links with ID only!
- **Interactive Questionnaire**: 4 romantic questions with playful YES/NO interactions
- **Date Selection**: Beautiful date and time picker for scheduling romantic dates
- **Admin Dashboard**: Complete reporting system with detailed analytics
- **Persian Support**: Full RTL layout with beautiful Vazirmatn typography
- **Animated UI**: Smooth animations using Framer Motion
- **Serverless**: Built entirely on Vercel serverless infrastructure

## 🚀 Tech Stack

### Frontend
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- Lucide Icons

### Backend
- Vercel Serverless Functions
- Vercel Postgres (PostgreSQL database)
- @vercel/postgres client

### Hosting
- Vercel

## 📦 Installation

1. **Clone the repository**
   ```bash
   cd /path/to/Dating-Flirt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Add your Postgres connection string:
   ```env
   POSTGRES_URL="postgres://user:password@host:5432/database"
   ```

4. **Run migrations** (see VERCEL_DEPLOYMENT.md for details)
   ```bash
   node scripts/run-migrations.js
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## 🗄️ Database Schema

The application uses 5 main tables:

1. **users**: Stores user information (ID and name)
2. **visits**: Stores each unique session
3. **click_events**: Tracks all user interactions
4. **answers**: Stores responses to questions
5. **date_submissions**: Stores selected dates and times

See `migrations/apply-migrations.sql` for complete PostgreSQL schema.

## 🌐 Deployment

### Quick Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "feat: ready for Vercel deployment"
   git push
   ```

2. **Import to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel will auto-detect the build settings

3. **Create Postgres Database**
   - In Vercel project → Storage → Create Database → Postgres
   - Database will be automatically linked

4. **Run Migrations**
   - Use Vercel Postgres Query editor
   - Or run locally: `node scripts/run-migrations.js`

5. **Redeploy**
   - Trigger a new deployment to apply database connection

**For detailed instructions, see [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)**

## 📱 Usage

### Setup New Users (Recommended)

1. Go to the Setup page:
   ```
   https://your-domain.vercel.app/setup
   ```

2. Enter ID and name (e.g., ID: `1`, Name: `الینا`)

3. Click "ساخت لینک 💗" to generate a personalized link

4. Copy and share the generated link:
   ```
   https://your-domain.vercel.app/?id=1
   ```

The app will automatically fetch the name from the database!

### Legacy Method (Still Supported)

Access with ID and name in URL:
```
https://your-domain.vercel.app/?id=1&name=الینا
```

Parameters:
- `id`: Visitor ID (can be reused)
- `name`: Visitor name (Persian or English)

### For Admins

Access the admin dashboard at:
```
https://your-domain.vercel.app/report
```

The admin dashboard shows:
- Total visits and unique visitors
- YES/NO click statistics
- Completed questionnaires
- Date submissions
- Detailed session information
- CSV export functionality

## 🔒 Security

### Admin Authentication

For production, protect the admin dashboard:

1. **Set ADMIN_SECRET in Vercel**
   - Go to project Settings → Environment Variables
   - Add `ADMIN_SECRET` with a strong password
   - Redeploy

2. **Access with secret**
   - Visit: `/report?secret=YOUR_SECRET`
   - Or pass as `Authorization: Bearer YOUR_SECRET` header

### Data Protection

- All user inputs are sanitized
- Parameterized SQL queries prevent injection
- CORS headers configured properly
- No secrets in frontend code

## 📊 Database Management

### Local Development

Pull environment variables from Vercel:
```bash
vercel env pull .env.local
```

### Run Migrations

```bash
node scripts/run-migrations.js
```

### View Database

Use Vercel Postgres dashboard or connect with psql:
```bash
psql "$POSTGRES_URL"
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  'pink-500': '#ff3d67',  // Primary pink
  'lavender-500': '#9b7eff',  // Secondary lavender
}
```

### Questions

Modify questions in `src/data/questions.ts`:
```typescript
export const questions: Question[] = [
  {
    id: 1,
    text: '[NAME]، منو دوست داری؟ 🥺💗',
    emoji: '💗',
  },
  // Add more questions...
];
```

### Animations

Adjust animation settings in `tailwind.config.js` or component files.

## 🐛 Troubleshooting

### Database connection errors
- Ensure Postgres database is created in Vercel
- Check that database is linked to your project
- Verify migrations have been run

### API routes not working
- Check `vercel.json` exists
- Verify `api/` folder is in Git
- Redeploy the project

### Build fails
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node.js version (requires Node 18+)
- Run `npm run build` locally to see errors

### CORS errors
- Check `vercel.json` headers configuration
- Verify API routes are deployed

## 📈 Performance

The application is optimized for Vercel's free hobby plan:

- **Vercel Hosting**: 100GB bandwidth, unlimited sites
- **Vercel Postgres**: 256MB storage, 60 hours compute/month (free tier)
- **Serverless Functions**: 100GB-hours execution time

For higher traffic, consider upgrading to Vercel Pro.

## 🌍 Alternative Deployment

This app can also be deployed to:

- **Railway**: Supports Next.js and Postgres
- **Render**: Free Postgres and Node.js hosting
- **Fly.io**: Global edge deployment
- **Netlify**: Similar to Vercel (requires adapter changes)

For other platforms, the API routes in `api/` may need adaptation.

## 🤝 Contributing

This is a private romantic application. If you're using this as a template:

1. Fork the repository
2. Create your feature branch
3. Customize for your needs
4. Deploy to your own Vercel account

## 📄 License

MIT License - feel free to use this for your own romantic projects! 💗

## 💝 Credits

Built with love using:
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Vercel Platform

---

Made with 💗 for creating beautiful romantic experiences.
