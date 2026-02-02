# 🚀 Quick Start Guide - DDoS Guard

## Prerequisites

- **Docker** & **Docker Compose** installed
- **Node.js 18+** (for local development)
- **Git** installed

## Method 1: Docker (Recommended) ⭐

### Step 1: Clone and Start

```bash
# Clone repository
git clone <repository-url>
cd ddos-guard

# Start all services
docker-compose up -d
```

### Step 2: Wait for Services

Wait 10-20 seconds for all services to start:
- MongoDB initialization
- Backend server startup
- Frontend build and serve

### Step 3: Access Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health

### Step 4: Register Account

1. Go to http://localhost:3000
2. Click "Sign up"
3. Fill registration form:
   - Email: your@email.com
   - Password: yourpassword
   - First Name: Your Name
   - Last Name: Last Name
4. Click "Create Account"

### Step 5: Enjoy! 🎉

You'll be automatically logged in and redirected to the Dashboard.

---

## Method 2: Local Development

### Step 1: Install Dependencies

```bash
# Run setup script
chmod +x setup.sh
./setup.sh

# Or manually:
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### Step 2: Setup Environment

```bash
# Backend environment
cp backend/.env.example backend/.env

# Frontend environment
cp frontend/.env.example frontend/.env
```

### Step 3: Start MongoDB

```bash
# Using Docker
docker run -d -p 27017:27017 --name ddosguard-mongo mongo:7.0

# Or use local MongoDB installation
```

### Step 4: Seed Demo Data (Optional)

```bash
cd backend
npm run seed
```

This creates a demo account:
- **Email**: demo@ddosguard.com
- **Password**: password123

### Step 5: Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 6: Access Application

- Frontend: http://localhost:3000
- Backend: http://localhost:3001

---

## 🎯 First Steps After Login

### 1. Add Your First Domain

1. Navigate to **Domains** page
2. Click "Add Domain"
3. Enter domain name (e.g., `example.com`)
4. Enter IP address (e.g., `192.168.1.100`)
5. Click "Add Domain"

### 2. Enable Protection

- Your domain is protected by default
- Toggle protection on/off as needed

### 3. Monitor Dashboard

- Watch real-time attack simulations
- See traffic charts
- View recent attacks
- Monitor protection status

### 4. Check Notifications

- Receive real-time attack alerts
- Mark notifications as read
- Delete old notifications

### 5. Configure Settings

1. Go to **Settings** page
2. Set request threshold
3. Choose protection methods
4. Enable email notifications (optional)
5. Save settings

---

## 🧪 Testing the Application

### Test Real-time Features

1. Add a domain with protection enabled
2. Watch the Dashboard
3. Attack simulations will appear automatically every 5-10 seconds
4. See real-time notifications
5. Watch statistics update live

### Test Attack Blocking

1. Go to Dashboard
2. Find an active (non-blocked) attack
3. Click "Block IP"
4. Watch the attack status change
5. IP is now blocked across all future requests

### Test Statistics

1. Navigate to **Statistics** page
2. Toggle between Day/Week/Month views
3. See attack type distribution (pie chart)
4. View top attacking IPs
5. Export data to CSV

---

## 📱 Mobile Testing

The application is fully responsive. Test on mobile by:

1. On same network, access: `http://YOUR_IP:3000`
2. Or use browser dev tools (F12) → Toggle device toolbar
3. Test all features on mobile view

---

## 🐛 Troubleshooting

### Port Already in Use

If ports 3000, 3001, or 27017 are in use:

```bash
# Check what's using the ports
lsof -i :3000
lsof -i :3001
lsof -i :27017

# Stop docker containers
docker-compose down

# Or change ports in docker-compose.yml
```

### MongoDB Connection Error

```bash
# Restart MongoDB container
docker restart ddosguard-mongodb

# Or check MongoDB logs
docker logs ddosguard-mongodb
```

### Frontend Not Loading

```bash
# Rebuild frontend
cd frontend
npm run build

# Restart frontend container
docker restart ddosguard-frontend
```

### Backend Not Responding

```bash
# Check backend logs
docker logs ddosguard-backend

# Restart backend
docker restart ddosguard-backend
```

### Clear Everything and Start Fresh

```bash
# Stop all containers and remove volumes
docker-compose down -v

# Start again
docker-compose up -d
```

---

## 🔧 Development Commands

### Backend

```bash
cd backend

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Seed demo data
npm run seed

# Run linter
npm run lint

# Fix linting issues
npm run lint:fix
```

### Frontend

```bash
cd frontend

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Docker

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild containers
docker-compose build

# Remove everything (including volumes)
docker-compose down -v
```

---

## 📚 Next Steps

1. **Read the Documentation**
   - [README.md](./README.md) - Project overview
   - [ARCHITECTURE.md](./ARCHITECTURE.md) - System design
   - [API_EXAMPLES.md](./API_EXAMPLES.md) - API usage

2. **Explore the Code**
   - Backend: `/backend/src`
   - Frontend: `/frontend/src`

3. **Customize**
   - Modify attack types
   - Add new features
   - Change UI theme
   - Add more statistics

4. **Deploy**
   - Set up on cloud platform
   - Configure production environment
   - Set up monitoring
   - Enable SSL/HTTPS

---

## 🎉 You're All Set!

Enjoy using DDoS Guard! If you encounter any issues, check:

1. [CHECKLIST.md](./CHECKLIST.md) - Feature checklist
2. [CONTRIBUTING.md](./CONTRIBUTING.md) - Development guide
3. Docker logs: `docker-compose logs -f`

**Happy Protecting! 🛡️**
