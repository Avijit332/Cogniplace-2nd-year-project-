# CogniPlace — Testing Strategy & Checklist

Follow the testing rules from `AGENTS.md`:
1. Test every implemented feature before marking a milestone complete.
2. Report actual observed results—never fabricate passing checks.
3. Never mark untested features as completed.
4. Never hide errors with dummy/mock fallback responses.
5. Clearly distinguish **real data** from **seed/mock demo data**.

---

## 1. Testing Approach

Because this is a college FSD project targeting a fast, beginner-friendly prototype, testing uses a practical 3-layer approach:
1. **API Verification:** Test backend endpoints with Postman, Thunder Client, `curl`, or PowerShell (`Invoke-RestMethod`) covering happy paths, invalid inputs, unauthenticated requests, and unauthorized roles.
2. **UI / Manual Browser Verification:** Verify end-to-end user flows in the browser across desktop and mobile viewport sizes, checking console/network tabs for errors.
3. **Database Inspection:** Confirm records, indexes, password hashing, and relationships directly in MongoDB (Compass or `mongosh`).

*(Automated test suites / hardening can be considered in M12 if time permits.)*

---

## 2. Real vs. Mock Data Policy

- **Authentication, profiles, resume uploads/parsing, jobs, applications, and admin moderation** must read and write real MongoDB data.
- **AI Resume Analysis (M08)** must call the real Google Gemini API using `GEMINI_API_KEY`. When the key is missing or quota is exceeded, the UI must show the real error message.
- **Seed Scripts** (e.g., initial admin user in M03, optional demo listings in M08) must be explicitly documented as seed/mock data.

---

## 3. Milestone Test Matrices

### M01 — Project Initialization & Documentation (Current)
- [x] `frontend/`, `backend/`, and `docs/` folders exist with lowercase naming.
- [x] All 8 docs exist inside `docs/` (`PROJECT_SPEC.md`, `ROADMAP.md`, `PROGRESS.md`, `DATABASE.md`, `API.md`, `DESIGN.md`, `TESTING.md`, `CHANGELOG.md`).
- [x] `AGENTS.md`, `README.md`, and `.gitignore` exist at repo root.
- [x] Git repository initialized cleanly (`.git/` present, `git status` shows expected untracked files).
- [x] No `node_modules/`, `package.json`, or secrets present.

### M02 — Backend Foundation (Planned)
- [ ] Server starts cleanly without runtime errors.
- [ ] MongoDB connects via `MONGO_URI` from `backend/.env`.
- [ ] `GET /api/health` returns `200` with DB status `connected`.
- [ ] Unknown route returns clean JSON `404`.

### M03 — Auth & RBAC (Planned)
- [ ] Register `student` and `recruiter` succeed (`201`); password stored hashed in DB (`passwordHash` not returned).
- [ ] Registering with `role: 'admin'` is rejected (`400`/`403`).
- [ ] Duplicate email registration returns `409`.
- [ ] Valid login returns JWT; wrong password returns `401`.
- [ ] `/api/auth/me` works with valid token and fails with missing/invalid token (`401`).
- [ ] Role-guarded test confirms `student` cannot access `recruiter`/`admin` routes (`403`).

### M04 — Frontend Foundation & Auth UI (Planned)
- [ ] Landing, Login, and Register pages render cleanly without console errors.
- [ ] Register/Login connect to live backend API.
- [ ] Refreshing browser preserves authenticated session.
- [ ] Unauthorized role navigation redirects appropriately.
- [ ] Logout clears session and blocks protected pages.

### M05 — Student Profile & Resume Parsing (Planned)
- [ ] Student creates and updates academic profile and skills.
- [ ] Valid PDF upload (<= 5 MB) succeeds, stores file in `backend/uploads/`, and saves real extracted text from `pdf-parse`.
- [ ] Non-PDF file (`.txt`, `.png`, `.docx`) is rejected (`400`).
- [ ] Oversized PDF (> 5 MB) is rejected (`400`/`413`).
- [ ] Profile completion % updates accurately.

### M06 — Recruiter Company, Jobs & Browsing (Planned)
- [ ] Recruiter saves company profile (`verificationStatus: pending`).
- [ ] Recruiter creates, edits, and closes a job/internship posting.
- [ ] Unapproved job does not appear on public/student job board.
- [ ] Approved, open jobs appear with working search and filters.
- [ ] Job details show accurate eligibility status for the logged-in student.

### M07 — Applications & Status Tracking (Planned)
- [ ] Eligible student applies once (`201`); duplicate application returns `409`.
- [ ] Ineligible student (low CGPA / wrong branch / too many backlogs) or expired job is blocked (`400`/`403`).
- [ ] Recruiter views applicants for own job only (cannot view another recruiter's applicants).
- [ ] Recruiter status updates persist and appear in student's "My Applications" view.

### M08 — Admin Dashboard & AI Resume Analysis MVP (Planned — Review 2)
- [ ] Admin stats accurately match MongoDB document counts.
- [ ] Admin verifies recruiter and approves/rejects job posting.
- [ ] AI Resume Analysis returns structured real Gemini JSON output when `GEMINI_API_KEY` is valid and saves report to MongoDB.
- [ ] Missing `GEMINI_API_KEY` or unparsed resume returns a real descriptive error (no dummy output).
- [ ] Full Review 2 demo walkthrough passes end-to-end.

---

## 4. Defect Log

*(No defects logged yet — M01 is documentation only.)*
