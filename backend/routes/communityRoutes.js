import express from 'express';
import {
  createCommunity,
  getCommunities,
  getCommunityById,
  joinCommunity,
  leaveCommunity,
  addSnippetToCommunity,
} from '../controllers/communityController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').get(getCommunities).post(protect, createCommunity);
router.route('/:id').get(getCommunityById);
router.route('/:id/join').post(protect, joinCommunity);
router.route('/:id/leave').post(protect, leaveCommunity);
router.route('/:id/snippets').post(protect, addSnippetToCommunity);

export default router;
