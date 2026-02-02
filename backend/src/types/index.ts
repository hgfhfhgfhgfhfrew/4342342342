import { Request } from 'express';
import { JwtPayload } from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
  };
}

export interface TokenPayload extends JwtPayload {
  userId: string;
  email: string;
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

export enum NotificationType {
  NEW_ATTACK = 'NEW_ATTACK',
  DOMAIN_BLOCKED = 'DOMAIN_BLOCKED',
  QUOTA_EXCEEDED = 'QUOTA_EXCEEDED',
  SYSTEM_ALERT = 'SYSTEM_ALERT'
}

export enum ProtectionMethod {
  CAPTCHA = 'CAPTCHA',
  RATE_LIMITING = 'Rate Limiting',
  BLACKLIST = 'Black List',
  WHITELIST = 'White List',
  GEO_BLOCKING = 'Geo Blocking'
}

export interface DashboardStats {
  totalAttacks: number;
  blockedAttacks: number;
  successfulRequests: number;
  protectionStatus: 'active' | 'inactive';
  recentAttacks: any[];
}

export interface TrafficStats {
  timestamp: Date;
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
