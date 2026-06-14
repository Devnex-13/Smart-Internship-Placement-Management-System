# Smart Internship & Placement Management System (SIPMS)

Production-ready full-stack portal for students, recruiters, and admins.

## Tech Stack

| Layer | Technologies |
|-------|----------------|
| Frontend | React, TypeScript, Tailwind CSS, Vite, React Query, Recharts |
| Backend | Django 4.2, Django REST Framework, SimpleJWT |
| Database | MySQL (PyMySQL driver) with SQLite dev fallback |
| Auth | JWT + role-based access control |

## Project Structure

```
Smart_Internship_&_Palcement_Management_System/
├── backend/
│   ├── config/                 # Django settings, URLs, exception handler
│   ├── accounts/               # User, JWT auth, notifications
│   ├── students/               # Profiles, skills, resume intelligence
│   ├── recruiters/             # Company profiles
│   ├── jobs/                   # Jobs & internships
│   ├── applications/           # Application lifecycle
│   ├── analytics/              # Admin dashboards
│   ├── media/                  # Uploaded resumes & images
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── components/         # UI + layout + protected routes
│       ├── contexts/           # Auth + theme
│       ├── hooks/              # (extend as needed)
│       ├── pages/              # Landing, auth, dashboards
│       ├── services/           # API service layer
│       └── types/              # TypeScript contracts
└── docs/
    ├── PHASES.md
    ├── DATABASE_ER.md
    ├── API.md
    └── DEPLOYMENT.md
```

## Quick Start

### Backend

```bash
cd backend
python -m venv ../.venv
../.venv/Scripts/pip install -r requirements.txt
copy .env.example .env
../.venv/Scripts/python manage.py migrate
../.venv/Scripts/python manage.py createsuperuser
../.venv/Scripts/python manage.py runserver
```

API docs: [http://127.0.0.1:8000/api/docs/](http://127.0.0.1:8000/api/docs/)

### Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

App: [http://127.0.0.1:5173](http://127.0.0.1:5173)

### MySQL Configuration

1. Create database: `CREATE DATABASE sipms_db CHARACTER SET utf8mb4;`
2. In `backend/.env` set:

```env
USE_SQLITE_FALLBACK=False
DB_ENGINE=mysql
DB_NAME=sipms_db
DB_USER=root
DB_PASSWORD=your_password
DB_HOST=127.0.0.1
DB_PORT=3306
```

3. Run migrations again.

## Phase Delivery Map

See [docs/PHASES.md](docs/PHASES.md) for architecture, ER diagram references, integration, testing, and deployment phases.

## Roles

- **Student**: profile, resume upload, apply, track applications, AI recommendations
- **Recruiter**: company profile, post/edit/delete jobs & internships, applicant pipeline
- **Admin**: analytics, users, jobs, applications, recruiters

## License

MIT (adjust for your institution).
