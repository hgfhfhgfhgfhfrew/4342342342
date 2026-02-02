import { Router } from 'express';
import {
  getDomains,
  createDomain,
  updateDomain,
  deleteDomain,
  toggleProtection
} from '../controllers/domainController';
import { authMiddleware } from '../middleware/auth';
import { validate, domainSchema } from '../middleware/validation';

const router = Router();

router.use(authMiddleware);

router.get('/', getDomains);
router.post('/', validate(domainSchema), createDomain);
router.put('/:id', updateDomain);
router.delete('/:id', deleteDomain);
router.patch('/:id/toggle', toggleProtection);

export default router;
