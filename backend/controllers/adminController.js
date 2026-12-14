import User from '../models/User.js';
import Snippet from '../models/Snippet.js';
import Community from '../models/Community.js';
import asyncHandler from '../middlewares/asyncHandler.js';

// @desc    Get admin dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getAdminStats = asyncHandler(async (req, res) => {
  const usersCount = await User.countDocuments({});
  const snippetsCount = await Snippet.countDocuments({});
  const communitiesCount = await Community.countDocuments({});

  const recentUsers = await User.find({}).sort({ createdAt: -1 }).limit(5).select('name email avatar createdAt');
  const recentSnippets = await Snippet.find({}).sort({ createdAt: -1 }).limit(5).populate('user', 'name');

  res.json({
    stats: {
      users: usersCount,
      snippets: snippetsCount,
      communities: communitiesCount,
    },
    recentUsers,
    recentSnippets
  });
});

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).sort({ createdAt: -1 });
  res.json(users);
});

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    if (user.role === 'admin') {
      res.status(400);
      throw new Error('Cannot delete admin user');
    }
    await user.deleteOne();
    res.json({ message: 'User removed' });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Delete snippet (admin)
// @route   DELETE /api/admin/snippets/:id
// @access  Private/Admin
export const adminDeleteSnippet = asyncHandler(async (req, res) => {
  const snippet = await Snippet.findById(req.params.id);

  if (snippet) {
    await snippet.deleteOne();
    res.json({ message: 'Snippet removed by admin' });
  } else {
    res.status(404);
    throw new Error('Snippet not found');
  }
});
