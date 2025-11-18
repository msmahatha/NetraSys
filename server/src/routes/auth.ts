import express from 'express';
import {
  register,
  login,
  getMe,
  verifyEmail,
  forgotPassword,
  resetPassword,
} from '../controllers/authController';
import { protect } from '../middleware/auth';
import {
  userRegistrationValidation,
  userLoginValidation,
  validateRequest,
} from '../middleware/validation';

const router = express.Router();

router.post('/register', userRegistrationValidation, validateRequest, register);
router.post('/login', userLoginValidation, validateRequest, login);
router.get('/me', protect, getMe);
router.get('/verify-email/:token', verifyEmail);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);

export default router;
