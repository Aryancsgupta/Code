import asyncHandler from '../middlewares/asyncHandler.js';
import Community from '../models/Community.js';

// @desc    Create a new community
// @route   POST /api/communities
// @access  Private
export const createCommunity = async (req, res) => {
  const { name, description } = req.body;

  const communityExists = await Community.findOne({ name });

  if (communityExists) {
    res.status(400);
    throw new Error('Community already exists');
  }

  const community = await Community.create({
    name,
    description,
    owner: req.user._id,
    members: [req.user._id],
  });

  if (community) {
    res.status(201).json(community);
  } else {
    res.status(400);
    throw new Error('Invalid community data');
  }
};

// @desc    Get all communities
// @route   GET /api/communities
// @access  Public
export const getCommunities = async (req, res) => {
  const communities = await Community.find({}).populate('owner', 'name avatar');
  res.json(communities);
};

// @desc    Get community by ID
// @route   GET /api/communities/:id
// @access  Public
export const getCommunityById = async (req, res) => {
  const community = await Community.findById(req.params.id)
    .populate('owner', 'name avatar')
    .populate('members', 'name avatar')
    .populate({
      path: 'snippets',
      populate: { path: 'user', select: 'name avatar' }
    });

  if (community) {
    res.json(community);
  } else {
    res.status(404);
    throw new Error('Community not found');
  }
};

// @desc    Join a community
// @route   POST /api/communities/:id/join
// @access  Private
export const joinCommunity = async (req, res) => {
  const community = await Community.findById(req.params.id);

  if (community) {
    if (community.members.includes(req.user._id)) {
      res.status(400);
      throw new Error('Already a member');
    }

    community.members.push(req.user._id);
    await community.save();
    res.json({ message: 'Joined community' });
  } else {
    res.status(404);
    throw new Error('Community not found');
  }
};

// @desc    Leave a community
// @route   POST /api/communities/:id/leave
// @access  Private
export const leaveCommunity = async (req, res) => {
  const community = await Community.findById(req.params.id);

  if (community) {
    community.members = community.members.filter(
      (member) => member.toString() !== req.user._id.toString()
    );
    await community.save();
    res.json({ message: 'Left community' });
  } else {
    res.status(404);
    throw new Error('Community not found');
  }
};

// @desc    Add snippet to community
// @route   POST /api/communities/:id/snippets
// @access  Private
export const addSnippetToCommunity = async (req, res) => {
  const { snippetId } = req.body;
  const community = await Community.findById(req.params.id);

  if (community) {
    if (community.snippets.includes(snippetId)) {
      res.status(400);
      throw new Error('Snippet already in community');
    }

    community.snippets.push(snippetId);
    await community.save();
    res.json({ message: 'Snippet added to community' });
  } else {
    res.status(404);
    throw new Error('Community not found');
  }
};
