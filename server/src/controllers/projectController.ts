import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { CareerRecommendationModel } from '../models/CareerRecommendation';
import { inMemoryStore } from '../utils/store';
import { isInMemoryDb } from '../config/db';

export const getProjects = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    let rec: any = inMemoryStore.getRecommendationByUserId(userId);
    if (!rec && !isInMemoryDb) {
      rec = await CareerRecommendationModel.findOne({ userId });
    }

    return res.json({
      success: true,
      projects: rec?.projects || [],
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to retrieve projects' });
  }
};

export const toggleProjectRoadmap = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const { id } = req.params;
    let rec: any = inMemoryStore.getRecommendationByUserId(userId);

    if (!rec && !isInMemoryDb) {
      rec = await CareerRecommendationModel.findOne({ userId });
    }

    if (!rec) {
      return res.status(404).json({ success: false, message: 'Recommendation record not found.' });
    }

    let projectFound = false;
    let newStatus = false;

    if (rec.projects && Array.isArray(rec.projects)) {
      rec.projects.forEach((p: any) => {
        if (p.id === id) {
          p.addedToRoadmap = !p.addedToRoadmap;
          projectFound = true;
          newStatus = p.addedToRoadmap;
        }
      });
    }

    if (projectFound) {
      if (!isInMemoryDb) {
        try {
          await CareerRecommendationModel.findOneAndUpdate({ userId }, { projects: rec.projects });
        } catch (e) {
          // ignore
        }
      }
      inMemoryStore.saveRecommendation(userId, rec);
    }

    return res.json({
      success: true,
      projectId: id,
      addedToRoadmap: newStatus,
      projects: rec.projects,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to update project.' });
  }
};
