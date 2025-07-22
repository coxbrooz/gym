# Netlify Continuous Deployment Setup
Write-Host "=======================================" -ForegroundColor Green
Write-Host "NETLIFY CONTINUOUS DEPLOYMENT SETUP" -ForegroundColor Green  
Write-Host "=======================================" -ForegroundColor Green

Write-Host ""
Write-Host "Current Site: https://elaborate-naiad-9a3391.netlify.app/" -ForegroundColor Cyan
Write-Host "Repository: coxbrooz/bolt-im-web-2" -ForegroundColor White

# Navigate to project directory
Set-Location "c:\Users\BROOZ\Desktop\bolt im web"

Write-Host ""
Write-Host "Step 1: Preparing repository for continuous deployment..." -ForegroundColor Yellow

# Add all changes to git
Write-Host "Adding enhanced features to Git..." -ForegroundColor Gray
git add .

# Create commit
Write-Host "Creating deployment commit..." -ForegroundColor Gray
git commit -m "Setup for Netlify continuous deployment with enhanced features

ENHANCED INTERACTIVE FEATURES:
- Click-to-call phone: tel:+254701108911
- Interactive email with professional template
- WhatsApp integration throughout site
- Google Maps on Contact page

DEPLOYMENT CONFIGURATION:
- netlify.toml complete configuration
- Build command: npm run build
- Publish directory: dist
- SPA routing for React Router
- Asset caching and security headers

PRODUCTION READY:
All features tested and optimized for continuous deployment."

Write-Host ""
Write-Host "Pushing to GitHub repository..." -ForegroundColor Gray
git push origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "Successfully pushed to GitHub!" -ForegroundColor Green
} else {
    Write-Host "Failed to push to GitHub. Check connection and try again." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=======================================" -ForegroundColor Green
Write-Host "NETLIFY SETUP INSTRUCTIONS" -ForegroundColor Green
Write-Host "=======================================" -ForegroundColor Green

Write-Host ""
Write-Host "STEP 1: ACCESS YOUR NETLIFY SITE" -ForegroundColor Yellow
Write-Host "1. Go to: https://app.netlify.com/" -ForegroundColor White
Write-Host "2. Find your site: elaborate-naiad-9a3391" -ForegroundColor White
Write-Host "3. Click on your site name" -ForegroundColor White

Write-Host ""
Write-Host "STEP 2: ENABLE CONTINUOUS DEPLOYMENT" -ForegroundColor Yellow
Write-Host "1. Click 'Site settings' button" -ForegroundColor White
Write-Host "2. Go to 'Build and deploy' in sidebar" -ForegroundColor White
Write-Host "3. Click 'Link site to Git' button" -ForegroundColor White

Write-Host ""
Write-Host "STEP 3: CONNECT TO GITHUB" -ForegroundColor Yellow
Write-Host "1. Choose 'GitHub' as provider" -ForegroundColor White
Write-Host "2. Authorize Netlify to access GitHub" -ForegroundColor White
Write-Host "3. Select repository: coxbrooz/bolt-im-web-2" -ForegroundColor White

Write-Host ""
Write-Host "STEP 4: CONFIGURE BUILD SETTINGS" -ForegroundColor Yellow
Write-Host "Branch to deploy: main" -ForegroundColor White
Write-Host "Build command: npm run build" -ForegroundColor White
Write-Host "Publish directory: dist" -ForegroundColor White
Write-Host "Click 'Deploy site'" -ForegroundColor White

Write-Host ""
Write-Host "=======================================" -ForegroundColor Green
Write-Host "ENHANCED FEATURES READY" -ForegroundColor Green
Write-Host "=======================================" -ForegroundColor Green

Write-Host ""
Write-Host "Interactive Contact Features:" -ForegroundColor Cyan
Write-Host "- Click-to-call: +254 (0) 701 108911" -ForegroundColor White
Write-Host "- Interactive email: info@im.co.ke" -ForegroundColor White
Write-Host "- WhatsApp integration throughout site" -ForegroundColor White

Write-Host ""
Write-Host "Contact Page Enhancements:" -ForegroundColor Cyan
Write-Host "- Google Maps with office location" -ForegroundColor White
Write-Host "- Floating WhatsApp button" -ForegroundColor White
Write-Host "- Mobile-responsive design" -ForegroundColor White

Write-Host ""
Write-Host "AFTER SETUP COMPLETE:" -ForegroundColor Yellow
Write-Host "1. Any changes you push to GitHub will auto-deploy" -ForegroundColor White
Write-Host "2. Your enhanced features will be live automatically" -ForegroundColor White
Write-Host "3. No more manual uploads needed" -ForegroundColor White

Write-Host ""
Write-Host "Repository: https://github.com/coxbrooz/bolt-im-web-2" -ForegroundColor Blue
Write-Host "Target Site: https://elaborate-naiad-9a3391.netlify.app/" -ForegroundColor Blue

Write-Host ""
Read-Host "Press Enter to continue"
