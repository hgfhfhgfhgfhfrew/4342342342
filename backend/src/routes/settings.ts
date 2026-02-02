import { Router } from 'express';
import { getSettings, updateSettings } from '../controllers/settingsController';
import { authMiddleware } from '../middleware/auth';
import { validate, settingsSchema } from '../middleware/validation';

const router = Router();

router.use(authMiddleware);

router.get('/', getSettings);
router.put('/', validate(settingsSchema), updateSettings);

export default router;
