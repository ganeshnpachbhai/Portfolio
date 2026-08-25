# Deployment Checklist

## Backend (Django + Render)
- [x] Production settings configured in `backend/config/settings.py`
- [x] `DEBUG` environment-controlled (defaults to `False` in prod)
- [x] `SECRET_KEY` pulled from environment variable
- [x] PostgreSQL database support via `dj-database-url` and `psycopg2-binary`
- [x] Migrations verified (`python manage.py makemigrations --check` passed)
- [x] Static files configured with WhiteNoise (`STATIC_ROOT = BASE_DIR / 'staticfiles'`)
- [x] Media storage configured with Cloudinary support fallback
- [x] CORS configured via environment `CORS_ALLOWED_ORIGINS`
- [x] CSRF configured via environment `CSRF_TRUSTED_ORIGINS`
- [x] Gunicorn configured as production WSGI server
- [x] Production system check passes (`python manage.py check`)
- [x] Deployment build script created (`backend/build.sh`)

## Frontend (React + Vercel)
- [x] Production API URL configured via `import.meta.env.VITE_API_BASE_URL`
- [x] No hardcoded localhost URLs in production API services
- [x] Production build succeeds (`npm run build` completed in 949ms with 0 errors)
- [x] Vercel single-page application route rewrites configured (`frontend/vercel.json`)
- [x] Environment variables documented (`frontend/.env.example`)
- [x] Error and loading states tested across all API screens

## Security
- [x] Sensitive files ignored in `.gitignore` (`.env`, `db.sqlite3`, `staticfiles`)
- [x] Admin routes protected with JWT authentication
- [x] DRF API permissions and throttling enabled
- [x] Production DEBUG disabled settings configured
- [x] HTTPS security headers configured when `DEBUG=False`

## Deployment Readiness
- [x] GitHub repository cleaned
- [x] Render Blueprint configuration created (`render.yaml`)
- [x] Frontend Vercel configuration created (`frontend/vercel.json`)
- [x] Comprehensive deployment documentation written (`DEPLOYMENT.md`)
