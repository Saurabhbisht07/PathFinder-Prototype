import React, { useState } from 'react';
import { BookOpen, ExternalLink, Star, Search, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ResourcesPage: React.FC = () => {
  const { recommendation } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const resources = recommendation?.resources || [
    {
      id: 'res_1',
      name: 'OpenAI Prompt Engineering for Developers',
      type: 'Course',
      skill: 'Prompt Engineering & LLMs',
      difficulty: 'Beginner to Intermediate',
      estimatedTime: '2 hours',
      url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/',
      rating: 4.9,
    },
    {
      id: 'res_2',
      name: 'Pinecone Vector Database Masterclass & RAG Guide',
      type: 'Documentation',
      skill: 'Vector Search & Embeddings',
      difficulty: 'Intermediate',
      estimatedTime: '4 hours',
      url: 'https://www.pinecone.io/learn/',
      rating: 4.8,
    },
    {
      id: 'res_3',
      name: 'FastAPI Asynchronous Backend Architecture',
      type: 'Documentation',
      skill: 'Python & REST APIs',
      difficulty: 'Intermediate',
      estimatedTime: '6 hours',
      url: 'https://fastapi.tiangolo.com',
      rating: 4.9,
    },
    {
      id: 'res_4',
      name: 'NeetCode Algorithms & System Design 150',
      type: 'Practice Platforms',
      skill: 'DSA & System Design',
      difficulty: 'Advanced',
      estimatedTime: '30 hours',
      url: 'https://neetcode.io',
      rating: 5.0,
    },
    {
      id: 'res_5',
      name: 'Full Stack Open — Deep Dive Into Modern Web Development',
      type: 'Course',
      skill: 'React, Node, GraphQL, TypeScript',
      difficulty: 'Intermediate',
      estimatedTime: '40 hours',
      url: 'https://fullstackopen.com/en/',
      rating: 4.9,
    },
    {
      id: 'res_6',
      name: 'LangChain & LlamaIndex Official Tutorials',
      type: 'Documentation',
      skill: 'AI Agents & RAG',
      difficulty: 'Advanced',
      estimatedTime: '8 hours',
      url: 'https://python.langchain.com',
      rating: 4.7,
    },
  ];

  const categories = ['All', 'Course', 'Documentation', 'Practice Platforms'];

  const filteredResources = selectedCategory === 'All'
    ? resources
    : resources.filter((r) => r.type === selectedCategory);

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800">
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          Curated Resources Hub <BookOpen className="h-5 w-5 text-brand-400" />
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Hand-picked documentation, courses, and practice platforms matching your <span className="text-brand-300 font-semibold">{recommendation?.primaryCareer?.title || 'Full Stack AI Engineer'}</span> learning phases.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
              selectedCategory === cat
                ? 'bg-brand-600 text-white border-brand-500 shadow-glow'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((res) => (
          <div key={res.id} className="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 border border-brand-500/30">
                  {res.type}
                </span>
                <span className="text-xs text-amber-400 font-bold flex items-center gap-1">
                  <Star className="h-3 w-3 fill-amber-400" /> {res.rating || 4.9}
                </span>
              </div>

              <h2 className="text-base font-bold text-white leading-snug">{res.name}</h2>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Target Skill:</span>
                  <span className="font-semibold text-slate-200">{res.skill}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Level:</span>
                  <span className="font-semibold text-purple-300">{res.difficulty}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Estimated Time:</span>
                  <span className="font-mono text-slate-300">{res.estimatedTime}</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80">
              <a
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-brand-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
              >
                Access Resource <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
