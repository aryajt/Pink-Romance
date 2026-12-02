# Pink Romance 💗

A beautiful, personalized romantic web application built for Cloudflare infrastructure.

## 🌟 Features

- **Personalized URLs**: Each visitor gets a unique URL with their ID
- **Setup System**: Create user accounts with `/setup` - then share short links with ID only!
- **Interactive Questionnaire**: 4 romantic questions with playful YES/NO interactions
- **Date Selection**: Beautiful date and time picker for scheduling romantic dates
- **Admin Dashboard**: Complete reporting system with detailed analytics
- **Persian Support**: Full RTL layout with beautiful Vazirmatn typography
- **Animated UI**: Smooth animations using Framer Motion
- **Cloudflare Native**: Built entirely on Cloudflare infrastructure (Workers, Pages, D1)

## 🚀 Tech Stack

### Frontend
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- Lucide Icons

### Backend
- Cloudflare Pages Functions
- Cloudflare D1 (SQLite database)
- Cloudflare Workers

### Hosting
- Cloudflare Pages

## 📦 Installation

1. **Clone the repository**
   ```bash
   cd /path/to/Dating-Flirt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create D1 Database**
   ```bash
   npm run d1:create
   ```
   
   This will output a database ID. Copy it and update `wrangler.jsonc`:
   ```jsonc
   "d1_databases": [
     {
       "binding": "DB",
       "database_name": "pink-romance-db",
       "database_id": "YOUR_DATABASE_ID_HERE"  // Replace this
     }
   ]
   ```

4. **Run migrations**
   ```bash
   npm run d1:migrate
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## 🗄️ Database Schema

The application uses 4 main tables:

1. **visits**: Stores each unique session
2. **click_events**: Tracks all user interactions
3. **answers**: Stores responses to questions
4. **date_submissions**: Stores selected dates and times

See `migrations/0001_initial_schema.sql` for complete schema.

## 🌐 Deployment

### Deploy to Cloudflare Pages

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy to Cloudflare Pages**
   ```bash
   npm run deploy
   ```

   Or connect your GitHub repository to Cloudflare Pages for automatic deployments.

3. **Configure build settings in Cloudflare Dashboard**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`

4. **Bind D1 Database**
   - Go to your Pages project settings
   - Navigate to "Functions" > "D1 database bindings"
   - Add binding name: `DB`
   - Select your database: `pink-romance-db`

5. **Set environment variables (optional)**
   - `ADMIN_SECRET`: Secret token for admin authentication

## 📱 Usage

### Setup New Users (Recommended)

1. Go to the Setup page:
   ```
   https://your-domain.com/setup
   ```

2. Enter ID and name (e.g., ID: `1`, Name: `الینا`)

3. Click "ساخت لینک 💗" to generate a personalized link

4. Copy and share the generated link:
   ```
   https://your-domain.com/?id=1
   ```

The app will automatically fetch the name from the database!

### Legacy Method (Still Supported)

Access with ID and name in URL:
```
https://your-domain.com/?id=1&name=الینا
```

Parameters:
- `id`: Visitor ID (can be reused)
- `name`: Visitor name (Persian or English)

### For Admins

Access the admin dashboard at:
```
https://your-domain.com/report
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

For production, implement proper authentication:

1. **Option 1: Cloudflare Access (Recommended)**
   - Set up Cloudflare Access for the `/report` path
   - No code changes needed
   - Enterprise-grade security

2. **Option 2: Environment Variable**
   - Set `ADMIN_SECRET` in Cloudflare Pages settings
   - Pass as `Authorization: Bearer YOUR_SECRET` header
   - Basic protection for small deployments

3. **Option 3: Custom Auth**
   - Implement your own authentication in admin API endpoints
   - Modify files in `functions/api/admin/`

### Data Protection

- All user inputs are sanitized
- Parameterized SQL queries prevent injection
- CORS headers configured properly
- No secrets in frontend code

## 📊 Database Management

### Local Development

For local testing with D1:
```bash
npm run d1:migrate:local
```

### Production Migrations

Apply migrations to production database:
```bash
npm run d1:migrate
```

### View Database

Use Wrangler CLI to query your database:
```bash
wrangler d1 execute pink-romance-db --command "SELECT * FROM visits LIMIT 10"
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

### Database not found
- Ensure D1 database is created: `npm run d1:create`
- Check database ID in `wrangler.jsonc`
- Verify binding in Cloudflare Pages settings

### CORS errors
- Check `functions/_middleware.ts` configuration
- Verify your domain is properly configured

### Build fails
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node.js version (requires Node 18+)

### Deployment issues
- Verify wrangler is authenticated: `wrangler login`
- Check build output directory is `dist`
- Ensure all environment variables are set

## 📈 Performance

The application is optimized for the Cloudflare free plan:

- **D1 Database**: 5GB storage, 5M reads/day
- **Pages Functions**: 100,000 requests/day
- **Pages Builds**: 500 builds/month

For higher traffic, consider upgrading to Cloudflare's paid plans.

## 🤝 Contributing

This is a private romantic application. If you're using this as a template:

1. Fork the repository
2. Create your feature branch
3. Customize for your needs
4. Deploy to your own Cloudflare account

## 📄 License

MIT License - feel free to use this for your own romantic projects! 💗

## 💝 Credits

Built with love using:
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Cloudflare Platform

---

Made with 💗 for creating beautiful romantic experiences.
