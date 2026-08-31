import { Request, Response } from 'express';
import { UserModel } from '../models/User';
import { hashPassword, comparePassword } from '../utils/password';
import { generateToken } from '../utils/jwt';
import { inMemoryStore } from '../utils/store';
import { isInMemoryDb } from '../config/db';
import { AuthRequest } from '../middleware/auth';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields.' });
    }

    // Check existing
    let existingUser = null;
    if (!isInMemoryDb) {
      existingUser = await UserModel.findOne({ email });
    } else {
      existingUser = inMemoryStore.findUserByEmail(email);
    }

    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email address is already registered.' });
    }

    const hashedPassword = await hashPassword(password);
    let userObj: any;

    if (!isInMemoryDb) {
      userObj = await UserModel.create({
        name,
        email,
        password: hashedPassword,
        skills: ['JavaScript', 'HTML', 'CSS'],
        interests: ['Web Development', 'AI/ML'],
        careerGoals: ['Get a software engineering job'],
      });
    } else {
      userObj = inMemoryStore.saveUser({
        name,
        email,
        password: hashedPassword,
        skills: ['JavaScript', 'HTML', 'CSS'],
        interests: ['Web Development', 'AI/ML'],
        careerGoals: ['Get a software engineering job'],
        isOnboarded: false,
      });
    }

    const token = generateToken({ userId: userObj._id.toString(), email: userObj.email });

    return res.status(201).json({
      success: true,
      token,
      user: {
        id: userObj._id.toString(),
        name: userObj.name,
        email: userObj.email,
        isOnboarded: userObj.isOnboarded || false,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error during registration.' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please enter both email and password.' });
    }

    let user: any = null;
    if (!isInMemoryDb) {
      user = await UserModel.findOne({ email });
    }

    // Fallback to memory store if not found or DB in memory mode
    if (!user) {
      user = inMemoryStore.findUserByEmail(email);
    }

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials. User not found.' });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials. Password incorrect.' });
    }

    const token = generateToken({ userId: user._id.toString(), email: user.email });

    return res.json({
      success: true,
      token,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        isOnboarded: user.isOnboarded || false,
        skills: user.skills || [],
        interests: user.interests || [],
        careerGoals: user.careerGoals || [],
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error during login.' });
  }
};

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;
    let user: any = null;

    if (!isInMemoryDb) {
      user = await UserModel.findById(userId).select('-password');
    }

    if (!user) {
      user = inMemoryStore.findUserById(userId!);
    }

    if (!user) {
      return res.status(404).json({ success: false, message: 'User profile not found.' });
    }

    return res.json({
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        education: user.education || '',
        experience: user.experience || '',
        currentRole: user.currentRole || '',
        skills: user.skills || [],
        interests: user.interests || [],
        careerGoals: user.careerGoals || [],
        preferences: user.preferences || {},
        isOnboarded: user.isOnboarded || false,
      },
    });
  } catch (error) {
    console.error('GetMe error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error.' });
  }
};
