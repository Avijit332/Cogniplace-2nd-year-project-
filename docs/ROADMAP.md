# CogniPlace — Development Roadmap

The project is organized into **12 milestones (M01–M12)**.  
**Review 2 Target:** Complete **M01–M08 (~60% working prototype)** before Review 2, then complete **M09–M12 (~40%)** for the final submission.

---

## Summary Table

| Milestone | Title | Target Phase | Cumulative % | Status |
| --- | --- | --- | --- | --- |
| **M01** | Project Initialization & Documentation | Review 2 | 5% | Completed |
| **M02** | Backend Foundation & Database Setup | Review 2 | 12% | Not Started |
| **M03** | Authentication & Role-Based Access Control | Review 2 | 22% | Not Started |
| **M04** | Frontend Foundation & Auth UI | Review 2 | 30% | Not Started |
| **M05** | Student Profile & Resume Upload/Parsing | Review 2 | 40% | Not Started |
| **M06** | Recruiter Profile, Jobs & Internships | Review 2 | 48% | Not Started |
| **M07** | Applications & Status Tracking | Review 2 | 55% | Not Started |
| **M08** | Admin Dashboard & AI Resume Analysis MVP | Review 2 | **60%** | Not Started |
| **M09** | AI Recommendations & Skill Gap Analysis | Final | 72% | Not Started |
| **M10** | Placement Drives, Scheduling & Notifications | Final | 82% | Not Started |
| **M11** | Advanced Analytics & Reporting | Final | 92% | Not Started |
| **M12** | Hardening, Testing Polish & Deployment Prep | Final | **100%** | Not Started |

---

## Review 2 Milestones (M01–M08 | ~60% Prototype)

### M01 — Project Initialization & Documentation (5%)
- **Goal:** Establish clean repository structure, Git tracking, and complete baseline documentation.
- **Deliverables:**
  - `frontend/`, `backend/`, `docs/` folders (lowercase, tracked with `.gitkeep`).
  - `git init`, `.gitignore`, `README.md`.
  - All 8 docs inside `docs/`: `PROJECT_SPEC.md`, `ROADMAP.md`, `PROGRESS.md`, `DATABASE.md`, `API.md`, `DESIGN.md`, `TESTING.md`, `CHANGELOG.md`.
- **Exit Criteria:** All documentation files reviewed and consistent; no app dependencies installed or features implemented yet.

### M02 — Backend Foundation & Database Setup (12%)
- **Goal:** Runnable Express API connected to MongoDB via Mongoose with clean project layout.
- **Deliverables:**
  - `backend/package.json` with minimal dependencies (`express`, `mongoose`, `dotenv`, `cors`, `nodemon` dev).
  - Folder structure: `src/config/`, `src/models/`, `src/routes/`, `src/controllers/`, `src/middleware/`, `src/services/`, `src/utils/`.
  - `backend/.env.example`, MongoDB connection module, CORS setup, JSON parser.
  - `GET /api/health` endpoint reporting server status and DB connection state.
  - Centralized 404 & error-handling middleware.
- **Exit Criteria:** `GET /api/health` returns `200 OK` with live MongoDB connection confirmed.

