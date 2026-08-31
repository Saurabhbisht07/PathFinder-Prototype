export interface UserPreferences {
  hoursPerWeek?: number;
  preferredLearningStyle?: string;
  targetSalary?: string;
  targetLocation?: string;
  workPreference?: string;
  targetTimeline?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  education?: string;
  experience?: string;
  currentRole?: string;
  skills?: string[];
  interests?: string[];
  careerGoals?: string[];
  preferences?: UserPreferences;
  isOnboarded?: boolean;
}

export interface SkillGap {
  skill: string;
  priority: 'High' | 'Medium' | 'Low';
  currentLevel: string;
  requiredLevel: string;
  gapLevel: string;
  category: string;
}

export interface ResourceLink {
  name: string;
  url: string;
  type: string;
}

export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  estimatedTime: string;
  difficulty: string;
  completed: boolean;
  resources: ResourceLink[];
}

export interface RoadmapPhase {
  phase: number;
  title: string;
  duration: string;
  items: RoadmapItem[];
}

export interface RecommendedCareer {
  id: string;
  title: string;
  matchScore: number;
  confidence?: number;
  salaryPotential: string;
  marketDemand: string;
  difficulty: string;
  description: string;
  responsibilities: string[];
  requiredSkills: string[];
  niceToHaveSkills: string[];
  whyMatches: string[];
}

export interface ProjectItem {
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

export interface ResourceItem {
  id: string;
  name: string;
  type: string;
  skill: string;
  difficulty: string;
  estimatedTime: string;
  url: string;
  rating?: number;
}

export interface WeeklyGoal {
  id: string;
  title: string;
  completed: boolean;
  category: string;
}

export interface CareerRecommendation {
  _id?: string;
  userId: string;
  primaryCareer: RecommendedCareer;
  alternativeCareers: RecommendedCareer[];
  careerScore: number;
  jobReadiness: number;
  skillAnalysis: {
    categoryScores: Record<string, number>;
    strongSkills: string[];
    needsImprovement: string[];
    criticalGaps: string[];
  };
  skillGaps: SkillGap[];
  learningRoadmap: RoadmapPhase[];
  projects: ProjectItem[];
  resources: ResourceItem[];
  weeklyPlan: WeeklyGoal[];
}

export interface ChatMessage {
  _id: string;
  userId: string;
  sender: 'user' | 'assistant';
  message: string;
  timestamp: string;
}

export interface ProgressMetrics {
  overallPercentage: number;
  skillsCompleted: number;
  totalSkills: number;
  roadmapCompleted: number;
  totalRoadmapItems: number;
  projectsCompleted: number;
  totalProjects: number;
  weeklyHours: number;
  weeklyTarget: number;
  weeklyPlan?: WeeklyGoal[];
  skillAnalysis?: any;
}
