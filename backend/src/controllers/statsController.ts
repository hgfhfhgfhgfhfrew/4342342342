import { Response } from 'express';
import { AuthRequest, AttackType } from '../types';
import Attack from '../models/Attack';
import Domain from '../models/Domain';

export const getDashboardStats = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;

    const now = new Date();
    const last24Hours = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const [totalAttacks, blockedAttacks, recentAttacks, domains] = await Promise.all([
      Attack.countDocuments({ userId, timestamp: { $gte: last24Hours } }),
      Attack.countDocuments({ userId, isBlocked: true, timestamp: { $gte: last24Hours } }),
      Attack.find({ userId })
        .sort({ timestamp: -1 })
        .limit(10)
        .populate('domainId', 'domain'),
      Domain.countDocuments({ userId, isProtected: true })
    ]);

    const successfulRequests = Math.floor(Math.random() * 10000) + 5000;

    res.json({
      totalAttacks,
      blockedAttacks,
      successfulRequests,
      protectionStatus: domains > 0 ? 'active' : 'inactive',
      recentAttacks
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getTrafficStats = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { period = 'day' } = req.query;

    let startDate: Date;
    let groupBy: string;
    let intervals: number;

    switch (period) {
      case 'week':
        startDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        groupBy = 'day';
        intervals = 7;
        break;
      case 'month':
        startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        groupBy = 'day';
        intervals = 30;
        break;
      default:
        startDate = new Date(Date.now() - 24 * 60 * 60 * 1000);
        groupBy = 'hour';
        intervals = 24;
    }

    const attacks = await Attack.find({
      userId,
      timestamp: { $gte: startDate }
    });

    const trafficData = [];
    for (let i = 0; i < intervals; i++) {
      const intervalDate = new Date(startDate.getTime() + i * (period === 'day' ? 60 * 60 * 1000 : 24 * 60 * 60 * 1000));
      const nextIntervalDate = new Date(intervalDate.getTime() + (period === 'day' ? 60 * 60 * 1000 : 24 * 60 * 60 * 1000));

      const intervalAttacks = attacks.filter(
        a => a.timestamp >= intervalDate && a.timestamp < nextIntervalDate
      );

      const blocked = intervalAttacks.filter(a => a.isBlocked).length;
      const normal = Math.floor(Math.random() * 1000) + 500;

      trafficData.push({
        timestamp: intervalDate,
        normalTraffic: normal,
        blockedTraffic: blocked
      });
    }

    res.json(trafficData);
  } catch (error) {
    console.error('Get traffic stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAttacksByType = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;

    const attacks = await Attack.aggregate([
      { $match: { userId: userId } },
      { $group: { _id: '$type', count: { $sum: 1 } } }
    ]);

    const total = attacks.reduce((sum, item) => sum + item.count, 0);

    const result = attacks.map(item => ({
      type: item._id as AttackType,
      count: item.count,
      percentage: total > 0 ? Math.round((item.count / total) * 100) : 0
    }));

    res.json(result);
  } catch (error) {
    console.error('Get attacks by type error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getTopIps = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;

    const topIps = await Attack.aggregate([
      { $match: { userId: userId } },
      {
        $group: {
          _id: '$sourceIp',
          count: { $sum: 1 },
          location: { $first: '$location' },
          blocked: { $first: '$isBlocked' }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    const result = topIps.map(item => ({
      ip: item._id,
      count: item.count,
      location: item.location,
      blocked: item.blocked
    }));

    res.json(result);
  } catch (error) {
    console.error('Get top IPs error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
