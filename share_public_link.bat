@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ====================================================================
echo   1. KHOI DONG MAY CHU WEB CUC BO TAI CONG 8080...
echo ====================================================================
start "Local Web Server 8080" /min cmd /c "python -m http.server 8080"
timeout /t 2 >nul
echo.
echo ====================================================================
echo   2. TAO LINK CONG KHAI HTTPS CHO NGUOI KHAC TRUY CAP TU XA...
echo   (Copy duong link https://....lhr.life hien ra ben duoi de gui!)
echo ====================================================================
ssh -o StrictHostKeyChecking=accept-new -o ServerAliveInterval=30 -R 80:127.0.0.1:8080 nokey@localhost.run
pause
