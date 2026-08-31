import React from 'react';

interface SkillBadgeProps {
  name: string;
  level?: string;
  priority?: 'High' | 'Medium' | 'Low';
  status?: 'Strong' | 'Needs Improvement' | 'Gap';
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({ name, level, priority, status }) => {
  let badgeStyles = 'bg-slate-800/80 text-slate-200 border-slate-700';

  if (priority === 'High' || status === 'Gap') {
    badgeStyles = 'bg-rose-500/15 text-rose-300 border-rose-500/40';
  } else if (priority === 'Medium' || status === 'Needs Improvement') {
    badgeStyles = 'bg-amber-500/15 text-amber-300 border-amber-500/40';
  } else if (status === 'Strong') {
    badgeStyles = 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40';
  }

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold backdrop-blur-md transition-all ${badgeStyles}`}
    >
      <span>{name}</span>
      {level && <span className="opacity-75 font-normal text-[11px]">({level})</span>}
      {priority && (
        <span
          className={`px-1.5 py-0.2 rounded text-[10px] uppercase tracking-wider font-bold ${
            priority === 'High' ? 'bg-rose-500/30 text-rose-200' : 'bg-amber-500/30 text-amber-200'
          }`}
        >
          {priority}
        </span>
      )}
    </div>
  );
};
