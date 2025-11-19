import express from 'express';
const router = express.Router();
import { register, login, profile } from '../controllers/authController.js';
import auth from '../middleware/auth.js';

// Register new user
router.post('/signup', register);

// Login existing user
router.post('/login', login);

// Protected profile route
router.get('/profile', auth, profile);

// alias for frontend service: GET /api/auth/me
router.get('/me', auth, profile);

export default router;
