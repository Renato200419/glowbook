import { Router } from 'express';
import { createService, listServices } from '../controllers/services.controller.js';

const router = Router();

router.get('/', listServices);
router.post('/', createService);

export default router;
