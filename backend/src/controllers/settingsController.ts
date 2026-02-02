import { Response } from 'express';
import { AuthRequest } from '../types';
import Settings from '../models/Settings';

export const getSettings = async (req: AuthRequest, res: Response) => {
  try {
    let settings = await Settings.findOne({ userId: req.user!.userId });

    if (!settings) {
      settings = await Settings.create({ userId: req.user!.userId });
    }

    res.json(settings);
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateSettings = async (req: AuthRequest, res: Response) => {
  try {
    const updates = req.body;

    const settings = await Settings.findOneAndUpdate(
      { userId: req.user!.userId },
      updates,
      { new: true, upsert: true }
    );

    res.json(settings);
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
