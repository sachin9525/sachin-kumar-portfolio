import { Router } from 'express';
import { handleContactSubmission } from '../controllers/contactController.js';

const router = Router();

router.all('/contact', handleContactSubmission);

export default router;
