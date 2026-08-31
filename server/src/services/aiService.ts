import OpenAI from 'openai';
import { generateFallbackCareerAnalysis, UserProfileInput } from '../utils/fallbackAI';

const apiKey = process.env.OPENAI_API_KEY;
const openai = apiKey ? new OpenAI({ apiKey }) : null;

export class AIService {
  /**
   * Generates structured career recommendations, skill gap analysis, and roadmap
   */
  public static async analyzeCareerProfile(profile: UserProfileInput) {
    if (!openai) {
      console.log('ℹ️ OpenAI API key missing. Using intelligent internal AI generator.');
      return generateFallbackCareerAnalysis(profile);
    }

    const systemPrompt = `You are an expert career counselor, technical recruiter, learning architect, and labor-market analyst.
Given a candidate's profile, generate a comprehensive career path analysis in strictly valid JSON matching this structure:

{
  "primaryCareer": {
    "id": "string",
    "title": "string",
    "matchScore": number (0-100),
    "confidence": number (0-1),
    "salaryPotential": "string",
    "marketDemand": "string",
    "difficulty": "string",
    "description": "string",
    "responsibilities": ["string"],
    "requiredSkills": ["string"],
    "niceToHaveSkills": ["string"],
    "whyMatches": ["string"]
  },
  "alternativeCareers": [
    {
      "id": "string",
      "title": "string",
      "matchScore": number,
      "confidence": number,
      "salaryPotential": "string",
      "marketDemand": "string",
      "difficulty": "string",
      "description": "string",
      "responsibilities": ["string"],
      "requiredSkills": ["string"],
      "niceToHaveSkills": ["string"],
      "whyMatches": ["string"]
    }
  ],
  "careerScore": number,
  "jobReadiness": number (0-100),
  "skillAnalysis": {
    "categoryScores": { "Category": number },
    "strongSkills": ["string"],
    "needsImprovement": ["string"],
    "criticalGaps": ["string"]
  },
  "skillGaps": [
    {
      "skill": "string",
      "priority": "High" | "Medium" | "Low",
      "currentLevel": "string",
      "requiredLevel": "string",
      "gapLevel": "string",
      "category": "string"
    }
  ],
  "learningRoadmap": [
    {
      "phase": number,
      "title": "string",
      "duration": "string",
      "items": [
        {
          "id": "string",
          "title": "string",
          "description": "string",
          "estimatedTime": "string",
          "difficulty": "string",
          "completed": boolean,
          "resources": [
            { "name": "string", "url": "string", "type": "string" }
          ]
        }
      ]
    }
  ],
  "projects": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "difficulty": "string",
      "estimatedTime": "string",
      "skillsLearned": ["string"],
      "technologies": ["string"],
      "whyItMatters": "string",
      "resumeValue": "string",
      "addedToRoadmap": boolean
    }
  ],
  "resources": [
    {
      "id": "string",
      "name": "string",
      "type": "string",
      "skill": "string",
      "difficulty": "string",
      "estimatedTime": "string",
      "url": "string",
      "rating": number
    }
  ],
  "weeklyPlan": [
    {
      "id": "string",
      "title": "string",
      "completed": boolean,
      "category": "string"
    }
  ]
}

Ensure high precision, hyper-personalized insight, realistic skill gaps, and practical roadmap steps. Avoid generic placeholders. Return strictly JSON.`;

    const userPrompt = `Candidate Profile:
Education: ${profile.education || 'Not specified'}
Experience Level: ${profile.experience || 'Beginner'}
Current Role: ${profile.currentRole || 'Student / Job Seeker'}
Current Skills: ${profile.skills.join(', ')}
Interests: ${profile.interests.join(', ')}
Career Goals: ${profile.careerGoals.join(', ')}
Weekly Commitment: ${profile.preferences?.hoursPerWeek || 10} hours/week
Preferred Learning Style: ${profile.preferences?.preferredLearningStyle || 'Hands-on Projects'}
Target Timeline: ${profile.preferences?.targetTimeline || '6 months'}
Target Location/Work style: ${profile.preferences?.workPreference || 'Remote'}`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error('Empty response from OpenAI');
      }

