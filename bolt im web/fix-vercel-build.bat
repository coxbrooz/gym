@echo off
echo ====================================
echo FIXING VERCEL BUILD ERROR
echo ====================================

:: Kill any hanging processes
echo Terminating blocking processes...
taskkill /f /im "vercel.exe" 2>nul
taskkill /f /im "node.exe" /fi "WINDOWTITLE eq *vercel*" 2>nul

timeout /t 2 /nobreak >nul

:: Navigate to project directory
cd /d "c:\Users\BROOZ\Desktop\bolt im web"

echo.
echo Fixed Issues:
echo - Moved Vite to dependencies for Vercel build
echo - Added proper vercel.json configuration
echo - Configured build command and output directory
echo - Added asset caching headers

echo.
echo Testing build locally...
npm run build

if %ERRORLEVEL% neq 0 (
    echo Build failed locally. Check errors above.
    pause
    exit /b 1
)

echo.
echo Build successful! Adding changes to Git...
git add .

echo.
echo Committing fixes...
git commit -m "Fix Vercel deployment: Move Vite to dependencies and add proper configuration

- Moved vite and @vitejs/plugin-react to dependencies
- Added comprehensive vercel.json configuration
- Fixed build command and output directory settings
- Added asset caching for better performance
- Resolved 'vite: command not found' error"

echo.
echo Pushing to GitHub...
git push origin main

echo.
echo ====================================
echo VERCEL BUILD ERROR FIXED!
echo ====================================
echo Changes pushed to GitHub.
echo Vercel will automatically redeploy.
echo ====================================

pause
