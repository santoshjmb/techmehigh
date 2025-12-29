# TechMeHigh - AI-Powered Tech News Aggregator

A Techmeme-style news aggregator built with Next.js, Playwright, and Gemini AI that automatically scrapes tech news from multiple sources and generates AI-powered summaries.

## Features

- 🎯 **Admin Dashboard** - Manage news sources with an intuitive interface
- 🤖 **Intelligent Scraping** - Playwright-based web scraper that extracts articles
- ✨ **AI Summaries** - Gemini Flash generates concise 2-sentence snippets
- 🔄 **Deduplication** - Prevents duplicate articles from appearing
- ⏰ **Automated Updates** - Cron job runs scraper every 30 minutes
- 🎨 **Modern UI** - Glassmorphism design with responsive layout

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install chromium
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="file:./dev.db"

# Google Gemini API
# Get your API key from: https://makersuite.google.com/app/apikey
GEMINI_API_KEY="your-gemini-api-key-here"

# Optional: Scraper Endpoint Security
SCRAPER_SECRET="your-secret-token-here"
```

### 4. Initialize Database

```bash
npx prisma generate
npx prisma db push
```

### 5. Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000 to see your news aggregator!

## Usage

### Adding News Sources

1. Navigate to http://localhost:3000/admin/sources
2. Enter the source name (e.g., "TechCrunch")
3. Enter the website URL (e.g., "https://techcrunch.com")
4. Click "Add Source"

### Running the Scraper

**Manual Trigger:**
- Click "Run Scraper Now" button in the admin dashboard
- Or make a POST request to `/api/scrape`

**Automatic (Production):**
- Deploy to Vercel
- The cron job will automatically run every 30 minutes

### Viewing Articles

Visit the homepage (http://localhost:3000) to see the latest articles with AI-generated snippets.

## 🚀 Deployment

### Quick Deploy (No Git Required)

Use Vercel CLI to deploy directly:

```bash
npm install -g vercel
vercel login
vercel
```

**📖 See [QUICK_DEPLOY.md](QUICK_DEPLOY.md) for detailed instructions.**

### GitHub + Vercel Deployment

For Git-based deployment with automatic updates:

1. **Install Git** - See [GIT_SETUP.md](GIT_SETUP.md)
2. **Push to GitHub**
3. **Deploy to Vercel** - See [DEPLOYMENT.md](DEPLOYMENT.md)

### Environment Variables

Set these in Vercel:

- `GEMINI_API_KEY` - Your Google Gemini API key
- `DATABASE_URL` - `file:./prod.db` (or PostgreSQL URL)
- `SCRAPER_AUTH_TOKEN` - (Optional) Secure your scraper endpoint

### Automatic Scraping

**Option 1: Vercel Cron (Pro Plan Required)**
- Already configured in `vercel.json`
- Runs every 30 minutes automatically

**Option 2: External Cron Service (FREE)**
- Use [cron-job.org](https://cron-job.org)
- Trigger `https://your-app.vercel.app/api/scrape` every 30 minutes

**Option 3: Manual**
- Visit `/admin/sources` and click "Run Scraper Now"

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Prisma** - Database ORM
- **SQLite** - Lightweight database
- **Playwright** - Web scraping
- **Gemini Flash** - AI summarization
- **Vercel Cron** - Automated scheduling

## License

MIT
