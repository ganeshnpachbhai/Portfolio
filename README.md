<div align="center">

# GANESH.DEV
### Project Showcase Studio & Editorial Developer Portfolio

A bespoke, Earthy Editorial personal portfolio and project showcase studio engineered for **Ganesh Pachbhai**, Python Full Stack Developer.

[![React](https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_3-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![React Router](https://img.shields.io/badge/React_Router_DOM_6-CA4245?style=for-the-badge&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![Lucide Icons](https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)
[![Deployment](https://img.shields.io/badge/Deploy-Vercel_Ready-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![Aesthetic](https://img.shields.io/badge/Aesthetic-Earthy_Editorial-243B2F?style=for-the-badge)](#-design-system--palettes)

<p align="center">
  <a href="#-about-the-project">About</a> •
  <a href="#-key-features">Key Features</a> •
  <a href="#-design-system--palettes">Design System</a> •
  <a href="#-verified-project-showcase">Projects</a> •
  <a href="#-technical-skills-matrix">Skills</a> •
  <a href="#-project-architecture">Architecture</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-customization-guide">Customization</a> •
  <a href="#-deployment">Deployment</a> •
  <a href="#-author--contact">Author</a>
</p>

---

</div>

## 📌 Project Overview

**GANESH.DEV** is a high-performance single-page web application (SPA) created as an authentic, recruiter-friendly project showcase studio. Built for **Ganesh Pachbhai** (Python Full Stack Developer, B.Tech in IT Graduate, and Ex-Technical Head of TechnorIThm), this platform is engineered to break away from standard template layouts, neon cyberpunk aesthetics, and artificial skill bars.

Instead, the website treats software projects like case studies in an architectural publication:
- **Focus on Real Implementation:** Detailed technical breakdowns featuring user roles, database relational schemas, and specific engineering challenges.
- **Earthy Editorial Visual Identity:** A custom design system rooted in Warm Ivory, Forest Green, Terracotta, Muted Mustard, and Charcoal.
- **Zero Mock Data or Fake Progress:** Skills are directly tied to the projects where they were utilized, and contact channels route through legitimate mailto and clipboard protocols.

---

## 📑 Table of Contents

- [📌 Project Overview](#-project-overview)
- [✨ Key Features](#-key-features)
- [🎨 Design System & Palettes](#-design-system--palettes)
- [🚀 Verified Project Showcase](#-verified-project-showcase)
- [🛠️ Tech Stack & Dependencies](#️-tech-stack--dependencies)
- [📸 Screenshots & Interface Previews](#-screenshots--interface-previews)
- [🧠 Technical Skills Matrix](#-technical-skills-matrix)
- [📂 Project Architecture](#-project-architecture)
- [⚡ Getting Started](#-getting-started)
- [⚙️ Customization Guide](#️-customization-guide)
- [🌐 Deployment](#-deployment)
- [🔮 Future Roadmap](#-future-roadmap)
- [💡 Engineering Highlights](#-engineering-highlights)
- [👤 Author & Contact](#-author--contact)
- [📄 License](#-license)

---

## ✨ Key Features

### 1. Dual-Themed Earthy Editorial Engine
- **Three Theme Modes:** Complete support for **Light**, **Dark**, and **System Default** (synced with OS preferences via `matchMedia`).
- **Zero Flash of Unstyled Content (FOUC):** An inline script in `index.html` evaluates the stored theme before CSS paints.
- **Harmonious Night Palette:** A non-pure-black dark palette (`#191B18`) designed for reading comfort with warm ivory accents.

### 2. Recruiter-Centric Project Showcase
- **Dual Multi-Filtering:** Instantly filter projects by **Domain Category** (*Full Stack, Backend, Frontend, Python & Django, Desktop*) and **Technology Stack** (*Django, React, SQLite, Bootstrap, Python, etc.*) with real-time count badges.
- **Detailed Project Dossiers:** Every card displays the project category, concise summary, technology pills, verified repository link, live demo URL (when active), and an explicit **"My Contribution"** overview.
- **Empty State Recovery:** Includes an interactive reset button when no projects match active criteria.

### 3. Comprehensive Case Studies & Schema Visualizations
- **Structured Case Study Pages (`/projects/:slug`):** Dedicated routes for major systems such as **WorkWave — Job Portal**.
- **User Roles Breakdown:** Clear role responsibilities for *Job Seekers*, *Employers*, and *System Administrators*.
- **Database Architecture Matrix:** Complete relational tables detailing models (`CustomUser`, `JobPost`, `Application`, `Category`), schema fields, and architectural purposes.
- **Engineering Challenges & Solutions:** In-depth documentation of real problems faced (role access control, resume PDF validation, deployment static asset pipelines) and the solutions implemented.
- **Interactive Lightbox Gallery:** Click-to-enlarge screenshot viewer with keyboard controls (`Esc`, `ArrowLeft`, `ArrowRight`).

### 4. Project-Linked Technical Skills
- **No Vanity Metrics:** Eliminates arbitrary percentage meters (e.g. *"Python 92%"*).
- **Interactive Project References:** Each skill card (across Languages, Frontend, Backend, Databases, Tools) contains clickable tags linking directly to the projects where that technology was applied.

### 5. Resume & Contact Dispatch
- **Dual Resume Options:** Provides both a direct **"Download Resume"** button and an **"Open in Tab"** action for instant browser evaluation.
- **Direct Mailto Dispatch:** Launches the user's email client with recipient and subject line pre-populated.
- **Instant Copy to Clipboard:** Copies `ganeshnpachbhai04@gmail.com` with responsive visual feedback.
- **Zero Fake Forms:** No mock form submissions that quietly discard user inquiries.

### 6. Accessibility & Performance
- Full keyboard navigation with distinct `focus-visible:ring-2` outlines.
- Strict adherence to `prefers-reduced-motion` across CSS and Framer Motion transitions.
- Dynamic page title and meta description updates via custom React hook [`useDocumentTitle.js`](src/hooks/useDocumentTitle.js).

---

## 🎨 Design System & Palettes

The aesthetic combines the discipline of Swiss typography with warm, organic tones.

### Light Theme (Warm Ivory & Forest)
| Color Name | Hex Token | Visual Role |
| :--- | :--- | :--- |
| **Warm Ivory** | `#F3EBDD` | Main page canvas and clean editorial backdrop |
| **Forest Green** | `#243B2F` | Primary brand accent, headings, and frame borders |
| **Terracotta** | `#C56845` | High-priority CTAs, alert accents, and active indicators |
| **Muted Mustard** | `#D6AE65` | Decorative rules, badges, and highlighted tags |
| **Charcoal** | `#292923` | High-legibility primary body and headline typography |
| **Soft Sage** | `#A7B19A` | Subtle secondary borders and status chips |
| **Light Sand** | `#E7DDCC` | Elevated cards, secondary containers, and plate shadows |

### Dark Theme (Deep Forest & Muted Ivory)
| Color Name | Hex Token | Visual Role |
| :--- | :--- | :--- |
| **Deep Forest Canvas** | `#191B18` | Main page background (prevents eye strain, avoids pure black) |
| **Dark Sand Secondary** | `#222620` | Secondary panel backgrounds and header surfaces |
| **Card Slate Plate** | `#292E27` | Elevated project cards, filter bars, and modal surfaces |
| **Primary Ivory Text** | `#F3EBDD` | High-contrast editorial titles and readable headings |
| **Muted Sage Text** | `#C2C4B8` | Subheadings, article prose, and technical metadata |
| **Accent Sage** | `#A7B19A` | Primary interactive accents and focus indicators |
| **Accent Mustard** | `#D6AE65` | Secondary highlights, category badges, and active pills |
| **Accent Terracotta** | `#C56845` | Action buttons, error tags, and high-emphasis signals |
| **Bespoke Border** | `#41473E` | Distinct architectural borders with crisp definition |

### Typography Rules
- **Headings & Display:** `Playfair Display` & `DM Serif Display` (Expressive, classical serif)
- **Body & Editorial Prose:** `DM Sans` (Clean, highly readable geometric sans-serif)
- **Technical Metadata & Code:** `Space Mono` (Fixed-width clarity for specs, tags, and status chips)

---

## 🚀 Verified Project Showcase

The portfolio showcases five real software projects with verified repositories and functional architectures:

| Project | Category | Primary Tech Stack | Verified Links | Key Architectural Highlight |
| :--- | :--- | :--- | :--- | :--- |
| **WorkWave — Job Portal** | Full Stack | Python, Django, SQLite, Bootstrap 5, JS | [GitHub Repo](https://github.com/ganeshnpachbhai/Work-Wave) • [Live Demo](https://work-wave-uy9a.onrender.com/) | Dual role dashboards (Candidate vs Employer), vacancy lifecycle, resume PDF upload pipeline. |
| **Student Management System** | Full Stack / Django | Python, Django, Relational SQL, Bootstrap | [GitHub Repo](https://github.com/ganeshnpachbhai/Student-Management-System) | Full academic CRUD system, server-side validation, relational data queries. |
| **Curator — Blog Platform** | Django Development | Python, Django MVT, HTML5, CSS3, Bootstrap | [GitHub Repo](https://github.com/ganeshnpachbhai/Curator--blogapp) | Content authoring platform with category taxonomy, author profiles, and responsive reading views. |
| **TechnorIThm Student Forum** | Frontend | HTML5, CSS3, JavaScript, Vercel | [GitHub Repo](https://github.com/ganeshnpachbhai/technorithm) • [Live Demo](https://technorithm.vercel.app) | Official portal for Information Technology forum; workshop announcements and academic materials. |
| **Elite — Voice Assistant** | Desktop Automation | Python, SpeechRecognition, pyttsx3, OS APIs | [GitHub Repo](https://github.com/ganeshnpachbhai/Elite) | Local acoustic noise calibration, offline TTS voice synthesis, application launcher. |

---

## 🛠️ Tech Stack & Dependencies

The application is built strictly as a client-side frontend project using modern, lightweight web technologies:

| Package / Technology | Version | Purpose & Architectural Role |
| :--- | :--- | :--- |
| **React** | `^18.3.1` | Core UI library, component architecture, hooks, and virtual DOM |
| **Vite** | `^6.1.0` | Next-generation frontend build tooling and hot module replacement (HMR) |
| **JavaScript (ES2022)** | ES6+ | Modern functional programming, async state, and data models |
| **Tailwind CSS** | `^3.4.17` | Utility-first styling engine extended with bespoke Earthy Editorial themes |
| **Framer Motion** | `^11.18.2` | Declarative page transitions and layout animations |
| **React Router DOM** | `^6.28.1` | Client-side routing, code-split lazy routes, and dynamic URL params (`:slug`) |
| **Lucide React** | `^0.474.0` | Accessible, tree-shakeable SVG icons |
| **clsx** | `^2.1.1` | Utility for constructing conditional className strings |
| **tailwind-merge** | `^2.6.0` | Safely merges conflicting Tailwind CSS utility classes |
| **PostCSS & Autoprefixer** | `^8.4.49` / `^10.4.20` | CSS transformations and cross-browser vendor prefixing |

---

## 📸 Screenshots & Interface Previews

### Verified Project Visuals & Screenshots

<div align="center">

| WorkWave — Recruiter Portal | Curator — Publication Platform |
| :---: | :---: |
| <img src="public/images/projects/workwave/hero.png" width="460" alt="WorkWave Job Portal Screenshot" /> | <img src="public/images/projects/curator/home-page.png" width="460" alt="Curator Blog Platform Screenshot" /> |
| *Job seeker search, role management, and vacancy listing interface* | *Content curation engine, topic filtering, and author dossiers* |

| Student Management System | Author Profile & Dossier |
| :---: | :---: |
| <img src="public/images/projects/student-management/admindashboard.png" width="460" alt="Student Management Admin Dashboard" /> | <img src="public/images/profile/ganesh-profile.jpeg" width="300" alt="Ganesh Pachbhai Portrait" /> |
| *Relational academic record tables and administration views* | *Ganesh Pachbhai — Python Full Stack Developer* |

</div>

### Documentation Screenshots Directory
For full-page captures of the live portfolio website (Light Hero, Dark Hero, Case Study View, and Mobile Drawer), please consult the dedicated [`screenshots/`](screenshots/) directory:
- [`screenshots/README.md`](screenshots/README.md) details the required filenames, standard dimensions (1920×1080 and 390×844), and guidelines for adding new captures.

---

## 🧠 Technical Skills Matrix

Skills in GANESH.DEV are linked directly to working projects rather than represented by arbitrary percentage bars:

<details open>
<summary><strong>1. Programming Languages</strong></summary>

| Technology | Category | Demonstrated In Projects |
| :--- | :--- | :--- |
| **Python** | Backend & Scripting | WorkWave, Student Management System, Curator, Elite Desktop Assistant |
| **JavaScript (ES6+)** | Frontend & UI Logic | GANESH.DEV Portfolio, WorkWave, TechnorIThm Student Forum |
| **SQL** | Relational Database | WorkWave, Student Management System |
| **HTML5 & CSS3** | Semantic Markup & Styling | WorkWave, Curator, TechnorIThm, Student Management System |

</details>

<details open>
<summary><strong>2. Backend & Architecture</strong></summary>

| Technology | Architectural Focus | Demonstrated In Projects |
| :--- | :--- | :--- |
| **Django Framework** | MVT Pattern, ORM, Forms | WorkWave, Student Management System, Curator |
| **Authentication & Auth** | Role-Based Access Control (RBAC) | WorkWave (CustomUser model, `@login_required` decorators) |
| **REST API Concepts** | Data exchange & API architecture | WorkWave, Student Management System |
| **Database Design** | Foreign Keys, Relational Modeling | WorkWave, Student Management System |

</details>

<details open>
<summary><strong>3. Frontend & Styling</strong></summary>

| Technology | Scope | Demonstrated In Projects |
| :--- | :--- | :--- |
| **React.js (v18)** | Component Architecture, State, Hooks | GANESH.DEV Project Showcase Studio |
| **Tailwind CSS** | Custom Tokens, Dual Dark/Light Themes | GANESH.DEV Project Showcase Studio |
| **Bootstrap 5** | Responsive Grids, Modals, Forms | WorkWave, Student Management System, Curator |
| **Responsive Web Design** | Mobile-first layouts & Viewport tuning | All Projects |

</details>

<details>
<summary><strong>4. Tools, Databases & DevOps</strong></summary>

| Tool | Application |
| :--- | :--- |
| **SQLite / PostgreSQL** | Relational data persistence and querying |
| **Git & GitHub** | Version control, branch management, collaborative workflows |
| **VS Code** | Primary development environment and debugging |
| **Postman** | API inspection and request validation |
| **Vercel & Render** | Frontend SPA hosting and backend deployment pipelines |

</details>

---

## 📂 Project Architecture

```
Portfolio/
├── public/
│   ├── favicon.svg                  # Custom studio monogram favicon
│   ├── resume.pdf                   # Official verified resume (Ganesh Pachbhai)
│   ├── profile.png                  # Profile portrait fallback asset
│   └── images/
│       ├── profile/
│       │   └── ganesh-profile.jpeg  # High-resolution author photograph
│       └── projects/
│           ├── workwave/            # 11 screenshots (hero, dashboards, job post)
│           ├── curator/             # 9 screenshots (homepage, add post, view)
│           └── student-management/  # 6 screenshots (admin dashboard, list, edit)
├── screenshots/
│   └── README.md                    # Specifications for capturing portfolio UI states
├── src/
│   ├── components/
│   │   ├── Button.jsx               # Editorial button variants with focus rings
│   │   ├── ContactModal.jsx         # Accessible mailto composer & copy feedback modal
│   │   ├── EditorialBadge.jsx       # Status chips and category indicator badges
│   │   ├── Footer.jsx               # Dual-theme footer with status indicator
│   │   ├── Navbar.jsx               # Responsive sticky navbar with theme & resume CTAs
│   │   ├── ProjectCard.jsx          # Dossier card with contribution & tech pills
│   │   ├── ProjectFilter.jsx        # Dual-tier category & technology filter system
│   │   ├── ScrollToTop.jsx          # Route transition scroll-reset coordinator
│   │   ├── SectionHeading.jsx       # Serif heading with editorial decorative rules
│   │   ├── SkillGroup.jsx           # Categorized skill cards with project cross-links
│   │   ├── ThemeToggle.jsx          # Animated Light / Dark / System dropdown toggle
│   │   └── Timeline.jsx             # Dual-theme vertical experience timeline
│   ├── context/
│   │   └── ThemeContext.jsx         # Context provider handling theme switching & persistence
│   ├── data/
│   │   ├── experience.js            # Internships, degree qualifications, and leadership
│   │   ├── projects.js              # Full project data, schema models, and challenges
│   │   ├── siteConfig.js            # Author contact info, bio, and studio metadata
│   │   └── skills.js                # Categorized technical competencies & project links
│   ├── hooks/
│   │   └── useDocumentTitle.js      # Dynamic document title and meta tag manager
│   ├── pages/
│   │   ├── About.jsx                # Extended biography, philosophy, and education
│   │   ├── Experience.jsx           # Internships and leadership dossier
│   │   ├── Home.jsx                 # Editorial hero, featured case studies, and skills
│   │   ├── NotFound.jsx             # Themed 404 error page with route recovery
│   │   ├── ProjectDetails.jsx       # In-depth case study with roles, schema & lightbox
│   │   └── Projects.jsx             # Comprehensive project catalogue with dual filters
│   ├── sections/
│   │   ├── AboutPreview.jsx         # Condensed about teaser on homepage
│   │   ├── ContactSection.jsx       # High-contrast recruiter contact billboard
│   │   ├── ExperiencePreview.jsx    # Experience teaser on homepage
│   │   ├── FeaturedProjects.jsx     # Top project showcase on homepage
│   │   ├── Hero.jsx                 # Editorial asymmetric hero with photo & CTAs
│   │   └── Skills.jsx               # Skills architecture manifesto and groups
│   ├── App.jsx                      # Root application component with lazy-loaded routes
│   ├── index.css                    # Tailwind directives, CSS variables & typography
│   └── main.jsx                     # Vite entry point mounting App and ThemeProvider
├── index.html                       # HTML5 entry with anti-flash script & OpenGraph tags
├── package.json                     # Dependencies, scripts, and project metadata
├── postcss.config.js                # PostCSS configuration for Tailwind CSS
├── tailwind.config.js               # Tailwind configuration with custom Earthy palettes
├── vercel.json                      # Vercel SPA routing rewrites configuration
└── vite.config.js                   # Vite configuration with React plugin
```

---

## ⚡ Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites

Ensure you have the following installed:
- **Node.js:** `v18.0.0` or higher ([Download Node.js](https://nodejs.org/))
- **npm:** `v9.0.0` or higher (comes bundled with Node.js)
- **Git:** ([Download Git](https://git-scm.com/))

### Installation & Local Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ganeshnpachbhai/Portfolio.git
   ```

2. **Navigate into the project directory:**
   ```bash
   cd Portfolio
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

5. **Compile a production build:**
   ```bash
   npm run build
   ```
   The optimized production bundle will be generated in the `dist/` directory.

6. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

---

## ⚙️ Customization Guide

If you are a developer looking to adapt this portfolio studio for your own showcase, configure the following files:

| Area to Customize | Target File | What to Update |
| :--- | :--- | :--- |
| **Personal Info & Bio** | [`src/data/siteConfig.js`](src/data/siteConfig.js) | Name, title, email, phone number, location, bio, and social media handles. |
| **Profile Photograph** | [`public/images/profile/`](public/images/profile/) | Place your image here and update the `profileImage` path in `siteConfig.js`. |
| **Projects & Case Studies** | [`src/data/projects.js`](src/data/projects.js) | Titles, descriptions, live demo links, repository URLs, schemas, roles, and challenges. |
| **Skills & Project Links** | [`src/data/skills.js`](src/data/skills.js) | Technical skills list and the `usedIn` array matching your project slugs. |
| **Experience & Education** | [`src/data/experience.js`](src/data/experience.js) | Work experience, company names, dates, degrees, institutions, and achievements. |
| **Resume File** | [`public/resume.pdf`](public/resume.pdf) | Replace with your own PDF document (keep filename as `resume.pdf`). |
| **Color Palette** | [`tailwind.config.js`](tailwind.config.js) & [`src/index.css`](src/index.css) | Modify the light (`earth`) and dark (`earthDark`) hex color variables. |

---

## 🌐 Deployment

The application is optimized for zero-configuration static deployment on **Vercel**:

### Deploying to Vercel

1. Push your repository to GitHub.
2. Log in to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import your `Portfolio` repository.
4. Verify the build settings:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **"Deploy"**.

### Single-Page Application (SPA) Routing
To ensure that client-side routes (like `/projects`, `/about`, and `/projects/workwave-job-portal`) do not throw 404 errors on browser refresh, this project includes a [`vercel.json`](vercel.json) rewrite rule:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

> [!NOTE]
> This application is strictly frontend-based. No backend database connection strings, server environments, or third-party secret keys are required for deployment.

---

## 🔮 Future Roadmap

The following enhancements are planned for future releases of GANESH.DEV:

- [ ] **Technical Blog Engine:** A lightweight, client-side Markdown reader to publish technical tutorials and engineering notes.
- [ ] **Interactive Schema Visualizer:** An interactive SVG/Canvas graph renderer for relational database models on case study pages.
- [ ] **Live Search Bar:** Client-side instant keyword search across all projects, case studies, and technical skill descriptions.
- [ ] **Automated CI/CD Workflow:** GitHub Actions pipeline to run automated linting, link checks, and build validation on every pull request.

---

## 💡 Engineering Highlights

Building this studio provided practical experience in key frontend and software engineering areas:

1. **State & DOM Synchronization:** Implemented an anti-flash theme resolution algorithm that guarantees synchronous CSS application before browser render, eliminating theme flickering on reload.
2. **Accessible Component Architecture:** Built reusable modals, dropdowns, and lightboxes with keyboard trap management, ARIA landmark semantics, and distinct focus rings.
3. **Data-Driven UI:** Created centralized JavaScript data models that power multi-filter catalogs, dynamic routing, and cross-referenced skill matrices without repetitive markup.
4. **Editorial Design Engineering:** Translated print publication layout concepts (asymmetric columns, large serif typography, and balanced white space) into a fully responsive, mobile-first web system.

---

## 👤 Author & Contact

**Ganesh Pachbhai**  
*Python Full Stack Developer • B.Tech in Information Technology Graduate • Ex-Technical Head of TechnorIThm*  
Nagpur, Maharashtra, India

- **Email:** [ganeshnpachbhai04@gmail.com](mailto:ganeshnpachbhai04@gmail.com)
- **LinkedIn:** [linkedin.com/in/ganesh-pachbhai-b341b8272](https://www.linkedin.com/in/ganesh-pachbhai-b341b8272/)
- **GitHub:** [@ganeshnpachbhai](https://github.com/ganeshnpachbhai)
- **Resume:** [Download Resume (PDF)](public/resume.pdf)

---

## 📄 License

This repository currently does not have an open-source license. All rights are reserved by **Ganesh Pachbhai**.

You are welcome to inspect the architecture, review the code, and clone the repository for personal evaluation and educational study. Commercial redistribution or republishing of the content and imagery without attribution is not permitted.
