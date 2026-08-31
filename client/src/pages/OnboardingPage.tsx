import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User as UserIcon,
  BookOpen,
  Briefcase,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Plus,
  X,
  Clock,
  MapPin,
  DollarSign,
  Layers,
  Code2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const PRESET_SKILLS = [
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'Express.js',
  'SQL', 'MongoDB', 'PostgreSQL', 'Git', 'AWS', 'Docker', 'Machine Learning', 'HTML/CSS',
  'Tailwind CSS', 'FastAPI', 'GraphQL', 'Rest APIs'
];

const PRESET_INTERESTS = [
  { id: 'web', name: 'Web Development', desc: 'Modern full-stack web applications' },
  { id: 'ai', name: 'AI/ML', desc: 'Large language models, vision, and RAG' },
  { id: 'data', name: 'Data Science', desc: 'Data engineering & analytics' },
  { id: 'sec', name: 'Cybersecurity', desc: 'Network security & ethical hacking' },
  { id: 'cloud', name: 'Cloud Computing', desc: 'AWS, GCP, and cloud architecture' },
  { id: 'devops', name: 'DevOps', desc: 'CI/CD pipelines, Docker, & Kubernetes' },
  { id: 'mobile', name: 'Mobile Development', desc: 'React Native, Flutter, iOS, Android' },
  { id: 'uiux', name: 'UI/UX Design', desc: 'Figma, prototyping & user research' },
  { id: 'product', name: 'Product Management', desc: 'Tech strategy & agile delivery' },
  { id: 'blockchain', name: 'Blockchain', desc: 'Web3, smart contracts, & decentralization' },
];

const PRESET_GOALS = [
  'Get my first job',
  'Switch careers',
  'Get a higher-paying job',
  'Become a specialist',
  'Start freelancing',
  'Start a startup',
  'Prepare for interviews',
];

