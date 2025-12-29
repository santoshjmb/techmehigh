# Quick Start Deployment Guide - No Git Required

## 🚀 Fastest Method: Vercel CLI

Deploy your TechMeHigh app directly to Vercel without Git!

### Step 1: Install Vercel CLI

```powershell
npm install -g vercel
```

### Step 2: Login to Vercel

```powershell
vercel login
```

This will open your browser to authenticate.

### Step 3: Deploy

```powershell
# Navigate to your project directory
cd "d:\Friends Family\Shiva Cruz\Tech News\techmehigh.com"

# Deploy to Vercel
vercel
```

Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Your account
- **Link to existing project?** → No
- **Project name?** → techmehigh (or your choice)
- **Directory?** → ./ (press Enter)
- **Override settings?** → No

### Step 4: Add Environment Variables

After deployment, add your environment variables:

```powershell
# Add Gemini API key
vercel env add GEMINI_API_KEY

# Add database URL
vercel env add DATABASE_URL
```

When prompted:
- **Value for GEMINI_API_KEY?** → Paste your API key
- **Environment?** → Production, Preview, Development (select all)

For `DATABASE_URL`, enter: `file:./prod.db`

### Step 5: Redeploy with Environment Variables

```powershell
vercel --prod
```

### Step 6: Access Your App

Vercel will provide a URL like:
```
https://techmehigh-abc123.vercel.app
```

Visit the admin dashboard:
```
https://techmehigh-abc123.vercel.app/admin/sources
```

Add sources and run the scraper!

---

## ⚠️ Important Notes

### Cron Jobs Limitation

**Vercel cron jobs require a Pro plan ($20/month).**

For the free tier, you have these alternatives:

#### Alternative 1: Manual Scraping
- Visit `/admin/sources` and click "Run Scraper Now" manually
- Simple but requires manual intervention

#### Alternative 2: External Cron Service (FREE)

Use **cron-job.org** to trigger your scraper automatically:

1. Go to [cron-job.org](https://cron-job.org) (free account)
2. Create a new cron job:
   - **URL**: `https://your-app.vercel.app/api/scrape`
   - **Schedule**: Every 30 minutes
   - **Method**: POST
3. Save and enable

#### Alternative 3: GitHub Actions (FREE)

If you later set up GitHub, you can use GitHub Actions:

Create `.github/workflows/scraper.yml`:

```yaml
name: Run Scraper
on:
  schedule:
    - cron: '*/30 * * * *'  # Every 30 minutes
  workflow_dispatch:  # Manual trigger

jobs:
  scrape:
    runs-on: ubuntu-latest
    steps:
      - name: Trigger Scraper
        run: |
          curl -X POST https://your-app.vercel.app/api/scrape
```

### Database Persistence

**SQLite databases reset on each deployment with Vercel.**

For persistent data, consider:

1. **Vercel Postgres** (paid, but has free tier)
2. **Supabase** (free PostgreSQL database)
3. **Neon** (free serverless PostgreSQL)

To upgrade to PostgreSQL later, see `DEPLOYMENT.md`.

---

## 🎯 Next Steps After Deployment

1. ✅ Visit your deployed app
2. ✅ Go to `/admin/sources`
3. ✅ Add your news sources
4. ✅ Click "Run Scraper Now"
5. ✅ View your news feed on the homepage
6. ✅ Set up external cron (cron-job.org) for automatic scraping

---

## 🐛 Troubleshooting

### "Vercel command not found"

Make sure npm global packages are in your PATH:
```powershell
npm config get prefix
```

Add the output path to your system PATH environment variable.

### Deployment Fails

Check the error message. Common issues:
- Missing dependencies: Run `npm install`
- Build errors: Run `npm run build` locally first
- Environment variables: Add them via `vercel env add`

### Scraper Not Working

1. Check Vercel logs: `vercel logs`
2. Verify environment variables are set
3. Test locally first: `npm run dev`

---

## 📚 Resources

- [Vercel CLI Documentation](https://vercel.com/docs/cli)
- [Vercel Environment Variables](https://vercel.com/docs/environment-variables)
- [Cron-job.org](https://cron-job.org)

---

**Need Git-based deployment?** See `DEPLOYMENT.md` for GitHub + Vercel workflow.
