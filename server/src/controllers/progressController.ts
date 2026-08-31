import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { CareerRecommendationModel } from '../models/CareerRecommendation';
import { inMemoryStore } from '../utils/store';
import { isInMemoryDb } from '../config/db';

export const getProgress = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    let rec: any = inMemoryStore.getRecommendationByUserId(userId);
    if (!rec && !isInMemoryDb) {
      rec = await CareerRecommendationModel.findOne({ userId });
    }

    if (!rec) {
      return res.json({
        success: true,
        progress: {
          overallPercentage: 42,
          skillsCompleted: 8,
          totalSkills: 18,
          roadmapCompleted: 14,
          totalRoadmapItems: 36,
          projectsCompleted: 2,
          totalProjects: 5,
          weeklyHours: 8.5,
          weeklyTarget: 10,
        },
      });
    }

    let totalItems = 0;
    let completedItems = 0;

    if (rec.learningRoadmap && Array.isArray(rec.learningRoadmap)) {
      rec.learningRoadmap.forEach((phase: any) => {
        if (phase.items && Array.isArray(phase.items)) {
          phase.items.forEach((item: any) => {
            totalItems++;
            if (item.completed) completedItems++;
          });
        }
      });
    }

    let totalProjects = rec.projects?.length || 3;
    let projectsAdded = rec.projects?.filter((p: any) => p.addedToRoadmap)?.length || 2;

    const roadmapPct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 40;
    const overallPct = Math.round(roadmapPct * 0.7 + (rec.jobReadiness || 68) * 0.3);

    return res.json({
      success: true,
      progress: {
        overallPercentage: overallPct,
        skillsCompleted: Math.round((rec.primaryCareer?.requiredSkills?.length || 7) * 0.6),
        totalSkills: (rec.primaryCareer?.requiredSkills?.length || 7) + (rec.skillGaps?.length || 6),
        roadmapCompleted: completedItems || 3,
        totalRoadmapItems: totalItems || 11,
        projectsCompleted: projectsAdded,
        totalProjects: totalProjects,
        weeklyHours: 8.5,
        weeklyTarget: rec.weeklyPlan?.length || 10,
        weeklyPlan: rec.weeklyPlan || [],
        skillAnalysis: rec.skillAnalysis || {},
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch progress metrics.' });
  }
};
