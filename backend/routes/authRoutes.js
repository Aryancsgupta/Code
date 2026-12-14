import express from 'express';
import { registerUser, authUser, getUserProfile, updateUserProfile } from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';
import {
  googleAuth,
  googleCallback,
  linkedinAuth,
  linkedinCallback,
} from '../config/passport.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);

router.get('/google', googleAuth);
router.get('/google/callback', googleCallback);

router.get('/linkedin', linkedinAuth);
router.get('/linkedin/callback', linkedinCallback);

export default router;
