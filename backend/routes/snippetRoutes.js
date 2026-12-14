import express from 'express';
import {
  createSnippet,
  getSnippets,
  getSnippetById,
  updateSnippet,
  deleteSnippet,
  toggleFavorite,
} from '../controllers/snippetController.js';
import { protect, optionalProtect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, createSnippet).get(optionalProtect, getSnippets);
router
  .route('/:id')
  .get(optionalProtect, getSnippetById)
  .put(protect, updateSnippet)
  .delete(protect, deleteSnippet);

router.route('/:id/favorite').post(protect, toggleFavorite);

export default router;
