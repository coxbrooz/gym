# Quick Guide: Connect GitHub to Netlify for Continuous Deployment

## Your Current Setup
- **Site**: https://elaborate-naiad-9a3391.netlify.app/
- **Repository**: coxbrooz/bolt-im-web-2
- **Branch**: main

## Method 1: Connect Existing Site to GitHub

### Step 1: Access Your Netlify Site
1. Go to https://app.netlify.com/
2. Find your site: `elaborate-naiad-9a3391`
3. Click on the site name

### Step 2: Enable Continuous Deployment
1. Click **"Site settings"** button
2. Go to **"Build & deploy"** in the left sidebar
3. Click **"Link site to Git"** button

### Step 3: Connect to GitHub
1. Choose **"GitHub"** as your Git provider
2. Authorize Netlify to access your GitHub account
3. Select repository: **coxbrooz/bolt-im-web-2**

### Step 4: Configure Build Settings
- **Branch to deploy**: `main`
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- Click **"Deploy site"**

## Method 2: Create New Site with Continuous Deployment

### Option A: Start Fresh
1. Go to https://app.netlify.com/start
2. Click **"Import from Git"**
3. Choose **"GitHub"**
4. Select **coxbrooz/bolt-im-web-2**
5. Configure:
   - Branch: `main`
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click **"Deploy [repository-name]"**

## What Happens After Setup

✅ **Automatic Deployments**: Every time you push to GitHub, Netlify automatically deploys
✅ **Build Process**: Netlify runs `npm install` and `npm run build` for you
✅ **Error Handling**: Build failures are reported with detailed logs
✅ **Deploy Previews**: Test changes in branches before merging to main

## Your Enhanced Features Ready for Deployment

### 📞 Interactive Contact Features
- Click-to-call phone: `+254 (0) 701 108911`
- Professional email templates: `info@im.co.ke`
- WhatsApp integration throughout the site

### 🗺️ Contact Page Enhancements
- Google Maps iframe with office location
- Floating WhatsApp chat button
- Mobile-responsive design

### 🔧 Production Configuration
- `netlify.toml` configured for SPA routing
- Asset optimization and caching
- Security headers included

## Commands for Future Updates

```bash
# Make changes to your code
git add .
git commit -m "Your update message"
git push origin main
# Netlify automatically deploys!
```

## Repository Links
- **GitHub Repository**: https://github.com/coxbrooz/bolt-im-web-2
- **Current Site**: https://elaborate-naiad-9a3391.netlify.app/
- **Netlify Dashboard**: https://app.netlify.com/

---

**Note**: Once continuous deployment is set up, you'll never need to manually upload files again. Just push to GitHub and watch your site update automatically! 🚀
