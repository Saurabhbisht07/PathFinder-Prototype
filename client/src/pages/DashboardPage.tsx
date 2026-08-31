import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Target,
  BarChart3,
  Map,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  Award,
  Zap,
  FolderGit2,
} from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { CircularProgress } from '../components/CircularProgress';
import { SkillBadge } from '../components/SkillBadge';

export const DashboardPage: React.FC = () => {
  const { user, recommendation } = useAuth();

  const primaryCareer = recommendation?.primaryCareer || {
    title: 'Full Stack AI Engineer',
    matchScore: 91,
    salaryPotential: '$115,000 - $160,000 / yr',
    marketDemand: 'Very High',
    whyMatches: ['Strong JavaScript & React skills', 'Interest in AI/ML products', 'Backend development experience'],
  };

  const jobReadiness = recommendation?.jobReadiness || 68;
  const skillGaps = recommendation?.skillGaps || [
    { skill: 'Python', priority: 'High', currentLevel: 'Beginner', requiredLevel: 'Intermediate', gapLevel: 'High', category: 'Programming' },
    { skill: 'Machine Learning', priority: 'High', currentLevel: 'Beginner', requiredLevel: 'Intermediate', gapLevel: 'High', category: 'AI' },
    { skill: 'RAG Architecture', priority: 'Medium', currentLevel: 'None', requiredLevel: 'Intermediate', gapLevel: 'Medium', category: 'AI Architecture' },
    { skill: 'Vector Databases', priority: 'Medium', currentLevel: 'None', requiredLevel: 'Intermediate', gapLevel: 'Medium', category: 'Storage' },
  ];

  const radarData = [
    { subject: 'Frontend', score: 85, fullMark: 100 },
    { subject: 'Backend', score: 75, fullMark: 100 },
    { subject: 'Databases', score: 68, fullMark: 100 },
    { subject: 'AI / LLMs', score: 42, fullMark: 100 },
    { subject: 'System Design', score: 50, fullMark: 100 },
    { subject: 'DevOps', score: 45, fullMark: 100 },
  ];

  const weeklyPlan = recommendation?.weeklyPlan || [
    { id: 'w1', title: 'Complete Python fundamentals & data structures', completed: true, category: 'Skills' },
    { id: 'w2', title: 'Build one REST API using Node.js / Express or FastAPI', completed: true, category: 'Projects' },
    { id: 'w3', title: 'Integrate OpenAI Chat Completions API with JSON schema', completed: false, category: 'AI Integration' },
    { id: 'w4', title: 'Solve 10 DSA Array & HashMap practice questions', completed: false, category: 'Interview Prep' },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 rounded-2xl border border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            Welcome back, {user?.name || 'Alex'}! <Sparkles className="h-5 w-5 text-brand-400" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Target Goal: <span className="font-semibold text-brand-300">{primaryCareer.title}</span> • {user?.preferences?.hoursPerWeek || 10} hours/week allocated
          </p>
        </div>

        <Link
          to="/dashboard/chat"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-glow hover:brightness-110 transition-all self-start sm:self-auto"
        >
          <Sparkles className="h-4 w-4" /> Ask Career Copilot
        </Link>
      </div>

      {/* Top 2 Core Visual Cards: Career Match & Job Readiness */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Career Match Card */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-6 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-400">
              <Target className="h-4 w-4" />
              <span>Your Best Career Match</span>
            </div>
            <span className="text-[10px] font-extrabold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
              Top Recommendation
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <CircularProgress percentage={primaryCareer.matchScore} label="Match Score" gradientId="match-grad" />

            <div className="space-y-3 flex-1 text-center sm:text-left">
              <h2 className="text-xl font-bold text-white">{primaryCareer.title}</h2>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start text-xs font-mono text-slate-300">
                <span className="bg-slate-900 px-2.5 py-1 rounded border border-slate-800">Salary: {primaryCareer.salaryPotential}</span>
                <span className="bg-indigo-500/10 text-indigo-300 px-2.5 py-1 rounded border border-indigo-500/30">Demand: {primaryCareer.marketDemand}</span>
              </div>
              <p className="text-xs text-slate-400 line-clamp-2">
                Why it matches: {primaryCareer.whyMatches?.[0] || 'Matches your core skills and product interests.'}
              </p>

              <Link
                to="/dashboard/recommendations"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-300 hover:text-white transition-colors pt-1"
              >
                View Full Career Breakdown <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Job Readiness Card */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-6 relative flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400">
                <Award className="h-4 w-4" />
                <span>Job Readiness Index</span>
              </div>
              <span className="text-xs font-extrabold text-brand-300">{jobReadiness}% Ready</span>
            </div>

            <h3 className="text-2xl font-extrabold text-white mb-2">{jobReadiness}% Job Ready</h3>
            <p className="text-xs text-slate-400">
              You are currently 68% prepared for junior to mid-level {primaryCareer.title} interviews. Completing 2 key AI projects will boost your readiness to 88%!
            </p>

            <div className="mt-4 space-y-2">
              <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-emerald-400 rounded-full transition-all duration-1000"
                  style={{ width: `${jobReadiness}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>Foundation (30%)</span>
                <span>Current Status ({jobReadiness}%)</span>
                <span>Job Ready (100%)</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Next milestone: Master OpenAI API Integration</span>
            <Link to="/dashboard/roadmap" className="font-bold text-purple-300 hover:text-white transition-colors flex items-center gap-1">
              Go to Roadmap <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Middle Section: Skill Overview Radar Chart & Skill Gap Priority Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-brand-400" />
              Skill Overview Radar
            </h3>
            <Link to="/dashboard/skills" className="text-xs text-brand-300 hover:text-white font-semibold">
              Deep Analysis →
            </Link>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" />
                <Radar name="Candidate Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Gap Priority List */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-rose-400" />
                Key Skill Gaps To Bridge
              </h3>
              <span className="text-xs text-slate-400">{skillGaps.length} Gaps Identified</span>
            </div>

            <div className="space-y-3">
              {skillGaps.slice(0, 4).map((gap: any, idx: number) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-white">{gap.skill}</h4>
                    <p className="text-[11px] text-slate-400">{gap.category} • Required: {gap.requiredLevel}</p>
                  </div>
                  <SkillBadge name={gap.priority + ' Priority'} priority={gap.priority as any} />
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/dashboard/skills"
            className="w-full text-center py-2.5 rounded-xl border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
          >
            View Complete Skill Analysis & Gaps
          </Link>
        </div>
      </div>

      {/* Bottom Section: Active Learning Roadmap Summary & Weekly Action Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Learning Roadmap Timeline */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Map className="h-4 w-4 text-indigo-400" />
              Learning Roadmap Progression
            </h3>
            <Link to="/dashboard/roadmap" className="text-xs font-semibold text-indigo-300 hover:text-white">
              Full Timeline →
            </Link>
          </div>

          {/* Timeline Milestones */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 pt-2">
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-1">
              <span className="text-[10px] font-bold text-emerald-400 uppercase">Phase 1</span>
              <h4 className="text-xs font-bold text-white truncate">Foundation</h4>
              <span className="inline-block px-1.5 py-0.5 text-[9px] bg-emerald-500/20 text-emerald-300 rounded">100% Done</span>
            </div>

            <div className="p-3 rounded-xl bg-brand-500/20 border border-brand-500/40 text-center space-y-1 shadow-glow">
              <span className="text-[10px] font-bold text-brand-300 uppercase">Phase 2</span>
              <h4 className="text-xs font-bold text-white truncate">AI Fundamentals</h4>
              <span className="inline-block px-1.5 py-0.5 text-[9px] bg-brand-500/30 text-brand-200 rounded animate-pulse">In Progress</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-1 opacity-75">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Phase 3</span>
              <h4 className="text-xs font-bold text-white truncate">AI Engineering</h4>
              <span className="inline-block px-1.5 py-0.5 text-[9px] bg-slate-800 text-slate-400 rounded">Upcoming</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-1 opacity-75">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Phase 4</span>
              <h4 className="text-xs font-bold text-white truncate">Projects</h4>
              <span className="inline-block px-1.5 py-0.5 text-[9px] bg-slate-800 text-slate-400 rounded">Upcoming</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-1 opacity-75">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Phase 5</span>
              <h4 className="text-xs font-bold text-white truncate">Job Ready</h4>
              <span className="inline-block px-1.5 py-0.5 text-[9px] bg-slate-800 text-slate-400 rounded">Target</span>
            </div>
          </div>
        </div>

        {/* Weekly Goals Checklist */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-400" />
              This Week's Goal
            </h3>
            <span className="text-[10px] font-mono text-slate-400">Target: 10 hrs</span>
          </div>

          <div className="space-y-2.5 text-xs">
            {weeklyPlan.map((item: any) => (
              <div key={item.id} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800">
                {item.completed ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <div className="h-4 w-4 rounded-full border border-slate-700 shrink-0 mt-0.5"></div>
                )}
                <span className={item.completed ? 'line-through text-slate-400' : 'text-slate-200 font-medium'}>
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
