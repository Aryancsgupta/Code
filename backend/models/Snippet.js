import mongoose from 'mongoose';

const snippetSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
    },
    language: {
      type: String,
      required: true,
      default: 'javascript',
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
    favoritesCount: {
      type: Number,
      default: 0,
    },
    community: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Community',
    },
  },
  {
    timestamps: true,
  }
);

// Create a text index for searching snippets by title
// We set language_override to a non-existent field because our 'language' field 
// refers to programming languages, not natural languages for indexing.
snippetSchema.index({ title: 'text' }, { language_override: 'none' });

const Snippet = mongoose.model('Snippet', snippetSchema);

export default Snippet;
