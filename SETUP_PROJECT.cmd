@echo off
setlocal
cd /d "%~dp0"
echo Installing project dependencies...
call npm install
if errorlevel 1 goto :error

echo Installing Chromium for Playwright...
call npx.cmd playwright install chromium
if errorlevel 1 goto :error

echo.
echo Setup completed successfully.
pause
exit /b 0

:error
echo.
echo Setup failed. Review the error message above.
pause
exit /b 1
