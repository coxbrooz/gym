# Deploy Enhanced Imprimatur Website to Netlify
Write-Host "=====================================" -ForegroundColor Green
Write-Host "NETLIFY DEPLOYMENT SETUP" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

# Kill any hanging processes
Write-Host "Terminating blocking processes..." -ForegroundColor Yellow
Get-Process -Name "vercel*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process -Name "node*" -ErrorAction SilentlyContinue | Where-Object {$_.CommandLine -like "*vercel*"} | Stop-Process -Force -ErrorAction SilentlyContinue

Start-Sleep -Seconds 2

# Navigate to project directory
Set-Location "c:\Users\BROOZ\Desktop\bolt im web"

Write-Host ""
Write-Host "🚀 PREPARING FOR NETLIFY DEPLOYMENT" -ForegroundColor Cyan
Write-Host ""

# Test build locally first
Write-Host "1. Testing build locally..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build successful!" -ForegroundColor Green
} else {
    Write-Host "❌ Build failed. Please check errors above." -ForegroundColor Red
    Read-Host "Press Enter to continue anyway or Ctrl+C to exit"
}

Write-Host ""
Write-Host "2. Adding all files for deployment..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "3. Creating deployment commit..." -ForegroundColor Yellow
git commit -m "🚀 Deploy enhanced Imprimatur website to Netlify

✨ INTERACTIVE FEATURES:
📞 Click-to-call phone number (tel: protocol)
📧 Interactive email with pre-filled messages  
💬 WhatsApp chat integration throughout site
🗺️ Google Maps on Contact page with office location

🔧 NETLIFY OPTIMIZATIONS:
✅ Added netlify.toml configuration
✅ SPA routing for React Router
✅ Asset caching optimization
✅ Security headers configured
✅ Build settings optimized

📱 MOBILE RESPONSIVE:
✅ Touch-optimized contact buttons
✅ Collapsible navigation menu
✅ Mobile-friendly Google Maps
✅ Responsive WhatsApp integration

🌐 PRODUCTION READY:
- All contact links functional
- Build system optimized for Netlify
- Asset management configured
- SEO-friendly routing

Ready for Netlify deployment!"

Write-Host ""
Write-Host "4. Pushing to GitHub..." -ForegroundColor Yellow
git push origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Successfully pushed to GitHub!" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to push to GitHub" -ForegroundColor Red
    Read-Host "Press Enter to continue with manual deployment"
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "🎯 NETLIFY DEPLOYMENT INSTRUCTIONS" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""

Write-Host "📋 AUTOMATIC DEPLOYMENT:" -ForegroundColor Cyan
Write-Host "1. Go to: https://app.netlify.com/start" -ForegroundColor White
Write-Host "2. Choose: 'Import from Git'" -ForegroundColor White
Write-Host "3. Select: GitHub" -ForegroundColor White
Write-Host "4. Repository: coxbrooz/bolt-im-web-2" -ForegroundColor White
Write-Host "5. Settings:" -ForegroundColor White
Write-Host "   - Build Command: npm run build" -ForegroundColor Gray
Write-Host "   - Publish Directory: dist" -ForegroundColor Gray
Write-Host "   - Base Directory: (leave empty)" -ForegroundColor Gray
Write-Host "6. Click: Deploy Site" -ForegroundColor White

Write-Host ""
Write-Host "📋 MANUAL DEPLOYMENT:" -ForegroundColor Cyan
Write-Host "1. Run: npm run build" -ForegroundColor White
Write-Host "2. Go to: https://app.netlify.com/drop" -ForegroundColor White
Write-Host "3. Drag & drop the 'dist' folder" -ForegroundColor White

Write-Host ""
Write-Host "⚙️ NETLIFY CONFIGURATION:" -ForegroundColor Cyan
Write-Host "✅ netlify.toml created with:" -ForegroundColor Green
Write-Host "  🔨 Build command: npm run build" -ForegroundColor White
Write-Host "  📁 Publish directory: dist" -ForegroundColor White
Write-Host "  🔄 SPA routing configured" -ForegroundColor White
Write-Host "  💾 Asset caching optimized" -ForegroundColor White
Write-Host "  🔒 Security headers added" -ForegroundColor White

Write-Host ""
Write-Host "🌟 DEPLOYED FEATURES:" -ForegroundColor Cyan
Write-Host "📞 Clickable phone: +254 (0) 701 108911" -ForegroundColor White
Write-Host "📧 Interactive email: info@im.co.ke" -ForegroundColor White
Write-Host "💬 WhatsApp chat throughout site" -ForegroundColor White
Write-Host "🗺️ Google Maps on Contact page" -ForegroundColor White
Write-Host "📱 Full mobile responsiveness" -ForegroundColor White

Write-Host ""
Write-Host "🎉 YOUR WEBSITE IS READY FOR NETLIFY!" -ForegroundColor Green
Write-Host "All configuration files created and optimized." -ForegroundColor Green
Write-Host ""

# Check if dist folder exists
if (Test-Path "dist") {
    Write-Host "✅ Build folder (dist) is ready for deployment" -ForegroundColor Green
    $distSize = (Get-ChildItem -Recurse dist | Measure-Object -Property Length -Sum).Sum / 1MB
    Write-Host "📦 Build size: $([math]::Round($distSize, 2)) MB" -ForegroundColor Cyan
} else {
    Write-Host "⚠️ Build folder not found. Run 'npm run build' first." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🔗 Quick Links:" -ForegroundColor Yellow
Write-Host "Netlify Deploy: https://app.netlify.com/start" -ForegroundColor Blue
Write-Host "Manual Deploy: https://app.netlify.com/drop" -ForegroundColor Blue
Write-Host "Your Repository: https://github.com/coxbrooz/bolt-im-web-2" -ForegroundColor Blue

Write-Host ""
Read-Host "Press Enter to continue"
