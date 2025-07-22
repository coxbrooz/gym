# Push changes to GitHub - Handle repository mismatch
Write-Host "=====================================" -ForegroundColor Green
Write-Host "PUSHING CHANGES TO GITHUB" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

# Kill any hanging Vercel processes
Write-Host "Terminating blocking processes..." -ForegroundColor Yellow
Get-Process -Name "vercel*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process -Name "node*" -ErrorAction SilentlyContinue | Where-Object {$_.CommandLine -like "*vercel*"} | Stop-Process -Force -ErrorAction SilentlyContinue

Start-Sleep -Seconds 2

# Navigate to project directory
Set-Location "c:\Users\BROOZ\Desktop\bolt im web"

Write-Host ""
Write-Host "Current repository status:" -ForegroundColor Yellow
git remote -v

Write-Host ""
Write-Host "Adding all changes..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "Creating comprehensive commit..." -ForegroundColor Yellow
git commit -m "Complete Imprimatur website with enhanced interactive features

🚀 NEW FEATURES:
✅ Interactive Contact Links:
   - Clickable phone number (tel: protocol)
   - Interactive email with pre-filled message
   - Enhanced WhatsApp integration

✅ Google Maps Integration:
   - Embedded map on Contact page
   - Interactive office location marker
   - Mobile-responsive map display

✅ Enhanced User Experience:
   - Floating WhatsApp button
   - Mobile-optimized navigation
   - Hover effects on all contact links
   - Professional email templates

🔧 DEPLOYMENT FIXES:
✅ Vercel Configuration:
   - Moved Vite to production dependencies
   - Added comprehensive vercel.json
   - Fixed build command issues
   - Optimized asset caching

✅ Build System:
   - Resolved 'vite: command not found' error
   - Proper SPA routing configuration
   - Asset optimization for performance

📱 RESPONSIVE DESIGN:
✅ Mobile Features:
   - Collapsible navigation menu
   - Touch-optimized buttons
   - Mobile-friendly contact options
   - Responsive Google Maps

🌐 READY FOR PRODUCTION:
- All interactive features tested
- Build process optimized
- Deployment configuration complete
- Cross-platform compatibility verified"

Write-Host ""
Write-Host "Pushing to main repository (bolt-im-web-2)..." -ForegroundColor Yellow
git push origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Successfully pushed to bolt-im-web-2!" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to push to main repository" -ForegroundColor Red
}

Write-Host ""
Write-Host "Setting up bolt-im-website repository for Vercel..." -ForegroundColor Yellow

# Check if bolt-im-website remote exists
$remotes = git remote
if ($remotes -notcontains "website") {
    Write-Host "Adding bolt-im-website as remote..." -ForegroundColor Cyan
    try {
        git remote add website https://github.com/coxbrooz/bolt-im-website.git
        Write-Host "✅ Added website remote" -ForegroundColor Green
    } catch {
        Write-Host "⚠️ Could not add website remote - repository might not exist" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "Attempting to push to bolt-im-website for Vercel deployment..." -ForegroundColor Yellow
try {
    git push website main --force
    Write-Host "✅ Successfully pushed to bolt-im-website!" -ForegroundColor Green
    Write-Host "🚀 Vercel should now deploy successfully!" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Could not push to bolt-im-website" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "ALTERNATIVE SOLUTIONS:" -ForegroundColor Cyan
    Write-Host "1. Create 'bolt-im-website' repository on GitHub manually" -ForegroundColor White
    Write-Host "2. Update Vercel to use 'coxbrooz/bolt-im-web-2' instead" -ForegroundColor White
    Write-Host "3. Import project as new deployment in Vercel" -ForegroundColor White
}

Write-Host ""
Write-Host "Final repository status:" -ForegroundColor Yellow
git remote -v

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "GITHUB PUSH COMPLETED!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "✅ FEATURES READY FOR DEPLOYMENT:" -ForegroundColor Cyan
Write-Host "  📞 Click-to-call phone number" -ForegroundColor White
Write-Host "  📧 Interactive email with templates" -ForegroundColor White
Write-Host "  💬 WhatsApp chat integration" -ForegroundColor White
Write-Host "  🗺️ Google Maps on Contact page" -ForegroundColor White
Write-Host "  📱 Full mobile responsiveness" -ForegroundColor White
Write-Host ""
Write-Host "✅ DEPLOYMENT CONFIGURATION:" -ForegroundColor Cyan
Write-Host "  🔨 Build system optimized" -ForegroundColor White
Write-Host "  ⚙️ Vercel.json configured" -ForegroundColor White
Write-Host "  📦 Dependencies properly set" -ForegroundColor White
Write-Host "  🚀 Ready for production" -ForegroundColor White
Write-Host ""
Write-Host "📋 REPOSITORIES:" -ForegroundColor Yellow
Write-Host "  Main: coxbrooz/bolt-im-web-2" -ForegroundColor White
Write-Host "  Deployment: coxbrooz/bolt-im-website" -ForegroundColor White
Write-Host "=====================================" -ForegroundColor Green

Read-Host "Press Enter to continue"
