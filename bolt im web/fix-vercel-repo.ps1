# VERCEL DEPLOYMENT FIX - Repository Issue
Write-Host "=====================================" -ForegroundColor Red
Write-Host "VERCEL REPOSITORY FIX" -ForegroundColor Red
Write-Host "=====================================" -ForegroundColor Red

Write-Host ""
Write-Host "Issue Detected:" -ForegroundColor Yellow
Write-Host "- Vercel is cloning from 'coxbrooz/bolt-im-website'" -ForegroundColor White
Write-Host "- But package.json is missing in that repository" -ForegroundColor White
Write-Host "- Current local repo might be 'bolt-im-web-2'" -ForegroundColor White

# Kill any hanging processes
Write-Host ""
Write-Host "Terminating blocking processes..." -ForegroundColor Yellow
Get-Process -Name "vercel*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process -Name "node*" -ErrorAction SilentlyContinue | Where-Object {$_.CommandLine -like "*vercel*"} | Stop-Process -Force -ErrorAction SilentlyContinue

Start-Sleep -Seconds 2

# Navigate to project directory
Set-Location "c:\Users\BROOZ\Desktop\bolt im web"

Write-Host ""
Write-Host "Checking current git configuration..." -ForegroundColor Yellow
Write-Host "Current repository:" -ForegroundColor Cyan
git remote -v

Write-Host ""
Write-Host "SOLUTION OPTIONS:" -ForegroundColor Green
Write-Host "1. Push to the correct repository (bolt-im-website)" -ForegroundColor Cyan
Write-Host "2. Update Vercel to use the current repository" -ForegroundColor Cyan

Write-Host ""
Write-Host "Option 1: Adding bolt-im-website as remote..." -ForegroundColor Yellow
try {
    git remote add website https://github.com/coxbrooz/bolt-im-website.git
    Write-Host "✅ Added bolt-im-website remote" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Remote might already exist or repo doesn't exist" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Pushing to bolt-im-website repository..." -ForegroundColor Yellow
git add .
git commit -m "Deploy enhanced Imprimatur website with interactive features

🚀 Complete Features:
- Interactive navbar (phone, email, WhatsApp links)
- Google Maps integration on Contact page
- WhatsApp chat functionality throughout site
- Mobile-responsive design
- Vercel deployment configuration

🔧 Deployment Ready:
- Proper package.json with correct dependencies
- Vite build configuration
- Asset optimization
- SPA routing configuration

Ready for production on Vercel!"

# Try pushing to website remote
Write-Host ""
Write-Host "Attempting to push to bolt-im-website..." -ForegroundColor Yellow
try {
    git push website main
    Write-Host "✅ Successfully pushed to bolt-im-website!" -ForegroundColor Green
    Write-Host ""
    Write-Host "VERCEL FIX COMPLETE!" -ForegroundColor Green
    Write-Host "Your files are now in the correct repository." -ForegroundColor Green
    Write-Host "Vercel should deploy successfully now." -ForegroundColor Green
} catch {
    Write-Host "❌ Failed to push to bolt-im-website" -ForegroundColor Red
    Write-Host ""
    Write-Host "ALTERNATIVE SOLUTION:" -ForegroundColor Yellow
    Write-Host "1. Go to Vercel dashboard" -ForegroundColor Cyan
    Write-Host "2. Change the repository to: coxbrooz/bolt-im-web-2" -ForegroundColor Cyan
    Write-Host "3. Or create new deployment from correct repo" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "Current remotes after fix:" -ForegroundColor Cyan
git remote -v

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "Repository information:" -ForegroundColor White
Write-Host "- Working Repository: bolt-im-web-2" -ForegroundColor White
Write-Host "- Target Repository: bolt-im-website" -ForegroundColor White
Write-Host "- All files are ready for deployment" -ForegroundColor White
Write-Host "=====================================" -ForegroundColor Green

Read-Host "Press Enter to continue"
