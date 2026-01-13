# PowerShell script to push project to GitHub
Set-Location $PSScriptRoot

Write-Host "Initializing git repository..." -ForegroundColor Cyan
git init

Write-Host "`nAdding remote repository..." -ForegroundColor Cyan
git remote remove origin -ErrorAction SilentlyContinue
git remote add origin https://github.com/srinathchoul-tech/Gemini-Powered-AI-learning-companion.git

Write-Host "`nStaging all files..." -ForegroundColor Cyan
git add .

Write-Host "`nCreating commit..." -ForegroundColor Cyan
git commit -m "Initial commit: Gemini-Powered AI Learning Companion"

Write-Host "`nSetting branch to main..." -ForegroundColor Cyan
git branch -M main

Write-Host "`nPushing to GitHub..." -ForegroundColor Cyan
git push -u origin main

Write-Host "`nDone!" -ForegroundColor Green
Read-Host "Press Enter to exit"

