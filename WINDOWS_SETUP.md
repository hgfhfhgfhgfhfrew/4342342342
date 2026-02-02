# Windows Setup Guide

## Prerequisites

1. **Docker Desktop for Windows**
   - Download: https://www.docker.com/products/docker-desktop/
   - Install and enable WSL 2 backend
   - Restart computer after installation

2. **Git for Windows** (optional, for development)
   - Download: https://git-scm.com/download/win

3. **Node.js 18+** (optional, for local development)
   - Download: https://nodejs.org/

## Quick Start with Docker Desktop

### Step 1: Open PowerShell or Command Prompt

Press `Win + X` and select "Windows PowerShell" or "Command Prompt"

### Step 2: Navigate to Project

```powershell
cd path\to\ddos-guard
```

### Step 3: Start Application

```powershell
docker-compose up -d
```

### Step 4: Access Application

Open browser and go to:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

## Local Development on Windows

### Setup Script (PowerShell)

Create a file `setup.ps1`:

```powershell
Write-Host "🚀 Setting up DDoS Guard..." -ForegroundColor Green

Write-Host "📦 Installing backend dependencies..." -ForegroundColor Yellow
Set-Location backend
npm install
Set-Location ..

Write-Host "📦 Installing frontend dependencies..." -ForegroundColor Yellow
Set-Location frontend
npm install
Set-Location ..

Write-Host "📝 Creating environment files..." -ForegroundColor Yellow
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env

Write-Host "✅ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "To start the application:" -ForegroundColor Cyan
Write-Host "  1. Using Docker: docker-compose up -d"
Write-Host "  2. Manual:"
Write-Host "     - Backend: cd backend && npm run dev"
Write-Host "     - Frontend: cd frontend && npm run dev"
```

Run it:
```powershell
powershell -ExecutionPolicy Bypass -File setup.ps1
```

### Start Development Servers

**Terminal 1 (Backend):**
```powershell
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```powershell
cd frontend
npm run dev
```

## Common Windows Issues

### 1. Line Ending Issues (CRLF vs LF)

Configure Git:
```powershell
git config --global core.autocrlf true
```

### 2. PowerShell Execution Policy

If you get execution policy errors:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### 3. Port Already in Use

Check what's using a port:
```powershell
netstat -ano | findstr :3000
netstat -ano | findstr :3001
netstat -ano | findstr :27017
```

Kill a process:
```powershell
taskkill /PID <PID> /F
```

### 4. Docker Not Starting

- Ensure Docker Desktop is running
- Check if WSL 2 is enabled
- Restart Docker Desktop
- Check Windows Defender/Firewall

### 5. MongoDB Connection Issues

Ensure MongoDB container is running:
```powershell
docker ps
docker restart ddosguard-mongodb
```

### 6. npm Install Errors

Clear npm cache:
```powershell
npm cache clean --force
```

Remove node_modules and reinstall:
```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

## Environment Variables on Windows

Edit `.env` files with Notepad or VS Code:

```powershell
notepad backend\.env
notepad frontend\.env
```

## Running in Production on Windows

### Using IIS (Advanced)

1. Build frontend:
```powershell
cd frontend
npm run build
```

2. Setup IIS to serve `frontend/dist`

3. Run backend as Windows Service using `node-windows`

### Using PM2 (Recommended)

```powershell
npm install -g pm2
npm install -g pm2-windows-startup

pm2-startup install
```

Start backend:
```powershell
cd backend
npm run build
pm2 start dist/index.js --name ddosguard-backend
pm2 save
```

## Windows-Specific npm Scripts

Add to `package.json`:

```json
{
  "scripts": {
    "dev:win": "set NODE_ENV=development&& tsx watch src/index.ts",
    "build:win": "set NODE_ENV=production&& tsc"
  }
}
```

## Firewall Configuration

Allow Node.js through firewall:

1. Open Windows Defender Firewall
2. Click "Allow an app through firewall"
3. Add Node.js to allowed apps
4. Allow both Private and Public networks

## Tips for Windows Development

1. **Use Windows Terminal** - Modern terminal with tabs
2. **Use VS Code** - Best IDE for TypeScript/React
3. **Use Git Bash** - Unix-like terminal on Windows
4. **Enable Developer Mode** - Settings → Update & Security → For Developers
5. **Use Chocolatey** - Package manager for Windows
   ```powershell
   choco install nodejs docker-desktop git
   ```

## Docker Desktop Settings

Recommended settings:
- Resources → CPUs: 4
- Resources → Memory: 4GB
- Enable WSL 2 integration
- Enable Kubernetes (optional)

## Accessing Logs on Windows

```powershell
# Docker logs
docker-compose logs -f

# Specific service
docker-compose logs -f backend

# Save logs to file
docker-compose logs > logs.txt
```

## Backup Database on Windows

```powershell
# Create backup directory
mkdir backups

# Backup MongoDB
docker exec ddosguard-mongodb mongodump --out /tmp/backup
docker cp ddosguard-mongodb:/tmp/backup ./backups/$(Get-Date -Format "yyyy-MM-dd")
```

## Uninstall / Clean Up

```powershell
# Stop and remove containers
docker-compose down -v

# Remove Docker images
docker rmi ddosguard-backend ddosguard-frontend

# Remove node_modules
Remove-Item -Recurse -Force backend\node_modules
Remove-Item -Recurse -Force frontend\node_modules

# Clean Docker system
docker system prune -a
```

## Additional Resources

- Docker Desktop Docs: https://docs.docker.com/desktop/windows/
- Node.js on Windows: https://nodejs.org/en/docs/guides/
- WSL 2: https://docs.microsoft.com/en-us/windows/wsl/

## Support

For Windows-specific issues, check:
1. Docker Desktop logs
2. Windows Event Viewer
3. npm debug logs
4. Project GitHub issues

---

**Happy coding on Windows! 🪟**
