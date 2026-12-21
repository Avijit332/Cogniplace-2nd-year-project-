# CogniPlace — Database Schema Design

**Database:** MongoDB  
**ODM:** Mongoose  
**Timestamps:** All collections enable `{ timestamps: true }` (`createdAt`, `updatedAt`).

---

## Entity Relationship Overview

```text
User (1) ─────────── (0..1) StudentProfile
User (1) ─────────── (0..1) CompanyProfile
CompanyProfile (1) ── (0..N) Job
User/Student (1) ──── (0..N) Application ──── (1) Job
User/Student (1) ──── (0..N) ResumeAnalysis ─ (0..1) Job

--- Post-Review 2 (M10) ---
Job (0..1) ────────── (0..N) PlacementDrive
User (1) ──────────── (0..N) Notification
User/Admin (1) ────── (0..N) Announcement
```

---

## Review 2 Collections (M01–M08)

### 1. `users` (`User` — M03)

Stores core account credentials and role assignment for all users.

| Field | Type | Constraints | Description |
| --- | --- | --- | --- |
| `_id` | `ObjectId` | PK, auto | Unique user identifier |
| `name` | `String` | required, trim, min 2, max 100 | Full name |
| `email` | `String` | required, unique, lowercase, trim | Login email address |
| `passwordHash` | `String` | required, `select: false` | `bcryptjs` hashed password |
| `role` | `String` | required, enum: `['student', 'recruiter', 'admin']` | Role for RBAC |
| `isActive` | `Boolean` | default `true` | Allows admin to deactivate accounts |
| `createdAt` | `Date` | auto | Record creation timestamp |
| `updatedAt` | `Date` | auto | Last update timestamp |

**Indexes:** `{ email: 1 }` (unique), `{ role: 1 }`.

---

### 2. `studentprofiles` (`StudentProfile` — M05)

Academic profile, skills, and parsed PDF resume data for a `student` user.

| Field | Type | Constraints | Description |
| --- | --- | --- | --- |
| `_id` | `ObjectId` | PK, auto | Unique profile ID |
| `user` | `ObjectId` | ref `User`, required, unique | Owning student account |
| `rollNumber` | `String` | required, unique, trim, uppercase | College roll/registration number |
| `branch` | `String` | required, trim | e.g., `CSE`, `ECE`, `IT`, `ME`, `EE` |
| `graduationYear` | `Number` | required, min 2020, max 2035 | Expected graduation year |
| `cgpa` | `Number` | required, min 0, max 10 | Cumulative GPA (10-point scale) |
| `activeBacklogs` | `Number` | default `0`, min 0 | Number of active backlogs |
| `phone` | `String` | trim | Contact phone number |
| `bio` | `String` | max 500 | Short career summary |
| `skills` | `[String]` | default `[]` | Normalized list of technical/soft skills |
| `links.linkedin` | `String` | trim | LinkedIn URL |
| `links.github` | `String` | trim | GitHub URL |
| `links.portfolio` | `String` | trim | Portfolio website URL |
| `resume.originalName` | `String` | optional | Original uploaded PDF filename |
| `resume.storedName` | `String` | optional | Safe server filename inside `backend/uploads/` |
| `resume.filePath` | `String` | optional | Relative path on server disk |
| `resume.mimeType` | `String` | optional | Expected `application/pdf` |
| `resume.sizeBytes` | `Number` | optional | File size in bytes (max 5 MB) |
| `resume.extractedText` | `String` | optional | Raw text extracted via `pdf-parse` |
| `resume.uploadedAt` | `Date` | optional | Last resume upload timestamp |

**Indexes:** `{ user: 1 }` (unique), `{ rollNumber: 1 }` (unique), `{ branch: 1, graduationYear: 1, cgpa: -1 }`.

---

### 3. `companyprofiles` (`CompanyProfile` — M06)

Company details and admin verification status for a `recruiter` user.

| Field | Type | Constraints | Description |
| --- | --- | --- | --- |
| `_id` | `ObjectId` | PK, auto | Unique company profile ID |
| `user` | `ObjectId` | ref `User`, required, unique | Owning recruiter account |
| `companyName` | `String` | required, trim, max 150 | Official company name |
| `website` | `String` | trim | Company website URL |
| `industry` | `String` | trim, max 100 | e.g., `Software`, `FinTech`, `Core` |
| `location` | `String` | trim, max 120 | Headquarters / primary location |
| `description` | `String` | max 1500 | About the company |
| `hrContactEmail` | `String` | lowercase, trim | Optional contact email for placement cell |
| `verificationStatus` | `String` | enum: `['pending', 'verified', 'rejected']`, default `'pending'` | Admin verification state |
| `verifiedBy` | `ObjectId` | ref `User`, optional | Admin who verified/rejected |
| `verifiedAt` | `Date` | optional | Verification timestamp |

**Indexes:** `{ user: 1 }` (unique), `{ verificationStatus: 1 }`.

---

### 4. `jobs` (`Job` — M06)

Job and internship postings created by recruiters and moderated by admins.

