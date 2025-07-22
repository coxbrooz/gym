@echo off
echo =====================================
echo NETLIFY DEPLOYMENT UPDATE
echo =====================================
echo.
echo Target Site: https://elaborate-naiad-9a3391.netlify.app/
echo.

cd /d "c:\Users\BROOZ\Desktop\bolt im web"

echo 1. Building enhanced website...
call npm run build

if %ERRORLEVEL% neq 0 (
    echo Build failed! Check errors above.
    pause
    exit /b 1
)

echo.
echo 2. Copying assets to build folder...
if exist "Assets" xcopy "Assets" "dist\Assets\" /E /I /Y /Q
if exist "assets 2" xcopy "assets 2" "dist\assets2\" /E /I /Y /Q

echo.
echo 3. Committing changes...
git add .
git commit -m "Deploy enhanced interactive features - phone, email, WhatsApp, Google Maps"

echo.
echo 4. Pushing to GitHub for auto-deployment...
git push origin main

echo.
echo =====================================
echo DEPLOYMENT COMPLETE!
echo =====================================
echo.
echo ✅ Enhanced features deployed:
echo    📞 Clickable phone number
echo    📧 Interactive email links  
echo    💬 WhatsApp integration
echo    🗺️ Google Maps on Contact page
echo.
echo 🌐 Your updated site:
echo https://elaborate-naiad-9a3391.netlify.app/
echo.
echo ⏱️ Deployment time: 2-3 minutes
echo.
pause
