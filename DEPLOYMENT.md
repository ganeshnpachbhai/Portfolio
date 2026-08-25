# Full-Stack Portfolio Deployment Guide

This guide details the complete production deployment process for the **Django REST Framework backend** (hosted on **Render** with **PostgreSQL** & optional **Cloudinary** media storage) and the **React + Vite frontend** (hosted on **Vercel**).

---

## 1. Production Architecture

```text
                    ┌─────────────────────┐
                    │   React Frontend    │
                    │       Vercel        │
                    └──────────┬──────────┘
                               │
                               │ HTTPS REST API (JWT)
                               ▼
                    ┌─────────────────────┐
                    │ Django REST API     │
                    │       Render        │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │    PostgreSQL       │
                    │ Production Database │
                    └─────────────────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Cloud Media Storage │
                    │    Cloudinary       │
                    └─────────────────────┘
```

---

## 2. Backend Deployment (Render + PostgreSQL)

### Step A: Create PostgreSQL Database on Render
1. Log in to [Render Dashboard](https://dashboard.render.com/).
2. Click **New +** → **PostgreSQL**.
3. Set **Name**: `ganesh-portfolio-db`.
4. Set **Database Name**: `ganesh_portfolio`.
5. Set **User**: `ganesh_user`.
6. Region: Choose the region closest to your users.
7. Click **Create Database**.
8. Copy the **Internal Database URL** or **External Database URL**.

### Step B: Create Web Service on Render
1. Click **New +** → **Web Service**.
2. Connect your GitHub repository (`d:/Portfolio`).
3. Set **Root Directory**: `backend`
4. Set **Runtime**: `Python 3`
5. Set **Build Command**: `./build.sh`
6. Set **Start Command**: `gunicorn config.wsgi:application --bind 0.0.0.0:$PORT`
7. Add Environment Variables under **Environment**:

| Variable Name | Example / Production Value |
|---|---|
| `PYTHON_VERSION` | `3.11.9` |
| `DEBUG` | `False` |
| `SECRET_KEY` | *(Click 'Generate' or enter a strong secret key)* |
| `DATABASE_URL` | `postgres://ganesh_user:password@host.render.com/ganesh_portfolio` |
| `ALLOWED_HOSTS` | `ganesh-portfolio-backend.onrender.com,yourdomain.com` |
| `CORS_ALLOWED_ORIGINS` | `https://ganesh-portfolio.vercel.app,https://yourdomain.com` |
| `CSRF_TRUSTED_ORIGINS` | `https://ganesh-portfolio.vercel.app,https://yourdomain.com` |
| `FRONTEND_URL` | `https://ganesh-portfolio.vercel.app` |
| `CLOUDINARY_CLOUD_NAME` | *(Optional: Cloudinary Cloud Name)* |
| `CLOUDINARY_API_KEY` | *(Optional: Cloudinary API Key)* |
| `CLOUDINARY_API_SECRET` | *(Optional: Cloudinary API Secret)* |

8. Click **Deploy Web Service**.
9. Note down your backend URL (e.g. `https://ganesh-portfolio-backend.onrender.com`).

---

## 3. Frontend Deployment (Vercel)

### Step A: Import Project into Vercel
1. Log in to [Vercel Dashboard](https://vercel.com/).
2. Click **Add New...** → **Project**.
3. Import your GitHub repository (`d:/Portfolio`).
4. Set **Root Directory**: `frontend`
5. Set **Framework Preset**: `Vite`
6. Set **Build Command**: `npm run build`
7. Set **Output Directory**: `dist`

### Step B: Configure Environment Variables
Under **Environment Variables**, add:

| Key | Value |
|---|---|
| `VITE_API_BASE_URL` | `https://ganesh-portfolio-backend.onrender.com/api/` |

8. Click **Deploy**.

---

## 4. Post-Deployment Verification Checklist

Once both services are deployed:

- [ ] **Public Homepage**: Visit `https://your-portfolio.vercel.app/` and verify hero, about, skills, projects, experience, education, achievements, and contact sections render smoothly.
- [ ] **SPA Routing**: Directly visit `https://your-portfolio.vercel.app/projects` and refresh to verify `vercel.json` rewrite works without 404 errors.
- [ ] **API Connection**: Open Developer Tools → Network tab to confirm REST requests hit `https://your-backend.onrender.com/api/`.
- [ ] **CMS Admin Login**: Visit `https://your-portfolio.vercel.app/admin/login` and log in with admin credentials.
- [ ] **CMS CRUD & Image Upload**: Test creating/updating a project and uploading an image. Confirm image is saved and rendered on public portfolio.
- [ ] **Contact Form Submission**: Submit a message through the contact form and verify throttle limits and successful message creation.
