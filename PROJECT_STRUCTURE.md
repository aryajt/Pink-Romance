# 📁 Project Structure

Complete overview of the Pink Romance project structure.

## Directory Tree

```
Dating Flirt/
├── 📄 Configuration Files
│   ├── package.json              # Dependencies and scripts
│   ├── tsconfig.json             # TypeScript configuration
│   ├── tsconfig.node.json        # TypeScript Node config
│   ├── vite.config.ts            # Vite bundler config
│   ├── wrangler.jsonc            # Cloudflare Workers config
│   ├── tailwind.config.js        # Tailwind CSS config
│   ├── postcss.config.js         # PostCSS config
│   ├── .gitignore                # Git ignore rules
│   └── .env.example              # Environment variables example
│
├── 📚 Documentation
│   ├── README.md                 # Main documentation
│   ├── DEPLOYMENT.md             # Deployment guide
│   ├── QUICKSTART.md             # Quick start guide
│   └── PROJECT_STRUCTURE.md      # This file
│
├── 🗄️ Database (migrations/)
│   └── 0001_initial_schema.sql   # Database schema
│
├── ⚙️ Backend (functions/)
│   ├── _middleware.ts            # CORS and common headers
│   ├── [[path]].ts               # SPA routing fallback
│   │
│   └── api/
│       ├── visits.ts             # Create/complete visits
│       ├── events.ts             # Record click events
│       ├── answers.ts            # Save answers
│       ├── date-submissions.ts   # Submit date selections
│       │
│       └── admin/
│           ├── stats.ts          # Dashboard statistics
│           ├── visits.ts         # Get visits & details
│           └── export.ts         # Export CSV
│
├── 🎨 Frontend (src/)
│   ├── main.tsx                  # Application entry point
│   ├── App.tsx                   # Main App component
│   ├── index.css                 # Global styles & animations
│   │
│   ├── components/
│   │   ├── WelcomeScreen.tsx    # Initial welcome screen
│   │   ├── QuestionScreen.tsx   # Interactive questions
│   │   ├── DateSelectionScreen.tsx  # Date & time picker
│   │   ├── SuccessScreen.tsx    # Completion confirmation
│   │   ├── ErrorScreen.tsx      # Error display
│   │   ├── AdminDashboard.tsx   # Admin reporting interface
│   │   └── FloatingHearts.tsx   # Background animations
│   │
│   ├── data/
│   │   └── questions.ts         # Question definitions
│   │
│   ├── services/
│   │   └── api.ts               # API client functions
│   │
│   └── utils/
│       └── helpers.ts           # Utility functions
│
├── 🌐 Public Assets (public/)
│   └── heart.svg                # App icon
│
└── 📦 Build Output (dist/)      # Generated after build
    └── [build artifacts]
```

## Key Files Explained

### Configuration

- **package.json**: Defines all dependencies, scripts, and project metadata
- **wrangler.jsonc**: Cloudflare Workers configuration including D1 database bindings
- **vite.config.ts**: Frontend build tool configuration
- **tailwind.config.js**: Custom theme colors, animations, and design tokens

### Database

- **migrations/0001_initial_schema.sql**: 
  - Creates `visits` table (session tracking)
  - Creates `click_events` table (interaction tracking)
  - Creates `answers` table (question responses)
  - Creates `date_submissions` table (selected dates)
  - Includes indexes for performance

### Backend API

#### Public Endpoints (functions/api/)
- **visits.ts**: 
  - `POST /api/visits` - Create new visit
  - `POST /api/visits/complete` - Mark visit complete
  
- **events.ts**: 
  - `POST /api/events` - Record any click event
  
- **answers.ts**: 
  - `POST /api/answers` - Save question answer
  
- **date-submissions.ts**: 
  - `POST /api/date-submissions` - Submit selected date/time

#### Admin Endpoints (functions/api/admin/)
- **stats.ts**: 
  - `GET /api/admin/stats` - Dashboard statistics
  
- **visits.ts**: 
  - `GET /api/admin/visits` - All visits with aggregated data
  - `GET /api/admin/visits/:sessionId` - Detailed visit info
  
- **export.ts**: 
  - `GET /api/admin/export` - CSV export

### Frontend Components

#### User Flow
1. **WelcomeScreen**: Personalized greeting with visitor's name
2. **QuestionScreen**: 4 romantic questions with YES/NO interactions
3. **DateSelectionScreen**: Date and time picker
4. **SuccessScreen**: Beautiful confirmation with selected date/time

#### Admin Interface
- **AdminDashboard**: Complete reporting interface with:
  - Statistics cards
  - Filterable visit table
  - Detailed session viewer
  - CSV export

#### Shared Components
- **FloatingHearts**: Animated background elements
- **ErrorScreen**: User-friendly error display

### Data Layer

- **services/api.ts**: 
  - Centralized API client
  - Error handling
  - Type-safe requests
  - Automatic JSON parsing

- **data/questions.ts**: 
  - Question definitions
  - Dynamic name replacement
  - Easy to add/modify questions

### Utilities

- **utils/helpers.ts**: 
  - Session ID generation
  - URL parameter parsing
  - Input sanitization
  - Persian date/time formatting
  - Persian number conversion
  - Validation functions

## Data Flow

