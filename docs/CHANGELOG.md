# CogniPlace — Changelog

All notable milestone changes to this project are documented in this file.  
Format inspired by [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [UI Redesign] — 2026-12-21 — Ocean Green Visual Identity

### Changed
- Redesigned the complete CogniPlace frontend with a consistent **Ocean Green** palette (`#167C72` Primary Ocean Green, `#123F3B` Deep Teal, `#55A99A` Sea Glass, `#E8F2EF` Soft Seafoam, `#F8FAF9` Pearl White, `#1F302E` Main Text, `#71817D` Muted Text, `#DCE7E3` Borders).
- Added shared `BrandLogo` component and `StatStrip` KPI bar; refined `Button`, `Input`, `Select`, `Textarea`, `Card`, `Badge`, `Alert`, `Spinner`, `EmptyState`, and native `<dialog>` `Modal` components.
- Updated `DashboardLayout` with a Deep Teal (`#123F3B`) sidebar, subtle Sea Glass active indicator, and responsive mobile drawer.
- Redesigned Landing Page (asymmetric hero with campus drive preview, standards bar, structured capability grid, workflow band, role entry panels, Deep Teal footer) and split-panel Login/Register pages.
- Redesigned all 6 Student pages and all 5 Recruiter/TPO pages — including an enterprise `ApplicantsPage` with status filter tabs, search, inline score bars, quick stage selector, and Candidate Review modal.
- Verified zero leftover old theme classes and clean `npm run build` (`vite build`).
- Zero changes to backend APIs, MongoDB schemas, auth, routes, or Gemini AI logic.

---

## [MVP] — 2026-12-21 — Working 2-Role MVP (Student & Recruiter/TPO)

### Added
- Built complete Express + Mongoose backend in `backend/` with organized `config/`, `models/`, `middleware/`, `services/`, `controllers/`, `routes/`, and `utils/`.
- Added models: `User`, `StudentProfile`, `CompanyProfile`, `Job`, `Application`, and `ResumeAnalysis`.
- Implemented JWT authentication & bcryptjs hashing (`register`, `login`, `me`, `logout`) with strict role guards.
- Implemented PDF resume upload (Multer, 5 MB limit, PDF-only) and real text extraction (`pdf-parse`) with protected download endpoint.
- Implemented job/internship CRUD for recruiters, search/filter browsing for students, and shared eligibility validation helper.
- Implemented end-to-end application submission, duplicate prevention, recruiter applicant review, manual status updates (`applied`, `shortlisted`, `selected`, `rejected`), and cascade cleanup on job delete.
- Integrated `@google/generative-ai` (`geminiService.js`) for resume-vs-job matching (0–100 score, matched/missing skills, strengths, suggestions) returning real errors when unconfigured (no fake scores).
- Added idempotent demo seed script (`backend/src/utils/seedDemo.js`) clearly labeled as demo/mock data.
- Built complete React 19 + Vite + Tailwind CSS v4 frontend in `frontend/` with clean white/slate theme, reusable accessible components, native `<dialog>` modals, smooth reduced-motion-safe transitions, and dedicated Student & Recruiter/TPO dashboards.
- Verified backend end-to-end (15/15 passing checks against local MongoDB) and frontend production build (`vite build` succeeded).

### Changed
- Aligned MVP scope to the two requested roles (`student` and `recruiter` labeled **Recruiter / TPO**); new postings default to `approvalStatus: 'approved'` so recruiters can publish immediately without a separate admin approval step.
- Updated `README.md` and `docs/PROGRESS.md` with setup instructions, folder structure, and honest verification notes.

---

## [M01] — 2026-12-20 — Project Initialization & Documentation

### Added
- Created standardized repository structure: `frontend/`, `backend/`, and `docs/` (with `.gitkeep` placeholders inside empty `frontend/` and `backend/`).
- Initialized Git repository (`git init`).
- Created `.gitignore` for Node.js, Vite/React, `.env` secrets, uploaded resumes, build artifacts, logs, and OS/editor metadata.
- Created `README.md` summarizing project goals, technology stack, repository structure, Review 2 scope, and development workflow.
- Created complete initial documentation inside `docs/`:
  - `PROJECT_SPEC.md` — functional/non-functional requirements, user roles, Review 2 scope, and exclusions.
  - `ROADMAP.md` — milestone plan (`M01–M12`), targeting `M01–M08` (~60%) for Review 2.
  - `PROGRESS.md` — milestone tracker and M01 completion log.
  - `DATABASE.md` — MongoDB/Mongoose schema designs and index plan.
  - `API.md` — REST API contract, response format, and endpoint specifications.
  - `DESIGN.md` — UI/UX tokens, typography, layout shell, and reusable component specs.
  - `TESTING.md` — testing policy, real-vs-mock data rules, and milestone test matrices.
  - `CHANGELOG.md` — milestone change log (this file).

### Changed
- Renamed existing empty `Frontend/` directory to lowercase `frontend/` for cross-platform and Git consistency.

### Notes
- No application dependencies were installed and no application features were implemented, per M01 scope.
