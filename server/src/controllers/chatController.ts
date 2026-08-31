import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { UserModel } from '../models/User';
import { CareerRecommendationModel } from '../models/CareerRecommendation';
import { ChatMessageModel } from '../models/ChatMessage';
import { AIService } from '../services/aiService';
import { inMemoryStore } from '../utils/store';
import { isInMemoryDb } from '../config/db';

export const getChatHistory = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    let history: any[] = [];

    if (!isInMemoryDb) {
      history = await ChatMessageModel.find({ userId }).sort({ createdAt: 1 });
    }

    if (!history || history.length === 0) {
      history = inMemoryStore.getChatHistory(userId);
    }

    return res.json({
      success: true,
      history,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to retrieve chat history.' });
  }
};

export const sendChatMessage = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ success: false, message: 'Please provide a valid text message.' });
    }

    // Get user profile & recommendation context
    let user: any = null;
    let rec: any = null;

    if (!isInMemoryDb) {
      user = await UserModel.findById(userId);
      rec = await CareerRecommendationModel.findOne({ userId });
    }
    if (!user) user = inMemoryStore.findUserById(userId);
    if (!rec) rec = inMemoryStore.getRecommendationByUserId(userId);

    // Save user message
    if (!isInMemoryDb) {
      try {
        await ChatMessageModel.create({ userId, sender: 'user', message, timestamp: new Date() });
      } catch (e) {
        // ignore
      }
    }
    const userMsgObj = inMemoryStore.addChatMessage(userId, 'user', message);

    // Get AI Copilot response
    const aiResponseText = await AIService.answerCareerQuery(message, user, rec);

    // Save assistant message
    if (!isInMemoryDb) {
      try {
        await ChatMessageModel.create({ userId, sender: 'assistant', message: aiResponseText, timestamp: new Date() });
      } catch (e) {
        // ignore
      }
    }
    const assistantMsgObj = inMemoryStore.addChatMessage(userId, 'assistant', aiResponseText);

    return res.json({
      success: true,
      userMessage: userMsgObj,
      assistantMessage: assistantMsgObj,
    });
  } catch (error) {
    console.error('Chat error:', error);
    return res.status(500).json({ success: false, message: 'Career Copilot failed to respond.' });
  }
};
