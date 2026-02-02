export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export enum AttackType {
  DDOS = 'DDoS',
  BOT = 'Bot',
  BRUTE_FORCE = 'Brute-force',
  SQL_INJECTION = 'SQL Injection',
  XSS = 'XSS',
  CSRF = 'CSRF',
  FLOOD = 'Flood',
  SLOWLORIS = 'Slowloris'
}

export interface Domain {
  _id: string;
  domain: string;
  ipAddress: string;
  isProtected: boolean;
  lastActivity: string;
  createdAt: string;
  updatedAt: string;
}

export interface Attack {
  _id: string;
  type: AttackType;
  sourceIp: string;
  targetUrl: string;
  requestCount: number;
  isBlocked: boolean;
  location?: string;
  userAgent?: string;
  timestamp: string;
  domainId?: {
    domain: string;
  };
}

export interface DashboardStats {
  totalAttacks: number;
  blockedAttacks: number;
  successfulRequests: number;
  protectionStatus: 'active' | 'inactive';
  recentAttacks: Attack[];
}

export interface TrafficData {
  timestamp: string;
  normalTraffic: number;
  blockedTraffic: number;
}

export interface AttackByType {
  type: AttackType;
  count: number;
  percentage: number;
}

export interface TopIpSource {
  ip: string;
  count: number;
  location?: string;
  blocked: boolean;
}

export enum NotificationType {
  NEW_ATTACK = 'NEW_ATTACK',
  DOMAIN_BLOCKED = 'DOMAIN_BLOCKED',
  QUOTA_EXCEEDED = 'QUOTA_EXCEEDED',
  SYSTEM_ALERT = 'SYSTEM_ALERT'
}

export interface Notification {
  _id: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  metadata?: any;
  createdAt: string;
}

export enum ProtectionMethod {
  CAPTCHA = 'CAPTCHA',
  RATE_LIMITING = 'Rate Limiting',
  BLACKLIST = 'Black List',
  WHITELIST = 'White List',
  GEO_BLOCKING = 'Geo Blocking'
}

export interface Settings {
  _id: string;
  requestThreshold: number;
  timeWindowSeconds: number;
  protectionMethods: ProtectionMethod[];
  emailNotifications: boolean;
  notificationEmail?: string;
  autoBlock: boolean;
  geoBlockCountries: string[];
  whitelistedIps: string[];
  blacklistedIps: string[];
}
