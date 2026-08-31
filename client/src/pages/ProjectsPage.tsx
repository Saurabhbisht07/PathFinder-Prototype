import React from 'react';
import { FolderGit2, Plus, Check, Clock, Award, Sparkles, Layers } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ProjectService } from '../services/api';

export const ProjectsPage: React.FC = () => {
  const { recommendation, refreshRecommendation } = useAuth();

  const projects = recommendation?.projects || [
    {
      id: 'proj_1',
      title: 'AI Resume Analyzer & Job Matcher',
      description: 'An AI-powered web tool that parses resume files, analyzes technical gaps against target job descriptions using LLM JSON outputs, and recommends resume edits.',
      difficulty: 'Intermediate',
      estimatedTime: '15-20 hours',
      skillsLearned: ['LLM API Integration', 'PDF Text Parsing', 'Prompt Engineering', 'React & Node.js'],
      technologies: ['React', 'Node.js', 'OpenAI API', 'MongoDB', 'Tailwind CSS'],
      whyItMatters: 'Demonstrates real-world ability to process unstructured document data with structured AI outputs.',
      resumeValue: '★ ★ ★ ★ ★ (Extremely High - Recruiters love practical AI tooling)',
      addedToRoadmap: true,
    },
    {
      id: 'proj_2',
      title: 'RAG Knowledgebase Chatbot for Tech Docs',
      description: 'A custom chatbot that indexes complex technical documentation into a vector database to answer specialized developer questions with source citations.',
      difficulty: 'Advanced',
      estimatedTime: '25-30 hours',
      skillsLearned: ['Vector Search', 'Text Chunking', 'Pinecone / ChromaDB', 'RAG Pipelines'],
      technologies: ['Python', 'FastAPI', 'Pinecone', 'LangChain', 'React'],
      whyItMatters: 'Proves mastery of current enterprise AI standards (RAG) over static prompts.',
      resumeValue: '★ ★ ★ ★ ★ (Core requirement for modern AI Engineer roles)',
      addedToRoadmap: true,
    },
    {
      id: 'proj_3',
      title: 'Real-Time Full Stack Career PathFinder SaaS',
      description: 'A complete multi-tenant SaaS application providing personalized skill roadmaps, progress analytics, and AI Copilot guidance.',
      difficulty: 'Advanced',
      estimatedTime: '30+ hours',
      skillsLearned: ['JWT Security', 'Recharts Visual Analytics', 'State Management', 'Full Stack Architecture'],
      technologies: ['React', 'TypeScript', 'Express.js', 'MongoDB', 'Tailwind CSS'],
      whyItMatters: 'Shows end-to-end product design, clean code structure, and startup readiness.',
      resumeValue: '★ ★ ★ ★ ★ (Demonstrates complete full-stack product building capabilities)',
      addedToRoadmap: false,
    },
  ];

  const handleToggleProject = async (projectId: string) => {
    try {
      await ProjectService.toggleProjectRoadmap(projectId);
      await refreshRecommendation();
    } catch (e) {
      console.error('Toggle project roadmap error:', e);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          Recommended Portfolio Projects <FolderGit2 className="h-5 w-5 text-indigo-400" />
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          High-impact portfolio projects generated specifically to prove your skills to recruiters for <span className="text-brand-300 font-semibold">{recommendation?.primaryCareer?.title || 'Full Stack AI Engineer'}</span> positions.
        </p>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <div key={proj.id} className="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                  {proj.difficulty}
                </span>
                <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {proj.estimatedTime}
                </span>
              </div>

              <h2 className="text-lg font-bold text-white">{proj.title}</h2>
              <p className="text-xs text-slate-400 leading-relaxed">{proj.description}</p>

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <h4 className="text-[11px] font-bold text-slate-300">Technologies Used:</h4>
                <div className="flex flex-wrap gap-1">
                  {proj.technologies.map((tech, tIdx) => (
                    <span key={tIdx} className="px-2 py-0.5 text-[10px] rounded bg-slate-900 text-brand-300 border border-slate-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1 pt-2">
                <h4 className="text-[11px] font-bold text-slate-300">Why This Project Matters:</h4>
                <p className="text-xs text-slate-400 italic">{proj.whyItMatters}</p>
              </div>

              <div className="pt-2 text-[11px] font-mono text-purple-300 bg-purple-500/10 p-2 rounded border border-purple-500/20">
                Resume Value: {proj.resumeValue}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80">
              <button
                type="button"
                onClick={() => handleToggleProject(proj.id)}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  proj.addedToRoadmap
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-brand-600 hover:bg-brand-500 text-white shadow-glow'
                }`}
              >
                {proj.addedToRoadmap ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" /> Added to Learning Roadmap
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" /> Add to Roadmap
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
