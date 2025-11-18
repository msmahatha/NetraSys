import express from 'express';
import {
  getBlogPosts,
  getBlogPost,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  likeBlogPost,
} from '../controllers/blogController';
import { protect, authorize } from '../middleware/auth';
import { blogPostValidation, validateRequest } from '../middleware/validation';

const router = express.Router();

router.get('/', getBlogPosts);
router.get('/:slug', getBlogPost);
router.post('/:id/like', likeBlogPost);

// Protected routes (Admin only)
router.post(
  '/',
  protect,
  authorize('admin', 'moderator'),
  blogPostValidation,
  validateRequest,
  createBlogPost
);
router.put(
  '/:id',
  protect,
  authorize('admin', 'moderator'),
  blogPostValidation,
  validateRequest,
  updateBlogPost
);
router.delete('/:id', protect, authorize('admin'), deleteBlogPost);

export default router;
