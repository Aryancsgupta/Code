import express from 'express';
import { explainCode } from '../controllers/aiController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/explain', protect, explainCode);

export default router;
