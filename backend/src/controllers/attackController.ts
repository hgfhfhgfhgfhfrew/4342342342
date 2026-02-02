import { Response } from 'express';
import { AuthRequest } from '../types';
import Attack from '../models/Attack';

export const getAttacks = async (req: AuthRequest, res: Response) => {
  try {
    const { page = 1, limit = 50, type, isBlocked, domainId } = req.query;

    const filter: any = { userId: req.user!.userId };
    
    if (type) filter.type = type;
    if (isBlocked !== undefined) filter.isBlocked = isBlocked === 'true';
    if (domainId) filter.domainId = domainId;

    const skip = (Number(page) - 1) * Number(limit);

    const [attacks, total] = await Promise.all([
      Attack.find(filter)
        .sort({ timestamp: -1 })
        .skip(skip)
        .limit(Number(limit))
        .populate('domainId', 'domain'),
      Attack.countDocuments(filter)
    ]);

    res.json({
      attacks,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get attacks error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAttackStats = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;

    const [total, blocked, recent] = await Promise.all([
      Attack.countDocuments({ userId }),
      Attack.countDocuments({ userId, isBlocked: true }),
      Attack.find({ userId })
        .sort({ timestamp: -1 })
        .limit(10)
        .populate('domainId', 'domain')
    ]);

    res.json({
      totalAttacks: total,
      blockedAttacks: blocked,
      recentAttacks: recent
    });
  } catch (error) {
    console.error('Get attack stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const blockIp = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const attack = await Attack.findOne({
      _id: id,
      userId: req.user!.userId
    });

    if (!attack) {
      return res.status(404).json({ error: 'Attack not found' });
    }

    attack.isBlocked = true;
    await attack.save();

    await Attack.updateMany(
      {
        userId: req.user!.userId,
        sourceIp: attack.sourceIp
      },
      { isBlocked: true }
    );

    res.json({ message: 'IP blocked successfully', attack });
  } catch (error) {
    console.error('Block IP error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
