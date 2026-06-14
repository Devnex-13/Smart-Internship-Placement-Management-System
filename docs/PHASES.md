# Phase Delivery Guide

## Phase 1 — Architecture & Folder Structure

- Monorepo with isolated `backend/` (Django apps by domain) and `frontend/` (feature-oriented pages + service layer).
- Cross-cutting concerns: JWT auth, RBAC permissions, API exception envelope, theme + auth React contexts.

## Phase 2 — Database Design & ER Diagram

See [DATABASE_ER.md](./DATABASE_ER.md).

Normalized entities:

- `User` 1—1 `Student`
- `User` 1—1 `Recruiter`
- `Student` 1—M `Project|Certification|Education|Experience`
- `Student` M—M `Skill` through `StudentSkill`
- `Recruiter` 1—M `Job` and `Internship`
- `Job|Internship` M—M `Skill`
- `Student` 1—M `Application` (to `Job` or `Internship`)

## Phase 3 — Backend Development

Implemented modules:

- Auth: register, login, forgot/reset/change password, JWT refresh, `/auth/me`
- Students: profile CRUD, nested portfolio entities, dashboard metrics, resume score, skill gap, recommendations
- Recruiters: company profile + dashboard
- Jobs/Internships: public listing with search/filter; recruiter CRUD; admin list endpoints
- Applications: student apply, recruiter review/shortlist/hire/reject, admin list
- Analytics: admin charts data (applications/month, categories, placement stats, user growth)

## Phase 4 — Frontend Development

- Public marketing pages (Landing, About, Contact)
- Auth screens with protected routing by role
- Role dashboards with sidebar/navbar, dark mode, skeleton states, toast notifications
- Jobs browser + recruiter posting UI
- Admin analytics charts (Recharts)

## Phase 5 — API Integration

- Axios client with JWT interceptors + refresh
- Service layer (`authService`, `portalService`)
- Vite dev proxy to Django (`/api`, `/media`)

## Phase 6 — Testing

```bash
cd backend
../.venv/Scripts/python manage.py test accounts
```

Extend with integration tests for applications and recruiter flows.

## Phase 7 — Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md).