### M03 — Authentication & Role-Based Access Control (22%)
- **Goal:** Secure backend user accounts and JWT role-based access control.
- **Deliverables:**
  - Dependencies: `bcryptjs`, `jsonwebtoken`.
  - `User` Mongoose schema with password hashing.
  - Endpoints: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`.
  - `protect` (JWT verification) and `authorize(...roles)` middleware.
  - Seed script (`backend/src/utils/seedAdmin.js`) to create an initial Admin (TPO) account using env credentials.
- **Exit Criteria:** Tested registration, login, duplicate-email rejection, invalid token rejection, and role enforcement via API tests.

### M04 — Frontend Foundation & Auth UI (30%)
- **Goal:** React + Vite + Tailwind app wired to backend authentication with role-aware navigation.
- **Deliverables:**
  - `frontend/` initialized with Vite (JavaScript), Tailwind CSS, `react-router-dom`, `axios`.
  - `frontend/.env.example` (`VITE_API_URL`).
  - Design tokens/theme configured from `DESIGN.md`.
  - Reusable UI components (`Button`, `Input`, `Card`, `Badge`, `Spinner`, `Alert`).
  - `AuthContext` + Axios interceptor for JWT attachment and 401 handling.
  - Landing page, Login, Register, ProtectedRoute, and placeholder role dashboard shells (Student, Recruiter, Admin).
- **Exit Criteria:** Users can register/log in from browser, stay authenticated on refresh, and reach only their authorized dashboard shell.

### M05 — Student Profile & Resume Upload/Parsing (40%)
- **Goal:** Complete student academic profile management and real PDF resume text extraction.
- **Deliverables:**
  - Backend dependencies: `multer`, `pdf-parse`.
  - `StudentProfile` schema and endpoints (`GET/PUT /api/students/profile`, `POST /api/students/resume`, `GET /api/students/resume`).
  - PDF-only validation (MIME + extension) and size limit (5 MB).
  - Real `pdf-parse` text extraction saved to MongoDB.
  - Frontend Student Profile form, skill tag editor, resume uploader, extracted text preview, and profile completion meter.
- **Exit Criteria:** Student saves profile, uploads a real PDF resume, views extracted text, and non-PDF/oversized files are properly rejected.

### M06 — Recruiter Profile, Jobs & Internships (48%)
- **Goal:** Recruiters manage company info & postings; students browse and filter approved opportunities.
- **Deliverables:**
  - `CompanyProfile` and `Job` schemas.
  - Recruiter endpoints for company profile CRUD and job CRUD (`POST/GET/PUT/DELETE/close`).
  - Student/public approved job listing with search, filters (type, branch, work mode, CGPA), and eligibility badge check.
  - Frontend Recruiter Company Profile page, Post/Edit Job form, Manage Jobs table.
  - Frontend Student Job Board and Job Details page showing eligibility match breakdown.
- **Exit Criteria:** Recruiter creates a job; approved jobs appear on Student Job Board with accurate filtering and eligibility indicators.

### M07 — Applications & Status Tracking (55%)
- **Goal:** End-to-end application workflow connecting students and recruiters.
- **Deliverables:**
  - `Application` schema with unique `(job, student)` index.
  - Eligibility enforcement on `POST /api/applications` (CGPA, branch, graduation year, max backlogs, deadline, open & approved status).
  - Student "My Applications" page showing status badges and recruiter notes.
  - Recruiter "Applicants" page per job with student summary, resume access, and status transition controls (`applied`, `shortlisted`, `interview`, `selected`, `rejected`).
- **Exit Criteria:** Eligible students apply once; ineligible/duplicate applications are blocked server-side; recruiter status updates reflect immediately on student dashboard.

### M08 — Admin Dashboard & AI Resume Analysis MVP (60% — Review 2 Milestone)
- **Goal:** Complete the Review 2 working prototype with TPO moderation and real Gemini AI resume feedback.
- **Deliverables:**
  - Backend: Admin overview/stats, recruiter verification, and job approval endpoints.
  - Backend: Google Gemini API integration service (`@google/generative-ai` or official Gemini REST call via `GEMINI_API_KEY` — finalized in M08 after checking current SDK) and `ResumeAnalysis` schema.
  - Clear error handling for missing API key, rate limits, or unparsed resumes (no dummy responses).
  - Frontend: Admin Dashboard (overview metrics, pending recruiters table, pending jobs approval table).
  - Frontend: Student AI Resume Analyzer page (select optional job, analyze resume, view score/matched/missing skills/suggestions + past analysis history).
  - Review 2 demo data seed script (clearly labeled as mock/demo data) and Review 2 verification pass.
- **Exit Criteria:** Full Review 2 demo flow works end-to-end across Student, Recruiter, Admin, and Gemini AI analysis.

---

## Post-Review 2 Milestones (M09–M12 | Remaining ~40%)

### M09 — AI Recommendations & Skill Gap Analysis (72%)
- AI-ranked job recommendations for students.
- Skill gap roadmap with suggested topics/resources based on target roles.
- AI-generated technical/HR mock interview Q&A per job posting.

### M10 — Placement Drives, Scheduling & Notifications (82%)
- Campus placement drive schedules and interview slot booking/assignment.
- In-app notifications for status changes, job approvals, and deadlines.
- TPO campus-wide announcements panel.

### M11 — Advanced Analytics & Reporting (92%)
- Branch-wise placement statistics, average/highest CTC, and recruiter hiring funnel charts.
- CSV export of applicants and placement summaries for TPO.

### M12 — Hardening, Testing Polish & Deployment Prep (100%)
- Comprehensive validation, rate limiting, and security review.
- End-to-end QA pass across all features and roles.
- Production build verification, final documentation cleanup, and presentation polish.
