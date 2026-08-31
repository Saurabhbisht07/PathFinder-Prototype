import axios from 'axios';
import { User, CareerRecommendation, ProgressMetrics, ChatMessage } from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Inject Auth Token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const AuthService = {
  async register(data: { name: string; email: string; password: string }) {
    const res = await api.post<{ success: boolean; token: string; user: User }>('/auth/register', data);
    return res.data;
  },

  async login(data: { email: string; password: string }) {
    const res = await api.post<{ success: boolean; token: string; user: User }>('/auth/login', data);
    return res.data;
  },

  async getMe() {
    const res = await api.get<{ success: boolean; user: User }>('/auth/me');
    return res.data;
  },
};

export const UserService = {
  async getProfile() {
    const res = await api.get<{ success: boolean; profile: User }>('/user/profile');
    return res.data;
  },

  async updateProfile(data: Partial<User> & { triggerAnalysis?: boolean }) {
    const res = await api.put<{ success: boolean; message: string; user: User; recommendation?: CareerRecommendation }>(
      '/user/profile',
      data
    );
    return res.data;
  },
};

export const CareerService = {
  async analyzeProfile() {
    const res = await api.post<{ success: boolean; data: CareerRecommendation }>('/career/analyze');
    return res.data;
  },

  async getRecommendations() {
    const res = await api.get<{ success: boolean; data: CareerRecommendation }>('/career/recommendations');
    return res.data;
  },

  async getRoadmap() {
    const res = await api.get<{ success: boolean; roadmap: any[] }>('/career/roadmap');
    return res.data;
  },

  async toggleRoadmapItem(itemId: string) {
    const res = await api.put<{ success: boolean; itemId: string; completed: boolean; learningRoadmap: any[] }>(
      `/career/roadmap/items/${itemId}`
    );
    return res.data;
  },
};

export const ProjectService = {
  async getProjects() {
    const res = await api.get<{ success: boolean; projects: any[] }>('/projects');
    return res.data;
  },

  async toggleProjectRoadmap(projectId: string) {
    const res = await api.post<{ success: boolean; projectId: string; addedToRoadmap: boolean; projects: any[] }>(
      `/projects/${projectId}/add`
    );
    return res.data;
  },
};

export const ProgressService = {
  async getProgress() {
    const res = await api.get<{ success: boolean; progress: ProgressMetrics }>('/progress');
    return res.data;
  },
};

export const ChatService = {
  async getHistory() {
    const res = await api.get<{ success: boolean; history: ChatMessage[] }>('/chat/history');
    return res.data;
  },

  async sendMessage(message: string) {
    const res = await api.post<{ success: boolean; userMessage: ChatMessage; assistantMessage: ChatMessage }>('/chat', {
      message,
    });
    return res.data;
  },
};

export default api;