      const parsed = JSON.parse(content);
      parsed.recommendedCareers = [parsed.primaryCareer, ...(parsed.alternativeCareers || [])];
      return parsed;
    } catch (error) {
      console.warn('⚠️ OpenAI API call failed. Falling back to internal AI synthesis generator:', (error as Error).message);
      return generateFallbackCareerAnalysis(profile);
    }
  }

  /**
   * Generates AI Career Copilot chat response
   */
  public static async answerCareerQuery(userQuery: string, profile?: any, recommendation?: any): Promise<string> {
    if (!openai) {
      return this.generateFallbackChatResponse(userQuery, profile, recommendation);
    }

    const systemPrompt = `You are "Career Copilot", an expert AI career strategist and mentor.
Context about the user:
- Current Skills: ${profile?.skills?.join(', ') || 'JavaScript, React, Node.js'}
- Career Goal: ${profile?.careerGoals?.join(', ') || 'Software Engineer / AI Specialist'}
- Primary Recommended Path: ${recommendation?.primaryCareer?.title || 'Full Stack AI Engineer'}
- Current Job Readiness: ${recommendation?.jobReadiness || 68}%

Provide concise, encouraging, highly actionable advice tailored specifically to the user's profile and target roadmap. Focus on practical next steps, technology comparisons, interview preparation, or portfolio advice. Keep response under 300 words.`;

    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userQuery },
        ],
        temperature: 0.7,
      });

      return response.choices[0]?.message?.content || 'I recommend focusing on your current learning roadmap milestones.';
    } catch (error) {
      return this.generateFallbackChatResponse(userQuery, profile, recommendation);
    }
  }

  private static generateFallbackChatResponse(userQuery: string, profile?: any, recommendation?: any): string {
    const q = userQuery.toLowerCase();
    const skills = profile?.skills?.join(', ') || 'JavaScript, React, Node.js';
    const target = recommendation?.primaryCareer?.title || 'Full Stack AI Engineer';

    if (q.includes('react') && q.includes('angular')) {
      return `Great question! Given your target role as a **${target}** and existing skills in **${skills}**, **React is definitely the better choice**. 

Here is why:
1. **AI Ecosystem Synergy**: Most modern AI tools, LLM UI frameworks, and open-source starter kits (like Next.js, Vercel AI SDK) are heavily built around React.
2. **Market Demand**: React commands over 65% of full-stack job listings compared to Angular.
3. **Versatility**: You can easily transfer React knowledge to React Native or Next.js server components.

I suggest continuing your React focus while adding Python and OpenAI API integration to elevate your profile!`;
    }

    if (q.includes('node') || q.includes('after node')) {
      return `After mastering Node.js, your next best strategic move for **${target}** is:

1. **Python Fundamentals & FastAPI**: Python is the lingua franca of AI, ML, and vector processing. Combining Node.js backend logic with Python AI microservices makes you unstoppable.
2. **OpenAI API & RAG Architecture**: Learn how to connect Node/Express or FastAPI with Pinecone / ChromaDB vector storage.
3. **System Design & Redis Caching**: Understand how to cache AI response streams and manage API rate limits efficiently.`;
    }

    if (q.includes('internship') || q.includes('ready')) {
      return `Based on your profile, your job readiness is currently at **${recommendation?.jobReadiness || 68}%**! 

To become 100% internship-ready within 4-6 weeks:
- **Build 2 Standout Projects**: Complete your "AI Resume Analyzer" and "RAG Knowledgebase Chatbot" to prove real-world execution.
- **GitHub & Portfolio**: Host both projects live on Vercel/Render with well-structured Readme files and architecture diagrams.
- **DSA Foundations**: Practice top 50 LeetCode patterns (Arrays, HashMaps, Two Pointers).

You are already in a great position—focus on completing Phase 3 & Phase 4 of your learning roadmap!`;
    }

    if (q.includes('project') || q.includes('build')) {
      return `To maximize your resume impact for **${target}**, I strongly recommend building:

1. **AI Resume Analyzer & Job Matcher** (Intermediate) - Parses uploaded PDF resumes, evaluates skill gaps against job descriptions using OpenAI API, and gives custom advice.
2. **RAG Tech Documentation Chatbot** (Advanced) - Indexes custom documentation using Pinecone/ChromaDB to answer technical queries with source links.
3. **Real-time Career PathFinder SaaS** (Advanced) - The exact application you are using right now!

Check out the **Projects** tab in your sidebar to view detailed skill breakdowns and add them to your active roadmap!`;
    }

    return `As your Career Copilot, I analyzed your goal to become a **${target}**. 

With your background in **${skills}**, your best strategy right now is:
1. Complete your Phase 2 & 3 roadmap items (Python + OpenAI API + Vector Databases).
2. Build 1-2 portfolio projects that demonstrate structured JSON parsing and API streaming.
3. Track your weekly learning progress in the Dashboard.

What specific technical skill or interview topic would you like to explore next?`;
  }
}
