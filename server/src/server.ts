import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db';
import { seedDemoUser } from './utils/seedData';

import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import careerRoutes from './routes/careerRoutes';
import projectRoutes from './routes/projectRoutes';
import progressRoutes from './routes/progressRoutes';
import chatRoutes from './routes/chatRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/career', careerRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/chat', chatRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date(),
    service: 'Career PathFinder AI Backend API',
    openAiKeyConfigured: Boolean(process.env.OPENAI_API_KEY),
  });
});

// Root route
app.get('/', (req, res) => {
  res.send('🚀 Career PathFinder AI API Server is active.');
});

// Start Server
const startServer = async () => {
  await connectDB();
  await seedDemoUser();

  app.listen(PORT, () => {
    console.log(`=================================================`);
    console.log(`🚀 Career PathFinder AI Server running on port ${PORT}`);
    console.log(`🔑 Demo Account: demo@careerpath.ai | Pass: Demo@123`);
    console.log(`🤖 OpenAI Integration: ${process.env.OPENAI_API_KEY ? 'Active (Live)' : 'Demo Mode (Intelligent Generator)'}`);
    console.log(`=================================================`);
  });
};

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
