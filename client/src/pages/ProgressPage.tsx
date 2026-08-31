import React, { useState, useEffect } from 'react';
import { TrendingUp, CheckCircle2, Award, Clock, Map, FolderGit2 } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { ProgressService } from '../services/api';
import { ProgressMetrics } from '../types';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const ProgressPage: React.FC = () => {
  const [metrics, setMetrics] = useState<ProgressMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const res = await ProgressService.getProgress();
        if (res.success) {
          setMetrics(res.progress);
        }
      } catch (e) {
        console.error('Failed to load progress', e);
      } finally {
        setLoading(false);
      }
    };
    loadProgress();
  }, []);

  const historyData = [
    { week: 'Week 1', overall: 15, hours: 6.0 },
    { week: 'Week 2', overall: 22, hours: 8.5 },
    { week: 'Week 3', overall: 30, hours: 10.0 },
    { week: 'Week 4', overall: 38, hours: 9.0 },
    { week: 'Week 5', overall: metrics?.overallPercentage || 42, hours: metrics?.weeklyHours || 8.5 },
  ];

  if (loading) {
    return <LoadingSpinner label="Fetching progress metrics..." />;
  }

  const p = metrics || {
    overallPercentage: 42,
    skillsCompleted: 8,
    totalSkills: 18,
    roadmapCompleted: 14,
    totalRoadmapItems: 36,
    projectsCompleted: 2,
    totalProjects: 5,
    weeklyHours: 8.5,
    weeklyTarget: 10,
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          Progress & Learning Velocity <TrendingUp className="h-5 w-5 text-emerald-400" />
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Track your overall roadmap completion, skills mastered, project builds, and weekly hours logged.
        </p>
      </div>

      {/* 4 Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Overall Progress</span>
            <Award className="h-4 w-4 text-brand-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">{p.overallPercentage}%</div>
          <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
            <div className="h-full bg-brand-500 transition-all duration-1000" style={{ width: `${p.overallPercentage}%` }}></div>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Skills Completed</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">
            {p.skillsCompleted} <span className="text-sm font-semibold text-slate-400">/ {p.totalSkills}</span>
          </div>
          <p className="text-[11px] text-slate-400">60% of required stack mastered</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Roadmap Tasks</span>
            <Map className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">
            {p.roadmapCompleted} <span className="text-sm font-semibold text-slate-400">/ {p.totalRoadmapItems}</span>
          </div>
          <p className="text-[11px] text-slate-400">Phase 1 complete • Phase 2 active</p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-400">
            <span>Weekly Hours</span>
            <Clock className="h-4 w-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-white">
            {p.weeklyHours} <span className="text-sm font-semibold text-slate-400">hrs</span>
          </div>
          <p className="text-[11px] text-slate-400">Target: {p.weeklyTarget} hrs/week</p>
        </div>
      </div>

      {/* Progress Velocity Chart */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-brand-400" />
          Learning Velocity & Completion Rate Over Time
        </h3>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={historyData}>
              <defs>
                <linearGradient id="colorOverall" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="week" stroke="#94a3b8" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} stroke="#475569" tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="overall" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorOverall)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
