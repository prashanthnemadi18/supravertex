# Deployment Guide

## GitHub Push

You need to authenticate with GitHub first. Follow these steps:

### Option 1: Using GitHub CLI (Recommended)
```bash
# Install GitHub CLI if not installed
# Visit: https://cli.github.com/

# Login to GitHub
gh auth login

# Push to GitHub
git push -u origin main --force
```

### Option 2: Using Personal Access Token
1. Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token with `repo` permissions
3. Use this command:
```bash
git remote set-url origin https://YOUR_TOKEN@github.com/supravertex/supravertex360.git
git push -u origin main --force
```

### Option 3: Using SSH
```bash
# Generate SSH key if you don't have one
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add SSH key to GitHub (copy the public key)
cat ~/.ssh/id_ed25519.pub

# Change remote to SSH
git remote set-url origin git@github.com:supravertex/supravertex360.git
git push -u origin main --force
```

## Vercel Deployment

### Method 1: Vercel CLI (Fastest)
```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

### Method 2: Vercel Dashboard (Easiest)
1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "Add New Project"
4. Import your GitHub repository: `supravertex/supravertex360`
5. Vercel will auto-detect Vite settings
6. Click "Deploy"

### Vercel Settings (Auto-detected)
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## Environment Variables (if needed)
No environment variables required for this project.

## Custom Domain (Optional)
1. In Vercel Dashboard → Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

## Continuous Deployment
Once connected to GitHub, Vercel will automatically deploy:
- Every push to `main` branch → Production
- Every pull request → Preview deployment

## Build Status
After deployment, your site will be live at:
- `https://supravertex360.vercel.app` (or similar)
- Your custom domain (if configured)

## Troubleshooting

### Build fails on Vercel
- Check Node.js version (should be 18+)
- Verify all dependencies are in package.json
- Check build logs in Vercel dashboard

### 403 Error on GitHub Push
- Authenticate using one of the methods above
- Ensure you have write access to the repository

### Site not loading correctly
- Clear browser cache
- Check Vercel deployment logs
- Verify all assets are in the `public` folder
