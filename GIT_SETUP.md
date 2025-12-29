# Git Installation Guide for Windows

## Why Install Git?

Git enables:
- ✅ Version control for your code
- ✅ Easy deployment to Vercel, Netlify, etc.
- ✅ Collaboration with others
- ✅ Backup of your code on GitHub

## Installation Steps

### 1. Download Git

Visit: **https://git-scm.com/download/win**

Or direct download: **https://github.com/git-for-windows/git/releases/latest**

### 2. Run the Installer

1. Double-click the downloaded `.exe` file
2. Click **"Next"** through the setup wizard
3. **Recommended settings**:
   - ✅ Use Visual Studio Code as Git's default editor (or your preferred editor)
   - ✅ Let Git decide the default branch name
   - ✅ Git from the command line and also from 3rd-party software
   - ✅ Use bundled OpenSSH
   - ✅ Use the OpenSSL library
   - ✅ Checkout Windows-style, commit Unix-style line endings
   - ✅ Use MinTTY (default terminal)
   - ✅ Default (fast-forward or merge)
   - ✅ Git Credential Manager
   - ✅ Enable file system caching
   - ✅ Enable symbolic links

4. Click **"Install"**
5. Click **"Finish"**

### 3. Verify Installation

Open a **new** PowerShell or Command Prompt window and run:

```powershell
git --version
```

You should see output like:
```
git version 2.43.0.windows.1
```

### 4. Configure Git

Set your name and email (used for commits):

```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 5. Restart Your Terminal

Close and reopen your terminal (or VS Code) to ensure Git is in your PATH.

## Next Steps: Deploy to GitHub + Vercel

Once Git is installed, follow these steps:

### 1. Initialize Git Repository

```powershell
cd "d:\Friends Family\Shiva Cruz\Tech News\techmehigh.com"
git init
git add .
git commit -m "Initial commit: TechMeHigh news aggregator"
```

### 2. Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click the **"+"** icon → **"New repository"**
3. Repository name: `techmehigh`
4. Description: "AI-powered tech news aggregator"
5. **Public** or **Private** (your choice)
6. **Do NOT** initialize with README (we already have code)
7. Click **"Create repository"**

### 3. Push to GitHub

GitHub will show you commands like:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/techmehigh.git
git branch -M main
git push -u origin main
```

Copy and run these commands in your terminal.

### 4. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New Project"**
3. Click **"Import Git Repository"**
4. Select your `techmehigh` repository
5. Vercel auto-detects Next.js settings
6. Add environment variables:
   - `GEMINI_API_KEY`: Your Gemini API key
   - `DATABASE_URL`: `file:./prod.db`
7. Click **"Deploy"**

### 5. Access Your App

Vercel provides a URL like:
```
https://techmehigh.vercel.app
```

Visit the admin dashboard and add sources!

## Alternative: GitHub Desktop (GUI)

If you prefer a visual interface:

1. Download **GitHub Desktop**: https://desktop.github.com
2. Install and sign in with your GitHub account
3. Click **"Add"** → **"Add Existing Repository"**
4. Select your project folder
5. Click **"Publish repository"** to push to GitHub
6. Then deploy to Vercel as described above

## Troubleshooting

### "Git is not recognized"

- Make sure you opened a **new** terminal after installation
- Verify Git is in your PATH: `echo $env:PATH` (should include Git)
- Restart your computer if needed

### Permission Denied (SSH)

If using SSH URLs, you need to set up SSH keys:
- Use HTTPS URLs instead: `https://github.com/username/repo.git`
- Or follow: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### Authentication Failed

- Use a Personal Access Token instead of password
- Generate at: https://github.com/settings/tokens
- Or use GitHub Desktop for easier authentication

## Resources

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)

---

**Prefer not to install Git?** Use the Vercel CLI method in `QUICK_DEPLOY.md`
