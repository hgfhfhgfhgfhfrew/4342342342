# API Examples

## Authentication

### Register
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Refresh Token
```bash
curl -X POST http://localhost:3001/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "YOUR_REFRESH_TOKEN"
  }'
```

## Domains (Requires Authentication)

### Get All Domains
```bash
curl -X GET http://localhost:3001/api/domains \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Add Domain
```bash
curl -X POST http://localhost:3001/api/domains \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "domain": "example.com",
    "ipAddress": "192.168.1.1"
  }'
```

### Toggle Protection
```bash
curl -X PATCH http://localhost:3001/api/domains/DOMAIN_ID/toggle \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Delete Domain
```bash
curl -X DELETE http://localhost:3001/api/domains/DOMAIN_ID \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Attacks

### Get All Attacks
```bash
curl -X GET "http://localhost:3001/api/attacks?page=1&limit=20" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Get Attack Stats
```bash
curl -X GET http://localhost:3001/api/attacks/stats \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Block IP
```bash
curl -X POST http://localhost:3001/api/attacks/ATTACK_ID/block \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Statistics

### Dashboard Stats
```bash
curl -X GET http://localhost:3001/api/stats/dashboard \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Traffic Stats
```bash
curl -X GET "http://localhost:3001/api/stats/traffic?period=day" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Attacks by Type
```bash
curl -X GET http://localhost:3001/api/stats/by-type \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Top IPs
```bash
curl -X GET http://localhost:3001/api/stats/top-ips \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Notifications

### Get Notifications
```bash
curl -X GET http://localhost:3001/api/notifications \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Mark as Read
```bash
curl -X PATCH http://localhost:3001/api/notifications/NOTIFICATION_ID/read \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Delete Notification
```bash
curl -X DELETE http://localhost:3001/api/notifications/NOTIFICATION_ID \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## Settings

### Get Settings
```bash
curl -X GET http://localhost:3001/api/settings \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Update Settings
```bash
curl -X PUT http://localhost:3001/api/settings \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "requestThreshold": 150,
    "timeWindowSeconds": 60,
    "autoBlock": true,
    "emailNotifications": true,
    "notificationEmail": "alerts@example.com"
  }'
```

## WebSocket Connection

```javascript
import { io } from 'socket.io-client';

const socket = io('http://localhost:3001', {
  auth: {
    token: 'YOUR_ACCESS_TOKEN'
  }
});

// Listen for events
socket.on('new_attack', (data) => {
  console.log('New attack detected:', data);
});

socket.on('stats_update', (data) => {
  console.log('Stats updated:', data);
});

socket.on('notification', (data) => {
  console.log('New notification:', data);
});

// Request stats
socket.emit('get_stats');
```
