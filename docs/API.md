# CogniPlace — REST API Documentation

**Base URL (local dev):** `http://localhost:5000/api`  
**Content-Type:** `application/json` (except file upload: `multipart/form-data`)  
**Authentication Header:** `Authorization: Bearer <jwt_token>`

---

## Standard Response Format

### Success Response
```json
{
  "success": true,
  "message": "Human-readable message",
  "data": {}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Descriptive error message",
  "errors": []
}
```

*(Note: `errors` is optional and included for validation failures. HTTP status codes follow standard REST conventions: `200`, `201`, `400`, `401`, `403`, `404`, `409`, `422`, `500`, `502`/`503` for external AI API failures.)*

---

## Review 2 Endpoints (M02–M08)

### Health Check (M02)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Returns server status and MongoDB connection state |

---

### Authentication (M03)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new `student` or `recruiter` account (`admin` blocked) |
| `POST` | `/api/auth/login` | Public | Authenticate user and return signed JWT + safe user object |
| `GET` | `/api/auth/me` | Any auth user | Return currently authenticated user profile summary |
| `POST` | `/api/auth/logout` | Any auth user | Confirm logout (client clears stored token) |

---

### Student Profile & Resume (M05)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/students/profile` | `student` | Fetch own `StudentProfile` + computed completion % |
| `PUT` | `/api/students/profile` | `student` | Create or update academic details, bio, links, and skills |
| `POST` | `/api/students/resume` | `student` | Upload PDF resume (`field: resume`, max 5 MB), extract text with `pdf-parse` |
| `GET` | `/api/students/resume` | `student` | Retrieve own resume metadata and extracted text preview |
| `GET` | `/api/students/resume/download` | `student`, `recruiter`* , `admin` | Download student's PDF (*recruiter allowed only if student applied to their job) |

---

### Recruiter Company Profile & Jobs (M06)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/recruiters/company` | `recruiter` | Fetch own `CompanyProfile` |
| `PUT` | `/api/recruiters/company` | `recruiter` | Create or update own `CompanyProfile` |
| `POST` | `/api/jobs` | `recruiter` | Create a new job/internship posting (`approvalStatus: pending`) |
| `GET` | `/api/jobs/mine` | `recruiter` | List all jobs created by the authenticated recruiter |
| `PUT` | `/api/jobs/:id` | `recruiter` (owner) | Update own job posting |
| `PATCH` | `/api/jobs/:id/status` | `recruiter` (owner) | Toggle job status (`open` / `closed`) |
| `DELETE` | `/api/jobs/:id` | `recruiter` (owner) / `admin` | Delete own job (or remove invalid posting as admin) |
| `GET` | `/api/jobs` | Public / Any auth | List **approved & open** jobs with query filters: `search`, `type`, `workMode`, `branch`, `minCgpa`, `page`, `limit` |
| `GET` | `/api/jobs/:id` | Public / Any auth* | Fetch job details (*unapproved/closed jobs visible only to owner or `admin`; includes `isEligible` + reasons for `student`) |

---

### Applications & Status Tracking (M07)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/applications` | `student` | Apply to an approved, open job (server validates eligibility, deadline, and duplicates) |
| `GET` | `/api/applications/mine` | `student` | List authenticated student's applications with job/company info & status |
| `GET` | `/api/applications/job/:jobId` | `recruiter` (owner) / `admin` | List all applicants for a specific job with student academic summary |
| `PATCH` | `/api/applications/:id/status` | `recruiter` (job owner) | Update status (`applied`, `shortlisted`, `interview`, `selected`, `rejected`) + optional `recruiterNote` |

---

### Admin (TPO) Dashboard (M08)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/admin/stats` | `admin` | Aggregate counts: students, recruiters (pending/verified), jobs (by status), applications (by status) |
| `GET` | `/api/admin/users` | `admin` | List users with optional `role` / `search` filters |
| `GET` | `/api/admin/recruiters` | `admin` | List recruiter company profiles (filter by `verificationStatus`) |
| `PATCH` | `/api/admin/recruiters/:companyId/verify` | `admin` | Set recruiter `verificationStatus` to `verified` or `rejected` |
| `GET` | `/api/admin/jobs` | `admin` | List all job postings (filter by `approvalStatus`) |
| `PATCH` | `/api/admin/jobs/:id/approval` | `admin` | Approve or reject job posting (with optional `rejectionReason`) |

---

### AI Resume Analysis MVP (M08)

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/ai/analyze-resume` | `student` | Send parsed resume text + optional `jobId` to Google Gemini API; persist and return analysis |
| `GET` | `/api/ai/analyses` | `student` | Fetch student's past `ResumeAnalysis` records |
| `GET` | `/api/ai/analyses/:id` | `student` (owner) | Fetch a specific saved analysis report |

**Error Handling Requirement:** If `GEMINI_API_KEY` is missing, the student has not uploaded a resume, or the Gemini API fails/times out, return a real error response (`503`/`400`/`502`). **Never return fake or hardcoded AI feedback.**

---

## Post-Review 2 Endpoints (Planned — M09–M11)

*Not to be implemented until after Review 2 approval.*

- **M09 (Advanced AI):**
  - `GET /api/ai/recommendations` — Ranked job suggestions for student
  - `POST /api/ai/skill-gap` — Target role skill gap & learning roadmap
  - `POST /api/ai/mock-interview` — Job-specific interview Q&A generation
- **M10 (Drives & Notifications):**
  - `GET/POST/PUT /api/drives` — Placement drive & interview schedules
  - `GET/PATCH /api/notifications` — User notifications & mark-as-read
  - `GET/POST /api/announcements` — TPO campus announcements
- **M11 (Analytics & Exports):**
  - `GET /api/admin/analytics` — Branch-wise placement rates, CTC metrics, funnel stats
  - `GET /api/admin/export/applications` — CSV export
