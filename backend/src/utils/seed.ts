import mongoose from 'mongoose';
import User from '../models/User';
import Domain from '../models/Domain';
import Attack from '../models/Attack';
import Settings from '../models/Settings';
import { AttackType } from '../types';
import { generateRandomIp } from './attackGenerator';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ddosguard';

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await User.deleteMany({});
    await Domain.deleteMany({});
    await Attack.deleteMany({});
    await Settings.deleteMany({});
    console.log('🗑️  Cleared existing data');

    const user = await User.create({
      email: 'demo@ddosguard.com',
      password: 'password123',
      firstName: 'Demo',
      lastName: 'User'
    });
    console.log('👤 Created demo user');
    console.log('   Email: demo@ddosguard.com');
    console.log('   Password: password123');

    await Settings.create({
      userId: user._id,
      requestThreshold: 100,
      timeWindowSeconds: 60,
      autoBlock: true
    });
    console.log('⚙️  Created settings');

    const domains = await Domain.create([
      {
        userId: user._id,
        domain: 'example.com',
        ipAddress: '192.168.1.100',
        isProtected: true
      },
      {
        userId: user._id,
        domain: 'test.com',
        ipAddress: '192.168.1.101',
        isProtected: true
      },
      {
        userId: user._id,
        domain: 'demo.net',
        ipAddress: '192.168.1.102',
        isProtected: false
      }
    ]);
    console.log('🌐 Created 3 domains');

    const attacks = [];
    const attackTypes = Object.values(AttackType);
    const now = Date.now();

    for (let i = 0; i < 100; i++) {
      const domain = domains[Math.floor(Math.random() * domains.length)];
      const timestamp = new Date(now - Math.random() * 24 * 60 * 60 * 1000);
      
      attacks.push({
        userId: user._id,
        domainId: domain._id,
        type: attackTypes[Math.floor(Math.random() * attackTypes.length)],
        sourceIp: generateRandomIp(),
        targetUrl: '/api/endpoint',
        requestCount: Math.floor(Math.random() * 1000) + 50,
        isBlocked: Math.random() > 0.3,
        location: ['United States', 'China', 'Russia', 'Brazil', 'Germany'][Math.floor(Math.random() * 5)],
        timestamp
      });
    }

    await Attack.insertMany(attacks);
    console.log('🔥 Created 100 sample attacks');

    console.log('\n✅ Seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();
