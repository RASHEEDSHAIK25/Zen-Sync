@echo off
echo ========================================
echo    ZenSync with Camera Access
echo ========================================
echo.
echo Option 1: Use Chrome with camera access
echo Option 2: Generate HTTPS certificate
echo.
echo Starting ZenSync Server...
echo.
echo IMPORTANT: For camera access, use Chrome and:
echo 1. Go to: chrome://flags/#unsafely-treat-insecure-origin-as-secure
echo 2. Add: http://localhost:5000
echo 3. Restart Chrome
echo.
echo Or use the manual upload option in the app.
echo ========================================
echo.
python app.py
pause
