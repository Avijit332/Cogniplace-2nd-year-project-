# CogniPlace — Progress Tracker

**Current Status:** Working 2-Role MVP Completed (Student & Recruiter / TPO)  
**Last Updated:** 2026-12-21  
**Note on Scope:** Per the user's MVP request, the active app implements two roles (`student` and `recruiter`, displayed as **Recruiter / TPO**). Postings go live immediately (`approvalStatus: 'approved'`) so recruiters can create, edit, and delete jobs without requiring a separate 3rd Admin role. The separate Admin/TPO moderation workflow and M09–M12 features remain documented as future enhancements.

---

## Completed MVP Features

- [x] Backend Express + MongoDB (Mongoose) architecture (`config/`, `models/`, `middleware/`, `services/`, `controllers/`, `routes/`, `utils/`)
- [x] JWT + `bcryptjs` authentication & role-based access control (`student`, `recruiter`)
- [x] Student academic profile CRUD (`rollNumber`, `branch`, `graduationYear`, `cgpa`, `activeBacklogs`, `phone`, `bio`, `skills`, `links`) + completion meter
- [x] Real PDF resume upload via Multer (5 MB cap, PDF-only check) & text extraction via `pdf-parse`
- [x] Recruiter company profile CRUD + job/internship CRUD (create, edit, open/close toggle, delete with cascade cleanup)
- [x] Opportunity browsing & filtering (keyword search, type, work mode, branch, eligible-only toggle)
- [x] Server-side & UI eligibility checklist (CGPA, branch, graduation year, active backlogs, deadline, open status)
- [x] Applications workflow with duplicate protection, inline/saved PDF reuse, protected PDF download
- [x] Google Gemini API integration (`backend/src/services/geminiService.js`) returning match score (0–100), matched skills, missing skills, strengths, and suggestions — with honest `503`/`502` errors when `GEMINI_API_KEY` is missing or fails (no dummy scores)
- [x] Recruiter applicant review view with AI scores/reports, resume download, and manual status updates (`applied`, `shortlisted`, `selected`, `rejected`) + recruiter note (never auto-rejects)
- [x] Clean white/slate responsive React + Vite + Tailwind CSS v4 frontend with smooth subtle transitions, accessible forms, and native `<dialog>` modals
- [x] Demo seed script (`backend/src/utils/seedDemo.js`) clearly labeled as demo/mock data
- [x] Updated `README.md` with local setup instructions

---

## Pending Configuration (User Action Required)

- Add a real `GEMINI_API_KEY` to `backend/.env` and restart the backend server to execute live Gemini API calls during demo presentation.

---

## Testing Status

- **Backend End-to-End Verification:** 15/15 automated API checks passed against live local MongoDB (including real PDF upload + `pdf-parse` text extraction, eligibility blocking, duplicate rejection, PDF download, status updates, cascade delete, and honest `503` AI behavior without API key).
- **Frontend Production Build:** `npm run build` succeeded cleanly with zero errors.
- **Live Gemini API Call:** *Not yet tested live* because `GEMINI_API_KEY` is not set in `backend/.env`.
