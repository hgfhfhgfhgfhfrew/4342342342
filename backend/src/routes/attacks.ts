import { Router } from 'express';
import { getAttacks, getAttackStats, blockIp } from '../controllers/attackController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.get('/', getAttacks);
router.get('/stats', getAttackStats);
router.post('/:id/block', blockIp);

export default router;
