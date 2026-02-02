import { AttackType } from '../types';

const attackTypes = Object.values(AttackType);

const locations = [
  'United States',
  'China',
  'Russia',
  'Brazil',
  'India',
  'Germany',
  'United Kingdom',
  'France',
  'Japan',
  'South Korea',
  'Netherlands',
  'Ukraine',
  'Romania',
  'Vietnam',
  'Turkey'
];

const userAgents = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
  'python-requests/2.31.0',
  'curl/7.68.0',
  'Go-http-client/1.1',
  'PostmanRuntime/7.32.3',
  'Apache-HttpClient/4.5.13'
];

export const generateRandomIp = (): string => {
  return `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`;
};

export const generateRandomAttack = (userId: string, domainId: string) => {
  const type = attackTypes[Math.floor(Math.random() * attackTypes.length)];
  const sourceIp = generateRandomIp();
  const location = locations[Math.floor(Math.random() * locations.length)];
  const userAgent = userAgents[Math.floor(Math.random() * userAgents.length)];
  const requestCount = Math.floor(Math.random() * 1000) + 50;
  const isBlocked = Math.random() > 0.3;

  return {
    userId,
    domainId,
    type,
    sourceIp,
    targetUrl: '/api/endpoint',
    requestCount,
    isBlocked,
    location,
    userAgent,
    timestamp: new Date()
  };
};

export const shouldGenerateAttack = (): boolean => {
  return Math.random() > 0.7;
};