### Visitor Flow
```
1. User opens personalized URL (?id=1&name=الینا)
   ↓
2. App extracts & validates parameters
   ↓
3. WelcomeScreen displays with name
   ↓
4. User clicks "Start"
   → POST /api/visits (creates session)
   ↓
5. QuestionScreen (for each question)
   → POST /api/events (on each click)
   → POST /api/answers (on YES)
   ↓
6. DateSelectionScreen
   → POST /api/events (on interactions)
   → POST /api/date-submissions (on submit)
   → POST /api/visits/complete
   ↓
7. SuccessScreen with confirmation
```

### Admin Flow
```
1. Admin opens /report
   ↓
2. AdminDashboard loads
   → GET /api/admin/stats (statistics)
   → GET /api/admin/visits (all visits)
   ↓
3. Admin clicks visit details
   → GET /api/admin/visits/:sessionId
   ↓
4. Modal shows complete session info
   - Answers to all questions
   - Click event timeline
   - Selected date/time
```

## Database Schema

### visits
```sql
- id (PRIMARY KEY)
- session_id (UNIQUE)
- visitor_id
- visitor_name
- started_at
- completed_at
- status
```

### click_events
```sql
- id (PRIMARY KEY)
- session_id (FOREIGN KEY)
- visitor_id
- visitor_name
- event_type
- question_number
- event_data (JSON)
- created_at
```

### answers
```sql
- id (PRIMARY KEY)
- session_id (FOREIGN KEY)
- visitor_id
- visitor_name
- question_number
- question_text
- answer
- created_at
```

### date_submissions
```sql
- id (PRIMARY KEY)
- session_id (UNIQUE, FOREIGN KEY)
- visitor_id
- visitor_name
- selected_date
- selected_time
- submitted_at
```

## Build Process

### Development
```bash
npm run dev
```
- Vite dev server starts on port 3000
- Hot module replacement enabled
- No backend functions (use mock data or deploy to test)

### Production Build
```bash
npm run build
```
1. TypeScript compilation
2. Vite bundles React app
3. Outputs to `dist/` directory
4. Functions remain in `functions/` (deployed separately)

### Deployment
```bash
wrangler pages deploy dist
```
1. Uploads `dist/` to Cloudflare Pages
2. Functions deployed automatically
3. D1 database binding configured in dashboard

## Environment Variables

### Development
- None required for local frontend
- Backend requires D1 binding (use `wrangler dev`)

### Production (Cloudflare Pages)
- `DB` (D1 binding) - Set in Functions settings
- `ADMIN_SECRET` (optional) - Set in Environment variables

## Scripts Reference

```bash
# Development
npm run dev              # Start Vite dev server

# Building
npm run build            # Build for production
npm run preview          # Preview production build

# Deployment
npm run deploy           # Build and deploy to Cloudflare Pages

# Database
npm run d1:create        # Create D1 database
npm run d1:migrate       # Apply migrations to production
npm run d1:migrate:local # Apply migrations to local D1

# Worker
npm run worker:dev       # Start worker in dev mode
npm run worker:deploy    # Deploy worker separately
```

## Technology Choices

### Why Cloudflare?
- ✅ Free tier is generous
- ✅ Global edge network (fast worldwide)
- ✅ Integrated platform (Pages + Workers + D1)
- ✅ No server management
- ✅ Built-in DDoS protection

### Why React?
- ✅ Component-based architecture
- ✅ Rich ecosystem
- ✅ Great animation libraries (Framer Motion)
- ✅ TypeScript support

### Why D1?
- ✅ SQLite-based (familiar SQL)
- ✅ Integrated with Workers
- ✅ No connection management
- ✅ Free tier: 5GB storage
- ✅ Automatic replication

### Why Tailwind CSS?
- ✅ Utility-first approach
- ✅ Easy responsive design
- ✅ Custom theme support
- ✅ Small production bundle
- ✅ RTL support

## Security Considerations

### Input Validation
- All user inputs sanitized
- URL parameters validated
- SQL injection prevented (parameterized queries)

### Admin Protection
- Authentication required for admin endpoints
- Cloudflare Access recommended
- Bearer token support built-in

### CORS
- Configured in middleware
- Headers added to all responses
- Prevents unauthorized API access

### Data Privacy
- No tracking scripts
- Data stored in D1 only
- Privacy notice shown to users
- Minimal data collection

## Performance Optimizations

### Frontend
- Code splitting (React.lazy potential)
- Optimized animations (GPU-accelerated)
- Lazy loading images
- Tailwind CSS purging

### Backend
- Database indexes on key columns
- Efficient SQL queries
- Edge computing (low latency)
- Connection pooling (D1 handles)

### Caching
- Static assets cached by Cloudflare
- API responses not cached (dynamic data)
- Browser caching for static files

## Extending the Application

### Adding Questions
Edit `src/data/questions.ts`

### Adding Analytics
Integrate Cloudflare Web Analytics or Google Analytics

### Custom Themes
Modify `tailwind.config.js` colors

### Additional Features
- Email notifications (Cloudflare Email Workers)
- SMS reminders (Twilio integration)
- Calendar integration (ICS file generation)
- Photo uploads (Cloudflare Images)

---

Built with 💗 using modern web technologies!
