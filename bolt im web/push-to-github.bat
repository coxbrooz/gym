@echo off
echo ====================================
echo PUSHING CHANGES TO GITHUB
echo ====================================

:: Kill any hanging Vercel processes
echo Terminating any blocking processes...
taskkill /f /im "vercel.exe" 2>nul
taskkill /f /im "node.exe" /fi "WINDOWTITLE eq *vercel*" 2>nul

:: Wait a moment
timeout /t 2 /nobreak >nul

:: Navigate to project directory
cd /d "c:\Users\BROOZ\Desktop\bolt im web"

echo.
echo Checking git status...
git status

echo.
echo Adding all changes...
git add .

echo.
echo Committing changes...
git commit -m "Enhanced website with Google Maps and WhatsApp integration

Features added:
- Google Maps integration on Contact page with interactive office location
- WhatsApp chat functionality in navbar (desktop and mobile)
- Direct WhatsApp links with pre-filled messages
- Improved user experience with floating WhatsApp button
- Enhanced contact page with embedded map
- Mobile-responsive WhatsApp integration"

echo.
echo Pushing to GitHub...
git push origin main

echo.
echo ====================================
echo GITHUB PUSH COMPLETED!
echo ====================================
echo Your repository: coxbrooz/bolt-im-web-2
echo Branch: main
echo ====================================

pause
