@echo off
echo ========================================
echo   Naaman Insights - GitHub Push Script
echo ========================================
echo.

cd /d "C:\Cursor Apps\App 2"

echo [1/5] Initializing git...
git init

echo.
echo [2/5] Staging all files...
git add .

echo.
echo [3/5] Creating commit...
git commit -m "Naaman Insights - Initial commit"

echo.
echo [4/5] Setting branch to main...
git branch -M main

echo.
echo [5/5] Creating GitHub repo and pushing...
gh repo create naaman-insights --public --source=. --remote=origin --push

echo.
echo ========================================
if %ERRORLEVEL% EQU 0 (
  echo   SUCCESS! Your code is now on GitHub!
  echo   Visit: https://github.com/YOURUSERNAME/naaman-insights
) else (
  echo   gh CLI not found. Almost done - just need 2 more steps.
  echo.
  echo   1. Go to https://github.com/new
  echo   2. Name it: naaman-insights
  echo   3. Click Create repository
  echo   4. Copy and run the 2 commands GitHub shows you
)
echo ========================================
echo.
pause
