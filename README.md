# Ganesh Pachbhai — Production Full-Stack Developer Portfolio

A modern, production-ready full-stack personal developer portfolio for **Ganesh Pachbhai**, built with a decoupled **Django REST Framework backend** and **React.js + Vite frontend**.

The portfolio follows a headless CMS architecture where **Django Admin** acts as the content management system. Portfolio content such as profile information, skills, projects, experience, education, achievements, and contact messages can be managed dynamically without modifying the React source code.

---

## 🌐 Architecture

```text
                         USERS
                           │
                           ▼
                ┌─────────────────────┐
                │   React.js + Vite   │
                │      Frontend       │
                │       Vercel        │
                └──────────┬──────────┘
                           │
                           │ HTTPS REST API
                           ▼
                ┌─────────────────────┐
                │    Django + DRF     │
                │       Backend       │
                │       Render        │
                └──────────┬──────────┘
                           │
                 ┌─────────┴─────────┐
                 ▼                   ▼
        ┌─────────────────┐  ┌──────────────────┐
        │   PostgreSQL    │  │  Cloud Media     │
        │    Database     │  │ Storage / CDN    │
        └─────────────────┘  └──────────────────┘
```

### Development Architecture

```text
React + Vite
    │
    │ REST API
    ▼
Django REST Framework
    │
    ▼
SQLite / PostgreSQL
```

### Production Architecture

```text
React SPA
   ↓
Vercel
   ↓ HTTPS
Django REST API
   ↓
Render
   ↓
PostgreSQL
   ↓
Cloud Media Storage
```

---

# 🛠️ Tech Stack

## Frontend

* **Framework:** React.js 19
* **Build Tool:** Vite
* **Styling:** Vanilla CSS3
* **Design System:** Custom Glassmorphism UI with CSS Variables
* **Icons:** Lucide React + Custom SVG Brand Icons
* **HTTP Client:** Axios
* **Routing:** React Router v7
* **Responsive Design:** Mobile-first responsive layout
* **Accessibility:** Semantic HTML, keyboard navigation, reduced-motion support

## Backend

* **Framework:** Django 6.0
* **API:** Django REST Framework 3.17
* **Database:** SQLite3 for development / PostgreSQL for production
* **CORS:** `django-cors-headers`
* **Rate Limiting:** DRF `ScopedRateThrottle` / `AnonRateThrottle`
* **Production Server:** Gunicorn
* **Static Files:** Production-ready static file configuration
* **Media:** Persistent cloud media storage

## Deployment

* **Frontend:** Vercel
* **Backend:** Render
* **Database:** PostgreSQL
* **Media Storage:** Cloud media storage provider
* **Source Control:** Git + GitHub

---

# ✨ Key Features

## Portfolio

* **Decoupled Architecture**

  * Independent React SPA frontend.
  * Django REST API backend.
  * Frontend and backend can be deployed independently.

* **Dynamic Portfolio Content**

  * Profile
  * Skills
  * Projects
  * Work Experience
  * Education
  * Achievements
  * Contact Messages

* **Headless Django CMS**

  * Django Admin provides content management.
  * Portfolio data can be updated without editing React source code.
  * Supports centralized management of portfolio content.

* **Dynamic Projects**

  * Projects are loaded directly from the backend.
  * Featured projects can be managed through Django Admin.
  * Technology information is dynamically displayed.

* **Technology Filtering**

  * Project filters are generated dynamically from backend project data.
  * No hard-coded project technology list is required.

* **Slug-Based Project Details**

  * Each project has a unique slug.
  * Supports dedicated project detail routes.
  * Project pages include:

    * Overview
    * Technology stack
    * Key features
    * Project images
    * GitHub repository
    * Live project URL

* **Interactive Contact Form**

  * Client-side validation.
  * Server-side validation.
  * API-based submission.
  * Rate throttling.
  * Loading, success, and error states.

* **Resume Management**

  * Resume PDF can be managed through the backend.
  * Resume URL is dynamically resolved.
  * No frontend source-code modification is required when replacing the resume.

* **Media Management**

  * Profile images.
  * Project images.
  * Resume files.
  * Production-ready persistent media storage.

---

# 🎨 UI & UX

The portfolio uses a custom **dark-first glassmorphism design system**.

### UI Features

* Glassmorphism cards
* Background blur effects
* Gradient accents
* Custom CSS variables
* Smooth micro-interactions
* Hover effects
* Responsive layouts
* Custom scrollbars
* Accessible focus states
* Reduced-motion support

### Responsive Support

The interface is designed to work across:

```text
320px
375px
425px
768px
1024px
1280px
1440px
1920px+
```

---

# ♿ Accessibility & SEO

The project includes accessibility and SEO considerations such as:

* Semantic HTML5
* Keyboard navigation
* Accessible interactive elements
* Proper heading hierarchy
* Responsive layouts
* Reduced-motion support
* Descriptive page metadata
* Optimized document structure
* Accessible form states

