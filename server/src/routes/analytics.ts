import express from 'express';
import { trackEvent, getAnalyticsSummary } from '../controllers/analyticsController';
import { protect, authorize } from '../middleware/auth';

const router = express.Router();

router.post('/', trackEvent);
router.get('/summary', protect, authorize('admin'), getAnalyticsSummary);

export default router;