| Field | Type | Constraints | Description |
| --- | --- | --- | --- |
| `_id` | `ObjectId` | PK, auto | Unique job ID |
| `recruiter` | `ObjectId` | ref `User`, required | Posting recruiter |
| `company` | `ObjectId` | ref `CompanyProfile`, required | Associated company |
| `title` | `String` | required, trim, max 150 | Job/internship title |
| `description` | `String` | required, max 5000 | Full role description & responsibilities |
| `type` | `String` | required, enum: `['full-time', 'internship']` | Opportunity type |
| `workMode` | `String` | required, enum: `['onsite', 'remote', 'hybrid']` | Work arrangement |
| `location` | `String` | required, trim | Job location or `Remote` |
| `compensation` | `String` | trim | Display string, e.g., `8 LPA` or `₹25,000/month` |
| `openings` | `Number` | default `1`, min 1 | Number of vacancies |
| `requiredSkills` | `[String]` | default `[]` | Skills expected from candidates |
| `eligibility.minCgpa` | `Number` | default `0`, min 0, max 10 | Minimum CGPA required |
| `eligibility.allowedBranches` | `[String]` | default `[]` | Empty array = all branches allowed |
| `eligibility.graduationYears` | `[Number]` | default `[]` | Empty array = all years allowed |
| `eligibility.maxBacklogs` | `Number` | default `0`, min 0 | Maximum active backlogs allowed |
| `deadline` | `Date` | required | Last date to apply |
| `approvalStatus` | `String` | enum: `['pending', 'approved', 'rejected']`, default `'pending'` | Admin moderation state |
| `approvedBy` | `ObjectId` | ref `User`, optional | Admin who approved/rejected |
| `rejectionReason` | `String` | max 500, optional | Optional reason if rejected |
| `status` | `String` | enum: `['open', 'closed']`, default `'open'` | Recruiter open/close state |

**Indexes:** `{ approvalStatus: 1, status: 1, deadline: 1 }`, `{ recruiter: 1 }`, `{ type: 1 }`, text index on `{ title: 'text', description: 'text', requiredSkills: 'text' }`.

---

### 5. `applications` (`Application` — M07)

Links a student to a job posting and tracks hiring status.

| Field | Type | Constraints | Description |
| --- | --- | --- | --- |
| `_id` | `ObjectId` | PK, auto | Unique application ID |
| `job` | `ObjectId` | ref `Job`, required | Applied job |
| `student` | `ObjectId` | ref `User`, required | Applying student |
| `studentProfile` | `ObjectId` | ref `StudentProfile`, required | Linked student profile |
| `status` | `String` | enum: `['applied', 'shortlisted', 'interview', 'selected', 'rejected']`, default `'applied'` | Current application state |
| `coverNote` | `String` | max 1000, optional | Optional note from student |
| `recruiterNote` | `String` | max 1000, optional | Feedback/next steps from recruiter |
| `statusHistory` | `[{ status, changedBy, note, changedAt }]` | default `[]` | Audit trail of status updates |
| `appliedAt` | `Date` | default `Date.now` | Submission timestamp |

**Indexes:** `{ job: 1, student: 1 }` (**unique** — prevents duplicate applications), `{ student: 1, createdAt: -1 }`, `{ job: 1, status: 1 }`.

---

### 6. `resumeanalyses` (`ResumeAnalysis` — M08)

Persists real Google Gemini API analysis outputs for student resumes.

| Field | Type | Constraints | Description |
| --- | --- | --- | --- |
| `_id` | `ObjectId` | PK, auto | Unique analysis ID |
| `student` | `ObjectId` | ref `User`, required | Requesting student |
| `job` | `ObjectId` | ref `Job`, optional | Optional target job compared against |
| `resumeFileName` | `String` | required | Filename analyzed |
| `matchScore` | `Number` | min 0, max 100 | Overall score returned by Gemini |
| `summary` | `String` | required | Concise overall evaluation |
| `matchedSkills` | `[String]` | default `[]` | Skills found in both resume and job/role |
| `missingSkills` | `[String]` | default `[]` | Missing or weakly evidenced skills |
| `strengths` | `[String]` | default `[]` | Resume strengths |
| `suggestions` | `[String]` | default `[]` | Actionable improvement points |
| `modelUsed` | `String` | required | Gemini model identifier used for transparency |

**Indexes:** `{ student: 1, createdAt: -1 }`, `{ job: 1 }`.

---

## Post-Review 2 Collections (Planned — M10)

Outlined here for architectural awareness only. **Do not create these before M10.**

- **`placementdrives`:** `job`, `title`, `date`, `venueOrLink`, `rounds[]`, `notes`, `createdBy`.
- **`notifications`:** `recipient`, `title`, `message`, `type`, `isRead`, `relatedEntity`.
- **`announcements`:** `title`, `body`, `targetRoles[]`, `createdBy`, `pinned`.

---

## Data Hygiene & Mock Data Rules

- Never store plaintext passwords, API keys, or JWT secrets in MongoDB.
- Any seeded demo records created in M03/M08 must live in dedicated seed scripts (e.g., `backend/src/utils/seed*.js`) and be clearly labeled as demo/mock data in docs and output.
- Any schema change discovered during implementation requires asking before altering the architecture (per `AGENTS.md`).
