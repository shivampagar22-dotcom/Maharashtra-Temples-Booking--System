@echo off
echo ========================================
echo  Windows Firewall Configuration Helper
echo ========================================
echo.
echo This will help you allow Node.js through Windows Firewall
echo so others can access your website.
echo.
echo NOTE: You may need Administrator privileges.
echo.
pause

echo.
echo Checking if Node.js path exists...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found in PATH
    echo Please install Node.js first.
    pause
    exit /b 1
)

echo Node.js found!
echo.
echo To allow Node.js through Windows Firewall:
echo.
echo 1. Open Windows Defender Firewall
echo 2. Click "Allow an app or feature through Windows Firewall"
echo 3. Click "Change Settings"
echo 4. Click "Allow another app"
echo 5. Browse to: C:\Program Files\nodejs\node.exe
echo 6. Check both "Private" and "Public" networks
echo 7. Click OK
echo.
echo OR run this as Administrator:
echo netsh advfirewall firewall add rule name="Node.js Server" dir=in action=allow protocol=TCP localport=3000
echo.
pause

