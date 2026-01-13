@echo off
cd /d "%~dp0"
echo Initializing git repository...
git init
echo.
echo Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/srinathchoul-tech/Gemini-Powered-AI-learning-companion.git
echo.
echo Staging all files...
git add .
echo.
echo Creating commit...
git commit -m "Initial commit: Gemini-Powered AI Learning Companion"
echo.
echo Setting branch to main...
git branch -M main
echo.
echo Pushing to GitHub...
git push -u origin main
echo.
echo Done! Press any key to exit...
pause >nul

