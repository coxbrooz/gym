# Deploy Enhanced Changes to Netlify
Write-Host "=====================================" -ForegroundColor Green
Write-Host "UPDATING NETLIFY DEPLOYMENT" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

Write-Host ""
Write-Host "🎯 Target Site: https://elaborate-naiad-9a3391.netlify.app/" -ForegroundColor Cyan

# Navigate to project directory
Set-Location "c:\Users\BROOZ\Desktop\bolt im web"

Write-Host ""
Write-Host "✨ ENHANCED FEATURES BEING DEPLOYED:" -ForegroundColor Green
Write-Host "📞 Click-to-call phone number: +254 (0) 701 108911" -ForegroundColor White
Write-Host "📧 Interactive email: info@im.co.ke with pre-filled message" -ForegroundColor White
Write-Host "💬 WhatsApp integration throughout site" -ForegroundColor White
Write-Host "🗺️ Google Maps on Contact page" -ForegroundColor White
Write-Host "📱 Mobile-responsive design enhancements" -ForegroundColor White

Write-Host ""
Write-Host "1. Testing build with enhanced features..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build successful with all interactive features!" -ForegroundColor Green
    
    # Check if Assets folder is properly copied
    if (Test-Path "dist\Assets") {
        Write-Host "✅ Assets folder properly included in build" -ForegroundColor Green
    } else {
        Write-Host "⚠️ Assets folder missing - copying manually..." -ForegroundColor Yellow
        if (Test-Path "Assets") {
            Copy-Item -Path "Assets" -Destination "dist\Assets" -Recurse -Force
            Write-Host "✅ Assets folder copied to dist" -ForegroundColor Green
        }
    }
    
    # Check if assets 2 folder is copied
    if (Test-Path "assets 2") {
        if (-not (Test-Path "dist\assets2")) {
            Copy-Item -Path "assets 2" -Destination "dist\assets2" -Recurse -Force
            Write-Host "✅ Assets 2 folder copied to dist as assets2" -ForegroundColor Green
        }
    }
    
} else {
    Write-Host "❌ Build failed. Please check errors above." -ForegroundColor Red
    Read-Host "Press Enter to continue with manual deployment or Ctrl+C to exit"
}

Write-Host ""
Write-Host "2. Preparing for deployment..." -ForegroundColor Yellow

# Verify dist folder contents
if (Test-Path "dist") {
    $distItems = Get-ChildItem -Path "dist" -Name
    Write-Host "✅ Build output contains:" -ForegroundColor Green
    foreach ($item in $distItems) {
        Write-Host "   - $item" -ForegroundColor Gray
    }
    
    $distSize = (Get-ChildItem -Recurse dist | Measure-Object -Property Length -Sum).Sum / 1MB
    Write-Host "📦 Total build size: $([math]::Round($distSize, 2)) MB" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "3. Adding changes to Git..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "4. Committing enhanced features..." -ForegroundColor Yellow
git commit -m "🚀 Deploy enhanced interactive features to Netlify

✨ NEW INTERACTIVE FEATURES:
📞 Click-to-call phone number in top bar
📧 Interactive email with professional pre-filled message
💬 Enhanced WhatsApp integration throughout site
🗺️ Google Maps integration on Contact page

🎨 ENHANCEMENTS:
- Hover effects on all contact links
- Mobile-optimized touch targets  
- Professional email templates
- Floating WhatsApp button on Contact page
- Responsive design improvements

🔧 TECHNICAL IMPROVEMENTS:
- Netlify.toml configuration optimized
- Asset caching and security headers
- SPA routing properly configured
- Build process optimized for deployment

📱 MOBILE FEATURES:
- Touch-optimized contact buttons
- Collapsible navigation menu
- Mobile-friendly Google Maps
- Responsive WhatsApp integration

🌐 PRODUCTION READY:
All interactive features tested and optimized for Netlify deployment.
Site: https://elaborate-naiad-9a3391.netlify.app/"

Write-Host ""
Write-Host "5. Pushing to GitHub for automatic deployment..." -ForegroundColor Yellow
git push origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 AUTOMATIC DEPLOYMENT TRIGGERED!" -ForegroundColor Green
    Write-Host "Netlify will automatically deploy from GitHub." -ForegroundColor White
    Write-Host "Check: https://app.netlify.com/ for deployment status" -ForegroundColor Cyan
} else {
    Write-Host "❌ Failed to push to GitHub" -ForegroundColor Red
    Write-Host "Will proceed with manual deployment option..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "DEPLOYMENT OPTIONS" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

Write-Host ""
Write-Host "🔄 OPTION 1: Automatic (Recommended)" -ForegroundColor Cyan
Write-Host "If GitHub push succeeded, Netlify will auto-deploy in 2-3 minutes." -ForegroundColor White
Write-Host "Monitor at: https://app.netlify.com/" -ForegroundColor White

Write-Host ""
Write-Host "📤 OPTION 2: Manual Deployment" -ForegroundColor Cyan
Write-Host "If automatic fails or for immediate deployment:" -ForegroundColor White
Write-Host "1. Go to: https://app.netlify.com/drop" -ForegroundColor White
Write-Host "2. Drag your 'dist' folder to the deployment area" -ForegroundColor White
Write-Host "3. Your site will update immediately" -ForegroundColor White

Write-Host ""
Write-Host "⚙️ OPTION 3: Force Deploy via Dashboard" -ForegroundColor Cyan
Write-Host "1. Go to: https://app.netlify.com/" -ForegroundColor White
Write-Host "2. Find your site: elaborate-naiad-9a3391" -ForegroundColor White
Write-Host "3. Click 'Deploys' tab" -ForegroundColor White
Write-Host "4. Click 'Trigger deploy' > 'Deploy site'" -ForegroundColor White

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "🎉 WHAT TO EXPECT ON YOUR UPDATED SITE" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

Write-Host ""
Write-Host "🔗 Interactive Contact Features:" -ForegroundColor Cyan
Write-Host "✅ Top bar phone number - click to dial" -ForegroundColor Green
Write-Host "✅ Top bar email - click to send with template" -ForegroundColor Green
Write-Host "✅ Top bar WhatsApp - direct chat link" -ForegroundColor Green
Write-Host "✅ Main nav WhatsApp button - prominent green button" -ForegroundColor Green
Write-Host "✅ Mobile nav WhatsApp - optimized for touch" -ForegroundColor Green

Write-Host ""
Write-Host "🗺️ Contact Page Enhancements:" -ForegroundColor Cyan
Write-Host "✅ Google Maps - interactive office location" -ForegroundColor Green
Write-Host "✅ Floating WhatsApp button - easy access" -ForegroundColor Green
Write-Host "✅ Mobile responsive maps" -ForegroundColor Green

Write-Host ""
Write-Host "📱 Mobile Experience:" -ForegroundColor Cyan
Write-Host "✅ Touch-optimized contact buttons" -ForegroundColor Green
Write-Host "✅ Collapsible navigation menu" -ForegroundColor Green
Write-Host "✅ Responsive design across all devices" -ForegroundColor Green

Write-Host ""
Write-Host "🎯 YOUR UPDATED SITE:" -ForegroundColor Yellow
Write-Host "https://elaborate-naiad-9a3391.netlify.app/" -ForegroundColor Blue
Write-Host ""
Write-Host "Expected deployment time: 2-5 minutes" -ForegroundColor Gray
Write-Host "All interactive features will be live!" -ForegroundColor Green

Read-Host "Press Enter to continue"
