import React from 'react';
import { Compass, Github, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950 py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
                <Compass className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-white">Career PathFinder AI</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering engineers and tech professionals with personalized AI-driven career roadmaps, skill gap analysis, and job-readiness tracking.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">Product</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#features" className="hover:text-white transition-colors">AI Matcher</a></li>
              <li><a href="#roadmaps" className="hover:text-white transition-colors">Personalized Roadmaps</a></li>
              <li><a href="#skillgap" className="hover:text-white transition-colors">Skill Gap Matrix</a></li>
              <li><a href="#copilot" className="hover:text-white transition-colors">Career Copilot Chat</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">Resources</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Architecture</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Supported Tech Stacks</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Demo Credentials</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">Connect</h4>
            <div className="flex items-center gap-3 text-slate-400">
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:text-white hover:bg-slate-800 transition-all"><Github className="h-4 w-4" /></a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:text-white hover:bg-slate-800 transition-all"><Twitter className="h-4 w-4" /></a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:text-white hover:bg-slate-800 transition-all"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2026 Career PathFinder AI SaaS Inc. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 font-mono text-[11px]">Built with React, TypeScript, Express & OpenAI</p>
        </div>
      </div>
    </footer>
  );
};
