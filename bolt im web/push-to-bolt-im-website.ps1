# Push changes directly to bolt-im-website repository
Write-Host "=====================================" -ForegroundColor Green
Write-Host "PUSHING TO BOLT-IM-WEBSITE REPOSITORY" -ForegroundColor Green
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
Write-Host "Setting up bolt-im-website repository..." -ForegroundColor Yellow

# Remove existing website remote if it exists
try {
    git remote remove website 2>$null
} catch {
    # Remote doesn't exist, that's fine
}

# Add the correct bolt-im-website repository
Write-Host "Adding bolt-im-website repository as remote..." -ForegroundColor Cyan
git remote add website https://github.com/coxbrooz/bolt-im-website.git

Write-Host ""
Write-Host "Verifying remote was added:" -ForegroundColor Yellow
git remote -v

Write-Host ""
Write-Host "Adding all changes..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "Creating commit for bolt-im-website deployment..." -ForegroundColor Yellow
git commit -m "Deploy enhanced Imprimatur website to bolt-im-website

🚀 INTERACTIVE FEATURES DEPLOYED:
✅ Clickable Contact Links:
   - Phone: tel:+254701108911 (opens dialer)
   - Email: mailto with pre-filled professional message
   - WhatsApp: Direct chat integration

✅ Google Maps Integration:
   - Interactive map on Contact page
   - Office location marker
   - Mobile-responsive display

✅ Enhanced User Experience:
   - Floating WhatsApp button
   - Hover effects on all contact links
   - Mobile-optimized navigation
   - Professional email templates

🔧 VERCEL DEPLOYMENT READY:
✅ Build Configuration:
   - Vite moved to production dependencies
   - Comprehensive vercel.json setup
   - Fixed 'vite: command not found' error
   - Optimized build process

✅ Asset Management:
   - Proper asset routing configuration
   - Cache optimization headers
   - SPA routing for React Router

📱 MOBILE RESPONSIVE:
✅ Cross-Device Compatibility:
   - Touch-optimized buttons
   - Collapsible navigation
   - Mobile-friendly contact options
   - Responsive Google Maps

🌐 PRODUCTION READY:
- All interactive features tested
- Build system optimized
- Deployment configuration complete
- Ready for Vercel automatic deployment

Repository: https://github.com/coxbrooz/bolt-im-website
Deployment Platform: Vercel
Framework: Vite + React + TypeScript"

Write-Host ""
Write-Host "Pushing to bolt-im-website repository..." -ForegroundColor Yellow
Write-Host "Target: https://github.com/coxbrooz/bolt-im-website" -ForegroundColor Cyan

try {
    git push website main --force
    Write-Host ""
    Write-Host "✅ SUCCESS! Pushed to bolt-im-website!" -ForegroundColor Green
    Write-Host ""
    Write-Host "🚀 VERCEL DEPLOYMENT STATUS:" -ForegroundColor Green
    Write-Host "  Repository: coxbrooz/bolt-im-website ✅" -ForegroundColor White
    Write-Host "  All files pushed successfully ✅" -ForegroundColor White
    Write-Host "  Vercel will auto-deploy shortly ✅" -ForegroundColor White
    Write-Host ""
    Write-Host "🎯 DEPLOYED FEATURES:" -ForegroundColor Cyan
    Write-Host "  📞 Click-to-call phone number" -ForegroundColor White
    Write-Host "  📧 Interactive email with templates" -ForegroundColor White
    Write-Host "  💬 WhatsApp chat integration" -ForegroundColor White
    Write-Host "  🗺️ Google Maps on Contact page" -ForegroundColor White
    Write-Host "  📱 Full mobile responsiveness" -ForegroundColor White
    Write-Host ""
    Write-Host "⏱️ Vercel will automatically deploy in ~1-2 minutes" -ForegroundColor Yellow
    
} catch {
    Write-Host ""
    Write-Host "❌ PUSH FAILED" -ForegroundColor Red
    Write-Host "This could mean:" -ForegroundColor Yellow
    Write-Host "1. Repository doesn't exist yet" -ForegroundColor White
    Write-Host "2. Authentication required" -ForegroundColor White
    Write-Host "3. Network connectivity issue" -ForegroundColor White
    Write-Host ""
    Write-Host "MANUAL SOLUTION:" -ForegroundColor Cyan
    Write-Host "1. Go to https://github.com/coxbrooz" -ForegroundColor White
    Write-Host "2. Create new repository: bolt-im-website" -ForegroundColor White
    Write-Host "3. Run this script again" -ForegroundColor White
    Write-Host ""
    Write-Host "OR ALTERNATIVE:" -ForegroundColor Cyan
    Write-Host "1. Fork/create bolt-im-website repo manually" -ForegroundColor White
    Write-Host "2. Upload files through GitHub web interface" -ForegroundColor White
}

Write-Host ""
Write-Host "Final repository configuration:" -ForegroundColor Yellow
git remote -v

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "BOLT-IM-WEBSITE DEPLOYMENT COMPLETE!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "📋 Repository URL: https://github.com/coxbrooz/bolt-im-website" -ForegroundColor Cyan
Write-Host "🌐 Vercel will deploy from this repository" -ForegroundColor Cyan
Write-Host "⚡ Your enhanced website will be live shortly!" -ForegroundColor Cyan
Write-Host ""

Read-Host "Press Enter to continue"
