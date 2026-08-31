export interface UserProfileInput {
  name?: string;
  education?: string;
  experience?: string;
  currentRole?: string;
  skills: string[];
  interests: string[];
  careerGoals: string[];
  preferences?: {
    hoursPerWeek?: number;
    preferredLearningStyle?: string;
    targetSalary?: string;
    targetLocation?: string;
    workPreference?: string;
    targetTimeline?: string;
  };
}

export const generateFallbackCareerAnalysis = (profile: UserProfileInput) => {
  const userSkills = profile.skills.map((s) => s.toLowerCase());
  const userInterests = profile.interests.map((i) => i.toLowerCase());
  const goals = profile.careerGoals.map((g) => g.toLowerCase());
  const hours = profile.preferences?.hoursPerWeek || 10;

  // Determine top career match based on skills and interests
  const hasAI = userInterests.some((i) => i.includes('ai') || i.includes('ml') || i.includes('machine'));
  const hasWeb = userSkills.some((s) => ['javascript', 'typescript', 'react', 'node.js', 'html', 'css', 'vue'].includes(s));
  const hasPython = userSkills.includes('python');
  const hasData = userInterests.some((i) => i.includes('data'));
  const hasCloud = userInterests.some((i) => i.includes('cloud') || i.includes('devops'));

  let primaryCareerTitle = 'Full Stack AI Engineer';
  let primaryMatchScore = 91;
  let jobReadinessScore = 68;

  if (hasAI && hasWeb) {
    primaryCareerTitle = 'Full Stack AI Engineer';
    primaryMatchScore = 91;
    jobReadinessScore = 68;
  } else if (hasPython && hasAI) {
    primaryCareerTitle = 'AI / Machine Learning Engineer';
    primaryMatchScore = 89;
    jobReadinessScore = 72;
  } else if (hasData) {
    primaryCareerTitle = 'Data Engineer & AI Pipeline Architect';
    primaryMatchScore = 88;
    jobReadinessScore = 65;
  } else if (hasCloud) {
    primaryCareerTitle = 'Cloud AI DevOps Infrastructure Specialist';
    primaryMatchScore = 86;
    jobReadinessScore = 64;
  } else {
    primaryCareerTitle = 'Full Stack Web & AI Application Developer';
    primaryMatchScore = 87;
    jobReadinessScore = 70;
  }

  // Primary Career object
  const primaryCareer = {
    id: 'career_primary_1',
    title: primaryCareerTitle,
    matchScore: primaryMatchScore,
    confidence: 0.89,
    salaryPotential: '$115,000 - $160,000 / yr',
    marketDemand: 'Very High (+34% YoY growth)',
    difficulty: 'Intermediate to Advanced',
    description: `Combines modern frontend/backend software development with cutting-edge AI integrations, LLM APIs, vector databases, and RAG pipelines to build intelligent end-to-end user applications.`,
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
      `Strong existing foundation in ${profile.skills.slice(0, 3).join(', ')}`,
      `Explicit interest in ${profile.interests.slice(0, 2).join(' & ')}`,
      `Aligned with career goal: "${profile.careerGoals[0] || 'Get a software developer job'}"`,
      `Target weekly commitment of ${hours} hours allows completing the transformation within 5-6 months`,
    ],
  };

  // Alternative Careers
  const alternativeCareers = [
    {
      id: 'career_alt_1',
      title: 'Full Stack Software Developer',
      matchScore: 87,
      confidence: 0.85,
      salaryPotential: '$95,000 - $140,000 / yr',
      marketDemand: 'High',
      difficulty: 'Intermediate',
      description: 'Focuses on building robust, scalable client-server applications, REST APIs, and modern dynamic user interfaces.',
      responsibilities: ['Develop reactive frontend UIs', 'Create secure backend web services', 'Manage database schema and queries'],
      requiredSkills: ['JavaScript', 'React', 'Node.js', 'SQL / MongoDB', 'Git'],
      niceToHaveSkills: ['Docker', 'AWS', 'TypeScript'],
      whyMatches: ['Direct match for your core web development skills.'],
    },
    {
      id: 'career_alt_2',
      title: 'AI Product Application Engineer',
      matchScore: 82,
      confidence: 0.81,
      salaryPotential: '$110,000 - $150,000 / yr',
      marketDemand: 'Very High',
      difficulty: 'Intermediate',
      description: 'Specializes in bridging user experience with modern AI model APIs, dynamic prompts, and smart automation workflows.',
      responsibilities: ['Build user interfaces powered by generative AI', 'Fine-tune prompt chains and agent workflows', 'Monitor AI latency and token costs'],
      requiredSkills: ['React', 'TypeScript', 'OpenAI APIs', 'Prompt Engineering', 'Python'],
      niceToHaveSkills: ['UI/UX Design', 'PostgreSQL', 'LangChain'],
      whyMatches: ['Great fit for your frontend skills combined with AI passion.'],
    },
    {
      id: 'career_alt_3',
      title: 'Backend & Data Systems Engineer',
      matchScore: 79,
      confidence: 0.78,
      salaryPotential: '$105,000 - $145,000 / yr',
      marketDemand: 'High',
      difficulty: 'Advanced',
      description: 'Focuses on server architecture, database optimizations, streaming pipelines, and backend microservices.',
      responsibilities: ['Design backend microservices', 'Optimize database index structures', 'Ensure system security and uptime'],
      requiredSkills: ['Node.js', 'Python', 'MongoDB / PostgreSQL', 'REST APIs', 'System Design'],
      niceToHaveSkills: ['Redis', 'Kafka', 'Docker'],
      whyMatches: ['Leverages your existing server-side and database background.'],
    },
  ];

  // Skill gaps analysis
  const skillGaps = [
    {
      skill: 'Python',
      priority: 'High' as const,
      currentLevel: userSkills.includes('python') ? 'Intermediate' : 'Beginner',
      requiredLevel: 'Intermediate',
      gapLevel: userSkills.includes('python') ? 'Low' : 'High',
      category: 'Programming & Scripting',
    },
    {
      skill: 'Machine Learning Fundamentals',
      priority: 'High' as const,
      currentLevel: 'Beginner',
      requiredLevel: 'Intermediate',
      gapLevel: 'High',
      category: 'Artificial Intelligence',
    },
    {
      skill: 'LLM APIs & Prompt Engineering',
      priority: 'High' as const,
      currentLevel: 'Beginner',
      requiredLevel: 'Advanced',
      gapLevel: 'High',
      category: 'AI Engineering',
    },
    {
      skill: 'Vector Databases (Pinecone / ChromaDB)',
      priority: 'Medium' as const,
      currentLevel: 'None',
      requiredLevel: 'Intermediate',
      gapLevel: 'Medium',
      category: 'Data Storage',
    },
    {
      skill: 'RAG (Retrieval-Augmented Generation)',
      priority: 'Medium' as const,
      currentLevel: 'None',
      requiredLevel: 'Intermediate',
      gapLevel: 'Medium',
      category: 'AI Architecture',
    },
    {
      skill: 'System Design & Architecture',
      priority: 'Medium' as const,
      currentLevel: 'Beginner',
      requiredLevel: 'Intermediate',
      gapLevel: 'Medium',
      category: 'Software Engineering',
    },
  ];

  // 5-Phase Personalized Learning Roadmap
  const learningRoadmap = [
    {
      phase: 1,
      title: 'Phase 1 — Foundation & Python Mastery',
      duration: 'Month 1 (Weeks 1-4)',
      items: [
        {
          id: 'item_1_1',
          title: 'Python for Developers & Data Structures',
          description: 'Master Python syntax, object-oriented programming, data structures, list comprehensions, and async execution.',
          estimatedTime: '12 hours',
          difficulty: 'Beginner',
          completed: true,
          resources: [
            { name: 'Python Official Tutorial', url: 'https://docs.python.org/3/tutorial/', type: 'Documentation' },
            { name: 'Core Python Deep Dive', url: 'https://youtube.com', type: 'YouTube' },
          ],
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
        {
          id: 'item_1_3',
          title: 'REST APIs & Fast HTTP Networking',
          description: 'Build asynchronous APIs using Python FastAPI and connect with Node/Express services.',
          estimatedTime: '8 hours',
          difficulty: 'Intermediate',
          completed: false,
          resources: [{ name: 'FastAPI Official Documentation', url: 'https://fastapi.tiangolo.com', type: 'Documentation' }],
        },
      ],
    },
    {
      phase: 2,
      title: 'Phase 2 — AI & LLM Fundamentals',
      duration: 'Month 2 (Weeks 5-8)',
      items: [
        {
          id: 'item_2_1',
          title: 'OpenAI API & Anthropic Claude SDK Integration',
          description: 'Learn authentication, chat completions, streaming responses, function calling, and structured JSON outputs.',
          estimatedTime: '14 hours',
          difficulty: 'Intermediate',
          completed: false,
          resources: [
            { name: 'OpenAI Developer Docs', url: 'https://platform.openai.com/docs', type: 'Documentation' },
            { name: 'Prompt Engineering Guide', url: 'https://www.promptingguide.ai', type: 'Course' },
          ],
        },
        {
          id: 'item_2_2',
          title: 'Advanced Prompt Engineering & System Prompts',
          description: 'Master Few-shot prompting, Chain-of-thought, persona injection, and hallucination reduction tactics.',
          estimatedTime: '10 hours',
          difficulty: 'Intermediate',
          completed: false,
          resources: [{ name: 'LearnPrompting.org', url: 'https://learnprompting.org', type: 'Practice' }],
        },
      ],
    },
    {
      phase: 3,
      title: 'Phase 3 — AI Engineering (RAG & Vector DBs)',
      duration: 'Month 3 (Weeks 9-12)',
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
      duration: 'Month 4 (Weeks 13-16)',
      items: [
        {
          id: 'item_4_1',
          title: 'Build AI Resume Analyzer & Parser',
          description: 'Extract text from PDFs, grade resume quality against job descriptions using LLM JSON output, and display interactive visual feedback.',
          estimatedTime: '18 hours',
          difficulty: 'Intermediate',
          completed: false,
          resources: [{ name: 'AI Resume Analyzer Guide', url: 'https://github.com', type: 'Project' }],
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
      duration: 'Month 5-6 (Weeks 17-24)',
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

  // Recommended Projects
  const projects = [
    {
      id: 'proj_1',
      title: 'AI Resume Analyzer & Job Matcher',
      description: 'An AI-powered web tool that parses resume files, analyzes technical gaps against target job roles, and recommends resume updates.',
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

  // Recommended Resources
  const resources = [
    {
      id: 'res_1',
      name: 'OpenAI Prompt Engineering for Developers',
      type: 'Course',
      skill: 'Prompt Engineering',
      difficulty: 'Beginner to Intermediate',
      estimatedTime: '2 hours',
      url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/',
      rating: 4.9,
    },
    {
      id: 'res_2',
      name: 'Pinecone Vector Database Masterclass',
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
      name: 'NeetCode Algorithms & System Design',
      type: 'Practice Platforms',
      skill: 'DSA & System Design',
      difficulty: 'Advanced',
      estimatedTime: '30 hours',
      url: 'https://neetcode.io',
      rating: 5.0,
    },
  ];

  // Weekly Goal Checklist
  const weeklyPlan = [
    { id: 'w_1', title: 'Complete Python asynchronous & generator function fundamentals', completed: true, category: 'Skills' },
    { id: 'w_2', title: 'Build and test a simple REST API with FastAPI and Pydantic', completed: true, category: 'Practice' },
    { id: 'w_3', title: 'Connect OpenAI API to generate structured JSON career responses', completed: false, category: 'AI Integration' },
    { id: 'w_4', title: 'Solve 5 LeetCode HashMap & Two-Pointer practice questions', completed: false, category: 'DSA' },
    { id: 'w_5', title: 'Update LinkedIn summary & GitHub repository documentation', completed: false, category: 'Career Prep' },
  ];

  const skillAnalysis = {
    categoryScores: {
      'Frontend Development': 85,
      'Backend & APIs': 75,
      'Database & Storage': 68,
      'AI & Machine Learning': 42,
      'System Design': 50,
      'DevOps & Cloud': 45,
    },
    strongSkills: profile.skills.slice(0, 4),
    needsImprovement: ['Python', 'System Design', 'FastAPI'],
    criticalGaps: ['Machine Learning', 'RAG Pipelines', 'Vector Databases'],
  };

  return {
    recommendedCareers: [primaryCareer, ...alternativeCareers],
    primaryCareer,
    alternativeCareers,
    careerScore: primaryMatchScore,
    jobReadiness: jobReadinessScore,
    skillAnalysis,
    skillGaps,
    learningRoadmap,
    projects,
    resources,
    weeklyPlan,
  };
};
