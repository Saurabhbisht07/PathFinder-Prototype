// In-memory data store for fallback when MongoDB is not running locally.
import { IUser } from '../models/User';
import { ICareerRecommendation } from '../models/CareerRecommendation';
import { IChatMessage } from '../models/ChatMessage';

class InMemoryStore {
  public users: Map<string, any> = new Map();
  public recommendations: Map<string, any> = new Map();
  public chatMessages: Map<string, any[]> = new Map();

  // User methods
  public findUserByEmail(email: string) {
    for (const u of this.users.values()) {
      if (u.email.toLowerCase() === email.toLowerCase()) return u;
    }
    return null;
  }

  public findUserById(id: string) {
    return this.users.get(id) || null;
  }

  public saveUser(user: any) {
    if (!user._id) {
      user._id = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    }
    user.updatedAt = new Date();
    if (!user.createdAt) user.createdAt = new Date();
    this.users.set(user._id.toString(), user);
    return user;
  }

  // Recommendation methods
  public getRecommendationByUserId(userId: string) {
    return this.recommendations.get(userId) || null;
  }

  public saveRecommendation(userId: string, recData: any) {
    if (!recData._id) {
      recData._id = 'rec_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    }
    recData.userId = userId;
    recData.updatedAt = new Date();
    if (!recData.createdAt) recData.createdAt = new Date();
    this.recommendations.set(userId, recData);
    return recData;
  }

  // Chat methods
  public getChatHistory(userId: string): any[] {
    return this.chatMessages.get(userId) || [];
  }

  public addChatMessage(userId: string, sender: 'user' | 'assistant', message: string) {
    const history = this.getChatHistory(userId);
    const msgObj = {
      _id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      userId,
      sender,
      message,
      timestamp: new Date(),
    };
    history.push(msgObj);
    this.chatMessages.set(userId, history);
    return msgObj;
  }
}

export const inMemoryStore = new InMemoryStore();
