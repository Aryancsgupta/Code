import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';

// Load env from backend
dotenv.config({ path: path.resolve('backend', '.env') });

const dropIndexes = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/snippet_manager';
    console.log('Connecting to:', MONGO_URI);
    await mongoose.connect(MONGO_URI);
    
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));
    
    if (collections.find(c => c.name === 'snippets')) {
      await mongoose.connection.db.collection('snippets').dropIndexes();
      console.log('Successfully dropped all indexes for snippets collection.');
      
      // Recreate the correct index
      await mongoose.connection.db.collection('snippets').createIndex(
        { title: 'text' },
        { language_override: 'none', name: 'title_text' }
      );
      console.log('Successfully recreated text index with language_override: "none"');
    } else {
      console.log('Snippets collection not found.');
    }
    
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Error dropping indexes:', err);
    process.exit(1);
  }
};

dropIndexes();
