import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Compass,
  Target,
  BarChart3,
  MapPin,
  MessageSquareCode,
  FolderGit2,
  CheckCircle2,
  Zap,
  TrendingUp,
  Star,
  ShieldCheck,
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-brand-600/20 via-slate-950 to-slate-950 pointer-events-none"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold text-brand-300 backdrop-blur-md mb-8 shadow-glow">
            <Sparkles className="h-3.5 w-3.5 text-brand-400 animate-pulse" />
            <span>Next-Gen AI Career Guidance & Learning Engine</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.15]">
            Find the career path that's <span className="gradient-text">right for you.</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
            Career PathFinder AI analyzes your skills, interests, and goals to build a personalized roadmap from where you are today to where you want to be.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 via-indigo-600 to-purple-600 px-8 py-4 text-base font-bold text-white shadow-glow-lg hover:scale-[1.02] transition-all"
            >
              <Sparkles className="h-5 w-5" />
              Build My Career Path
              <ArrowRight className="h-5 w-5 ml-1" />
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-8 py-4 text-base font-semibold text-slate-200 hover:bg-slate-800 hover:text-white transition-all"
            >
              <Compass className="h-5 w-5 text-indigo-400" />
              Explore Demo Careers
            </Link>
          </div>

          {/* Quick Stats Banner */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-slate-800/80">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">91%</div>
              <div className="text-xs text-slate-400 mt-1">Avg Match Accuracy</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-brand-300">5-Phase</div>
              <div className="text-xs text-slate-400 mt-1">Structured Roadmaps</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-purple-300">100%</div>
              <div className="text-xs text-slate-400 mt-1">Skill Gap Coverage</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">24/7</div>
              <div className="text-xs text-slate-400 mt-1">AI Career Copilot</div>
            </div>
          </div>
        </div>

        {/* Live UI Mockup Card Preview */}
        <div className="mt-12 mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 sm:p-6 shadow-2xl glass-panel relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-rose-500/80"></div>
                <div className="h-3 w-3 rounded-full bg-amber-500/80"></div>
                <div className="h-3 w-3 rounded-full bg-emerald-500/80"></div>
                <span className="ml-2 text-xs font-mono text-slate-400">careerpath.ai/dashboard</span>
              </div>
              <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                Live AI Recommendation Engine
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {/* Card 1 */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-400">Best Match</span>
                  <span className="text-xs font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">91% Match</span>
                </div>
                <h3 className="text-lg font-bold text-white">Full Stack AI Engineer</h3>
                <p className="text-xs text-slate-400">Combines React/Node web skills with LLMs, Python microservices, and RAG pipelines.</p>
                <div className="pt-2 text-xs font-mono text-slate-300 border-t border-slate-800 flex justify-between">
                  <span>Salary: $115k - $160k</span>
                  <span className="text-indigo-400">High Demand</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-400">Readiness Score</span>
                  <span className="text-xs font-extrabold text-brand-300">68% Job Ready</span>
                </div>
                <h3 className="text-lg font-bold text-white">Skill Gap Matrix</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">JavaScript / React</span>
                    <span className="text-emerald-400 font-bold">Strong</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Python + ML</span>
                    <span className="text-rose-400 font-bold">Gap (High)</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300">Vector DBs (RAG)</span>
                    <span className="text-amber-400 font-bold">Gap (Med)</span>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Personalized Roadmap</span>
                  <span className="text-xs font-medium text-slate-400">Month 1 of 6</span>
                </div>
                <h3 className="text-lg font-bold text-white">Active Timeline</h3>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2 text-emerald-400"><CheckCircle2 className="h-3.5 w-3.5" /> Python Fundamentals</li>
                  <li className="flex items-center gap-2 text-brand-300"><Zap className="h-3.5 w-3.5 animate-pulse" /> OpenAI & LLM APIs</li>
                  <li className="flex items-center gap-2 text-slate-400"><span className="h-1.5 w-1.5 rounded-full bg-slate-600 ml-1"></span> Vector Databases (RAG)</li>
                  <li className="flex items-center gap-2 text-slate-400"><span className="h-1.5 w-1.5 rounded-full bg-slate-600 ml-1"></span> AI Resume Analyzer Project</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Loop Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-400 mb-2">Complete Continuous Loop</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">How Career PathFinder AI Works</h3>
          <p className="mt-3 text-slate-400 text-sm max-w-2xl mx-auto">
            Not just a static quiz. A living career transformation loop that adapts as you gain new skills and build portfolio projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl text-left space-y-3">
            <div className="h-10 w-10 rounded-xl bg-brand-500/20 border border-brand-500/30 text-brand-300 flex items-center justify-center font-bold">1</div>
            <h4 className="text-base font-bold text-white">Input Profile</h4>
            <p className="text-xs text-slate-400">Share your current skills, background, interests, hours available, and ideal career goals.</p>
          </div>

          <div className="glass-card p-6 rounded-2xl text-left space-y-3">
            <div className="h-10 w-10 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 flex items-center justify-center font-bold">2</div>
            <h4 className="text-base font-bold text-white">AI Path Synthesis</h4>
            <p className="text-xs text-slate-400">Our backend AI engine evaluates market data, skill gaps, and match scores to generate your ideal roles.</p>
          </div>

          <div className="glass-card p-6 rounded-2xl text-left space-y-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 flex items-center justify-center font-bold">3</div>
            <h4 className="text-base font-bold text-white">Personalized Roadmap</h4>
            <p className="text-xs text-slate-400">Follow step-by-step learning phases, complete recommended portfolio projects, and track job readiness.</p>
          </div>

          <div className="glass-card p-6 rounded-2xl text-left space-y-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 flex items-center justify-center font-bold">4</div>
            <h4 className="text-base font-bold text-white">Re-analyze & Scale</h4>
            <p className="text-xs text-slate-400">Update your skills anytime to trigger live re-analysis as your technical capabilities evolve.</p>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center">
          <h2 className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-2">Platform Capabilities</h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Everything You Need To Level Up</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-2xl space-y-4">
            <div className="h-12 w-12 rounded-xl bg-brand-600/20 border border-brand-500/40 text-brand-300 flex items-center justify-center">
              <Target className="h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Career Compatibility Scoring</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Get precision match scores (e.g. 91% Full Stack AI Engineer) backed by AI reasoning that explains why your current stack fits.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl space-y-4">
            <div className="h-12 w-12 rounded-xl bg-purple-600/20 border border-purple-500/40 text-purple-300 flex items-center justify-center">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Skill Gap Analysis Matrix</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Immediately see high, medium, and low priority missing skills required for your target role compared against your current level.
            </p>
          </div>

          <div className="glass-card p-8 rounded-2xl space-y-4">
            <div className="h-12 w-12 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center">
              <MessageSquareCode className="h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Career Copilot AI Chat</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ask questions like "Should I learn React or Angular?" or "Am I ready for internships?" with full context of your profile and roadmap.
            </p>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-r from-brand-900/80 via-indigo-900/80 to-purple-900/80 p-8 sm:p-12 text-center border border-brand-500/30 shadow-glow-lg relative overflow-hidden">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Ready to discover your ideal career path?</h2>
          <p className="mt-4 text-slate-300 text-sm max-w-xl mx-auto">
            Join thousands of developers using Career PathFinder AI to bridge skill gaps, build high-impact projects, and land dream roles.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              to="/register"
              className="flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-extrabold text-slate-950 shadow-xl hover:bg-slate-100 hover:scale-105 transition-all"
            >
              Build My Career Path
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
