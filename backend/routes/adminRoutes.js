import express from 'express';
import {
  getAdminStats,
  getUsers,
  deleteUser,
  adminDeleteSnippet
} from '../controllers/adminController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { admin } from '../middlewares/adminMiddleware.js';

const router = express.Router();

router.use(protect);
router.use(admin);

router.get('/stats', getAdminStats);
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);
router.delete('/snippets/:id', adminDeleteSnippet);

export default router;
