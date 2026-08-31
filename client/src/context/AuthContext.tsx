import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, CareerRecommendation } from '../types';
import { AuthService, UserService, CareerService } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  recommendation: CareerRecommendation | null;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User> & { triggerAnalysis?: boolean }) => Promise<void>;
  refreshRecommendation: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [recommendation, setRecommendation] = useState<CareerRecommendation | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchUserData = async () => {
    try {
      if (!token) {
        setIsLoading(false);
        return;
      }
      const meRes = await AuthService.getMe();
      if (meRes.success) {
        setUser(meRes.user);
        if (meRes.user.isOnboarded) {
          try {
            const recRes = await CareerService.getRecommendations();
            if (recRes.success) {
              setRecommendation(recRes.data);
            }
          } catch (e) {
            console.warn('Could not fetch initial recommendations');
          }
        }
      }
    } catch (error) {
      console.error('Session restore failed:', error);
      logout();
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [token]);

  const login = async (email: string, pass: string) => {
    setIsLoading(true);
    try {
      const res = await AuthService.login({ email, password: pass });
      if (res.success) {
        localStorage.setItem('token', res.token);
        setToken(res.token);
        setUser(res.user);
        const recRes = await CareerService.getRecommendations();
        if (recRes.success) {
          setRecommendation(recRes.data);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, pass: string) => {
    setIsLoading(true);
    try {
      const res = await AuthService.register({ name, email, password: pass });
      if (res.success) {
        localStorage.setItem('token', res.token);
        setToken(res.token);
        setUser(res.user);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setRecommendation(null);
  };

  const updateUser = async (userData: Partial<User> & { triggerAnalysis?: boolean }) => {
    const res = await UserService.updateProfile(userData);
    if (res.success) {
      setUser(res.user);
      if (res.recommendation) {
        setRecommendation(res.recommendation);
      } else {
        await refreshRecommendation();
      }
    }
  };

  const refreshRecommendation = async () => {
    try {
      const recRes = await CareerService.getRecommendations();
      if (recRes.success) {
        setRecommendation(recRes.data);
      }
    } catch (e) {
      console.warn('Refresh rec failed:', e);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        recommendation,
        isLoading,
        login,
        register,
        logout,
        updateUser,
        refreshRecommendation,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
