# 2nd-year-project
# CogniPlace — Smart Campus Placement & Internship Hub

**CogniPlace** is a full-stack college project connecting **Students** and **Recruiters / TPOs** in a single platform with academic profiles, PDF resume parsing, eligibility-aware job postings, application tracking, and Google Gemini AI resume-to-job matching.

> **Current Status:** Working **2-Role MVP** (Student & Recruiter/TPO) built and verified against MongoDB.

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19 (Vite, JavaScript), Tailwind CSS v4, React Router, Axios, Lucide Icons |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (local or Atlas), Mongoose |
| **Authentication & Security** | JWT (`jsonwebtoken`), `bcryptjs` |
| **File Handling & Parsing** | Multer (PDF only, max 5 MB), `pdf-parse` |
| **AI Integration** | Google Gemini API (`@google/generative-ai`) |

*(No TypeScript, Redux, Docker, or Next.js are used.)*

---

## Project Structure

```text
CogniPlace/
├── .gitignore                 # Ignores node_modules, .env secrets, uploads, builds
├── README.md                  # Setup & usage instructions (this file)             
├── backend/
│   ├── server.js              # Entry point (connects MongoDB & starts Express)
│   ├── .env.example           # Environment variable template
│   ├── uploads/               # Uploaded PDF resumes (git-ignored)
│   └── src/
│       ├── app.js             # Express app, CORS, routes, error handlers
│       ├── config/db.js       # Mongoose connection helper
│       ├── models/            # User, StudentProfile, CompanyProfile, Job, Application, ResumeAnalysis
│       ├── middleware/        # authMiddleware (JWT/RBAC), uploadMiddleware (Multer), errorMiddleware
│       ├── services/          # resumeParserService (pdf-parse), geminiService (Gemini API)
│       ├── controllers/       # auth, student, recruiter, job, application, ai
│       ├── routes/            # REST API routes
│       └── utils/             # apiHelpers, eligibility, profileCompletion, seedDemo
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── .env.example
    └── src/
        ├── api/axios.js       # Axios client with JWT interceptor & PDF download helper
        ├── context/AuthContext.jsx
        ├── utils/formatters.js
        ├── components/
        │   ├── ui/            # Button, Input, Select, Textarea, Card, Badge, StatCard, Alert, Spinner, Modal
        │   ├── layout/        # DashboardLayout (responsive sidebar), ProtectedRoute
        │   └── shared/        # ScoreRing, AnalysisReport, EligibilityChecklist, SkillEditor
        └── pages/
            ├── LandingPage.jsx
            ├── LoginPage.jsx
            ├── RegisterPage.jsx
            ├── student/       # StudentDashboard, StudentProfilePage, JobsPage, JobDetailsPage, MyApplicationsPage, ResumeAnalyzerPage
            └── recruiter/     # RecruiterDashboard, CompanyProfilePage, ManageJobsPage, JobFormPage, ApplicantsPage
```

---

## Core Features Implemented

1. **Role-Based Authentication:** Register and login as **Student** or **Recruiter / TPO** using JWT and bcrypt password hashing.
2. **Student Profile & PDF Resume Parsing:** Edit roll number, branch, CGPA, graduation year, active backlogs, contact info, bio, links, and skills. Upload a PDF resume (validated by type and 5 MB cap) with real text extraction via `pdf-parse`.
3. **Recruiter / TPO Dashboard & Posting Management:** Create/update company details; create, edit, open/close, and delete job and internship postings with eligibility criteria.
4. **Browse, Search & Eligibility Check:** Students search and filter opportunities by keyword, type (`internship` / `full-time`), work mode (`onsite` / `hybrid` / `remote`), branch, and eligibility. Every role shows minimum CGPA, eligible branches, deadline, and an itemized pass/fail eligibility checklist.
5. **Apply with Resume:** Server-side enforcement of eligibility, deadline, and duplicate applications. Students can reuse their saved PDF or attach a new PDF while applying.
6. **Google Gemini AI Resume Analysis:** Analyzes parsed resume text against the target job description using `GEMINI_API_KEY` from `backend/.env`. Returns match score out of 100, matched skills, missing skills, strengths, and improvement tips.
   - *Honesty policy:* When `GEMINI_API_KEY` is missing or the Gemini API fails, the app returns a clear HTTP error (`503`/`502`) rather than fake/dummy scores.
   - *Fairness policy:* Candidates are **never** automatically rejected based on AI scores.
7. **Recruiter Applicant Tracking:** Recruiters view applicants, academic summaries, AI match scores & reports, download uploaded PDF resumes securely, and manually update statuses (`Applied`, `Shortlisted`, `Selected`, `Rejected`) with optional notes visible to the student.

