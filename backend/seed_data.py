import os
import django
import datetime

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from portfolio.models import Profile, Skills, Project, Experience, Education, Achievement, ContactMessage

def seed():
    # Profile
    profile, created = Profile.objects.get_or_create(
        id=1,
        defaults={
            "name": "Ganesh Pachbhai",
            "title": "Python & Full-Stack Developer",
            "location": "Nagpur, India",
            "email": "ganeshpachbhai04@gmail.com",
            "phone": "8010179427",
            "bio": "Full-Stack Developer specializing in Python, Django REST Framework, and React.js. Passionate about building robust web applications, scalable REST APIs, and responsive user interfaces.",
            "summary": "Dedicated developer with hands-on experience in full-stack web development, frontend frameworks, and database architecture. Technical Head at College Forum [TechnorIThm].",
            "github_url": "https://github.com/ganeshnpachbhai",
            "linkedin_url": "https://www.linkedin.com/in/ganesh-pachbhai-b341b8272/",
            "profile_image": "profile/Screenshot_2026-08-21_191733.png",
            "resume_file": "resume/Ganesh_Pachbhai_Resume-2.pdf"
        }
    )
    if not created:
        profile.name = "Ganesh Pachbhai"
        profile.title = "Python & Full-Stack Developer"
        profile.location = "Nagpur, India"
        profile.email = "ganeshpachbhai04@gmail.com"
        profile.phone = "8010179427"
        profile.bio = "Full-Stack Developer specializing in Python, Django REST Framework, and React.js. Passionate about building robust web applications, scalable REST APIs, and responsive user interfaces."
        profile.summary = "Dedicated developer with hands-on experience in full-stack web development, frontend frameworks, and database architecture. Technical Head at College Forum [TechnorIThm]."
        profile.github_url = "https://github.com/ganeshnpachbhai"
        profile.linkedin_url = "https://www.linkedin.com/in/ganesh-pachbhai-b341b8272/"
        profile.save()
    print("Profile updated/created.")

    # Education
    education_data = [
        {
            "institution": "Dr. Babasaheb Ambedkar Technological University",
            "degree": "B.Tech in Information Technology",
            "field_of_study": "Information Technology",
            "score": "SGPA: 7.2",
            "description": "Completed B.Tech coursework focusing on data structures, web technologies, database management, and software engineering.",
            "order": 1
        },
        {
            "institution": "Dr. B.R. Ambedkar College",
            "degree": "Higher Secondary",
            "field_of_study": "Science",
            "score": "Percentage: 71.33%",
            "description": "Completed Higher Secondary Certificate (HSC) in Science stream.",
            "order": 2
        }
    ]
    for edu in education_data:
        Education.objects.update_or_create(
            institution=edu["institution"],
            degree=edu["degree"],
            defaults=edu
        )
    print("Education seeded.")

    # Experience
    experience_data = [
        {
            "company": "Saiket Systems",
            "position": "Frontend Development Intern",
            "start_date": datetime.date(2025, 5, 16),
            "end_date": datetime.date(2025, 6, 15),
            "description": "Developed interactive frontend web modules, integrated REST API endpoints, and optimized cross-device layout rendering.",
            "technologies": ["React.js", "JavaScript", "REST APIs", "Tailwind CSS", "Bootstrap"],
            "order": 1
        },
        {
            "company": "Crescentweb Technology",
            "position": "Frontend Development Intern",
            "start_date": datetime.date(2024, 10, 1),
            "end_date": datetime.date(2024, 11, 30),
            "description": "Worked on building client-facing web components, implementing responsive styling, and ensuring cross-browser accessibility.",
            "technologies": ["React.js", "JavaScript", "HTML5", "CSS3", "Git"],
            "order": 2
        }
    ]
    for exp in experience_data:
        Experience.objects.update_or_create(
            company=exp["company"],
            position=exp["position"],
            defaults=exp
        )
    print("Experience seeded.")

    # Achievements
    achievement_data = [
        {
            "title": "Technical Head — College Forum [TechnorIThm]",
            "organization": "TechnorIThm Forum",
            "description": "Served as Technical Head, leading student technical activities, organizing tech symposiums, and conducting coding workshops.",
            "icon": "code",
            "order": 1
        },
        {
            "title": "Participated in Hackathon — JIT 2 Day Startup",
            "organization": "Jhulelal Institute of Technology",
            "description": "Participated in a 48-hour intensive startup hackathon, designing and prototyping an innovative software solution.",
            "icon": "trophy",
            "order": 2
        },
        {
            "title": "Paper Presentation — Maharashtra State Innovation Challenge",
            "organization": "Maharashtra State Innovation Society",
            "description": "Presented technical research paper highlighting novel technology solutions at state innovation challenge level.",
            "icon": "presentation",
            "order": 3
        },
        {
            "title": "1st Runner-up — GWCET Presentation Competition",
            "organization": "GWCET",
            "description": "Secured 1st Runner-Up award in technical paper and project presentation competition.",
            "icon": "award",
            "order": 4
        }
    ]
    for ach in achievement_data:
        Achievement.objects.update_or_create(
            title=ach["title"],
            organization=ach["organization"],
            defaults=ach
        )
    print("Achievements seeded.")

    # Skills
    skill_list = [
        ("Python", "language", "Primary programming language for backend development and automation.", "python", 90, 1),
        ("JavaScript", "language", "Core frontend scripting language for interactive web apps.", "code", 85, 2),
        ("C++", "language", "Object-oriented programming and problem solving.", "code", 70, 3),
        ("SQL", "language", "Database querying, schema design, and data manipulation.", "database", 80, 4),
        ("React.js", "frontend", "Modern UI library for component-based web interfaces.", "layout", 88, 5),
        ("HTML5 & CSS3", "frontend", "Semantic markup and modern CSS styling.", "layout", 92, 6),
        ("Tailwind CSS", "frontend", "Utility-first CSS framework for rapid UI styling.", "palette", 82, 7),
        ("Bootstrap", "frontend", "Responsive UI framework and grid system.", "palette", 80, 8),
        ("Django", "backend", "High-level Python web framework for rapid development.", "server", 88, 9),
        ("Django REST Framework", "backend", "Toolkit for building powerful Web APIs.", "server", 90, 10),
        ("Node.js & Express", "backend", "Event-driven JavaScript runtime for backend services.", "cpu", 72, 11),
        ("SQLite & PostgreSQL", "database", "Relational database engines for persistent storage.", "database", 82, 12),
        ("Git & GitHub", "tools", "Version control, branching, and code collaboration.", "git-branch", 88, 13),
        ("Postman", "tools", "API testing, debugging, and documentation.", "globe", 85, 14),
        ("Vercel", "tools", "Frontend deployment and serverless hosting platform.", "globe", 80, 15),
    ]
    for name, cat, desc, icon, prof, ord_val in skill_list:
        Skills.objects.update_or_create(
            name=name,
            defaults={
                "category": cat,
                "description": desc,
                "icon": icon,
                "proficiency": prof,
                "order": ord_val
            }
        )
    print("Skills seeded.")

    # Projects
    project_data = [
        {
            "title": "Full-Stack Developer Portfolio",
            "slug": "fullstack-developer-portfolio",
            "short_description": "A production-ready developer portfolio powered by Django REST Framework and React.js.",
            "description": "A full-stack personal portfolio application where Django Admin acts as a Content Management System (CMS). Built with a decoupled architecture featuring Django REST Framework APIs, Axios integration, dynamic project detail routing, and interactive contact form with server-side validation.",
            "technologies": ["Django", "Django REST Framework", "React.js", "Vite", "Axios", "SQLite", "Framer Motion"],
            "features": [
                "Decoupled React frontend & Django REST API backend",
                "Content editable via Django Admin CMS without touching code",
                "Dynamic project routing with custom slug lookup",
                "Rate-throttled contact API endpoint with server-side validation",
                "Responsive dark-first UI with modern glassmorphism aesthetic"
            ],
            "github_url": "https://github.com/ganeshnpachbhai",
            "live_url": "",
            "featured": True,
            "order": 1
        }
    ]
    for proj in project_data:
        Project.objects.update_or_create(
            slug=proj["slug"],
            defaults=proj
        )
    print("Projects seeded.")

if __name__ == "__main__":
    seed()
