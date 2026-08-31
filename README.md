# Career PathFinder AI — Production-Quality AI Career Guidance & Roadmap SaaS

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![React](https://img.shields.io/badge/React-18.3-cyan)
![Node](https://img.shields.io/badge/Node.js-24.11-green)
![Express](https://img.shields.io/badge/Express-4.19-lightgrey)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o--mini-purple)

**Career PathFinder AI** is an intelligent, full-stack AI career guidance and learning roadmap platform that recommends personalized career paths, analyzes technical skill gaps, structures 5-phase action roadmaps, and provides continuous AI Copilot guidance.

---

## 🌟 Why Career PathFinder AI? (Product Differentiator)

Most career platforms only perform basic static matching (*"Enter skills -> AI gives job title"*). 

**Career PathFinder AI** closes the execution loop:
$$\text{Profile} \longrightarrow \text{AI Analysis} \longrightarrow \text{Career Match} \longrightarrow \text{Skill Gap Matrix} \longrightarrow \text{Learning Roadmap} \longrightarrow \text{Projects} \longrightarrow \text{Progress} \longrightarrow \text{Re-analysis}$$

Users can continuously log finished tasks, track job readiness percentages, add recommended portfolio projects to their active roadmap, and trigger **live AI re-synthesis** anytime their skills evolve.

---

## 🔑 Demo Credentials (For Judges & Evaluators)

The application comes pre-loaded with a complete realistic judge evaluation account for **Alex Sharma** (Aspiring Full Stack AI Engineer, 91% Match, 68% Job Ready):

- **Email**: `demo@careerpath.ai`
- **Password**: `Demo@123`

> ⚡ **Zero-Friction Testing**: Click the **"1-Click Demo Login"** button on the Login page to instantly access the pre-seeded dashboard!

---

## 🚀 Key Features

1. **AI Career Compatibility Scoring**: Generates match percentages (e.g. 91% Full Stack AI Engineer), salary ranges, market demand metrics, and structured AI reasoning explaining why the role fits.
2. **Interactive Skill Gap Matrix**: Automatically categorizes skills into 🟢 Strong, 🟡 Needs Improvement, and 🔴 Critical Skill Gaps with priority levels (High/Medium/Low).
3. **5-Phase Personalized Learning Roadmap**: Detailed phase-by-phase timeline (Foundation, AI Fundamentals, AI Engineering, Portfolio Projects, Interview Prep) with toggleable item completion.
4. **Career Copilot AI Chat**: Context-aware AI assistant equipped with full knowledge of the candidate's profile, target role, and active learning roadmap.
5. **Recommended Portfolio Projects**: High-impact project cards with difficulty, time estimates, skills learned, resume value rating, and one-click "Add to Roadmap" capability.
6. **Curated Resources Hub**: Hand-picked documentation, courses, books, and practice platforms (NeetCode, DeepLearning.AI, OpenAI Docs, Pinecone Academy).
7. **Progress & Velocity Analytics**: Interactive Recharts area & radar graphs tracking overall roadmap completion, job readiness growth, and weekly learning hours.
8. **Multi-Step Onboarding Wizard**: 5-step interactive profile builder + animated AI analysis loading screen.
9. **Robust Offline / Demo Mode**: Full functionality works smoothly out of the box even without an OpenAI API key or local MongoDB instance!

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript & Vite
- **Styling**: Tailwind CSS with custom glassmorphism, glowing borders, and dark slate SaaS aesthetics
- **Icons**: Lucide React
- **Data Visualization**: Recharts (Radar charts, Bar charts, Area velocity graphs)
- **Routing**: React Router v6

### Backend
- **Server**: Node.js & Express.js with TypeScript
- **Authentication**: JWT (JSON Web Tokens) & bcryptjs password hashing
- **Database**: MongoDB with Mongoose ODM (with hybrid in-memory store fallback)
- **AI Service Abstraction**: OpenAI API (`gpt-4o-mini`) with structured JSON schemas and internal fallback AI synthesis engine

---

## 📂 Project Architecture

```text
PathFinder Prototype/
├── client/                     # React + Vite + TypeScript Frontend
│   ├── src/
│   │   ├── components/         # Navbar, Sidebar, CircularProgress, SkillBadge, Footer, LoadingSpinner
│   │   ├── context/            # AuthContext (user, token, recommendation state)
│   │   ├── layouts/            # MainLayout, DashboardLayout
│   │   ├── pages/              # LandingPage, LoginPage, RegisterPage, OnboardingPage, DashboardPage, RecommendationsPage, CareerDetailPage, RoadmapPage, SkillAnalysisPage, ProjectsPage, ResourcesPage, ProgressPage, ChatPage, ProfilePage
│   │   ├── services/           # api.ts (AuthService, UserService, CareerService, ProjectService, ProgressService, ChatService)
│   │   ├── types/              # TypeScript interfaces (User, CareerRecommendation, SkillGap, RoadmapPhase, etc.)
│   │   └── App.tsx             # React Router routing setup
│   └── package.json
├── server/                     # Express + TypeScript Backend
│   ├── src/
│   │   ├── config/             # db.ts (Mongoose connection & fallback)
│   │   ├── controllers/        # authController, userController, careerController, projectController, progressController, chatController
│   │   ├── middleware/         # auth.ts (JWT verification)
│   │   ├── models/             # User.ts, CareerRecommendation.ts, ChatMessage.ts
│   │   ├── routes/             # authRoutes, userRoutes, careerRoutes, projectRoutes, progressRoutes, chatRoutes
│   │   ├── services/           # aiService.ts (OpenAI API integration + prompt templates)
│   │   ├── utils/              # fallbackAI.ts, jwt.ts, password.ts, seedData.ts, store.ts
│   │   └── server.ts           # Express server entry point
│   └── package.json
└── README.md
```

---

## ⚙️ Local Installation & Setup Guide

### Prerequisites
- Node.js v18+
- npm v9+

### 1. Clone & Setup Backend
```bash
cd server
npm install
```

Create `.env` file inside `/server`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/careerpathfinder
JWT_SECRET=career_pathfinder_jwt_secret_key_2026_super_secure
OPENAI_API_KEY=
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start backend development server:
```bash
npm run dev
```
*(Server will start on `http://localhost:5000` and auto-seed `demo@careerpath.ai`)*

### 2. Setup Frontend
In a new terminal window:
```bash
cd client
npm install
npm run dev
```
*(Client will open on `http://localhost:5173`)*

---

## 🔒 Security Features

- Password hashing with bcryptjs (10 rounds)
- Stateless JWT authentication headers (`Authorization: Bearer <token>`)
- Protected backend API route middlewares
- Strict separation of server-side AI API keys (never exposed to client browser)
