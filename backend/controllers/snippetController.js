import asyncHandler from '../middlewares/asyncHandler.js';
import Snippet from '../models/Snippet.js';
import User from '../models/User.js';
import Community from '../models/Community.js';

// @desc    Create a snippet
// @route   POST /api/snippets
// @access  Private
export const createSnippet = asyncHandler(async (req, res) => {
  const { title, code, language, tags, isPublic, communityId } = req.body;

  const snippet = await Snippet.create({
    user: req.user._id,
    title,
    code,
    language,
    tags: tags || [],
    isPublic: isPublic !== undefined ? isPublic : true,
    community: (communityId && communityId.match(/^[0-9a-fA-F]{24}$/)) ? communityId : null,
  });

  if (communityId && communityId.match(/^[0-9a-fA-F]{24}$/)) {
    const community = await Community.findById(communityId);
    if (community) {
      community.snippets.push(snippet._id);
      await community.save();
    }
  }

  res.status(201).json(snippet);
});

// @desc    Get all snippets (public and user's private) with search, filter, pagination
// @route   GET /api/snippets
// @access  Public (Optionally pass token to see user's private snippets)
export const getSnippets = asyncHandler(async (req, res) => {
  const pageSize = Number(req.query.limit) || 12;
  const page = Number(req.query.page) || 1;

  const keyword = req.query.keyword
    ? {
        title: {
          $regex: req.query.keyword,
          $options: 'i',
        },
      }
    : {};

  const languageFilter = req.query.language
    ? { language: req.query.language }
    : {};

  const tagsFilter = req.query.tags
    ? { tags: { $in: req.query.tags.split(',') } }
    : {};

  let authFilter = { isPublic: true };
  
  if (req.user) {
     authFilter = {
        $or: [
           { isPublic: true },
           { user: req.user._id }
        ]
     }
  }

  const userFilter = req.query.user
    ? { user: req.query.user }
    : {};

  const query = { ...keyword, ...languageFilter, ...tagsFilter, ...userFilter, ...authFilter };

  const count = await Snippet.countDocuments(query);
  const snippets = await Snippet.find(query)
    .populate('user', 'name avatar')
    .sort({ createdAt: -1 })
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  res.json({ snippets, page, pages: Math.ceil(count / pageSize), count });
});

// @desc    Get single snippet
// @route   GET /api/snippets/:id
// @access  Public (if public) or Private (if private)
export const getSnippetById = asyncHandler(async (req, res) => {
  const snippet = await Snippet.findById(req.params.id).populate('user', 'name avatar');

  if (!snippet) {
    res.status(404);
    throw new Error('Snippet not found');
  }

  if (!snippet.isPublic && (!req.user || snippet.user._id.toString() !== req.user._id.toString())) {
    res.status(401);
    throw new Error('Not authorized to view this snippet');
  }

  res.json(snippet);
});

// @desc    Update a snippet
// @route   PUT /api/snippets/:id
// @access  Private
export const updateSnippet = asyncHandler(async (req, res) => {
  const { title, code, language, tags, isPublic } = req.body;

  const snippet = await Snippet.findById(req.params.id);

  if (!snippet) {
    res.status(404);
    throw new Error('Snippet not found');
  }

  if (snippet.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to update this snippet');
  }

  snippet.title = title || snippet.title;
  snippet.code = code || snippet.code;
  snippet.language = language || snippet.language;
  snippet.tags = tags || snippet.tags;
  snippet.isPublic = isPublic !== undefined ? isPublic : snippet.isPublic;

  const updatedSnippet = await snippet.save();
  res.json(updatedSnippet);
});

// @desc    Delete a snippet
// @route   DELETE /api/snippets/:id
// @access  Private
export const deleteSnippet = asyncHandler(async (req, res) => {
  const snippet = await Snippet.findById(req.params.id);

  if (!snippet) {
    res.status(404);
    throw new Error('Snippet not found');
  }

  if (snippet.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized to delete this snippet');
  }

  await snippet.deleteOne();
  res.json({ message: 'Snippet removed' });
});

// @desc    Toggle Favorite Snippet
// @route   POST /api/snippets/:id/favorite
// @access  Private
export const toggleFavorite = asyncHandler(async (req, res) => {
  const snippet = await Snippet.findById(req.params.id);
  const user = await User.findById(req.user._id);

  if (!snippet || !user) {
    res.status(404);
    throw new Error('Snippet or User not found');
  }

  const isFavorited = user.favorites.some((fav) => fav.toString() === snippet._id.toString());

  if (isFavorited) {
    user.favorites = user.favorites.filter((fav) => fav.toString() !== snippet._id.toString());
    snippet.favoritesCount = Math.max(0, snippet.favoritesCount - 1);
  } else {
    user.favorites.push(snippet._id);
    snippet.favoritesCount += 1;
  }

  await user.save();
  await snippet.save();

  res.json({ isFavorited: !isFavorited, favoritesCount: snippet.favoritesCount });
});
