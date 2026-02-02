import { Response } from 'express';
import { AuthRequest } from '../types';
import Domain from '../models/Domain';

export const getDomains = async (req: AuthRequest, res: Response) => {
  try {
    const domains = await Domain.find({ userId: req.user!.userId }).sort({ createdAt: -1 });
    res.json(domains);
  } catch (error) {
    console.error('Get domains error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createDomain = async (req: AuthRequest, res: Response) => {
  try {
    const { domain, ipAddress } = req.body;

    const existingDomain = await Domain.findOne({
      userId: req.user!.userId,
      domain
    });

    if (existingDomain) {
      return res.status(400).json({ error: 'Domain already exists' });
    }

    const newDomain = new Domain({
      userId: req.user!.userId,
      domain,
      ipAddress,
      isProtected: true,
      lastActivity: new Date()
    });

    await newDomain.save();
    res.status(201).json(newDomain);
  } catch (error) {
    console.error('Create domain error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateDomain = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const domain = await Domain.findOneAndUpdate(
      { _id: id, userId: req.user!.userId },
      { ...updates, lastActivity: new Date() },
      { new: true }
    );

    if (!domain) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    res.json(domain);
  } catch (error) {
    console.error('Update domain error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteDomain = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const domain = await Domain.findOneAndDelete({
      _id: id,
      userId: req.user!.userId
    });

    if (!domain) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    res.json({ message: 'Domain deleted successfully' });
  } catch (error) {
    console.error('Delete domain error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const toggleProtection = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const domain = await Domain.findOne({
      _id: id,
      userId: req.user!.userId
    });

    if (!domain) {
      return res.status(404).json({ error: 'Domain not found' });
    }

    domain.isProtected = !domain.isProtected;
    domain.lastActivity = new Date();
    await domain.save();

    res.json(domain);
  } catch (error) {
    console.error('Toggle protection error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
