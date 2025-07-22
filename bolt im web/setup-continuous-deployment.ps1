# Setup Continuous Deployment with Netlify
Write-Host "=====================================" -ForegroundColor Green
Write-Host "NETLIFY CONTINUOUS DEPLOYMENT SETUP" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

Write-Host ""
Write-Host "🎯 Current Site: https://elaborate-naiad-9a3391.netlify.app/" -ForegroundColor Cyan
Write-Host "📋 Goal: Connect GitHub for automatic deployments" -ForegroundColor White

# Navigate to project directory
Set-Location "c:\Users\BROOZ\Desktop\bolt im web"

Write-Host ""
Write-Host "Step 1: Preparing repository for continuous deployment..." -ForegroundColor Yellow

# Ensure all changes are committed
Write-Host "Adding all enhanced features to Git..." -ForegroundColor Gray
git add .

Write-Host "Creating deployment commit..." -ForegroundColor Gray
git commit -m "🚀 Setup for Netlify continuous deployment

✨ ENHANCED INTERACTIVE FEATURES READY:
📞 Click-to-call phone: tel:+254701108911
📧 Interactive email: mailto:info@im.co.ke with professional template
💬 WhatsApp integration: Direct chat throughout site
🗺️ Google Maps: Interactive office location on Contact page

🔧 DEPLOYMENT CONFIGURATION:
✅ netlify.toml - Complete configuration file
✅ Build command: npm run build
✅ Publish directory: dist
✅ SPA routing for React Router
✅ Asset caching and security headers

📱 MOBILE OPTIMIZATION:
✅ Touch-optimized contact buttons
✅ Responsive navigation menu
✅ Mobile-friendly Google Maps
✅ Cross-device compatibility

🌐 PRODUCTION READY:
All features tested and optimized for continuous deployment.
Repository: coxbrooz/bolt-im-web-2
Target: https://elaborate-naiad-9a3391.netlify.app/"

Write-Host ""
Write-Host "Pushing to GitHub repository..." -ForegroundColor Gray
git push origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to push to GitHub. Check connection and try again." -ForegroundColor Red
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "NETLIFY CONTINUOUS DEPLOYMENT SETUP" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

Write-Host ""
Write-Host "🔗 STEP-BY-STEP INSTRUCTIONS:" -ForegroundColor Cyan

Write-Host ""
Write-Host "1. CONNECT TO NETLIFY:" -ForegroundColor Yellow
Write-Host "   • Go to: https://app.netlify.com/" -ForegroundColor White
Write-Host "   • Find your site: elaborate-naiad-9a3391" -ForegroundColor White
Write-Host "   • Click on your site name" -ForegroundColor White

Write-Host ""
Write-Host "2. SETUP CONTINUOUS DEPLOYMENT:" -ForegroundColor Yellow
Write-Host "   • Click 'Site settings' button" -ForegroundColor White
Write-Host "   • Go to 'Build & deploy' in sidebar" -ForegroundColor White
Write-Host "   • Click 'Link site to Git' button" -ForegroundColor White

Write-Host ""
Write-Host "3. CONNECT GITHUB:" -ForegroundColor Yellow
Write-Host "   • Choose 'GitHub' as provider" -ForegroundColor White
Write-Host "   • Authorize Netlify to access GitHub" -ForegroundColor White
Write-Host "   • Select repository: coxbrooz/bolt-im-web-2" -ForegroundColor White

Write-Host ""
Write-Host "4. CONFIGURE BUILD SETTINGS:" -ForegroundColor Yellow
Write-Host "   • Branch to deploy: main" -ForegroundColor White
Write-Host "   • Build command: npm run build" -ForegroundColor White
Write-Host "   • Publish directory: dist" -ForegroundColor White
Write-Host "   • Click 'Deploy site'" -ForegroundColor White

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "ALTERNATIVE: CREATE NEW CONNECTED SITE" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

Write-Host ""
Write-Host "If you prefer to start fresh with continuous deployment:" -ForegroundColor Cyan

Write-Host ""
Write-Host "1. CREATE NEW SITE:" -ForegroundColor Yellow
Write-Host "   • Go to: https://app.netlify.com/start" -ForegroundColor White
Write-Host "   • Click 'Import from Git'" -ForegroundColor White
Write-Host "   • Choose 'GitHub'" -ForegroundColor White

Write-Host ""
Write-Host "2. SELECT REPOSITORY:" -ForegroundColor Yellow
Write-Host "   • Find: coxbrooz/bolt-im-web-2" -ForegroundColor White
Write-Host "   • Click on the repository" -ForegroundColor White

Write-Host ""
Write-Host "3. CONFIGURE DEPLOYMENT:" -ForegroundColor Yellow
Write-Host "   • Owner: Your GitHub account" -ForegroundColor White
Write-Host "   • Branch: main" -ForegroundColor White
Write-Host "   • Build command: npm run build" -ForegroundColor White
Write-Host "   • Publish directory: dist" -ForegroundColor White
Write-Host "   • Click 'Deploy [repository-name]'" -ForegroundColor White

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "BENEFITS OF CONTINUOUS DEPLOYMENT" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

Write-Host ""
Write-Host "✅ AUTOMATIC UPDATES:" -ForegroundColor Green
Write-Host "   • Every Git push triggers deployment" -ForegroundColor White
Write-Host "   • No manual upload needed" -ForegroundColor White
Write-Host "   • Always in sync with your code" -ForegroundColor White

Write-Host ""
Write-Host "✅ BUILD OPTIMIZATION:" -ForegroundColor Green
Write-Host "   • Netlify runs npm run build automatically" -ForegroundColor White
Write-Host "   • Asset optimization included" -ForegroundColor White
Write-Host "   • Error detection and rollback" -ForegroundColor White

Write-Host ""
Write-Host "✅ PROFESSIONAL WORKFLOW:" -ForegroundColor Green
Write-Host "   • Deploy previews for branches" -ForegroundColor White
Write-Host "   • Build logs and error tracking" -ForegroundColor White
Write-Host "   • Easy rollback to previous versions" -ForegroundColor White

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "YOUR ENHANCED FEATURES READY TO DEPLOY" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

Write-Host ""
Write-Host "🔗 Interactive Contact Features:" -ForegroundColor Cyan
Write-Host "   📞 Click-to-call: +254 (0) 701 108911" -ForegroundColor White
Write-Host "   📧 Interactive email: info@im.co.ke" -ForegroundColor White
Write-Host "   💬 WhatsApp integration throughout site" -ForegroundColor White

Write-Host ""
Write-Host "🗺️ Contact Page Enhancements:" -ForegroundColor Cyan
Write-Host "   🗺️ Google Maps with office location" -ForegroundColor White
Write-Host "   💬 Floating WhatsApp button" -ForegroundColor White
Write-Host "   📱 Mobile-responsive design" -ForegroundColor White

Write-Host ""
Write-Host "🚀 NEXT STEPS:" -ForegroundColor Yellow
Write-Host "1. Follow the instructions above to connect GitHub" -ForegroundColor White
Write-Host "2. Once connected, any changes you push will auto-deploy" -ForegroundColor White
Write-Host "3. Your enhanced features will be live automatically!" -ForegroundColor White

Write-Host ""
Write-Host "📋 Repository: https://github.com/coxbrooz/bolt-im-web-2" -ForegroundColor Blue
Write-Host "🌐 Target Site: https://elaborate-naiad-9a3391.netlify.app/" -ForegroundColor Blue

Read-Host "Press Enter to continue"
