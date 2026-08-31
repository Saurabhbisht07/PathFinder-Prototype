import mongoose, { Schema, Document } from 'mongoose';

export interface ISkillGap {
  skill: string;
  priority: 'High' | 'Medium' | 'Low';
  currentLevel: string;
  requiredLevel: string;
  gapLevel: string;
  category: string;
}

export interface IRoadmapItem {
  id: string;
  title: string;
  description: string;
  estimatedTime: string;
  difficulty: string;
  resources: { name: string; url: string; type: string }[];
  completed: boolean;
}

export interface IRoadmapPhase {
  phase: number;
  title: string;
  duration: string;
  items: IRoadmapItem[];
}

export interface IRecommendedCareer {
  id: string;
  title: string;
  matchScore: number;
  confidence: number;
  salaryPotential: string;
  marketDemand: string;
  difficulty: string;
  description: string;
  responsibilities: string[];
  requiredSkills: string[];
  niceToHaveSkills: string[];
  whyMatches: string[];
}

export interface IProjectItem {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  estimatedTime: string;
  skillsLearned: string[];
  technologies: string[];
  whyItMatters: string;
  resumeValue: string;
  addedToRoadmap?: boolean;
}

export interface IResourceItem {
  id: string;
  name: string;
  type: string; // Course, Doc, YouTube, Book, Practice
  skill: string;
  difficulty: string;
  estimatedTime: string;
  url: string;
  rating?: number;
}

export interface IWeeklyGoal {
  id: string;
  title: string;
  completed: boolean;
  category: string;
}

export interface ICareerRecommendation extends Document {
  userId: string;
  primaryCareer: IRecommendedCareer;
  alternativeCareers: IRecommendedCareer[];
  careerScore: number;
  jobReadiness: number;
  skillAnalysis: {
    categoryScores: Record<string, number>;
    strongSkills: string[];
    needsImprovement: string[];
    criticalGaps: string[];
  };
  skillGaps: ISkillGap[];
  learningRoadmap: IRoadmapPhase[];
  projects: IProjectItem[];
  resources: IResourceItem[];
  weeklyPlan: IWeeklyGoal[];
  createdAt: Date;
  updatedAt: Date;
}

const CareerRecommendationSchema = new Schema<ICareerRecommendation>(
  {
    userId: { type: String, required: true, index: true },
    primaryCareer: { type: Object, required: true },
    alternativeCareers: { type: [Object], default: [] },
    careerScore: { type: Number, default: 0 },
    jobReadiness: { type: Number, default: 0 },
    skillAnalysis: { type: Object, default: {} },
    skillGaps: { type: [Object], default: [] },
    learningRoadmap: { type: [Object], default: [] },
    projects: { type: [Object], default: [] },
    resources: { type: [Object], default: [] },
    weeklyPlan: { type: [Object], default: [] },
  },
  { timestamps: true }
);

export const CareerRecommendationModel = mongoose.model<ICareerRecommendation>(
  'CareerRecommendation',
  CareerRecommendationSchema
);
