import express from 'express';
import {
  login,
  register,
  refreshAccessToken,
  getCurrentUser
} from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.post('/register', register);
router.post('/refresh-token', refreshAccessToken);
router.get('/me', authenticateToken, getCurrentUser);

export default router;
