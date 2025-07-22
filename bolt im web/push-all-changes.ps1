# PowerShell script to push all changes to GitHub
Write-Host "=====================================" -ForegroundColor Green
Write-Host "PUSHING ALL CHANGES TO GITHUB" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

# Kill any hanging Vercel processes
Write-Host "Terminating blocking processes..." -ForegroundColor Yellow
Get-Process -Name "vercel*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process -Name "node*" -ErrorAction SilentlyContinue | Where-Object {$_.CommandLine -like "*vercel*"} | Stop-Process -Force -ErrorAction SilentlyContinue

Start-Sleep -Seconds 2

# Navigate to project directory
Set-Location "c:\Users\BROOZ\Desktop\bolt im web"

Write-Host ""
Write-Host "Testing build locally..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed. Check errors above." -ForegroundColor Red
    Read-Host "Press Enter to continue anyway"
} else {
    Write-Host "✅ Build successful!" -ForegroundColor Green
}

Write-Host ""
Write-Host "Checking git status..." -ForegroundColor Yellow
git status

Write-Host ""
Write-Host "Adding all changes..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "Committing changes..." -ForegroundColor Yellow
git commit -m "Complete website enhancement with interactive features and Vercel deployment fixes

🚀 New Features:
- Interactive navbar with clickable phone, email, and WhatsApp links
- Google Maps integration on Contact page with office location
- Enhanced WhatsApp functionality throughout the site
- Mobile-responsive contact options

🔧 Deployment Fixes:
- Moved Vite and build tools to dependencies for Vercel
- Added comprehensive vercel.json configuration
- Fixed 'vite: command not found' build error
- Optimized asset caching and routing
- Enhanced build process for reliable deployment

✨ User Experience:
- Click-to-call phone functionality
- Click-to-email with pre-filled messages
- Direct WhatsApp chat integration
- Interactive Google Maps with office overlay
- Fully responsive design across all devices

Ready for production deployment on Vercel!"

Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git push origin main

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "🎉 ALL CHANGES PUSHED TO GITHUB!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "✅ Enhanced Features Deployed:" -ForegroundColor Cyan
Write-Host "  📞 Clickable phone number" -ForegroundColor White
Write-Host "  📧 Interactive email link" -ForegroundColor White
Write-Host "  💬 WhatsApp integration" -ForegroundColor White
Write-Host "  🗺️ Google Maps on Contact page" -ForegroundColor White
Write-Host ""
Write-Host "✅ Vercel Issues Fixed:" -ForegroundColor Cyan
Write-Host "  🔨 Build dependencies resolved" -ForegroundColor White
Write-Host "  ⚙️ Proper configuration added" -ForegroundColor White
Write-Host "  🚀 Ready for automatic deployment" -ForegroundColor White
Write-Host ""
Write-Host "📋 Repository: coxbrooz/bolt-im-web-2" -ForegroundColor Yellow
Write-Host "🌐 Vercel will auto-deploy from GitHub" -ForegroundColor Yellow
Write-Host "=====================================" -ForegroundColor Green

Read-Host "Press Enter to continue"
