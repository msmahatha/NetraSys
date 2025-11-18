import { Router } from 'express';
import contactRoutes from './contact';
import projectRoutes from './project';
import newsletterRoutes from './newsletter';
import authRoutes from './auth';
import blogRoutes from './blog';
import analyticsRoutes from './analytics';

const router = Router();

// Health check
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// API routes
router.use('/auth', authRoutes);
router.use('/contact', contactRoutes);
router.use('/projects', projectRoutes);
router.use('/newsletter', newsletterRoutes);
router.use('/blog', blogRoutes);
router.use('/analytics', analyticsRoutes);

export default router;
