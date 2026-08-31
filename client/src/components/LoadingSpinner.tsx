import React from 'react';
import { Sparkles } from 'lucide-react';

interface LoadingSpinnerProps {
  label?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ label = 'Analyzing profile...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <div className="relative flex items-center justify-center mb-4">
        <div className="h-14 w-14 rounded-full border-4 border-brand-500/20 border-t-brand-500 animate-spin"></div>
        <Sparkles className="h-6 w-6 text-brand-400 absolute animate-pulse" />
      </div>
      <p className="text-sm font-semibold text-slate-200">{label}</p>
      <p className="text-xs text-slate-400 mt-1">Generating personalized AI career recommendations & roadmap...</p>
    </div>
  );
};
