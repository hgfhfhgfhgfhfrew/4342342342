import { Router } from 'express';
import {
  getDashboardStats,
  getTrafficStats,
  getAttacksByType,
  getTopIps
} from '../controllers/statsController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.get('/dashboard', getDashboardStats);
router.get('/traffic', getTrafficStats);
router.get('/by-type', getAttacksByType);
router.get('/top-ips', getTopIps);

export default router;
