# API Documentation

Base URL: `http://127.0.0.1:8000/api`

Interactive Swagger UI: `/api/docs/`
OpenAPI schema: `/api/schema/`

## Authentication

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/auth/register/` | Public |
| POST | `/auth/login/` | Public |
| POST | `/auth/token/refresh/` | Public |
| GET | `/auth/me/` | Authenticated |
| POST | `/auth/change-password/` | Authenticated |
| POST | `/auth/forgot-password/` | Public |
| POST | `/auth/reset-password/` | Public |
| GET | `/auth/notifications/` | Authenticated |

JWT header: `Authorization: Bearer <access_token>`

## Students

| Method | Endpoint | Role |
|--------|----------|------|
| GET/PATCH | `/students/profile/` | Student |
| GET | `/students/dashboard/` | Student |
| GET/POST | `/students/skills/` | Student |
| DELETE | `/students/skills/{id}/` | Student |
| CRUD | `/students/projects/` | Student |
| CRUD | `/students/certifications/` | Student |
| CRUD | `/students/education/` | Student |
| CRUD | `/students/experience/` | Student |
| GET | `/students/resume-score/` | Student |
| GET | `/students/skill-gap/?job_id=` | Student |
| GET | `/students/recommendations/` | Student |

## Recruiters

| Method | Endpoint | Role |
|--------|----------|------|
| GET/PATCH | `/recruiters/profile/` | Recruiter |
| GET | `/recruiters/dashboard/` | Recruiter |

## Jobs & Internships

| Method | Endpoint | Role |
|--------|----------|------|
| GET | `/jobs/` | Public |
| GET | `/jobs/{id}/` | Public |
| GET | `/internships/` | Public |
| GET | `/internships/{id}/` | Public |
| GET/POST | `/recruiter/jobs/` | Recruiter |
| GET/PATCH/DELETE | `/recruiter/jobs/{id}/` | Recruiter |
| GET/POST | `/recruiter/internships/` | Recruiter |
| GET/PATCH/DELETE | `/recruiter/internships/{id}/` | Recruiter |

Query params: `search`, `category`, `work_mode`, `location`, `ordering`, `page`.

## Applications

| Method | Endpoint | Role |
|--------|----------|------|
| GET/POST | `/applications/` | Student |
| GET | `/applications/recruiter/` | Recruiter |
| GET | `/applications/recruiter/students/{student_id}/profile/` | Recruiter |
| PATCH | `/applications/recruiter/{id}/status/` | Recruiter |
| POST | `/applications/recruiter/bulk-action/` | Recruiter |
| GET | `/applications/admin/` | Admin |
| GET/PATCH/DELETE | `/applications/admin/{id}/` | Admin |

Application statuses: `applied`, `under_review`, `shortlisted`, `selected`, `rejected`.

## Admin management

| Method | Endpoint | Role |
|--------|----------|------|
| GET | `/admin/dashboard/` | Admin |
| PATCH | `/admin/account/` | Admin (change own email/password) |
| GET | `/admin/users/?role=&is_active=` | Admin |
| GET/PATCH/DELETE | `/admin/users/{id}/` | Admin |
| GET | `/admin/recruiters/?is_verified=` | Admin |
| PATCH/DELETE | `/admin/recruiters/{id}/` | Admin (`is_verified`, `user_is_active`) |
| GET | `/admin/students/?is_active=` | Admin |
| GET/PATCH/DELETE | `/admin/students/{id}/` | Admin |
| GET | `/admin/jobs/` | Admin |
| GET/PATCH/DELETE | `/admin/jobs/{id}/` | Admin |
| GET | `/admin/internships/` | Admin |
| GET/PATCH/DELETE | `/admin/internships/{id}/` | Admin |

**Superuser CLI** (change email/password on server):

```bash
python manage.py change_superuser --email old@admin.com --new-email new@admin.com --password "NewPass123!"
```

## Error Format

```json
{
  "success": false,
  "errors": {"field": ["message"]},
  "message": "Optional detail"
}
```
