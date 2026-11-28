export const projects = [
  {
    id: "workwave",
    slug: "workwave-job-portal",
    title: "WorkWave — Job Portal",
    tagline: "Full-stack employment portal with dual role-based dashboards and application workflows",
    category: "Full Stack Development",
    filterCategory: "Full Stack",
    categories: ["Full Stack", "Backend", "Frontend", "Python & Django"],
    featured: true,
    year: "2024",
    status: "Completed & Deployed",
    coverImage: "/images/projects/workwave/hero.png",
    githubUrl: "https://github.com/ganeshnpachbhai/Work-Wave",
    liveUrl: "https://work-wave-uy9a.onrender.com/",
    description:
      "A full-stack job portal built with Django and Python that connects job seekers with recruiters through a unified, role-based platform featuring real-time application tracking, resume management, and employer vacancy controls.",
    myContribution:
      "Architected the entire Django backend from schema modeling to production deployment. Engineered the custom User model with role segregation, built the dual-dashboard routing logic, implemented secure PDF resume handling, designed the responsive Bootstrap 5 interface, and deployed the production instance to Render with automated static asset pipelines.",
    technologies: [
      "Python",
      "Django",
      "SQLite",
      "HTML5",
      "CSS3",
      "Bootstrap 5",
      "JavaScript"
    ],
    overview:
      "WorkWave is a production-style web application designed to bridge the gap between job seekers and employers. Built around Django's robust MVT architecture, the system provides distinct experiences for applicants and recruiters, ensuring seamless job posting, intelligent filtering, resume uploading, and status tracking through an intuitive interface.",
    problemStatement:
      "Conventional employment workflows often suffer from scattered communication, lack of application visibility for candidates, and cumbersome candidate screening for hiring managers. Small to medium enterprises need a reliable, self-contained portal where jobs can be posted, tracked, and managed without relying on expensive, third-party recruitment software.",
    solution:
      "WorkWave solves this by providing a unified Django-backed portal with strict role separation. Job seekers can browse verified openings, submit applications with resume documents, and monitor live review statuses. Recruiters gain a dedicated dashboard to publish listings, view submitted candidate dossiers, download attached resumes, and update recruitment stages.",
    userRoles: [
      {
        role: "Job Seeker",
        description: "Can register, manage personal candidate dossiers, upload resumes, search vacancies with multi-attribute filters, apply with custom notes, and track real-time application statuses (Submitted, Under Review, Shortlisted)."
      },
      {
        role: "Employer / Recruiter",
        description: "Can register company profiles, post vacancies with salary/qualification parameters, manage existing openings (edit, activate, archive), inspect applicants, and review/download attached candidate resumes."
      },
      {
        role: "Platform Administrator",
        description: "Full oversight via Django Admin to moderate company listings, manage user permissions, monitor system logs, and enforce portal data compliance."
      }
    ],
    databaseStructure: [
      {
        model: "CustomUser",
        fields: "username, email, password, is_seeker, is_employer, profile_picture, phone, bio",
        purpose: "Extends AbstractUser to provide role-based discrimination and custom candidate/recruiter profile metadata."
      },
      {
        model: "JobPost",
        fields: "employer (FK), title, category (FK), description, requirements, location, salary_min, salary_max, job_type, created_at, is_active",
        purpose: "Stores company vacancy listings, criteria parameters, and active recruitment lifecycle states."
      },
      {
        model: "Application",
        fields: "job (FK), seeker (FK), resume (FileField), cover_letter, status, applied_at, updated_at",
        purpose: "Tracks individual job applications, uploaded candidate PDFs, and recruiters' stage decisions."
      },
      {
        model: "Category",
        fields: "name, slug, description, icon",
        purpose: "Hierarchical classification for technical domains, management, and creative positions."
      }
    ],
    features: [
      "Role-Based Authentication: Distinct registration and authorization paths for Job Seekers and Employers.",
      "Employer Dashboard: Centralized portal to create, edit, activate, or archive job postings and review candidate statistics.",
      "Job Seeker Dashboard: Overview of applied vacancies with real-time status badges (Under Review, Shortlisted, etc.).",
      "Intelligent Search & Filter: Multi-attribute search by job title, location, employment type, and industry category.",
      "Resume File Uploads: Secure resume upload mechanism with file validation and recruiter download access.",
      "Application Workflow: Complete application submission pipeline with cover notes and candidate profile linking.",
      "Granular Access Control: Custom Django view decorators protecting sensitive employer and candidate endpoints.",
      "Responsive UI: Bootstrap 5-driven layout optimized for desktop, tablet, and mobile browsers."
    ],
    screenshots: [
      {
        url: "/images/projects/workwave/hero.png",
        caption: "WorkWave Landing & Search Experience",
        description: "Public landing page featuring prominent search bar, category cards, and call-to-action."
      },
      {
        url: "/images/projects/workwave/employerdashboard.png",
        caption: "Employer Administrative Dashboard",
        description: "Recruiter portal showing active vacancy counts, applicant totals, and quick actions."
      },
      {
        url: "/images/projects/workwave/seekerdashboard.png",
        caption: "Job Seeker Control Center",
        description: "Candidate overview highlighting submitted applications and current review statuses."
      },
      {
        url: "/images/projects/workwave/job-post.png",
        caption: "Job Creation & Publishing Interface",
        description: "Structured form for employers to define job requirements, salary ranges, and criteria."
      },
      {
        url: "/images/projects/workwave/postedjob.png",
        caption: "Employer Vacancy Management",
        description: "Table view of all active company listings with edit, status toggle, and applicant view links."
      },
      {
        url: "/images/projects/workwave/seekerapplication.png",
        caption: "Application Submission Flow",
        description: "Candidate application modal with resume upload and cover letter fields."
      },
      {
        url: "/images/projects/workwave/job-profile.png",
        caption: "Detailed Job Listing View",
        description: "Comprehensive job description page detailing company info, prerequisites, and Apply CTA."
      },
      {
        url: "/images/projects/workwave/seekerprofile.png",
        caption: "Candidate Profile Management",
        description: "Candidate personal details, contact info, and education record management."
      },
      {
        url: "/images/projects/workwave/login.png",
        caption: "Unified Secure Authentication",
        description: "Role-aware login interface with password hashing and session management."
      },
      {
        url: "/images/projects/workwave/signup.png",
        caption: "Role-Based Account Registration",
        description: "Registration workflow allowing users to choose between seeker or recruiter accounts."
      }
    ],
    technicalImplementation: [
      {
        title: "Django MVT Architecture",
        details:
          "Structured using Django's Model-View-Template pattern. Models define relational schemas for Users, JobPosts, and Applications; Class-Based Views handle request processing; and Django templates render server-side markup."
      },
      {
        title: "Custom User Model & Role Permissions",
        details:
          "Extended Django's AbstractUser to include role flags (is_seeker, is_employer). Custom view decorators (`@employer_required`, `@seeker_required`) enforce endpoint security and prevent unauthorized access."
      },
      {
        title: "Relational Data Modeling & ORM Queries",
        details:
          "Designed foreign-key relationships between JobPost and Application models. Utilized `select_related` and `prefetch_related` in querysets to minimize SQL queries and eliminate N+1 lookup overhead."
      },
      {
        title: "Secure Media File Handling",
        details:
          "Implemented Django's FileSystemStorage with strict file-extension validation for PDF resume uploads, ensuring isolated storage and safe download paths for verified recruiters."
      }
    ],
    challengesAndSolutions: [
      {
        challenge: "Role Segregation & Route Hijacking Prevention",
        solution: "Implemented custom Python function decorators `@employer_required` and `@seeker_required` wrapping Django's `user_passes_test` to verify role claims prior to view dispatch."
      },
      {
        challenge: "N+1 Database Query Overhead in Applicant Lists",
        solution: "Refactored ORM queries to utilize `select_related('seeker', 'job')` and `prefetch_related('job__category')`, reducing page queries from 40+ to 3 per view."
      },
      {
        challenge: "Production Media Storage & Cloud Deployment",
        solution: "Configured Render build script with automated `collectstatic`, environment variable segregation for `SECRET_KEY`, and secure media directory permissions."
      }
    ],
    challengesAndLearnings: [
      "Designing a clean dual-role authorization structure that gracefully redirects users to their appropriate dashboard after authentication.",
      "Optimizing complex database queries when recruiters browse multi-candidate lists with attached resumes and historical application status.",
      "Configuring environment variables, static file aggregation (`collectstatic`), and production deployment on Render's cloud platform."
    ],
    metrics: [
      { label: "User Roles", value: "3 Distinct Types" },
      { label: "Core Models", value: "4 Primary Schemas" },
      { label: "Deployment", value: "Render Cloud" },
      { label: "Database", value: "SQLite / SQL" }
    ]
  },
  {
    id: "student-management",
    slug: "student-management-system",
    title: "Student Management System",
    tagline: "Administrative academic record system with full CRUD operations and relational SQL storage",
    category: "Django / Full Stack",
    filterCategory: "Django",
    categories: ["Full Stack", "Backend", "Python & Django"],
    featured: false,
    year: "2024",
    status: "Completed",
    coverImage: "/images/projects/student-management/admindashboard.png",
    githubUrl: "https://github.com/ganeshnpachbhai/Student-Management-System",
    liveUrl: null,
    description:
      "A web-based CRUD administrative management platform built with Django and SQL for academic institutions, allowing staff to securely register students, track profiles, modify records, and maintain structured student archives.",
    myContribution:
      "Designed the relational SQL schema for student profiles, courses, and departments. Built full CRUD generic class-based views in Django with integrated server-side form validation and defensive confirmation dialogs for safe record deletions.",
    technologies: [
      "Python",
      "Django",
      "SQL",
      "HTML5",
      "CSS3",
      "Bootstrap"
    ],
    overview:
      "The Student Management System provides educational administrators with an intuitive digital ledger for academic records. Eliminating paper-based filing, the application features an organized dashboard for tracking enrolled students, querying specific cohorts, updating personal or academic data, and executing controlled deletions.",
    problemStatement:
      "Institutions often face data discrepancies and delays when using spreadsheets or manual paper records to manage student directories. Administrators require a centralized, authenticated interface that guarantees data validation and instantaneous search capability.",
    solution:
      "Engineered a Django web application connected to a relational SQL database. The system provides secure input forms with client and server-side validation, paginated student listings, individual profile views, and safe deletion confirmation workflows.",
    features: [
      "Create: Student registration form with fields for enrollment number, personal information, contact, and branch.",
      "Read: Searchable and sortable student directory with tabular listing and quick action buttons.",
      "View Details: Comprehensive student dossier displaying full academic and contact records.",
      "Update: Pre-populated edit interface for updating student records with instant persistence.",
      "Delete: Protected deletion workflow requiring explicit confirmation to avoid accidental data loss.",
      "Dashboard Metrics: Summary cards displaying total student enrollment and department breakdowns."
    ],
    screenshots: [
      {
        url: "/images/projects/student-management/admindashboard.png",
        caption: "Administrative Dashboard Overview",
        description: "Summary view showing total student counts, recent additions, and administrative navigation."
      },
      {
        url: "/images/projects/student-management/studentlist.png",
        caption: "Comprehensive Student Directory",
        description: "Tabular representation of all student records with search and action triggers."
      },
      {
        url: "/images/projects/student-management/studentdetail.png",
        caption: "Individual Student Dossier",
        description: "Dedicated view presenting complete academic records and profile parameters."
      },
      {
        url: "/images/projects/student-management/addstudent.png",
        caption: "New Student Enrollment Form",
        description: "Validated input form for creating new student records in the SQL database."
      },
      {
        url: "/images/projects/student-management/updatestudent.png",
        caption: "Record Modification Interface",
        description: "Pre-filled form enabling administrators to adjust student information."
      },
      {
        url: "/images/projects/student-management/deletestudent.png",
        caption: "Safe Deletion Confirmation",
        description: "Safeguard screen requesting confirmation before removing student data."
      }
    ],
    technicalImplementation: [
      {
        title: "Django Model Forms",
        details:
          "Employed Django ModelForm classes to tie the Student model directly to HTML forms, providing built-in field validation, error handling, and clean form rendering."
      },
      {
        title: "Relational Database Normalization",
        details:
          "Normalized database schemas to ensure data integrity across student identification, course codes, and contact records without duplication."
      },
      {
        title: "Class-Based Generic Views",
        details:
          "Leveraged ListView, DetailView, CreateView, UpdateView, and DeleteView to write concise, idiomatic, and maintainable Django controller code."
      }
    ],
    challengesAndSolutions: [
      {
        challenge: "Duplicate Enrollment IDs Across Admission Batches",
        solution: "Configured database-level `unique=True` constraint on enrollment IDs accompanied by Django form-level clean methods for immediate user-friendly alerts."
      },
      {
        challenge: "Accidental Record Deletion Risk",
        solution: "Architected a dedicated confirmation view that renders impacted student details before executing the SQL `DELETE` query."
      }
    ],
    challengesAndLearnings: [
      "Implementing robust server-side validation to ensure uniqueness of student registration numbers across batches.",
      "Styling responsive tables in Bootstrap that adapt cleanly to smaller viewport sizes without horizontal clipping.",
      "Structuring clean URL routing schemes for hierarchical object viewing (`/students/<id>/edit`, `/students/<id>/delete`)."
    ],
    metrics: [
      { label: "Core Operations", value: "Complete CRUD" },
      { label: "Validation", value: "Server + Client" },
      { label: "Database", value: "Relational SQL" },
      { label: "Architecture", value: "Django MVT" }
    ]
  },
  {
    id: "curator-blog",
    slug: "curator-blog-project",
    title: "Curator — Blog Post Platform",
    tagline: "Content publishing and editorial platform with category filtering and author management",
    category: "Django Development",
    filterCategory: "Django",
    categories: ["Full Stack", "Backend", "Python & Django"],
    featured: false,
    year: "2024",
    status: "Completed",
    coverImage: "/images/projects/curator/hero-page.png",
    githubUrl: "https://github.com/ganeshnpachbhai/Curator--blogapp",
    liveUrl: null,
    description:
      "A feature-rich content publication platform developed with Django, HTML, CSS, and Bootstrap, enabling writers to create, format, publish, edit, and organize articles across categorized topics with dedicated author profiles.",
    myContribution:
      "Engineered the relational schema connecting Authors, Posts, and Categories. Implemented dynamic slug-based URL dispatching for SEO, created post editing permissions verifying author ownership, and styled the editorial reader layout.",
    technologies: [
      "Django",
      "Python",
      "HTML5",
      "CSS3",
      "Bootstrap"
    ],
    overview:
      "Curator is designed as a modern editorial magazine platform. It gives writers an intuitive environment to draft and publish articles while giving readers a typography-focused browsing experience with category navigation, author biographies, and responsive reader layouts.",
    problemStatement:
      "Content creators often need a streamlined blog engine that provides straightforward drafting, category categorization, and author profiles without the bloat, plugin vulnerabilities, and slow load times of monolithic CMS platforms.",
    solution:
      "Developed a lightweight Django blogging engine with clean models for Posts, Categories, and User Profiles. Incorporated a rich article view, topic-based feeds, author archives, and an editorial UI inspired by modern digital publications.",
    features: [
      "Article Creation & Editing: Writers can draft, update, and format articles with featured cover images.",
      "Category Architecture: Grouping articles by topics such as Technology, Design, and Engineering.",
      "Dedicated Author Profiles: Author biographical cards showcasing their published stories and contact information.",
      "Public Reading Experience: Typography-driven article layout designed for distraction-free reading.",
      "Administrative Moderation: Full Django admin integration for overseeing submissions and managing tags.",
      "Safe Post Deletion: Confirmatory deletion workflow protecting authors from accidental content removal."
    ],
    screenshots: [
      {
        url: "/images/projects/curator/hero-page.png",
        caption: "Curator Editorial Homepage",
        description: "Editorial hero with typography layout, featured article highlight, and header navigation."
      },
      {
        url: "/images/projects/curator/home-page.png",
        caption: "Latest Publications Feed",
        description: "Card grid showcasing published blog entries, read time indicators, and author credits."
      },
      {
        url: "/images/projects/curator/category-page.png",
        caption: "Topic-Based Category Archives",
        description: "Filtered article archive displaying posts categorized under specific subjects."
      },
      {
        url: "/images/projects/curator/viewpost.png",
        caption: "Full Article Reader View",
        description: "Distraction-free article presentation with author metadata, timestamps, and body typography."
      },
      {
        url: "/images/projects/curator/addpost.png",
        caption: "Article Authoring Interface",
        description: "Drafting console for composing new articles, specifying categories, and uploading covers."
      },
      {
        url: "/images/projects/curator/profile-page.png",
        caption: "Author Profile & Story Archive",
        description: "Author profile page featuring biography, avatar, and listing of published stories."
      },
      {
        url: "/images/projects/curator/updatepost-page.png",
        caption: "Post Editing Console",
        description: "Interface allowing article authors to update story content and revise categories."
      },
      {
        url: "/images/projects/curator/deletepost-page.png",
        caption: "Article Deletion Modal",
        description: "Confirmation safety step verifying intent before permanently deleting an article."
      }
    ],
    technicalImplementation: [
      {
        title: "Relational Post & Category Schema",
        details:
          "Configured Django models with ForeignKey relationships between Post, Category, and User, ensuring referential integrity and smooth filtering by slug."
      },
      {
        title: "Django SlugField & Friendly URLs",
        details:
          "Implemented automated slug generation based on article titles using Python's `slugify`, creating clean, SEO-friendly URLs (`/posts/slug-name`)."
      },
      {
        title: "Author Ownership Verification",
        details:
          "Added validation in update and delete views ensuring only the authenticated author of a specific post has permission to modify or delete it."
      }
    ],
    challengesAndSolutions: [
      {
        challenge: "Unauthorized Post Modification",
        solution: "Enforced strict UserPassesTestMixin on UpdateView and DeleteView ensuring `request.user == post.author`."
      },
      {
        challenge: "Article Slug Collisions",
        solution: "Built a custom pre-save signal adding randomized incremental suffixes whenever duplicate article titles generate identical base slugs."
      }
    ],
    challengesAndLearnings: [
      "Managing image uploads and fallback thumbnail displays when articles do not have custom cover photography.",
      "Designing an editorial typography scale in Bootstrap that maintains high legibility across mobile and desktop screens.",
      "Handling URL routing and category lookups efficiently using slug parameters in Django's url dispatcher."
    ],
    metrics: [
      { label: "Content Types", value: "Articles & Categories" },
      { label: "User Profiles", value: "Author Bios" },
      { label: "URL Format", value: "SEO Slugs" },
      { label: "Framework", value: "Django" }
    ]
  },
  {
    id: "forum-website",
    slug: "forum-website-technorithm",
    title: "TechnorIThm — Student Forum Portal",
    tagline: "Responsive departmental community hub connecting IT students with resources, events, and announcements",
    category: "Frontend Development",
    filterCategory: "Frontend",
    categories: ["Frontend"],
    featured: false,
    year: "2024",
    status: "Completed & Deployed",
    coverImage: null, // typographic placeholder composition
    githubUrl: "https://github.com/ganeshnpachbhai/technorithm",
    liveUrl: "https://technorithm.vercel.app",
    description:
      "A fast, responsive community portal built for Information Technology students at Dr. Babasaheb Ambedkar Technological University, facilitating event announcements, study resources, and peer communication.",
    myContribution:
      "As Ex-Technical Head, led frontend development and deployment. Designed the semantic mobile-first HTML/CSS layouts, implemented vanilla JavaScript interactivity, and established the automated Vercel CI/CD pipeline.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Vercel"
    ],
    overview:
      "Developed as the official web presence for the department forum 'TechnorIThm', where Ganesh served as Ex-Technical Head. The website provides students with a single destination to discover upcoming technical events, access academic study notes, review past hackathons, and connect with forum mentors.",
    problemStatement:
      "Academic departments often depend on fragmented WhatsApp groups and notice boards, causing students to miss important event deadlines, workshops, and study material announcements.",
    solution:
      "Created a lightweight, mobile-first web hub deployed continuously on Vercel. With semantic HTML5, modern CSS layouts, and interactive JavaScript tabs, the portal delivers sub-second load times and accessible navigation on any student device.",
    features: [
      "Event Showcase: Highlights upcoming technical workshops, guest lectures, and coding contests.",
      "Department Archives: Information about faculty mentors, technical coordinators, and past forum milestones.",
      "Resource Sharing: Direct download links for previous question papers and curriculum study guides.",
      "Responsive Layout: Mobile-first layout crafted with modern CSS Flexbox and Media Queries.",
      "Continuous Deployment: Automated CI/CD pipeline linked to GitHub repository and deployed on Vercel edge network."
    ],
    screenshots: [],
    technicalImplementation: [
      {
        title: "Semantic HTML5 Structure",
        details:
          "Organized using semantic landmark elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`) to maximize accessibility and assistive device compatibility."
      },
      {
        title: "Lightweight Vanilla JavaScript",
        details:
          "Implemented clean DOM event listeners, smooth scroll triggers, and mobile drawer menu toggles with zero external library overhead."
      },
      {
        title: "Vercel Edge Deployment",
        details:
          "Configured GitHub integration for instant zero-configuration deployments on push, caching assets across Vercel's global CDN."
      }
    ],
    challengesAndSolutions: [
      {
        challenge: "Sub-Second Page Load on Weak Campus Networks",
        solution: "Eliminated heavy JavaScript runtime dependencies and optimized asset sizes, achieving near-perfect 100 Lighthouse performance."
      }
    ],
    challengesAndLearnings: [
      "Achieving consistent rendering across diverse student mobile browsers without relying on heavy CSS frameworks.",
      "Optimizing asset loading to ensure fast performance even over weak mobile network connections on campus."
    ],
    metrics: [
      { label: "Deployment", value: "Vercel Edge" },
      { label: "Performance", value: "100 Lighthouse" },
      { label: "Target Audience", value: "IT Students" },
      { label: "Tech Stack", value: "HTML / CSS / JS" }
    ]
  },
  {
    id: "elite-assistant",
    slug: "elite-desktop-voice-assistant",
    title: "Elite — Desktop Voice Assistant",
    tagline: "Python-driven voice assistant for desktop task automation, voice recognition, and workflow efficiency",
    category: "Desktop Application",
    filterCategory: "Desktop Application",
    categories: ["Desktop Application", "Python & Django"],
    featured: false,
    year: "2024",
    status: "Completed & Verified",
    coverImage: null, // typographic placeholder composition
    githubUrl: "https://github.com/ganeshnpachbhai/Elite",
    liveUrl: null,
    description:
      "A desktop voice assistant program engineered in Python that leverages speech recognition libraries, audio input streams, and system automation scripts to perform voice-directed desktop tasks.",
    myContribution:
      "Engineered the acoustic noise calibration module, structured the modular Python command dispatcher dictionary, and integrated pyttsx3 offline text-to-speech synthesis with Windows system subprocess handlers.",
    technologies: [
      "Python",
      "SpeechRecognition",
      "pyttsx3",
      "OS Automation",
      "Subprocess"
    ],
    overview:
      "Elite is an interactive desktop utility developed in Python to streamline hands-free daily computer operations. By combining acoustic speech recognition with text-to-speech synthesis, the assistant listens for spoken user commands, processes keywords, and triggers local operating system automation or online queries.",
    problemStatement:
      "Performing repetitive desktop tasks like opening applications, searching references, and checking time or notes interrupts developer focus and keyboard workflow.",
    solution:
      "Engineered an extensible Python application that initializes microphone input, filters background acoustic noise, parses natural spoken commands via modular handlers, and speaks back audio confirmation via pyttsx3.",
    features: [
      "Speech Recognition: Microphone input capturing and speech-to-text translation using Python SpeechRecognition.",
      "Text-to-Speech Feedback: Offline speech synthesis utilizing pyttsx3 with adjustable pitch and speech rate.",
      "Application Launcher: Hands-free opening of local system utilities (browser, terminal, code editor).",
      "Information Lookups: Real-time Wikipedia summaries and instant Google search redirection.",
      "System Controls: Querying local time, dates, and triggering controlled workstation functions.",
      "Modular Command Dispatcher: Python dictionary-based command router allowing straightforward addition of new skills."
    ],
    screenshots: [],
    technicalImplementation: [
      {
        title: "Acoustic Noise Calibration",
        details:
          "Implemented `recognizer.adjust_for_ambient_noise(source, duration=1)` to dynamically adapt microphone sensitivity to surrounding background noise levels."
      },
      {
        title: "Pyttsx3 Offline TTS Engine",
        details:
          "Configured pyttsx3 driver to operate without internet connectivity, tuning the speech rate (words per minute) and voice engine properties for natural cadence."
      },
      {
        title: "Command Router Pattern",
        details:
          "Employed modular command pattern using keyword matching and Python functions, isolating web queries, local OS commands, and speech synthesis."
      }
    ],
    challengesAndSolutions: [
      {
        challenge: "Microphone Audio Latency & Inaccurate Recognition",
        solution: "Introduced ambient noise calibration on initialization and implemented threshold checks to eliminate false-trigger background hums."
      }
    ],
    challengesAndLearnings: [
      "Handling microphone latency, silence timeouts, and unpredictable speech-to-text recognition errors cleanly.",
      "Ensuring offline functionality for speech synthesis so core commands operate reliably without network access."
    ],
    metrics: [
      { label: "Language", value: "Python 3" },
      { label: "TTS Engine", value: "pyttsx3" },
      { label: "Recognition", value: "Google Speech API" },
      { label: "Architecture", value: "Modular Dispatcher" }
    ]
  }
];

export const projectCategories = [
  "All",
  "Full Stack",
  "Backend",
  "Frontend",
  "Python & Django",
  "React",
  "Desktop Application"
];

export const popularTechFilters = [
  "All Tech",
  "Python",
  "Django",
  "SQL",
  "JavaScript",
  "Bootstrap",
  "HTML5"
];
