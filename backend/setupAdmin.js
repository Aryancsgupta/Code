import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const createAdmin = async () => {
  try {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;
    const name = process.env.ADMIN_NAME || 'Admin User';

    if (!email || !password) {
      throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set');
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for admin creation...');

    let user = await User.findOne({ email });

    if (user) {
      console.log('User already exists. Updating to admin and setting password...');
      user.password = password;
      user.role = 'admin';
      await user.save();
      console.log('Admin user updated successfully.');
    } else {
      console.log('Creating new admin user...');
      await User.create({
        name,
        email,
        password,
        role: 'admin'
      });
      console.log('Admin user created successfully.');
    }

    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

createAdmin();
