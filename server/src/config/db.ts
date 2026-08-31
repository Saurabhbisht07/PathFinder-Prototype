import mongoose from 'mongoose';

export let isInMemoryDb = false;

export const connectDB = async (): Promise<void> => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/careerpathfinder';

  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log('✅ MongoDB connected successfully to:', uri);
  } catch (error) {
    console.warn('⚠️ MongoDB connection failed. Falling back to robust in-memory database store.');
    console.warn('Reason:', (error as Error).message);
    isInMemoryDb = true;
  }
};
