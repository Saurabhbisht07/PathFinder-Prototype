import React, { useState } from 'react';
import { UserCheck, Sparkles, Save, RefreshCw, Plus, X, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ProfilePage: React.FC = () => {
  const { user, updateUser } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [education, setEducation] = useState(user?.education || '');
  const [experience, setExperience] = useState(user?.experience || '');
  const [currentRole, setCurrentRole] = useState(user?.currentRole || '');
  const [skills, setSkills] = useState<string[]>(user?.skills || []);
  const [interests, setInterests] = useState<string[]>(user?.interests || []);
  const [careerGoals, setCareerGoals] = useState<string[]>(user?.careerGoals || []);

  const [hoursPerWeek, setHoursPerWeek] = useState<number>(user?.preferences?.hoursPerWeek || 10);
  const [preferredLearningStyle, setPreferredLearningStyle] = useState<string>(user?.preferences?.preferredLearningStyle || 'Hands-on Projects');
  const [workPreference, setWorkPreference] = useState<string>(user?.preferences?.workPreference || 'Remote');

  const [customSkill, setCustomSkill] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const addSkill = () => {
    if (customSkill.trim() && !skills.includes(customSkill.trim())) {
      setSkills([...skills, customSkill.trim()]);
      setCustomSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const handleSaveProfile = async (triggerAnalysis = false) => {
    if (triggerAnalysis) {
      setIsRegenerating(true);
    } else {
      setIsSaving(true);
    }
    setSuccessMessage(null);

    try {
      await updateUser({
        name,
        education,
        experience,
        currentRole,
        skills,
        interests,
        careerGoals,
        preferences: {
          hoursPerWeek,
          preferredLearningStyle,
          workPreference,
        },
        triggerAnalysis,
      });

      setSuccessMessage(
        triggerAnalysis
          ? '🎉 Career path successfully regenerated with your updated skills & preferences!'
          : '✅ Profile updated successfully.'
      );
    } catch (e) {
      console.error('Update profile error:', e);
    } finally {
      setIsSaving(false);
      setIsRegenerating(false);
    }
  };

  return (
    <div className="space-y-8 pb-10 max-w-4xl mx-auto">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            Profile & Career Preferences <UserCheck className="h-5 w-5 text-brand-400" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Update your skills and career targets to trigger live AI re-synthesis anytime.
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleSaveProfile(true)}
          disabled={isRegenerating}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 text-white font-bold text-xs shadow-glow hover:brightness-110 disabled:opacity-50 flex items-center gap-2 transition-all self-start sm:self-auto"
        >
          <RefreshCw className={`h-4 w-4 ${isRegenerating ? 'animate-spin' : ''}`} />
          {isRegenerating ? 'Regenerating AI Path...' : 'Regenerate Career Path'}
        </button>
      </div>

      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Form Fields */}
      <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
        <h2 className="text-base font-bold text-white border-b border-slate-800 pb-3">Personal Information</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-white focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Education / Background</label>
            <input
              type="text"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-white focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Experience Level</label>
            <input
              type="text"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-white focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Current Role</label>
            <input
              type="text"
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-white focus:border-brand-500 focus:outline-none"
            />
          </div>
        </div>

        <h2 className="text-base font-bold text-white border-b border-slate-800 pb-3 pt-4">Skills Management</h2>

        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={customSkill}
              onChange={(e) => setCustomSkill(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              placeholder="Add skill (e.g. Python, Docker, PyTorch)..."
              className="flex-1 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2 text-xs text-white focus:border-brand-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={addSkill}
              className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold flex items-center gap-1"
            >
              <Plus className="h-4 w-4" /> Add Skill
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
              >
                {skill}
                <button type="button" onClick={() => removeSkill(skill)} className="text-slate-500 hover:text-rose-400">
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        <h2 className="text-base font-bold text-white border-b border-slate-800 pb-3 pt-4">Preferences & Hours</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Hours Per Week</label>
            <input
              type="number"
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-white focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Learning Style</label>
            <input
              type="text"
              value={preferredLearningStyle}
              onChange={(e) => setPreferredLearningStyle(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-white focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Work Preference</label>
            <input
              type="text"
              value={workPreference}
              onChange={(e) => setWorkPreference(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-white focus:border-brand-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => handleSaveProfile(false)}
            disabled={isSaving}
            className="px-6 py-2.5 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 transition-all"
          >
            <Save className="h-4 w-4" /> Save Profile
          </button>
        </div>
      </div>
    </div>
  );
};
