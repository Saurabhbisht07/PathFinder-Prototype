import React, { useState } from 'react';
import {
  Map,
  CheckCircle2,
  Clock,
  BookOpen,
  Sparkles,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  FolderGit2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CareerService } from '../services/api';

export const RoadmapPage: React.FC = () => {
  const { recommendation, refreshRecommendation } = useAuth();

  const [expandedPhases, setExpandedPhases] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
  });

  const roadmapPhases = recommendation?.learningRoadmap || [
    {
      phase: 1,
      title: 'Phase 1 — Foundation & Python Mastery',
      duration: '4 weeks',
      items: [
        {
          id: 'item_1_1',
          title: 'Python for Developers & Data Structures',
          description: 'Master Python syntax, object-oriented programming, data structures, list comprehensions, and async execution.',
          estimatedTime: '12 hours',
          difficulty: 'Beginner',
          completed: true,
          resources: [{ name: 'Python Official Tutorial', url: 'https://docs.python.org/3/tutorial/', type: 'Documentation' }],
        },
        {
          id: 'item_1_2',
          title: 'NumPy, Pandas & Data Manipulation',
          description: 'Learn vector manipulation, matrix ops, dataframe filtering, and cleaning data feeds.',
          estimatedTime: '10 hours',
          difficulty: 'Intermediate',
          completed: true,
          resources: [{ name: 'Pandas 10-Minute Guide', url: 'https://pandas.pydata.org/docs/user_guide/10min.html', type: 'Documentation' }],
        },
      ],
    },
    {
      phase: 2,
      title: 'Phase 2 — AI & LLM Fundamentals',
      duration: '5 weeks',
      items: [
        {
          id: 'item_2_1',
          title: 'OpenAI API & Anthropic Claude SDK Integration',
          description: 'Learn authentication, chat completions, streaming responses, function calling, and structured JSON outputs.',
          estimatedTime: '14 hours',
          difficulty: 'Intermediate',
          completed: false,
          resources: [{ name: 'OpenAI Developer Docs', url: 'https://platform.openai.com/docs', type: 'Documentation' }],
        },
        {
          id: 'item_2_2',
          title: 'Advanced Prompt Engineering & System Prompts',
          description: 'Master Few-shot prompting, Chain-of-thought, persona injection, and hallucination reduction tactics.',
          estimatedTime: '10 hours',
          difficulty: 'Intermediate',
          completed: false,
          resources: [{ name: 'Prompt Engineering Guide', url: 'https://www.promptingguide.ai', type: 'Course' }],
        },
      ],
    },
    {
      phase: 3,
      title: 'Phase 3 — AI Engineering (RAG & Vector DBs)',
      duration: '6 weeks',
      items: [
        {
          id: 'item_3_1',
          title: 'Embeddings & Semantic Search',
          description: 'Understand vector embeddings, cosine similarity, distance metrics, and text chunking strategies.',
          estimatedTime: '12 hours',
          difficulty: 'Advanced',
          completed: false,
          resources: [{ name: 'Pinecone Vector Academy', url: 'https://www.pinecone.io/learn/', type: 'Course' }],
        },
        {
          id: 'item_3_2',
          title: 'Retrieval-Augmented Generation (RAG) Architecture',
          description: 'Build end-to-end RAG pipelines connecting custom document indexing with hybrid search and generation.',
          estimatedTime: '16 hours',
          difficulty: 'Advanced',
          completed: false,
          resources: [{ name: 'LangChain Documentation', url: 'https://python.langchain.com', type: 'Documentation' }],
        },
      ],
    },
    {
      phase: 4,
      title: 'Phase 4 — Portfolio Projects',
      duration: '5 weeks',
      items: [
        {
          id: 'item_4_1',
          title: 'Build AI Resume Analyzer & Parser',
          description: 'Extract text from PDFs, grade resume quality against job descriptions using LLM JSON output, and display interactive visual feedback.',
          estimatedTime: '18 hours',
          difficulty: 'Intermediate',
          completed: false,
          resources: [{ name: 'AI Resume Analyzer Blueprint', url: 'https://github.com', type: 'Project' }],
        },
        {
          id: 'item_4_2',
          title: 'Build Career Recommendation & Roadmap Engine',
          description: 'Create full stack enterprise application with authentication, real-time AI roadmap updates, and dynamic radar analytics.',
          estimatedTime: '22 hours',
          difficulty: 'Advanced',
          completed: false,
          resources: [{ name: 'Full Stack AI Blueprint', url: 'https://github.com', type: 'Project' }],
        },
      ],
    },
    {
      phase: 5,
      title: 'Phase 5 — Interview Prep & Job Readiness',
      duration: '4 weeks',
      items: [
        {
          id: 'item_5_1',
          title: 'Data Structures & Algorithms Core Review',
          description: 'Solve top 75 LeetCode patterns focusing on HashMap, Two Pointers, Trees, Graphs, and Dynamic Programming.',
          estimatedTime: '20 hours',
          difficulty: 'Advanced',
          completed: false,
          resources: [{ name: 'NeetCode 150 Roadmap', url: 'https://neetcode.io', type: 'Practice' }],
        },
        {
          id: 'item_5_2',
          title: 'Full Stack System Design & AI Infrastructure',
          description: 'Learn cache strategies, message queues (Redis/Kafka), load balancing, rate limiting, and AI token cost management.',
          estimatedTime: '15 hours',
          difficulty: 'Advanced',
          completed: false,
          resources: [{ name: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'Documentation' }],
        },
      ],
    },
  ];

  const handleToggleItem = async (itemId: string) => {
    try {
      await CareerService.toggleRoadmapItem(itemId);
      await refreshRecommendation();
    } catch (e) {
      console.error('Toggle roadmap item error:', e);
    }
  };

  const togglePhaseExpand = (phaseNum: number) => {
    setExpandedPhases((prev) => ({ ...prev, [phaseNum]: !prev[phaseNum] }));
  };

  // Calculate completion percentage
  let totalCount = 0;
  let completedCount = 0;
  roadmapPhases.forEach((p) => {
    p.items?.forEach((item) => {
      totalCount++;
      if (item.completed) completedCount++;
    });
  });
  const pctCompleted = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-8 pb-10">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 rounded-2xl border border-slate-800">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            Personalized Learning Roadmap <Sparkles className="h-5 w-5 text-indigo-400" />
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Step-by-step 5-phase timeline tailored for your target role: <span className="text-brand-300 font-semibold">{recommendation?.primaryCareer?.title || 'Full Stack AI Engineer'}</span>
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-900 px-4 py-2.5 rounded-xl border border-slate-800">
          <div className="text-right">
            <span className="text-xs text-slate-400 block">Roadmap Progress</span>
            <span className="text-sm font-extrabold text-brand-300">{completedCount} of {totalCount} Completed ({pctCompleted}%)</span>
          </div>
          <div className="h-10 w-10 rounded-full border-2 border-brand-500 flex items-center justify-center font-bold text-xs text-white">
            {pctCompleted}%
          </div>
        </div>
      </div>

      {/* Visual Phase Timeline Cards */}
      <div className="space-y-6">
        {roadmapPhases.map((phase) => {
          const isExpanded = expandedPhases[phase.phase] ?? true;
          const phaseCompletedItems = phase.items?.filter((i) => i.completed).length || 0;
          const phaseTotalItems = phase.items?.length || 0;

          return (
            <div key={phase.phase} className="glass-card rounded-2xl border border-slate-800 overflow-hidden">
              <div
                onClick={() => togglePhaseExpand(phase.phase)}
                className="p-5 bg-slate-900/80 border-b border-slate-800/80 flex items-center justify-between cursor-pointer hover:bg-slate-800/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-brand-600/20 border border-brand-500/40 text-brand-300 flex items-center justify-center font-extrabold text-sm">
                    {phase.phase}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      {phase.title}
                    </h3>
                    <span className="text-xs text-slate-400 font-mono">
                      Estimated Duration: {phase.duration} • {phaseCompletedItems}/{phaseTotalItems} items completed
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="text-slate-400 hover:text-white">
                    {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="p-6 space-y-4 bg-slate-950/40">
                  {phase.items?.map((item) => (
                    <div
                      key={item.id}
                      className={`p-4 rounded-xl border transition-all ${
                        item.completed
                          ? 'bg-emerald-500/5 border-emerald-500/30'
                          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => handleToggleItem(item.id)}
                          className="h-5 w-5 rounded border-slate-700 bg-slate-900 text-brand-600 focus:ring-brand-500 mt-1 cursor-pointer"
                        />

                        <div className="flex-1 space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <h4 className={`text-sm font-bold ${item.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                              {item.title}
                            </h4>
                            <div className="flex items-center gap-2 text-[11px] font-mono">
                              <span className="text-slate-400 flex items-center gap-1">
                                <Clock className="h-3 w-3" /> {item.estimatedTime}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-slate-800 text-purple-300">
                                {item.difficulty}
                              </span>
                            </div>
                          </div>

                          <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>

                          {item.resources && item.resources.length > 0 && (
                            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                              <span className="text-slate-500 font-semibold text-[11px]">Recommended Resources:</span>
                              {item.resources.map((res, rIdx) => (
                                <a
                                  key={rIdx}
                                  href={res.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-brand-300 text-[11px] transition-colors"
                                >
                                  <BookOpen className="h-3 w-3" />
                                  {res.name}
                                  <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
