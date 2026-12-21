# CogniPlace — Project Specification

## 1. Overview

**CogniPlace** is an AI-powered campus placement and internship portal built as a college Full-Stack Development (FSD) project. It streamlines communication and workflows between students seeking placements/internships, recruiters hiring on campus, and the college Training & Placement Office (TPO / Admin).

### Problem Statement
College placement processes are often fragmented across spreadsheets, email threads, and messaging apps, leading to:
- Missed deadlines and unclear eligibility checks for students.
- Manual resume screening and candidate tracking burdens for recruiters.
- Limited real-time visibility for TPOs into applications, postings, and placement status.
- Lack of actionable, accessible feedback to help students improve their resumes before applying.

### Solution
CogniPlace provides a centralized MERN-based web portal where:
- **Students** maintain academic profiles, upload PDF resumes (parsed into structured text), browse eligible jobs/internships, track applications, and receive AI-powered resume feedback via the Google Gemini API.
- **Recruiters** register company profiles, post placement/internship openings with clear eligibility criteria, review applicants, and update application statuses.
- **Admins (TPO)** oversee users, verify recruiters, approve/moderate job postings, and monitor placement activity through a dashboard.

---

## 2. Technology Stack & Constraints

- **Frontend:** React.js (Vite, JavaScript), Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT (JSON Web Tokens), `bcryptjs`
- **File Upload & Parsing:** Multer, `pdf-parse`
- **AI Integration:** Google Gemini API
- **Explicit Exclusions:** No TypeScript, Redux, Docker, Next.js, or unnecessary dependencies.
- **Design Principle:** Simple, modular, beginner-friendly architecture with zero hardcoded secrets.

---

## 3. User Roles & Permissions

| Role | Identifier | Primary Capabilities |
| --- | --- | --- |
| **Student** | `student` | Manage profile & skills, upload/parse PDF resume, browse/filter jobs, apply to eligible jobs, track application status, run AI resume analysis against a job. |
| **Recruiter** | `recruiter` | Manage company profile, create/edit/close job & internship postings (subject to admin approval), view applicants for own jobs, update applicant statuses. |
| **Admin (TPO)** | `admin` | View portal summary statistics, list users, verify/reject recruiters, approve/reject job postings, oversee applications. |

---

## 4. Functional Requirements

### 4.1 In Scope for Review 2 (M01–M08 | ~60% Working Prototype)

#### FR-1: Authentication & Authorization (M03, M04)
- FR-1.1 Users can register as `student` or `recruiter` (initial `admin` account created via seed script or controlled setup).
- FR-1.2 Passwords must be hashed with `bcryptjs` before storage.
- FR-1.3 Users can log in and receive a signed JWT.
- FR-1.4 Protected API routes validate JWT and enforce role-based access control (RBAC).
- FR-1.5 Frontend stores auth state via React Context, persists token securely in session/local storage (documented choice in M03/M04), and protects role-specific routes.
- FR-1.6 Authenticated users can fetch their own account details (`/api/auth/me`) and log out.

#### FR-2: Student Profile & Resume Parsing (M05)
- FR-2.1 Students can create and update academic details (roll number, branch, graduation year, CGPA, active backlogs, phone, bio, links, skills).
- FR-2.2 Students can upload a PDF resume (validated by MIME type and file size via Multer).
- FR-2.3 Backend extracts raw text from the uploaded PDF using `pdf-parse` and stores it on the student profile along with file metadata.
- FR-2.4 Students can view their uploaded resume metadata, extracted text preview, and profile completion percentage.

#### FR-3: Recruiter Company Profile & Job Postings (M06)
- FR-3.1 Recruiters can create/update company details (name, website, industry, description, location).
- FR-3.2 New recruiters start with `isVerified: false` until approved by an Admin (MVP allows creating draft/pending jobs or viewing status clearly).
- FR-3.3 Recruiters can create, view, edit, and close job/internship postings (`type`: `full-time` | `internship`).
- FR-3.4 Each job specifies eligibility criteria: minimum CGPA, allowed branches, eligible graduation year, max backlogs, required skills, and application deadline.
- FR-3.5 Students can browse approved, open jobs with keyword search and filters (type, branch, min CGPA, location, work mode).
- FR-3.6 Students can view full job details and see whether they meet eligibility criteria.

#### FR-4: Applications & Status Tracking (M07)
- FR-4.1 Students can apply to an approved, open job before its deadline if they meet eligibility criteria and have not already applied.
- FR-4.2 Unique compound constraint prevents duplicate applications per `(job, student)`.
- FR-4.3 Students can view a "My Applications" list with current statuses and timestamps.
- FR-4.4 Recruiters can view applicants for their own job postings (including student academic summary and resume download/text access).
- FR-4.5 Recruiters can update application statuses through `applied`, `shortlisted`, `interview`, `selected`, and `rejected`, with optional notes.

#### FR-5: Admin (TPO) Dashboard MVP (M08)
- FR-5.1 Admin can view aggregate counts: total students, recruiters (pending/verified), jobs (pending/approved/closed), and applications by status.
- FR-5.2 Admin can verify or revoke recruiter accounts.
- FR-5.3 Admin can approve or reject job postings before they appear to students.

#### FR-6: AI Resume Analysis MVP (M08)
- FR-6.1 Students can request an AI analysis of their parsed resume text (optionally compared against a specific job posting).
- FR-6.2 Backend calls the Google Gemini API using `process.env.GEMINI_API_KEY` and returns structured JSON feedback: match score (0–100), matched skills, missing skills, strengths, and improvement suggestions.
- FR-6.3 Analysis results are persisted in MongoDB so students can review past reports.
- FR-6.4 Missing API key, invalid PDF text, or Gemini API errors return clear HTTP error responses—no dummy/fake AI responses are returned.

---

### 4.2 Out of Scope for Review 2 (Deferred to M09–M12)
- AI smart job recommendation feed & automated skill-gap learning roadmaps (M09)
- AI mock interview question generator (M09)
- Placement drive event scheduling, interview slots & calendar view (M10)
- In-app notifications & TPO campus announcements (M10)
- Advanced analytics charts (branch-wise placement %, CTC breakdown) & CSV exports (M11)
- Comprehensive automated testing, rate limiting, security audit & deployment prep (M12)

---

## 5. Non-Functional Requirements

- **Security:** Environment variables for secrets (`MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`); no secrets committed to Git; password hashing with `bcryptjs`; JWT verification; server-side role checks and input validation; PDF-only upload restriction and size cap (e.g., 5 MB).
- **Reliability & Honesty:** Errors are surfaced cleanly with descriptive messages; mock/seed data is clearly marked as such; AI failures never silently fall back to fabricated outputs.
- **Usability:** Responsive layout for desktop and mobile using Tailwind CSS; clear loading, empty, and error states on every view.
- **Maintainability:** Modular separation (`routes/`, `controllers/`, `models/`, `middleware/`, `services/`, `utils/` on backend; `pages/`, `components/`, `context/`, `services/`, `utils/` on frontend).
- **Performance:** Paginated or bounded list queries where appropriate; database indexes on frequently filtered fields (email, job status/type, compound application key).

---

## 6. Assumptions & Constraints

- Single college campus deployment for the academic FSD project.
- Resume files are stored on the local backend filesystem (`backend/uploads/`) for the prototype (excluded from Git via `.gitignore`).
- Real Gemini API calls require an active internet connection and valid API key supplied by the developer in `backend/.env`.
- Milestone progression strictly requires user approval after each completed milestone.
