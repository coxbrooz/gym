# PowerShell script to push changes to GitHub
Write-Host "=====================================" -ForegroundColor Green
Write-Host "PUSHING CHANGES TO GITHUB" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

# Kill any hanging Vercel processes
Write-Host "Terminating any blocking processes..." -ForegroundColor Yellow
Get-Process -Name "vercel*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Get-Process -Name "node*" -ErrorAction SilentlyContinue | Where-Object {$_.CommandLine -like "*vercel*"} | Stop-Process -Force -ErrorAction SilentlyContinue

Start-Sleep -Seconds 2

# Navigate to project directory
Set-Location "c:\Users\BROOZ\Desktop\bolt im web"

Write-Host ""
Write-Host "Checking git status..." -ForegroundColor Yellow
git status

Write-Host ""
Write-Host "Adding all changes..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "Committing changes..." -ForegroundColor Yellow
git commit -m "Enhanced website with Google Maps and WhatsApp integration

Features added:
- Google Maps integration on Contact page with interactive office location
- WhatsApp chat functionality in navbar (desktop and mobile)
- Direct WhatsApp links with pre-filled messages
- Improved user experience with floating WhatsApp button
- Enhanced contact page with embedded map
- Mobile-responsive WhatsApp integration"

Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git push origin main

Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "GITHUB PUSH COMPLETED!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host "Your repository: coxbrooz/bolt-im-web-2" -ForegroundColor Cyan
Write-Host "Branch: main" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Green

Read-Host "Press Enter to continue"
