export const skillCategories = [
  {
    id: "programming",
    title: "Programming Languages",
    subtitle: "Core languages for backend logic, data structures, and algorithms",
    skills: [
      {
        name: "Python",
        level: "Core Language",
        description: "Primary backend language for Django web apps, data manipulation, automation, and REST APIs.",
        highlight: true,
        usedIn: ["WorkWave", "Student Management", "Elite Assistant"]
      },
      {
        name: "JavaScript",
        level: "Web Standard",
        description: "ES6+, asynchronous programming, DOM manipulation, and dynamic frontend interactions.",
        highlight: true,
        usedIn: ["WorkWave", "TechnorIThm Forum", "Portfolio Studio"]
      },
      {
        name: "SQL",
        level: "Query Language",
        description: "Relational database querying, joins, aggregations, schema design, and index optimization.",
        highlight: true,
        usedIn: ["WorkWave", "Student Management"]
      },
      {
        name: "C++",
        level: "Foundational",
        description: "Object-oriented programming, algorithms, memory concepts, and academic problem-solving.",
        highlight: false,
        usedIn: ["Academic Algorithms", "Data Structures"]
      }
    ]
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitle: "Robust server-side frameworks and API architecture",
    skills: [
      {
        name: "Django",
        level: "Primary Framework",
        description: "MVT pattern, ORM modeling, class-based views, authentication, middleware, and admin panel.",
        highlight: true,
        usedIn: ["WorkWave", "Student Management", "Curator Blog"]
      },
      {
        name: "Django REST Framework",
        level: "API Engineering",
        description: "Serializers, viewsets, token authentication, pagination, and building clean RESTful endpoints.",
        highlight: true,
        usedIn: ["API Engineering", "Backend Services"]
      }
    ]
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Modern, responsive, accessible, and user-centric web interfaces",
    skills: [
      {
        name: "React.js",
        level: "Modern UI",
        description: "Component architecture, hooks, state management, client routing, and single-page apps.",
        highlight: true,
        usedIn: ["Portfolio Showcase Studio"]
      },
      {
        name: "Tailwind CSS",
        level: "Utility-First CSS",
        description: "Design systems, responsive utility classes, custom themes, dark mode, and editorial layouts.",
        highlight: true,
        usedIn: ["Portfolio Showcase Studio"]
      },
      {
        name: "Bootstrap 5",
        level: "Grid & Components",
        description: "Rapid prototyping, flexbox grid layouts, modal windows, and responsive form controls.",
        highlight: false,
        usedIn: ["WorkWave", "Curator Blog", "Student Management", "Crescentweb Intern"]
      },
      {
        name: "HTML5 & Semantic Web",
        level: "Core Markup",
        description: "Semantic document structure, accessibility (a11y), SEO tags, and web standards.",
        highlight: false,
        usedIn: ["WorkWave", "TechnorIThm Forum", "Saiket Systems Intern"]
      },
      {
        name: "CSS3 & Modern Layouts",
        level: "Styling & Motion",
        description: "Flexbox, CSS Grid, media queries, animations, transitions, and custom CSS variables.",
        highlight: false,
        usedIn: ["WorkWave", "TechnorIThm Forum", "Saiket Systems Intern"]
      }
    ]
  },
  {
    id: "database",
    title: "Databases & Storage",
    subtitle: "Persistent data modeling, normalization, and relational storage",
    skills: [
      {
        name: "SQLite",
        level: "Embedded SQL",
        description: "Local development database, lightweight embedded storage, testing, and migration workflows.",
        highlight: true,
        usedIn: ["WorkWave", "Curator Blog"]
      },
      {
        name: "SQL / Relational DBs",
        level: "Relational Modeling",
        description: "Entity-relationship modeling, foreign key constraints, ACID compliance, and query tuning.",
        highlight: false,
        usedIn: ["Student Management", "WorkWave"]
      }
    ]
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    subtitle: "Version control, API testing, and deployment platforms",
    skills: [
      {
        name: "Git",
        level: "Version Control",
        description: "Branching strategies, commits, rebasing, merge conflict resolution, and version tracking.",
        highlight: true,
        usedIn: ["All Projects", "Saiket Systems Intern"]
      },
      {
        name: "GitHub",
        level: "Collaboration",
        description: "Remote repositories, pull requests, issue tracking, GitHub Pages, and open source collaboration.",
        highlight: true,
        usedIn: ["All Repositories", "Version Control"]
      },
      {
        name: "Postman",
        level: "API Testing",
        description: "Endpoint testing, request payloads, environment variables, authentication headers, and mock requests.",
        highlight: true,
        usedIn: ["API Verification", "Payload Testing"]
      },
      {
        name: "Vercel / Render",
        level: "Cloud Deployment",
        description: "Continuous deployment for frontend SPAs, backend service hosting, and domain configuration.",
        highlight: false,
        usedIn: ["WorkWave (Render)", "TechnorIThm (Vercel)", "Portfolio (Vercel)"]
      }
    ]
  }
];
