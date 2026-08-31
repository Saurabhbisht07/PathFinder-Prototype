import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Target, ArrowLeft, CheckCircle2, AlertCircle, DollarSign, TrendingUp, Sparkles, Map } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const CareerDetailPage: React.FC = () => {
  const { id } = useParams();
  const { recommendation } = useAuth();

  const primaryCareer = recommendation?.primaryCareer || {
    title: 'Full Stack AI Engineer',
    matchScore: 91,
    salaryPotential: '$115,000 - $160,000 / yr',
    marketDemand: 'Very High (+34% YoY)',
    difficulty: 'Intermediate to Advanced',
    description: 'Combines modern frontend/backend software development with cutting-edge AI integrations, LLM APIs, vector databases, and RAG pipelines to build intelligent end-to-end user applications.',
    responsibilities: [
      'Architect full stack web applications with embedded AI intelligence',
      'Integrate OpenAI, Claude, and open-source LLM APIs into React/Node services',
      'Implement RAG (Retrieval-Augmented Generation) using Pinecone and ChromaDB',
      'Design clean REST and GraphQL API gateways with high reliability',
      'Optimize prompt engineering strategies and evaluation pipelines',
    ],
    requiredSkills: ['JavaScript / TypeScript', 'React.js', 'Node.js / Express', 'Python', 'LLM APIs & Prompt Engineering', 'RAG & Vector Databases', 'System Design'],
    niceToHaveSkills: ['Docker & Kubernetes', 'LangChain / LlamaIndex', 'FastAPI', 'CI/CD Pipelines'],
    whyMatches: [
      'Strong existing foundation in JavaScript, React, and Node.js',
      'Explicit interest in AI/ML and SaaS product engineering',
      'Target 10 hours/week fits 5-month AI transformation roadmap',
    ],
  };

  const skillMatrix = [
    { skill: 'JavaScript / TypeScript', current: 'Advanced', required: 'Advanced', gap: '✓', gapType: 'success' },
    { skill: 'React.js', current: 'Intermediate', required: 'Advanced', gap: 'Low', gapType: 'low' },
    { skill: 'Node.js & Express', current: 'Intermediate', required: 'Intermediate', gap: '✓', gapType: 'success' },
    { skill: 'MongoDB / SQL', current: 'Intermediate', required: 'Intermediate', gap: '✓', gapType: 'success' },
    { skill: 'Python', current: 'Beginner', required: 'Intermediate', gap: 'High', gapType: 'high' },
    { skill: 'Machine Learning', current: 'Beginner', required: 'Intermediate', gap: 'High', gapType: 'high' },
    { skill: 'LLM APIs & Prompting', current: 'Beginner', required: 'Advanced', gap: 'High', gapType: 'high' },
    { skill: 'RAG & Vector DBs', current: 'None', required: 'Intermediate', gap: 'Medium', gapType: 'medium' },
    { skill: 'System Design', current: 'Beginner', required: 'Intermediate', gap: 'Medium', gapType: 'medium' },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Top Navigation Back */}
      <Link to="/dashboard/recommendations" className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors">
        <ArrowLeft className="h-4 w-4" /> Back to Career Matches
      </Link>

      {/* Main Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider bg-brand-500/20 text-brand-300 border border-brand-500/30">
              Career Breakdown
            </span>
            <h1 className="text-3xl font-extrabold text-white mt-2">{primaryCareer.title}</h1>
            <p className="text-xs text-slate-400 mt-1 max-w-3xl leading-relaxed">{primaryCareer.description}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center shrink-0">
            <span className="text-3xl font-extrabold text-brand-300">{primaryCareer.matchScore}%</span>
            <span className="block text-[10px] font-bold text-slate-400 uppercase mt-0.5">Compatibility Score</span>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-mono block">Salary Range</span>
            <span className="text-sm font-bold text-white">{primaryCareer.salaryPotential}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-mono block">Market Demand</span>
            <span className="text-sm font-bold text-indigo-300">{primaryCareer.marketDemand}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-mono block">Difficulty</span>
            <span className="text-sm font-bold text-purple-300">{primaryCareer.difficulty}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-mono block">Growth Potential</span>
            <span className="text-sm font-bold text-emerald-400">Exceptional (+34%)</span>
          </div>
        </div>
      </div>

      {/* Responsibilities & Skill Requirements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Target className="h-4 w-4 text-brand-400" />
            Typical Responsibilities
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-300">
            {primaryCareer.responsibilities?.map((resp, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{resp}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-purple-400" />
            Why This Career Matches You
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-300">
            {primaryCareer.whyMatches?.map((why, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-brand-400 shrink-0 mt-0.5" />
                <span>{why}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Skill Gap Matrix Table */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-rose-400" />
            Your Skill Gap Matrix
          </h3>
          <Link to="/dashboard/roadmap" className="text-xs font-bold text-brand-300 hover:text-white flex items-center gap-1">
            Build Roadmap to Close Gaps <Map className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300 border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-mono uppercase text-slate-400 bg-slate-950/50">
                <th className="py-3 px-4">Skill Name</th>
                <th className="py-3 px-4">Current Level</th>
                <th className="py-3 px-4">Required Level</th>
                <th className="py-3 px-4">Skill Gap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {skillMatrix.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-900/40">
                  <td className="py-3 px-4 font-semibold text-white">{row.skill}</td>
                  <td className="py-3 px-4 text-slate-400">{row.current}</td>
                  <td className="py-3 px-4 text-slate-300 font-medium">{row.required}</td>
                  <td className="py-3 px-4">
                    {row.gapType === 'success' ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        <CheckCircle2 className="h-3 w-3" /> Met
                      </span>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 font-bold px-2 py-0.5 rounded border ${
                          row.gapType === 'high'
                            ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                            : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                        }`}
                      >
                        {row.gap} Gap
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
