import mongoose, { Schema, Document } from 'mongoose';

export interface IUserPreferences {
  hoursPerWeek?: number;
  preferredLearningStyle?: string;
  targetSalary?: string;
  targetLocation?: string;
  workPreference?: string; // Remote / Hybrid / On-site
  targetTimeline?: string;
}

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  education?: string;
  experience?: string;
  currentRole?: string;
  skills?: string[];
  interests?: string[];
  careerGoals?: string[];
  preferences?: IUserPreferences;
  isOnboarded?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    education: { type: String, default: '' },
    experience: { type: String, default: '' },
    currentRole: { type: String, default: '' },
    skills: { type: [String], default: [] },
    interests: { type: [String], default: [] },
    careerGoals: { type: [String], default: [] },
    preferences: {
      hoursPerWeek: { type: Number, default: 10 },
      preferredLearningStyle: { type: String, default: 'Hands-on Projects' },
      targetSalary: { type: String, default: '$90,000 - $130,000' },
      targetLocation: { type: String, default: 'Remote' },
      workPreference: { type: String, default: 'Remote' },
      targetTimeline: { type: String, default: '6 months' },
    },
    isOnboarded: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model<IUser>('User', UserSchema);