---

## Local Setup Instructions

### Prerequisites
- **Node.js** (v20.19 or higher; required by the installed Mongoose version)
- A running local MongoDB instance or MongoDB Atlas cluster with a database user and network access configured
- *(Optional for live AI matching)* A **Google Gemini API key** from [Google AI Studio](https://aistudio.google.com/apikey)

### 1. Backend Setup

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` (if not already present) and fill in your values:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/cogniplace
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_long_random_secret_here
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

For MongoDB Atlas, replace the local `MONGO_URI` value with your cluster connection URI. Keep the URI only in `backend/.env`; never commit it or share credentials.

Seed optional **demo data** (clearly labeled mock/demo accounts & 4 sample opportunities):

```bash
npm run seed
```

Demo login credentials created by `npm run seed`:
- **Student:** `student@cogniplace.demo` / `Demo@123` *(upload a real PDF resume from Profile page)*
- **Recruiter / TPO:** `recruiter@cogniplace.demo` / `Demo@123`

Start the backend API server:

```bash
npm run dev
```

Verify health check: `http://localhost:5000/api/health`

### 2. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env` (if not already present):

```env
VITE_API_URL=http://localhost:5000/api
```

Start the Vite dev server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Production Deployment (Render + MongoDB Atlas + Vercel)

This setup hosts the API on Render, the React frontend on Vercel, and MongoDB on Atlas. Resume uploads are stored on disk, so attach a persistent disk to the Render API service to keep them across deploys and restarts.

### 1. Prepare MongoDB Atlas

1. Create an Atlas cluster and a database user with a strong password.
2. In **Network Access**, allow connections from your API host. Render's outbound IPs may vary; use a fixed egress IP allowlist if your plan supports it. For a demo, Atlas's `0.0.0.0/0` rule is simpler but exposes the database endpoint to connection attempts, so use a unique strong database password and least-privilege user.
3. Copy the application connection string and replace its password placeholder. Keep it private.

### 2. Deploy the API to Render

1. Create a **Web Service** from this repository. Set **Root Directory** to `backend`, **Build Command** to `npm install`, and **Start Command** to `npm start`.
2. Add a persistent disk to the service, mounted at `/var/data`.
3. Add these environment variables in the Render service settings:

   | Key | Value |
   | --- | --- |
   | `NODE_ENV` | `production` |
   | `MONGO_URI` | Your Atlas connection string |
   | `JWT_SECRET` | A new, private random secret (see command below) |
   | `JWT_EXPIRES_IN` | `7d` |
   | `UPLOAD_DIR` | `/var/data` |
   | `CLIENT_URL` | Your Vercel site origin; set after step 3 |
   | `GEMINI_API_KEY` | Optional; required for real AI resume analysis |
   | `GEMINI_MODEL` | Optional; defaults to the model configured in the app |

   Generate a JWT secret locally with PowerShell: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`. Do not commit it or put it in frontend variables.
4. Deploy and note the service URL, for example `https://your-api.onrender.com`. Check `https://your-api.onrender.com/api/health`.

### 3. Deploy the frontend to Vercel

1. Import the same repository into Vercel and set **Root Directory** to `frontend`. Use the Vite framework preset, build command `npm run build`, and output directory `dist`.
2. Set the build environment variable `VITE_API_URL` to `https://your-api.onrender.com/api` (replace this with your API URL).
3. Deploy and note the production site origin, for example `https://your-app.vercel.app`.

### 4. Connect and verify

1. Set the Render `CLIENT_URL` environment variable to the Vercel origin only (no trailing slash), then redeploy the API. For multiple frontend origins, separate them with commas.
2. In the deployed site, register accounts and test login, profile editing, PDF resume upload/download, job posting, and applications. Test AI analysis only if `GEMINI_API_KEY` is configured.
3. If you change `VITE_API_URL`, rebuild/redeploy the frontend; Vite embeds it at build time.

Without a persistent disk or external file storage, uploaded resumes may disappear when the API service restarts or redeploys. The app deliberately serves resumes through authenticated API routes; do not expose the upload directory as a public static folder.

---

## Important Note About Gemini AI Key

- Never put your `GEMINI_API_KEY` in `frontend/` code or commit `backend/.env` to Git.
- Without a valid `GEMINI_API_KEY` in `backend/.env`, all non-AI features (auth, profiles, PDF upload/parsing, job postings, search, eligibility checks, applications, PDF downloads, and status updates) work completely end-to-end, while AI analysis endpoints honestly return an informative `503` message asking you to add the key.
