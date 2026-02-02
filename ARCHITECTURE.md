# DDoS Guard - Architecture Documentation

## Overview

DDoS Guard is a full-stack web application for monitoring and protecting domains from DDoS attacks and other malicious activities. The system provides real-time attack detection, blocking capabilities, and comprehensive analytics.

## Technology Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - State management
- **Socket.io Client** - Real-time WebSocket communication
- **Recharts** - Data visualization
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** with **Mongoose** - Database and ODM
- **Socket.io** - WebSocket server
- **JWT** - Authentication
- **Zod** - Schema validation
- **Helmet** - Security middleware
- **Morgan** - HTTP logging
- **Compression** - Response compression

### Infrastructure
- **Docker** & **Docker Compose** - Containerization
- **MongoDB 7.0** - Database

## System Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Client Browser                    │
│  ┌────────────────────────────────────────────────┐ │
│  │         React + TypeScript Frontend            │ │
│  │  (Dashboard, Domains, Stats, Settings, etc.)   │ │
│  └────────────┬─────────────────┬─────────────────┘ │
└───────────────┼─────────────────┼───────────────────┘
                │                 │
         HTTP/REST API       WebSocket
                │                 │
┌───────────────▼─────────────────▼───────────────────┐
│           Node.js + Express Server                   │
│  ┌──────────────────────────────────────────────┐   │
│  │  API Routes + Controllers + Middleware       │   │
│  │  - Authentication (JWT)                      │   │
│  │  - Domain Management                         │   │
│  │  - Attack Monitoring                         │   │
│  │  - Statistics & Analytics                    │   │
│  │  - Notifications                             │   │
│  └──────────────────┬───────────────────────────┘   │
│  ┌──────────────────▼───────────────────────────┐   │
│  │  Socket.io Server (Real-time Events)        │   │
│  │  - Attack Detection                          │   │
│  │  - Stats Updates                             │   │
│  │  - Notifications                             │   │
│  └──────────────────┬───────────────────────────┘   │
└────────────────────┼───────────────────────────────┘
                     │
┌────────────────────▼───────────────────────────────┐
│              MongoDB Database                       │
│  ┌──────────────────────────────────────────────┐  │
│  │  Collections:                                │  │
│  │  - users                                     │  │
│  │  - domains                                   │  │
│  │  - attacks                                   │  │
│  │  - notifications                             │  │
│  │  - settings                                  │  │
│  └──────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────┘
```

## Data Flow

### 1. User Authentication Flow
```
User -> Login Form -> POST /api/auth/login
                   -> Validate Credentials
                   -> Generate JWT Tokens
                   <- Return Access + Refresh Tokens
                   -> Store in LocalStorage
                   -> Redirect to Dashboard
```

### 2. Real-time Attack Monitoring Flow
```
Attack Simulator (Background Job)
     ↓
Generate Random Attack Data
     ↓
Save to MongoDB
     ↓
Emit 'new_attack' via Socket.io
     ↓
Frontend receives event
     ↓
Update Dashboard in real-time
     ↓
Show notification to user
```

### 3. Domain Protection Flow
```
User adds Domain
     ↓
POST /api/domains
     ↓
Validate domain data
     ↓
Save to database
     ↓
Enable protection monitoring
     ↓
Attack Simulator includes domain
     ↓
Real-time protection active
```

## Database Schema

### Users Collection
```typescript
{
  _id: ObjectId,
  email: string (unique),
  password: string (hashed),
  firstName: string,
  lastName: string,
  createdAt: Date,
  updatedAt: Date
}
```

### Domains Collection
```typescript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  domain: string,
  ipAddress: string,
  isProtected: boolean,
  lastActivity: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Attacks Collection
```typescript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  domainId: ObjectId (ref: Domain),
  type: AttackType enum,
  sourceIp: string,
  targetUrl: string,
  requestCount: number,
  isBlocked: boolean,
  location: string,
  userAgent: string,
  timestamp: Date
}
```

### Notifications Collection
```typescript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  type: NotificationType enum,
  title: string,
  message: string,
  isRead: boolean,
  metadata: object,
  createdAt: Date
}
```

