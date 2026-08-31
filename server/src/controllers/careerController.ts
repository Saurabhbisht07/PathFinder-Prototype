import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { UserModel } from '../models/User';
import { CareerRecommendationModel } from '../models/CareerRecommendation';
import { AIService } from '../services/aiService';
import { inMemoryStore } from '../utils/store';
import { isInMemoryDb } from '../config/db';

export const analyzeCareer = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    let user: any = null;

    if (!isInMemoryDb) {
      user = await UserModel.findById(userId);
    }
    if (!user) {
      user = inMemoryStore.findUserById(userId);
    }

    if (!user) {
      return res.status(404).json({ success: false, message: 'User profile not found.' });
    }

    const analysisResult = await AIService.analyzeCareerProfile({
      name: user.name,
      education: user.education,
      experience: user.experience,
      currentRole: user.currentRole,
      skills: user.skills || ['JavaScript', 'React', 'Node.js'],
      interests: user.interests || ['AI/ML', 'Web Development'],
      careerGoals: user.careerGoals || ['Get a software developer job'],
      preferences: user.preferences,
    });

    let recDoc: any = null;
    if (!isInMemoryDb) {
      try {
        recDoc = await CareerRecommendationModel.findOneAndUpdate(
          { userId },
          { userId, ...analysisResult },
          { upsert: true, new: true }
        );
      } catch (e) {
        // fallback
      }
    }

    recDoc = inMemoryStore.saveRecommendation(userId, { userId, ...analysisResult });

    return res.json({
      success: true,
      data: recDoc,
    });
  } catch (error) {
    console.error('Analyze career error:', error);
    return res.status(500).json({ success: false, message: 'Career analysis failed.' });
  }
};

export const getRecommendations = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    let rec: any = null;

    if (!isInMemoryDb) {
      rec = await CareerRecommendationModel.findOne({ userId });
    }
    if (!rec) {
      rec = inMemoryStore.getRecommendationByUserId(userId);
    }

    // If no recommendation exists yet, auto generate one
    if (!rec) {
      let user: any = null;
      if (!isInMemoryDb) user = await UserModel.findById(userId);
      if (!user) user = inMemoryStore.findUserById(userId);

      const profile = {
        name: user?.name || 'Alex Sharma',
        education: user?.education || 'B.Tech CS',
        experience: user?.experience || 'Beginner',
        currentRole: user?.currentRole || 'Student',
        skills: user?.skills || ['JavaScript', 'React', 'Node.js', 'MongoDB'],
        interests: user?.interests || ['AI/ML', 'Web Development'],
        careerGoals: user?.careerGoals || ['Get a software developer job'],
        preferences: user?.preferences || {},
      };

      const newAnalysis = await AIService.analyzeCareerProfile(profile);
      rec = inMemoryStore.saveRecommendation(userId, { userId, ...newAnalysis });
    }

    return res.json({
      success: true,
      data: rec,
    });
  } catch (error) {
    console.error('Get recommendations error:', error);
    return res.status(500).json({ success: false, message: 'Failed to retrieve recommendations.' });
  }
};

export const getRoadmap = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    let rec: any = inMemoryStore.getRecommendationByUserId(userId);
    if (!rec && !isInMemoryDb) {
      rec = await CareerRecommendationModel.findOne({ userId });
    }

    if (!rec) {
      return res.status(404).json({ success: false, message: 'Roadmap not found.' });
    }

    return res.json({
      success: true,
      roadmap: rec.learningRoadmap || [],
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Error retrieving roadmap.' });
  }
};

export const toggleRoadmapItem = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const { itemId } = req.params;
    let rec: any = inMemoryStore.getRecommendationByUserId(userId);

    if (!rec && !isInMemoryDb) {
      rec = await CareerRecommendationModel.findOne({ userId });
    }

    if (!rec) {
      return res.status(404).json({ success: false, message: 'Recommendation record not found.' });
    }

    let itemFound = false;
    let itemNewStatus = false;

    if (rec.learningRoadmap && Array.isArray(rec.learningRoadmap)) {
      rec.learningRoadmap.forEach((phase: any) => {
        if (phase.items && Array.isArray(phase.items)) {
          phase.items.forEach((item: any) => {
            if (item.id === itemId) {
              item.completed = !item.completed;
              itemFound = true;
              itemNewStatus = item.completed;
            }
          });
        }
      });
    }

    if (itemFound) {
      if (!isInMemoryDb) {
        try {
          await CareerRecommendationModel.findOneAndUpdate(
            { userId },
            { learningRoadmap: rec.learningRoadmap }
          );
        } catch (e) {
          // ignore
        }
      }
      inMemoryStore.saveRecommendation(userId, rec);
    }

    return res.json({
      success: true,
      itemId,
      completed: itemNewStatus,
      learningRoadmap: rec.learningRoadmap,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update roadmap item.' });
  }
};
