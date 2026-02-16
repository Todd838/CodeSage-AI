# CodeSage Quick Start Script

Write-Host "🧙‍♂️ Welcome to CodeSage AI Setup!" -ForegroundColor Cyan
Write-Host "===================================`n" -ForegroundColor Cyan

# Check if Node.js is installed
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js is installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if .env exists
Write-Host "`nChecking environment configuration..." -ForegroundColor Yellow
if (-not (Test-Path ".env")) {
    Write-Host "✓ Creating .env file from template..." -ForegroundColor Green
    Copy-Item ".env.example" ".env"
    Write-Host "`n⚠️  IMPORTANT: Please edit .env and add your API key!" -ForegroundColor Yellow
    Write-Host "   Open .env and replace 'your_anthropic_api_key_here' with your actual API key`n" -ForegroundColor Yellow
} else {
    Write-Host "✓ .env file already exists" -ForegroundColor Green
}

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n✓ Dependencies installed successfully!" -ForegroundColor Green
    Write-Host "`n================================" -ForegroundColor Cyan
    Write-Host "🎉 Setup Complete!" -ForegroundColor Cyan
    Write-Host "================================`n" -ForegroundColor Cyan
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "1. Edit .env file and add your API key (Claude or OpenAI)" -ForegroundColor White
    Write-Host "2. Run: npm run dev" -ForegroundColor White
    Write-Host "3. Open: http://localhost:3000`n" -ForegroundColor White
    Write-Host "Get API keys:" -ForegroundColor Yellow
    Write-Host "- Claude: https://console.anthropic.com/" -ForegroundColor White
    Write-Host "- OpenAI: https://platform.openai.com/api-keys`n" -ForegroundColor White
} else {
    Write-Host "`n✗ Installation failed. Please check the error above." -ForegroundColor Red
    exit 1
}