### Settings Collection
```typescript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  requestThreshold: number,
  timeWindowSeconds: number,
  protectionMethods: ProtectionMethod[],
  emailNotifications: boolean,
  notificationEmail: string,
  autoBlock: boolean,
  geoBlockCountries: string[],
  whitelistedIps: string[],
  blacklistedIps: string[],
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh access token

### Domains (Protected)
- `GET /api/domains` - List all domains
- `POST /api/domains` - Create new domain
- `PUT /api/domains/:id` - Update domain
- `DELETE /api/domains/:id` - Delete domain
- `PATCH /api/domains/:id/toggle` - Toggle protection

### Attacks (Protected)
- `GET /api/attacks` - List attacks (paginated)
- `GET /api/attacks/stats` - Get attack statistics
- `POST /api/attacks/:id/block` - Block IP address

### Statistics (Protected)
- `GET /api/stats/dashboard` - Dashboard overview
- `GET /api/stats/traffic` - Traffic statistics
- `GET /api/stats/by-type` - Attacks by type
- `GET /api/stats/top-ips` - Top attacking IPs

### Notifications (Protected)
- `GET /api/notifications` - List notifications
- `PATCH /api/notifications/:id/read` - Mark as read
- `DELETE /api/notifications/:id` - Delete notification

### Settings (Protected)
- `GET /api/settings` - Get user settings
- `PUT /api/settings` - Update settings

## WebSocket Events

### Client → Server
- `get_stats` - Request current statistics

### Server → Client
- `new_attack` - New attack detected
- `attack_blocked` - IP address blocked
- `stats_update` - Statistics updated
- `notification` - New notification

## Security Features

1. **JWT Authentication**
   - Access tokens (15 minutes)
   - Refresh tokens (7 days)
   - Secure token storage

2. **Password Security**
   - bcrypt hashing
   - Salt rounds: 10

3. **Request Protection**
   - Rate limiting (100 req/15min)
   - Helmet.js security headers
   - CORS configuration

4. **Input Validation**
   - Zod schema validation
   - Type safety with TypeScript

## Performance Optimizations

1. **Frontend**
   - Code splitting (React.lazy)
   - Memoization (useMemo, useCallback)
   - Optimized re-renders
   - Lazy loading components

2. **Backend**
   - Database indexing
   - Response compression
   - Efficient queries
   - Connection pooling

3. **Real-time**
   - Socket.io rooms
   - Efficient event broadcasting
   - Debounced updates

## Monitoring & Logging

- HTTP request logging (Morgan)
- Error logging
- WebSocket connection tracking
- Attack simulation logs

## Development Workflow

1. **Local Development**
   ```bash
   # Backend
   cd backend && npm run dev
   
   # Frontend
   cd frontend && npm run dev
   ```

2. **Docker Development**
   ```bash
   docker-compose up -d
   ```

3. **Database Seeding**
   ```bash
   cd backend && npm run seed
   ```

## Deployment Considerations

1. **Environment Variables**
   - Separate configs for dev/staging/prod
   - Secure secret management

2. **Database**
   - MongoDB Atlas for production
   - Regular backups
   - Replica sets for high availability

3. **Scaling**
   - Horizontal scaling with load balancer
   - Redis for session management
   - CDN for static assets

4. **Monitoring**
   - Application monitoring (PM2, New Relic)
   - Database monitoring
   - Real-time alerts

## Future Enhancements

1. **Machine Learning**
   - AI-powered attack detection
   - Pattern recognition
   - Predictive analytics

2. **Advanced Features**
   - Multi-factor authentication
   - API key management
   - Custom rules engine
   - Advanced reporting

3. **Integration**
   - Third-party security tools
   - Email/SMS notifications
   - Webhook support
   - API documentation (Swagger)

## Troubleshooting

### Common Issues

1. **WebSocket connection fails**
   - Check CORS configuration
   - Verify JWT token
   - Check firewall settings

2. **Database connection error**
   - Verify MongoDB is running
   - Check connection string
   - Ensure network access

3. **Frontend build errors**
   - Clear node_modules
   - Update dependencies
   - Check TypeScript errors

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Socket.io Documentation](https://socket.io/docs/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
