import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Target, Sparkles, ArrowRight, DollarSign, TrendingUp, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const RecommendationsPage: React.FC = () => {
  const { recommendation } = useAuth();
  const navigate = useNavigate();

  const careers = recommendation?.recommendedCareers || [
    {
      id: 'career_primary_1',
      title: 'Full Stack AI Engineer',
      matchScore: 91,
      salaryPotential: '$115,000 - $160,000 / yr',
      marketDemand: 'Very High (+34% YoY)',
      difficulty: 'Intermediate to Advanced',
      description: 'Combines modern frontend/backend software development with cutting-edge AI integrations, LLM APIs, vector databases, and RAG pipelines.',
      whyMatches: [
        'Strong existing foundation in JavaScript, React, and Node.js',
        'Explicit interest in AI/ML and SaaS product engineering',
        'Target 10 hours/week fits 5-month AI transformation roadmap',
      ],
      requiredSkills: ['JavaScript', 'React', 'Node.js', 'Python', 'LLM APIs', 'Vector Databases', 'System Design'],
    },
    {
      id: 'career_alt_1',
      title: 'Full Stack Developer',
      matchScore: 87,
      salaryPotential: '$95,000 - $140,000 / yr',
      marketDemand: 'High',
      difficulty: 'Intermediate',
      description: 'Focuses on building robust, scalable client-server applications, REST APIs, and modern dynamic user interfaces.',
      whyMatches: ['Direct match for your core web development skills in React and Express.'],
      requiredSkills: ['JavaScript', 'React', 'Node.js', 'SQL / MongoDB', 'Git'],
    },
    {
      id: 'career_alt_2',
      title: 'AI Product Application Engineer',
      matchScore: 82,
      salaryPotential: '$110,000 - $150,000 / yr',
      marketDemand: 'Very High',
      difficulty: 'Intermediate',
      description: 'Specializes in bridging user experience with modern AI model APIs, dynamic prompts, and smart automation workflows.',
      whyMatches: ['Great fit for your frontend skills combined with AI passion.'],
      requiredSkills: ['React', 'TypeScript', 'OpenAI APIs', 'Prompt Engineering', 'Python'],
    },
    {
      id: 'career_alt_3',
      title: 'Backend & Data Systems Engineer',
      matchScore: 79,
      salaryPotential: '$105,000 - $145,000 / yr',
      marketDemand: 'High',
      difficulty: 'Advanced',
      description: 'Focuses on server architecture, database optimizations, streaming pipelines, and backend microservices.',
      whyMatches: ['Leverages your existing server-side and database background.'],
      requiredSkills: ['Node.js', 'Python', 'MongoDB / PostgreSQL', 'REST APIs', 'System Design'],
    },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 rounded-2xl border border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            Your Career Matches <Sparkles className="h-5 w-5 text-brand-400" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            AI-evaluated career recommendations based on your current skills, goals, and learning timeline.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {careers.map((career, idx) => (
          <div
            key={career.id || idx}
            className={`glass-card p-6 rounded-2xl border space-y-5 flex flex-col justify-between relative transition-all ${
              idx === 0
                ? 'border-brand-500/50 bg-slate-900/90 shadow-glow'
                : 'border-slate-800 bg-slate-900/50'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                  idx === 0 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-300'
                }`}>
                  {idx === 0 ? 'Best Match (Primary)' : `Option #${idx + 1}`}
                </span>
                <span className="text-lg font-extrabold text-brand-300">{career.matchScore}% Match</span>
              </div>

              <h2 className="text-xl font-bold text-white mb-2">{career.title}</h2>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">{career.description}</p>

              <div className="grid grid-cols-3 gap-2 text-[11px] font-mono mb-4 text-center">
                <div className="p-2 rounded bg-slate-950/70 border border-slate-800">
                  <span className="text-slate-500 block text-[9px] uppercase">Salary</span>
                  <span className="text-slate-200 font-semibold">{career.salaryPotential}</span>
                </div>
                <div className="p-2 rounded bg-slate-950/70 border border-slate-800">
                  <span className="text-slate-500 block text-[9px] uppercase">Demand</span>
                  <span className="text-indigo-300 font-semibold">{career.marketDemand}</span>
                </div>
                <div className="p-2 rounded bg-slate-950/70 border border-slate-800">
                  <span className="text-slate-500 block text-[9px] uppercase">Level</span>
                  <span className="text-purple-300 font-semibold">{career.difficulty}</span>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-800/80">
                <h4 className="text-xs font-bold text-slate-300">Why It Matches You:</h4>
                <ul className="space-y-1 text-xs text-slate-400">
                  {career.whyMatches?.map((reason, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-400 shrink-0 mt-0.5" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {career.requiredSkills?.slice(0, 3).map((s, sIdx) => (
                  <span key={sIdx} className="px-2 py-0.5 text-[10px] rounded bg-slate-800 text-slate-300">
                    {s}
                  </span>
                ))}
              </div>

              <Link
                to={`/dashboard/career/${career.id || idx}`}
                className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-sm flex items-center gap-1 transition-all"
              >
                View Career Path <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