Reduced-motion support:

```css
@media (prefers-reduced-motion: reduce) {
  /* Reduce or disable non-essential animations */
}
```

---

# 🔌 API Endpoints

| Endpoint                | Method | Access             | Description                                                                                    |
| ----------------------- | ------ | ------------------ | ---------------------------------------------------------------------------------------------- |
| `/api/profile/`         | `GET`  | Public             | Retrieves developer profile information, summary, social URLs, profile image, and resume link. |
| `/api/skills/`          | `GET`  | Public             | Retrieves technical skills grouped by categories with proficiency levels.                      |
| `/api/projects/`        | `GET`  | Public             | Retrieves portfolio projects ordered by feature status and date.                               |
| `/api/projects/<slug>/` | `GET`  | Public             | Retrieves a specific project using its unique slug.                                            |
| `/api/experience/`      | `GET`  | Public             | Retrieves work experience timeline records.                                                    |
| `/api/education/`       | `GET`  | Public             | Retrieves academic background and score details.                                               |
| `/api/achievements/`    | `GET`  | Public             | Retrieves honors, leadership roles, and hackathon achievements.                                |
| `/api/contact/`         | `POST` | Public + Throttled | Submits contact inquiries with server-side validation and rate limiting.                       |

---

# 🗂️ Project Structure

```text
portfolio/
│
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── seed_data.py
│   │
│   ├── <django_project>/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   │
│   └── <apps>/
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── urls.py
│       └── admin.py
│
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example
│   ├── index.html
│   │
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── assets/
│       ├── hooks/
│       ├── App.jsx
│       └── main.jsx
│
├── .gitignore
├── README.md
├── DEPLOYMENT.md
└── DEPLOYMENT_CHECKLIST.md
```

> Replace `<django_project>` and `<apps>` with the actual package/app names used by the project.

---

# 🚀 Local Development Setup

## Prerequisites

Make sure the following are installed:

* Python 3.10+
* Node.js 18+
* npm
* Git

---

## 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd <PROJECT_DIRECTORY>
```

---

# 2. Backend Setup

Navigate to the backend:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv venv
```

### Windows

```bash
venv\Scripts\activate
```

### Linux/macOS

```bash
source venv/bin/activate
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Create your local environment file:

```text
backend/.env
```

Use `backend/.env.example` as the template.

Run migrations:

```bash
python manage.py migrate
```

Seed the initial portfolio data:

```bash
python seed_data.py
```

Create a Django Admin user:

```bash
python manage.py createsuperuser
```

Start the Django server:

```bash
python manage.py runserver
```

Backend API:

```text
http://127.0.0.1:8000/api/
```

Django Admin:

```text
http://127.0.0.1:8000/admin/
```

---

# 3. Frontend Setup

Open a new terminal.

Navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create:

```text
frontend/.env
```

Configure:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/
```

Start the Vite development server:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

# 🔐 Environment Variables

Environment variables are used to keep configuration and sensitive credentials outside the source code.

## Backend

File:

```text
backend/.env.example
```

Example:

```env
SECRET_KEY=your-secret-key
DEBUG=True

ALLOWED_HOSTS=127.0.0.1,localhost

DATABASE_URL=sqlite:///db.sqlite3

CORS_ALLOWED_ORIGINS=http://localhost:5173

CSRF_TRUSTED_ORIGINS=http://localhost:5173

FRONTEND_URL=http://localhost:5173
```

### Production Example

```env
SECRET_KEY=your-production-secret-key
DEBUG=False

ALLOWED_HOSTS=your-backend-domain

DATABASE_URL=your-postgresql-database-url

CORS_ALLOWED_ORIGINS=https://your-frontend-domain

CSRF_TRUSTED_ORIGINS=https://your-frontend-domain

FRONTEND_URL=https://your-frontend-domain
```

If cloud media storage is used, add the provider-specific credentials to the environment.

**Never commit real secrets to GitHub.**

---

# 💻 Frontend Environment Variables

File:

```text
frontend/.env.example
```

Development:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/
```

Production:

```env
VITE_API_BASE_URL=https://your-backend-domain/api/
```

The React application should never depend on hard-coded production or localhost API URLs.

---

# 🛡️ Security

The production configuration is designed around the following principles:

* `DEBUG=False` in production.
* Secrets stored in environment variables.
* CORS restricted to known frontend origins.
* CSRF trusted origins configured explicitly.
* API validation through Django REST Framework serializers.
* Rate limiting for public contact submissions.
* Protected Django Admin.
* Production HTTPS.
* No production credentials committed to Git.
* File upload validation.
* No sensitive backend configuration exposed to React.

---

# 🚢 Production Deployment

## Recommended Deployment Architecture

```text
GitHub
   │
   ├───────────────┐
   ▼               ▼
Vercel           Render
   │               │
   ▼               ▼
React SPA       Django API
                   │
                   ▼
              PostgreSQL
                   │
                   ▼
             Cloud Media
