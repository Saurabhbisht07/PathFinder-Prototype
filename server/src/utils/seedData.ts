import { UserModel } from '../models/User';
import { CareerRecommendationModel } from '../models/CareerRecommendation';
import { ChatMessageModel } from '../models/ChatMessage';
import { hashPassword } from './password';
import { generateFallbackCareerAnalysis } from './fallbackAI';
import { inMemoryStore } from './store';
import { isInMemoryDb } from '../config/db';

export const seedDemoUser = async () => {
  const demoEmail = 'demo@careerpath.ai';
  const demoPassword = 'Demo@123';
  const hashedPassword = await hashPassword(demoPassword);

  const demoProfileData = {
    name: 'Alex Sharma',
    email: demoEmail,
    password: hashedPassword,
    education: 'B.Tech Computer Science',
    experience: 'Beginner / Student',
    currentRole: 'Aspiring Full Stack Engineer',
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Git', 'HTML', 'CSS'],
    interests: ['AI/ML', 'Web Development', 'SaaS', 'Technology'],
    careerGoals: ['Get a software engineering job', 'Master AI integration'],
    preferences: {
      hoursPerWeek: 10,
      preferredLearningStyle: 'Hands-on Projects',
      targetSalary: '$100,000 - $145,000',
      targetLocation: 'Remote',
      workPreference: 'Remote',
      targetTimeline: '6 months',
    },
    isOnboarded: true,
  };

  const careerAnalysis = generateFallbackCareerAnalysis({
    name: demoProfileData.name,
    education: demoProfileData.education,
    experience: demoProfileData.experience,
    currentRole: demoProfileData.currentRole,
    skills: demoProfileData.skills,
    interests: demoProfileData.interests,
    careerGoals: demoProfileData.careerGoals,
    preferences: demoProfileData.preferences,
  });

  // Check MongoDB
  if (!isInMemoryDb) {
    try {
      let existingUser = await UserModel.findOne({ email: demoEmail });
      if (!existingUser) {
        existingUser = await UserModel.create(demoProfileData);
        console.log('✅ Demo user seeded in MongoDB: demo@careerpath.ai');
      }

      let existingRec = await CareerRecommendationModel.findOne({ userId: existingUser._id.toString() });
      if (!existingRec) {
        await CareerRecommendationModel.create({
          userId: existingUser._id.toString(),
          ...careerAnalysis,
        });
        console.log('✅ Demo career recommendation seeded in MongoDB');
      }

      // Seed chat messages
      let existingChat = await ChatMessageModel.findOne({ userId: existingUser._id.toString() });
      if (!existingChat) {
        await ChatMessageModel.create([
          {
            userId: existingUser._id.toString(),
            sender: 'user',
            message: 'Hello! What should I focus on first to become a Full Stack AI Engineer?',
            timestamp: new Date(Date.now() - 3600000),
          },
          {
            userId: existingUser._id.toString(),
            sender: 'assistant',
            message: 'Welcome Alex! Based on your strong JavaScript, React, and Node.js foundation, your highest priority is mastering Python and connecting OpenAI/Claude API endpoints. Check your learning roadmap Phase 1 & 2 for step-by-step guidance!',
            timestamp: new Date(Date.now() - 3500000),
          },
        ]);
      }
    } catch (err) {
      console.warn('⚠️ Could not seed MongoDB, switching seed to in-memory store.');
    }
  }

  // Always seed in-memory store as well for immediate lookup backup
  let memoryUser = inMemoryStore.findUserByEmail(demoEmail);
  if (!memoryUser) {
    memoryUser = inMemoryStore.saveUser({
      _id: 'demo_user_123',
      ...demoProfileData,
    });
    inMemoryStore.saveRecommendation('demo_user_123', {
      _id: 'demo_rec_123',
      userId: 'demo_user_123',
      ...careerAnalysis,
    });
    inMemoryStore.addChatMessage('demo_user_123', 'user', 'Hello! What should I focus on first to become a Full Stack AI Engineer?');
    inMemoryStore.addChatMessage('demo_user_123', 'assistant', 'Welcome Alex! Based on your strong JavaScript, React, and Node.js foundation, your highest priority is mastering Python and connecting OpenAI/Claude API endpoints. Check your learning roadmap Phase 1 & 2 for step-by-step guidance!');
    console.log('✅ Demo user seeded in memory store: demo@careerpath.ai');
  }
};
