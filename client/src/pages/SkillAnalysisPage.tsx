import React from 'react';
import { BarChart3, CheckCircle2, AlertCircle, Sparkles, Target, Zap } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { SkillBadge } from '../components/SkillBadge';

export const SkillAnalysisPage: React.FC = () => {
  const { user, recommendation } = useAuth();

  const currentSkillBars = [
    { skill: 'JavaScript / TypeScript', score: 85, status: 'Strong' as const },
    { skill: 'React.js', score: 75, status: 'Strong' as const },
    { skill: 'Node.js / Express', score: 70, status: 'Strong' as const },
    { skill: 'MongoDB / SQL', score: 68, status: 'Strong' as const },
    { skill: 'Python', score: 35, status: 'Needs Improvement' as const },
    { skill: 'System Design', score: 45, status: 'Needs Improvement' as const },
    { skill: 'LLM APIs & Prompting', score: 25, status: 'Gap' as const },
    { skill: 'Machine Learning', score: 20, status: 'Gap' as const },
    { skill: 'RAG & Vector Databases', score: 10, status: 'Gap' as const },
  ];

  const comparisonData = [
    { name: 'JavaScript', Current: 85, Required: 85 },
    { name: 'React.js', Current: 75, Required: 85 },
    { name: 'Node.js', Current: 70, Required: 75 },
    { name: 'Python', Current: 35, Required: 75 },
    { name: 'LLM APIs', Current: 25, Required: 85 },
    { name: 'Vector DBs', Current: 10, Required: 70 },
    { name: 'System Design', Current: 45, Required: 75 },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          Skill Analysis & Gap Matrix <BarChart3 className="h-5 w-5 text-brand-400" />
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Detailed technical capability evaluation comparing your current stack against <span className="text-brand-300 font-semibold">{recommendation?.primaryCareer?.title || 'Full Stack AI Engineer'}</span> specifications.
        </p>
      </div>

      {/* Comparison Chart */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Target className="h-4 w-4 text-purple-400" />
            Current Level vs Target Career Requirements
          </h3>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="flex items-center gap-1 text-brand-400"><span className="h-2.5 w-2.5 rounded bg-brand-500"></span> Your Level</span>
            <span className="flex items-center gap-1 text-purple-400"><span className="h-2.5 w-2.5 rounded bg-purple-500"></span> Target Required</span>
          </div>
        </div>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData}>
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} stroke="#475569" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
              <Bar dataKey="Current" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Required" fill="#a855f7" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Skill Progress Bars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Skill Bars */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Zap className="h-4 w-4 text-amber-400" />
            Skill Proficiency Scores
          </h3>

          <div className="space-y-4">
            {currentSkillBars.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">{item.skill}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-slate-400">{item.score}%</span>
                    <SkillBadge name={item.status} status={item.status} />
                  </div>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      item.status === 'Strong'
                        ? 'bg-emerald-500'
                        : item.status === 'Needs Improvement'
                        ? 'bg-amber-500'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${item.score}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Categorized Badges */}
        <div className="space-y-6">
          {/* Strong Skills */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" /> 🟢 Strong Skills (Validated)
            </h3>
            <p className="text-xs text-slate-400">These skills match or exceed target role requirements.</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['JavaScript', 'React.js', 'Node.js', 'MongoDB', 'Git', 'HTML/CSS'].map((s) => (
                <SkillBadge key={s} name={s} status="Strong" />
              ))}
            </div>
          </div>

          {/* Needs Improvement */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Sparkles className="h-4 w-4" /> 🟡 Needs Improvement (Medium Priority)
            </h3>
            <p className="text-xs text-slate-400">Skills you have basic familiarity with but need intermediate depth.</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['Python', 'FastAPI', 'System Design & Caching', 'PostgreSQL'].map((s) => (
                <SkillBadge key={s} name={s} status="Needs Improvement" />
              ))}
            </div>
          </div>

          {/* Critical Gaps */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2">
              <AlertCircle className="h-4 w-4" /> 🔴 Critical Skill Gaps (High Priority)
            </h3>
            <p className="text-xs text-slate-400">New technologies essential to master for your target role.</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['Machine Learning Fundamentals', 'OpenAI / Claude LLM APIs', 'Vector Databases (Pinecone / ChromaDB)', 'RAG Pipelines'].map((s) => (
                <SkillBadge key={s} name={s} status="Gap" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
