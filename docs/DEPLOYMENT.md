# Deployment Guide

## 1. Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `SECRET_KEY` | Django secret key |
| `DEBUG` | `False` in production |
| `ALLOWED_HOSTS` | Comma-separated domains |
| `USE_SQLITE_FALLBACK` | `False` for MySQL production |
| `DB_*` | MySQL connection settings |
| `CORS_ALLOWED_ORIGINS` | Frontend origin(s) |
| `FRONTEND_URL` | Used in password reset links |
| `EMAIL_BACKEND` | SMTP backend in production |

### Frontend (`frontend/.env`)

| Variable | Description |
|----------|-------------|
| `VITE_API_BASE_URL` | e.g. `https://api.yourdomain.com/api` |

## 2. MySQL Production Setup

```sql
CREATE DATABASE sipms_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'sipms_user'@'%' IDENTIFIED BY 'strong-password';
GRANT ALL PRIVILEGES ON sipms_db.* TO 'sipms_user'@'%';
FLUSH PRIVILEGES;
```

Install server dependencies (Ubuntu example):

```bash
sudo apt install python3-venv nginx mysql-server
```

## 3. Backend (Gunicorn + systemd)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt gunicorn
python manage.py collectstatic --noinput
python manage.py migrate
gunicorn config.wsgi:application --bind 0.0.0.0:8000
```

Recommended: run behind Nginx reverse proxy with HTTPS (Let's Encrypt).

## 4. Frontend

```bash
cd frontend
npm ci
npm run build
```

Serve `frontend/dist` via Nginx static hosting or CDN.

## 5. Security Checklist

- Set `DEBUG=False`
- Restrict `CORS_ALLOWED_ORIGINS`
- Use secure JWT lifetimes and HTTPS only
- Store media in object storage (S3/Azure Blob) for scale
- Enable MySQL automated backups
- Configure SMTP for real email notifications

## 6. CI/CD Suggestion

1. Lint + test backend (`manage.py test`)
2. Build frontend (`npm run build`)
3. Deploy artifacts to app server
4. Run migrations as release step
