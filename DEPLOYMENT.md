# TechMeHigh - Vercel Deployment Guide

## 📋 Prerequisites

Before deploying, ensure you have:
- ✅ GitHub account
- ✅ Vercel account (free tier available at [vercel.com](https://vercel.com))
- ✅ Google Gemini API key
- ✅ Your code pushed to a GitHub repository

## 🚀 Deployment Steps

### Step 1: Push to GitHub

If you haven't already, initialize a Git repository and push to GitHub:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: TechMeHigh news aggregator"

# Add remote (replace with your GitHub repo URL)
git remote add origin https://github.com/YOUR_USERNAME/techmehigh.git

# Push to GitHub
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Vercel will auto-detect Next.js configuration

### Step 3: Configure Environment Variables

In the Vercel project settings, add these environment variables:

| Variable Name | Value | Description |
|--------------|-------|-------------|
| `DATABASE_URL` | `file:./prod.db` | SQLite database path |
| `GEMINI_API_KEY` | `your-api-key-here` | Your Google Gemini API key |
| `SCRAPER_AUTH_TOKEN` | `your-secret-token` | (Optional) Secure your scraper endpoint |

> **Important**: Keep your `GEMINI_API_KEY` secret! Never commit it to Git.

### Step 4: Deploy

1. Click **"Deploy"**
2. Vercel will build and deploy your app
3. You'll get a production URL like: `https://techmehigh.vercel.app`

### Step 5: Verify Cron Job

The cron job is already configured in `vercel.json`:

```json
{
  "crons": [{
    "path": "/api/scrape",
    "schedule": "*/30 * * * *"
  }]
}
```

This runs the scraper **every 30 minutes** automatically.

To verify it's working:
1. Check Vercel Dashboard → Your Project → Cron Jobs
2. View execution logs to confirm scraper runs

## 🔧 Post-Deployment Setup

### Add Your First Sources

1. Navigate to `https://your-app.vercel.app/admin/sources`
2. Add your favorite tech news sources:
   - TechCrunch: https://techcrunch.com
   - The Verge: https://www.theverge.com
   - Ars Technica: https://arstechnica.com
   - Hacker News: https://news.ycombinator.com

### Manual Scraper Test

1. In the admin dashboard, click **"Run Scraper Now"**
2. Wait for the success message
3. Navigate to the homepage to see articles

## ⚙️ Configuration Options

### Adjust Scraping Frequency

Edit `vercel.json` to change the cron schedule:

```json
{
  "crons": [{
    "path": "/api/scrape",
    "schedule": "0 * * * *"  // Every hour
  }]
}
```

Common schedules:
- `*/30 * * * *` - Every 30 minutes (default)
- `0 * * * *` - Every hour
- `0 */2 * * *` - Every 2 hours
- `0 0 * * *` - Daily at midnight

### Secure the Scraper Endpoint

If you set `SCRAPER_AUTH_TOKEN`, the scraper requires authentication:

```bash
curl -X POST https://your-app.vercel.app/api/scrape \
  -H "Authorization: Bearer your-secret-token"
```

## 🗄️ Database Considerations

### Current Setup (SQLite)

- ✅ Simple, no external database needed
- ✅ Perfect for personal projects
- ⚠️ Data resets on each deployment
- ⚠️ Not suitable for high-traffic sites

### Upgrade to PostgreSQL (Optional)

For persistent data across deployments:

1. **Create a PostgreSQL database** (Vercel Postgres, Supabase, or Neon)
2. **Update `schema.prisma`**:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. **Update environment variable** to PostgreSQL connection string
4. **Run migrations**: `npx prisma migrate deploy`

## 📊 Monitoring

### View Logs

- **Vercel Dashboard** → Your Project → Logs
- Filter by `/api/scrape` to see scraper activity

### Check Cron Execution

- **Vercel Dashboard** → Your Project → Cron Jobs
- View execution history and success/failure rates

## 🐛 Troubleshooting

### Scraper Not Running

**Issue**: Cron job not executing

**Solutions**:
1. Verify `vercel.json` is in the root directory
2. Check Vercel Dashboard → Cron Jobs for errors
3. Ensure you're on a paid Vercel plan (cron requires Pro plan for production)

> **Note**: Vercel cron jobs require a **Pro plan** ($20/month). For free tier, consider:
> - Using GitHub Actions to trigger scraper
> - External cron services (cron-job.org, EasyCron)
> - Manual scraping via admin dashboard

### Playwright Issues

**Issue**: Browser automation fails in production

**Solutions**:
1. Playwright may not work on Vercel's serverless functions (size limits)
2. Consider alternatives:
   - Use Puppeteer with `chrome-aws-lambda`
   - Switch to Cheerio for HTML parsing (no browser needed)
   - Use external scraping service (ScrapingBee, Apify)

### Database Resets

**Issue**: Articles disappear after deployment

**Solution**: Upgrade to PostgreSQL (see Database Considerations above)

### API Rate Limits

**Issue**: Gemini API rate limit exceeded

**Solutions**:
1. Reduce scraping frequency
2. Limit articles per source
3. Upgrade Gemini API tier

## 🎯 Alternative Deployment Options

### Railway

- PostgreSQL included
- Easy deployment
- Free tier available

### Fly.io

- Persistent volumes for SQLite
- Global deployment
- Free tier available

### DigitalOcean App Platform

- Managed databases
- Simple scaling
- Starting at $5/month

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Prisma with Vercel](https://www.prisma.io/docs/guides/deployment/deployment-guides/deploying-to-vercel)
- [Vercel Cron Jobs](https://vercel.com/docs/cron-jobs)

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Vercel account created
- [ ] Repository imported to Vercel
- [ ] Environment variables configured
- [ ] Initial deployment successful
- [ ] Sources added via admin dashboard
- [ ] Manual scraper test completed
- [ ] Cron job verified (if on Pro plan)
- [ ] Custom domain configured (optional)

---

**Need Help?** Check the [Vercel Support](https://vercel.com/support) or [Next.js Discord](https://discord.gg/nextjs)
