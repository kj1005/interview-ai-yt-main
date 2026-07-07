# AcePrep — AI-Powered Interview Preparation Platform

AcePrep is a full-stack MERN application that uses Google Gemini AI to generate personalised interview plans, simulate mock interviews, evaluate answers in real-time, and produce detailed post-session reports — all tailored to a specific job description and the candidate's background.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Application Flow](#application-flow)
- [Pages & Routes](#pages--routes)
- [Data Models](#data-models)

---

## Features

| Feature | Description |
|---|---|
| **AI Interview Plan** | Paste a JD + upload your resume → Gemini analyses the match, identifies skill gaps, and generates a tailored question bank |
| **Match Score** | Percentage score showing how well your profile aligns with the role |
| **Preparation Roadmap** | Day-by-day study plan with topics, subtopics, and curated YouTube / article links |
| **Mock Interview Simulation** | Answer generated questions one-by-one inside an interactive interview session |
| **Real-time Hints** | Stuck? Request an AI hint for any question without revealing the full answer |
| **Answer Evaluation** | Each answer is scored, with feedback, a suggested improvement, and the model answer |
| **Session Report** | Overall session score, per-question breakdown, and improvement areas saved to your profile |
| **PDF Resume Generator** | Generate a polished, ATS-friendly resume PDF based on your profile and the JD |
| **Recent Sessions Sidebar** | Quick-access list of all past interview sessions from the sidebar |
| **JWT Authentication** | Secure cookie-based auth with token blacklisting on logout |

---

## Tech Stack

### Backend
- **Runtime**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **AI**: Google Gemini API (`@google/generative-ai`)
- **Auth**: JWT (stored in HTTP-only cookies) + token blacklist
- **File Handling**: Multer (resume PDF/DOCX upload)
- **PDF Generation**: PDFKit

### Frontend
- **Framework**: React 19 + Vite
- **Routing**: React Router v7
- **State**: React Context API
- **Styling**: SCSS (glassmorphism dark theme)
- **HTTP Client**: Axios

---

## Project Structure

```
interview-ai-yt-main/
├── Backend/
│   ├── src/
│   │   ├── app.js                  # Express app setup, CORS, middleware
│   │   ├── config/                 # DB connection
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   └── interview.controller.js
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js  # JWT verification
│   │   │   └── file.middleware.js  # Multer config
│   │   ├── models/
│   │   │   ├── user.model.js
│   │   │   ├── interviewReport.model.js
│   │   │   └── blacklist.model.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   └── interview.routes.js
│   │   ├── services/
│   │   │   └── ai.service.js       # All Gemini API calls
│   │   └── prompts.js              # Prompt templates
│   ├── index.js                    # Server entry point (port 3000)
│   └── .env
│
└── Frontend/
    ├── src/
    │   ├── features/
    │   │   ├── auth/               # Login, Register, Protected route, auth context
    │   │   └── interview/
    │   │       ├── components/     # Layout, Sidebar, Navbar
    │   │       ├── pages/          # Home, AnalysisResults, Simulation, SessionReport, Profile, etc.
    │   │       ├── hooks/          # useInterview, useAuth
    │   │       ├── services/       # Axios API calls
    │   │       └── interview.context.jsx
    │   ├── app.routes.jsx
    │   └── style.scss
    └── index.html
```

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- MongoDB (local or Atlas connection string)
- Google Gemini API key ([get one here](https://aistudio.google.com/app/apikey))

---

### Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file (see [Environment Variables](#environment-variables)), then:

```bash
npm start
```

The backend runs on **http://localhost:3000**.

---

### Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

The frontend runs on **http://localhost:5173**.

---

## Environment Variables

Create `Backend/.env` with the following:

```env
# MongoDB
MONGO_URI=mongodb://localhost:27017/aceprep
# or Atlas: mongodb+srv://<user>:<pass>@cluster.mongodb.net/aceprep

# JWT
JWT_SECRET=your_jwt_secret_key

# Google Gemini
GEMINI_API_KEY=your_gemini_api_key

# Server
PORT=3000
```

---

## API Reference

### Auth — `/api/auth`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/register` | Public | Register a new user |
| `POST` | `/login` | Public | Login and receive JWT cookie |
| `GET` | `/logout` | Public | Clear cookie + blacklist token |
| `GET` | `/get-me` | Private | Get current logged-in user |

### Interview — `/api/interview`

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/` | Private | Generate a new interview plan (accepts `resume` file via multipart) |
| `GET` | `/` | Private | Get all interview reports for the logged-in user |
| `GET` | `/report/:interviewId` | Private | Get a single interview report by ID |
| `POST` | `/evaluate` | Private | Evaluate a candidate's answer to a question |
| `POST` | `/hint` | Private | Get an AI hint for a question |
| `POST` | `/session/:interviewId` | Private | Save session results (scores, answers) |
| `POST` | `/resume/pdf/:interviewReportId` | Private | Generate and download a resume PDF |

---

## Application Flow

```
User visits /
    └── Landing Page (public)

User registers / logs in
    └── Redirected to /dashboard

/dashboard — Create Interview Plan
    ├── User pastes Job Description
    ├── Uploads Resume (PDF/DOCX) OR describes themselves
    ├── Selects Seniority Level
    └── Clicks "Generate Interview Plan"
            ↓
        Gemini AI analyses profile + JD
            ↓
/analysis/:id — Analysis Results
    ├── Match Score (0–100%)
    ├── Matched Skills & Skill Gaps
    ├── Strengths
    ├── Day-by-day Preparation Roadmap
    ├── Question Bank (technical + behavioural)
    └── "Start Mock Interview" button
            ↓
/simulation/:id — Mock Interview
    ├── Questions presented one by one
    ├── User types answers
    ├── Request hints (AI-generated)
    ├── Each answer evaluated live
    └── Session submitted on completion
            ↓
/report/:id — Session Report
    ├── Overall session score (/10)
    ├── Per-question scores + feedback
    ├── Model answers
    └── Improvement areas

/profile — All Sessions
    └── List of all past interview plans + scores
```

---

## Pages & Routes

| Route | Page | Access |
|---|---|---|
| `/` | Landing Page | Public |
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/dashboard` | Create Interview Plan | Private |
| `/analysis/:interviewId` | Analysis Results + Roadmap | Private |
| `/simulation/:interviewId` | Mock Interview Simulation | Private |
| `/report/:interviewId` | Session Score Report | Private |
| `/profile` | All Past Sessions | Private |

---

## Data Models

### `InterviewReport`

```
{
  user            → ref: User
  title           → e.g. "Senior Frontend Engineer at Google"
  jobDescription  → string
  resume          → string (extracted text)
  selfDescription → string
  matchScore      → 0–100
  matchedSkills   → string[]
  skillGaps       → string[]
  strengths       → string[]
  preparationPlan → [{ day, focus, topics: [{ name, subtopics, resources }] }]
  questions       → [{ type, difficulty, topic, question, intention, answer }]
  answers         → [{ questionText, userAnswer, score, feedback, suggestion, modelAnswer }]
  sessionScore    → number (set after mock interview)
  improvementArea → string
  createdAt       → Date
}
```

### `User`

```
{
  username  → string (unique)
  email     → string (unique)
  password  → string (hashed)
}
```

---

## Notes

- The frontend expects the backend at `http://localhost:3000` (configured in Axios base URL).
- The backend CORS is set to `http://localhost:5173` — update both if deploying.
- Resume files are parsed in-memory by Multer; they are not stored on disk.
- Token blacklisting uses a `Blacklist` MongoDB collection — expired tokens are stored there to prevent reuse after logout.
