@echo off
setlocal
cd /d "%~dp0"

echo Running the TutorialsNinja portfolio tests...
call npx.cmd playwright test --headed --workers=1
set TEST_EXIT=%ERRORLEVEL%

echo.
echo Collecting completed Playwright videos...
call npm run collect:videos

echo.
echo Test execution finished.
echo HTML report folder: playwright-report
if not "%TEST_EXIT%"=="0" echo One or more tests failed or were skipped. Review the report.
pause
exit /b %TEST_EXIT%