export const OnboardingPage: React.FC = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  // Form State
  const [name, setName] = useState(user?.name || '');
  const [education, setEducation] = useState(user?.education || 'B.Tech Computer Science');
  const [experience, setExperience] = useState(user?.experience || 'Beginner');
  const [currentRole, setCurrentRole] = useState(user?.currentRole || 'Student / Aspiring Developer');

  const [selectedSkills, setSelectedSkills] = useState<string[]>(user?.skills?.length ? user.skills : ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Git']);
  const [customSkillInput, setCustomSkillInput] = useState('');

  const [selectedInterests, setSelectedInterests] = useState<string[]>(user?.interests?.length ? user.interests : ['AI/ML', 'Web Development']);
  const [selectedGoals, setSelectedGoals] = useState<string[]>(user?.careerGoals?.length ? user.careerGoals : ['Get my first job']);

  // Preferences
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(user?.preferences?.hoursPerWeek || 10);
  const [preferredLearningStyle, setPreferredLearningStyle] = useState<string>(user?.preferences?.preferredLearningStyle || 'Hands-on Projects');
  const [targetSalary, setTargetSalary] = useState<string>(user?.preferences?.targetSalary || '$95,000 - $140,000');
  const [targetLocation, setTargetLocation] = useState<string>(user?.preferences?.targetLocation || 'Remote');
  const [workPreference, setWorkPreference] = useState<string>(user?.preferences?.workPreference || 'Remote');
  const [targetTimeline, setTargetTimeline] = useState<string>(user?.preferences?.targetTimeline || '6 months');

  // Step 6 Animation Checklist
  const [analysisSteps, setAnalysisSteps] = useState([
    { label: 'Understanding your skills', done: false },
    { label: 'Mapping your interests', done: false },
    { label: 'Comparing career paths', done: false },
    { label: 'Identifying skill gaps', done: false },
    { label: 'Building your roadmap', done: false },
    { label: 'Generating recommendations', done: false },
  ]);

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter((s) => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  const addCustomSkill = () => {
    if (customSkillInput.trim() && !selectedSkills.includes(customSkillInput.trim())) {
      setSelectedSkills([...selectedSkills, customSkillInput.trim()]);
      setCustomSkillInput('');
    }
  };

  const toggleInterest = (name: string) => {
    if (selectedInterests.includes(name)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== name));
    } else {
      setSelectedInterests([...selectedInterests, name]);
    }
  };

  const toggleGoal = (goal: string) => {
    if (selectedGoals.includes(goal)) {
      setSelectedGoals(selectedGoals.filter((g) => g !== goal));
    } else {
      setSelectedGoals([...selectedGoals, goal]);
    }
  };

  const handleNextStep = () => {
    if (step < 5) {
      setStep(step + 1);
    } else if (step === 5) {
      setStep(6);
      startAIAnalysisAnimation();
    }
  };

  const startAIAnalysisAnimation = async () => {
    for (let i = 0; i < 6; i++) {
      await new Promise((res) => setTimeout(res, 600));
      setAnalysisSteps((prev) => {
        const next = [...prev];
        next[i].done = true;
        return next;
      });
    }

    await new Promise((res) => setTimeout(res, 800));

    // Submit profile data to backend with triggerAnalysis: true
    try {
      await updateUser({
        name,
        education,
        experience,
        currentRole,
        skills: selectedSkills,
        interests: selectedInterests,
        careerGoals: selectedGoals,
        preferences: {
          hoursPerWeek,
          preferredLearningStyle,
          targetSalary,
          targetLocation,
          workPreference,
          targetTimeline,
        },
        isOnboarded: true,
        triggerAnalysis: true,
      });
    } catch (e) {
      console.error('Onboarding update failed:', e);
    } finally {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative">
      <div className="w-full max-w-2xl glass-panel p-6 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl space-y-8">
        {/* Step Indicator Header */}
        {step <= 5 && (
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-3">
              <span className="text-brand-400 font-mono">STEP {step} OF 5</span>
              <span>{Math.round((step / 5) * 100)}% Completed</span>
            </div>
            <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-500 to-purple-500 transition-all duration-500"
                style={{ width: `${(step / 5) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* STEP 1: About You */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Step 1 — Tell us about yourself</h2>
              <p className="text-xs text-slate-400 mt-1">Help our AI understand your background & current experience level.</p>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-white focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Highest Education / Background</label>
                <input
                  type="text"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  placeholder="e.g. B.Tech Computer Science, Self-Taught, Bootcamp Graduate"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-white focus:border-brand-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Experience Level</label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-white focus:border-brand-500 focus:outline-none"
                >
                  <option value="Beginner / Student">Beginner / Student (0-1 yrs)</option>
                  <option value="Junior Engineer">Junior Engineer (1-2 yrs)</option>
                  <option value="Mid-Level Engineer">Mid-Level Engineer (2-4 yrs)</option>
                  <option value="Senior Engineer">Senior Engineer (5+ yrs)</option>
                  <option value="Career Switcher">Career Switcher</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Current Role / Status</label>
                <input
                  type="text"
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value)}
                  placeholder="e.g. CS Student, Frontend Developer, Sales Operations"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2.5 text-white focus:border-brand-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Skills */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Step 2 — Select your current skills</h2>
              <p className="text-xs text-slate-400 mt-1">Pick skills you currently know or enter custom technical skills.</p>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={customSkillInput}
                onChange={(e) => setCustomSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomSkill())}
                placeholder="Add custom skill (e.g. Rust, PyTorch, Kubernetes)..."
                className="flex-1 rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-2 text-sm text-white focus:border-brand-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={addCustomSkill}
                className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold flex items-center gap-1"
              >
                <Plus className="h-4 w-4" /> Add
              </button>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Suggested & Selected Skills</label>
              <div className="flex flex-wrap gap-2 max-h-60 overflow-y-auto p-1">
                {Array.from(new Set([...PRESET_SKILLS, ...selectedSkills])).map((skill) => {
                  const isSelected = selectedSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-brand-600 text-white border-brand-500 shadow-glow'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {skill}
                      {isSelected ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3 opacity-60" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Interests */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Step 3 — Technical & Domain Interests</h2>
              <p className="text-xs text-slate-400 mt-1">Select domains you are passionate about exploring or working in.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto">
              {PRESET_INTERESTS.map((item) => {
                const isSelected = selectedInterests.includes(item.name);
                return (
                  <div
                    key={item.id}
                    onClick={() => toggleInterest(item.name)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-brand-600/20 border-brand-500 text-white shadow-glow'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold">{item.name}</h4>
                      {isSelected && <CheckCircle2 className="h-4 w-4 text-brand-400" />}
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: Goals */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Step 4 — What do you want to achieve?</h2>
              <p className="text-xs text-slate-400 mt-1">Select your primary career targets.</p>
            </div>

            <div className="space-y-2.5">
              {PRESET_GOALS.map((goal) => {
                const isSelected = selectedGoals.includes(goal);
                return (
                  <div
                    key={goal}
                    onClick={() => toggleGoal(goal)}
                    className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between text-sm font-semibold transition-all ${
                      isSelected
                        ? 'bg-purple-600/20 border-purple-500 text-white shadow-glow'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/60'
                    }`}
                  >
                    <span>{goal}</span>
                    {isSelected ? <CheckCircle2 className="h-4 w-4 text-purple-400" /> : <div className="h-4 w-4 rounded-full border border-slate-700"></div>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 5: Preferences */}
        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Step 5 — Learning Preferences & Expectations</h2>
              <p className="text-xs text-slate-400 mt-1">Customize your weekly time commitment and ideal job setup.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Hours Available Per Week</label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={5}
                    max={40}
                    step={5}
                    value={hoursPerWeek}
                    onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                    className="flex-1 accent-brand-500"
                  />
                  <span className="text-xs font-bold text-brand-300 w-16">{hoursPerWeek} hrs/wk</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Learning Style</label>
                <select
                  value={preferredLearningStyle}
                  onChange={(e) => setPreferredLearningStyle(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-2 text-white focus:border-brand-500 focus:outline-none"
                >
                  <option value="Hands-on Projects">Hands-on Projects & Code</option>
                  <option value="Structured Video Courses">Structured Video Courses</option>
                  <option value="Official Documentation & Books">Official Documentation & Books</option>
                  <option value="Interactive Coding Challenges">Interactive Coding Challenges</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Work Preference</label>
                <select
                  value={workPreference}
                  onChange={(e) => setWorkPreference(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-2 text-white focus:border-brand-500 focus:outline-none"
                >
                  <option value="Remote">Remote Only</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-site">On-site</option>
                  <option value="Open to Any">Open to Any</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Timeline</label>
                <select
                  value={targetTimeline}
                  onChange={(e) => setTargetTimeline(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-2 text-white focus:border-brand-500 focus:outline-none"
                >
                  <option value="3 months">3 months (Intensive)</option>
                  <option value="6 months">6 months (Standard)</option>
                  <option value="12 months">12 months (Comprehensive)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 6: AI Analysis Animation Screen */}
        {step === 6 && (
          <div className="py-8 text-center space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-glow">
              <Sparkles className="h-8 w-8 animate-spin" />
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-extrabold text-white">Analyzing your profile...</h2>
              <p className="text-xs text-slate-400">Our AI model is synthesizing your career matches, skill gaps, and roadmap.</p>
            </div>

            <div className="max-w-sm mx-auto space-y-3 text-left pt-4">
              {analysisSteps.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs">
                  {item.done ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  ) : (
                    <div className="h-4 w-4 rounded-full border-2 border-slate-700 border-t-brand-400 animate-spin shrink-0"></div>
                  )}
                  <span className={item.done ? 'text-white font-semibold' : 'text-slate-500'}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        {step <= 5 && (
          <div className="flex items-center justify-between pt-6 border-t border-slate-800">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-4 py-2.5 rounded-xl border border-slate-800 text-slate-300 hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5"
              >
                <ArrowLeft className="h-4 w-4" /> Back
              </button>
            ) : (
              <div></div>
            )}

            <button
              type="button"
              onClick={handleNextStep}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 text-white text-xs font-bold shadow-glow hover:brightness-110 flex items-center gap-2"
            >
              {step === 5 ? 'Generate Career Path' : 'Continue'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