```

### Frontend

Recommended platform:

```text
Vercel
```

Build command:

```bash
npm run build
```

For Vite:

```text
Output Directory: dist
```

Required environment variable:

```env
VITE_API_BASE_URL=https://your-backend-domain/api/
```

---

## Backend

Recommended platform:

```text
Render
```

Build process should install dependencies, collect static files, and run database migrations as appropriate for the deployment configuration.

Typical commands:

```bash
pip install -r requirements.txt
python manage.py collectstatic --noinput
python manage.py migrate
```

Production server:

```bash
gunicorn <django_project>.wsgi:application
```

Replace `<django_project>` with the actual Django project package containing `wsgi.py`.

---

# 🗄️ Production Database

Use **PostgreSQL** for production.

SQLite is suitable for local development but is not recommended as the primary production database for this application.

Production database configuration should be supplied through:

```env
DATABASE_URL=your-postgresql-database-url
```

Before deployment, verify:

```bash
python manage.py makemigrations --check
```

and:

```bash
python manage.py migrate
```

---

# 🖼️ Production Media Storage

Uploaded media should use persistent cloud storage in production.

This includes:

* Profile images
* Project images
* Resume files
* Other uploaded portfolio media

Do not rely on the local filesystem of an ephemeral application server for production uploads.

---

# 🧪 Testing & Verification

## Backend Tests

```bash
cd backend
python manage.py test
```

If the project has a specific application test suite:

```bash
python manage.py test <app_name>
```

---

## Django Production Check

```bash
cd backend
python manage.py check --deploy
```

---

## Migration Check

```bash
python manage.py makemigrations --check
```

---

## Static Files Check

```bash
python manage.py collectstatic --noinput
```

---

## Frontend Production Build

```bash
cd frontend
npm run build
```

On Windows:

```bash
cmd /c npm run build
```

---

# ✅ Production Verification Checklist

### Backend

* [ ] `DEBUG=False`
* [ ] Production `SECRET_KEY` configured
* [ ] PostgreSQL connected
* [ ] Migrations applied
* [ ] Static files configured
* [ ] Media storage configured
* [ ] CORS configured
* [ ] CSRF configured
* [ ] Gunicorn configured
* [ ] `python manage.py check --deploy` reviewed

### Frontend

* [ ] Production API URL configured
* [ ] No localhost API URLs
* [ ] Production build succeeds
* [ ] React Router routes work
* [ ] API errors are handled
* [ ] Loading states work
* [ ] Mobile layout tested

### CMS

* [ ] Django Admin login works
* [ ] Profile can be edited
* [ ] Skills can be edited
* [ ] Projects can be created
* [ ] Projects can be edited
* [ ] Projects can be deleted
* [ ] Experience can be managed
* [ ] Education can be managed
* [ ] Achievements can be managed
* [ ] Contact messages can be viewed

### Media

* [ ] Profile image loads
* [ ] Project images load
* [ ] Resume downloads correctly
* [ ] New image uploads persist after deployment

### Security

* [ ] No secrets committed to Git
* [ ] `.env` excluded from Git
* [ ] Admin access protected
* [ ] API permissions verified
* [ ] Contact endpoint throttling verified
* [ ] File uploads validated
* [ ] HTTPS enabled

---

# 📦 Git & Repository

Before pushing the project to GitHub:

```bash
git status
```

Review all changed files.

Make sure sensitive files are ignored.

Important entries include:

```gitignore
.env
.env.*
!.env.example

venv/
__pycache__/
*.pyc

node_modules/
dist/

*.sqlite3

media/
```

Adjust `.gitignore` according to the project's actual production media strategy.

Then:

```bash
git add .
git commit -m "Prepare full-stack portfolio for production"
git push origin main
```

---

# 📚 Documentation

Additional deployment documentation:

```text
DEPLOYMENT.md
DEPLOYMENT_CHECKLIST.md
```

These documents should contain the environment configuration, hosting setup, deployment commands, and post-deployment verification steps.

---

# 🎯 Project Goals

This portfolio is designed to demonstrate practical full-stack development skills, including:

* React development
* Modern frontend architecture
* REST API integration
* Django development
* Django REST Framework
* Database-driven applications
* CMS development
* Authentication and authorization
* CRUD operations
* API security
* Rate limiting
* File and media management
* Responsive UI development
* Accessibility
* SEO
* Production deployment
* Environment-based configuration
* PostgreSQL
* Git/GitHub
* Cloud deployment

---

# 👨‍💻 Author

## Ganesh Pachbhai

**Full-Stack Developer**

Focused on building modern, scalable, user-friendly web applications using technologies such as:

```text
React.js
JavaScript
HTML5
CSS3
Python
Django
Django REST Framework
PostgreSQL
Git
GitHub
REST APIs
```

---

# 📄 License

This project is a personal developer portfolio.

If you plan to reuse substantial portions of the source code, design, content, or assets, please review the repository's license and attribution requirements first.
