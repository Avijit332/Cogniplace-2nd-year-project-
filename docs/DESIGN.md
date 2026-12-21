# CogniPlace — UI/UX Design Guidelines

A clean, calm, academic-meets-modern-SaaS interface built with **React + Tailwind CSS**, prioritizing readability, clear role workflows, and responsive layouts across desktop and mobile.

---

## 1. Visual Identity & Color Palette

Use Tailwind utility classes mapped to these semantic design tokens (configured in M04):

| Token Role | Suggested Color | Hex | Usage |
| --- | --- | --- | --- |
| **Primary** | Indigo 600 | `#4F46E5` | Primary buttons, active navigation, key highlights |
| **Primary Hover** | Indigo 700 | `#4338CA` | Button hover states |
| **Secondary / Accent** | Teal 600 | `#0D9488` | AI analysis accents, progress meters, eligible indicators |
| **Page Background** | Slate 50 | `#F8FAFC` | Main app canvas |
| **Surface / Card** | White | `#FFFFFF` | Cards, forms, tables, modals |
| **Border** | Slate 200 | `#E2E8F0` | Card outlines, dividers, input borders |
| **Text Primary** | Slate 900 | `#0F172A` | Headings and primary copy |
| **Text Secondary** | Slate 600 | `#475569` | Descriptions, labels, metadata |
| **Success** | Emerald 600 | `#059669` | `selected`, `verified`, `approved`, `eligible` badges |
| **Warning** | Amber 600 | `#D97706` | `pending`, `shortlisted`, approaching deadline |
| **Info** | Sky 600 | `#0284C7` | `applied`, `interview` status badges |
| **Danger / Error** | Rose 600 | `#E11D48` | `rejected`, `closed`, ineligible warnings, form errors |

---

## 2. Typography

- **Primary Font:** `Inter` (loaded cleanly with system sans-serif fallback: `system-ui, -apple-system, sans-serif`).
- **Scale:**
  - Page Title: `text-2xl font-bold text-slate-900`
  - Section Title: `text-lg font-semibold text-slate-900`
  - Card Title: `text-base font-semibold text-slate-800`
  - Body Text: `text-sm text-slate-600` (or `text-base` on marketing/landing copy)
  - Meta / Labels: `text-xs font-medium text-slate-500`

---

## 3. Layout Architecture

### Public Pages (Landing, Login, Register)
- Sticky top navbar with **CogniPlace** logo/wordmark, concise navigation links, and `Login` / `Get Started` actions.
- Clean centered auth cards (`max-w-md`) with clear validation messages and role selector (`Student` / `Recruiter`) on Register.

### Authenticated Workspace Shell
- **Desktop:** Fixed left sidebar (`w-64`, collapsible on tablet/mobile) + top header bar (page title, user role badge, logout button) + main scrollable content area (`max-w-7xl mx-auto p-6`).
- **Mobile:** Slide-over drawer triggered by hamburger menu; tables scroll horizontally inside rounded containers.

#### Sidebar Navigation by Role
- **Student:** Dashboard, Browse Jobs, My Applications, My Profile & Resume, AI Resume Analyzer
- **Recruiter:** Dashboard, Company Profile, Post a Job, Manage Jobs & Applicants
- **Admin (TPO):** Dashboard, Verify Recruiters, Approve Jobs, Users

---

## 4. Reusable Components (Planned for M04+)

Keep components modular, accessible, and beginner-friendly inside `frontend/src/components/`:
- `Button` — variants: `primary`, `secondary`, `danger`, `ghost`; supports `loading` & `disabled`.
- `Input` / `Select` / `Textarea` — labeled form controls with inline error message slots.
- `Card` — bordered white surface with consistent padding (`p-5` / `p-6`) and subtle shadow (`shadow-sm`).
- `Badge` — status pills for application stages, approval states, verification states, and eligibility.
- `Alert` — inline success/error/warning/info feedback banners.
- `Spinner` / `EmptyState` — consistent loading and zero-data views.
- `StatCard` — KPI summary tile for Student, Recruiter, and Admin dashboards.
- `Modal` — confirmation dialog for destructive or approval actions.

---

## 5. UX & Accessibility Guidelines

- Every async screen must implement three explicit states: **loading**, **error** (showing real server message), and **empty** (guiding next action).
- Never rely on color alone for status—always pair colored badges with text labels.
- Maintain clear focus outlines (`focus:ring-2 focus:ring-indigo-500`) and semantic HTML (`<button>`, `<label htmlFor>`, `<nav>`, `<main>`).
- Keep forms concise with clear helper text (e.g., `"PDF only, max 5 MB"` on resume upload).
- Use inline eligibility breakdowns on job details (e.g., check/cross next to CGPA, branch, graduation year, backlogs) so students immediately understand why they can or cannot apply.
