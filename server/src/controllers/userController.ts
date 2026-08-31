import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { UserModel } from '../models/User';
import { inMemoryStore } from '../utils/store';
import { isInMemoryDb } from '../config/db';
import { AIService } from '../services/aiService';
import { CareerRecommendationModel } from '../models/CareerRecommendation';

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    let user: any = null;

    if (!isInMemoryDb) {
      user = await UserModel.findById(userId).select('-password');
    }

    if (!user) {
      user = inMemoryStore.findUserById(userId);
    }

    if (!user) {
      return res.status(404).json({ success: false, message: 'Profile not found' });
    }

    return res.json({ success: true, profile: user });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Error retrieving profile' });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const { name, education, experience, currentRole, skills, interests, careerGoals, preferences, isOnboarded, triggerAnalysis } = req.body;

    let user: any = null;

    if (!isInMemoryDb) {
      user = await UserModel.findById(userId);
      if (user) {
        if (name !== undefined) user.name = name;
        if (education !== undefined) user.education = education;
        if (experience !== undefined) user.experience = experience;
        if (currentRole !== undefined) user.currentRole = currentRole;
        if (skills !== undefined) user.skills = skills;
        if (interests !== undefined) user.interests = interests;
        if (careerGoals !== undefined) user.careerGoals = careerGoals;
        if (preferences !== undefined) user.preferences = { ...user.preferences, ...preferences };
        if (isOnboarded !== undefined) user.isOnboarded = isOnboarded;
        await user.save();
      }
    }

    // Update in-memory as well
    let memUser = inMemoryStore.findUserById(userId);
    if (memUser || isInMemoryDb) {
      if (!memUser) memUser = { _id: userId };
      if (name !== undefined) memUser.name = name;
      if (education !== undefined) memUser.education = education;
      if (experience !== undefined) memUser.experience = experience;
      if (currentRole !== undefined) memUser.currentRole = currentRole;
      if (skills !== undefined) memUser.skills = skills;
      if (interests !== undefined) memUser.interests = interests;
      if (careerGoals !== undefined) memUser.careerGoals = careerGoals;
      if (preferences !== undefined) memUser.preferences = { ...memUser.preferences, ...preferences };
      if (isOnboarded !== undefined) memUser.isOnboarded = isOnboarded;
      user = inMemoryStore.saveUser(memUser);
    }

    let recommendationData = null;

    // If onboarding just finished or user clicked "Regenerate Career Path", run AI Analysis
    if (triggerAnalysis || isOnboarded) {
      const analysisResult = await AIService.analyzeCareerProfile({
        name: user.name,
        education: user.education,
        experience: user.experience,
        currentRole: user.currentRole,
        skills: user.skills || [],
        interests: user.interests || [],
        careerGoals: user.careerGoals || [],
        preferences: user.preferences,
      });

      if (!isInMemoryDb) {
        try {
          await CareerRecommendationModel.findOneAndUpdate(
            { userId },
            { userId, ...analysisResult },
            { upsert: true, new: true }
          );
        } catch (e) {
          // ignore
        }
      }
      recommendationData = inMemoryStore.saveRecommendation(userId, { userId, ...analysisResult });
    }

    return res.json({
      success: true,
      message: 'Profile updated successfully.',
      user,
      recommendation: recommendationData,
    });
  } catch (error) {
    console.error('Update profile error:', error);
    return res.status(500).json({ success: false, message: 'Failed to update profile.' });
  }
};
