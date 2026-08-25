from django.test import TestCase
from django.urls import reverse
from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.test import APIClient
from .models import Profile, Skills, Project, Experience, Education, Achievement, ContactMessage
import datetime

class PortfolioAPITests(TestCase):
    def setUp(self):
        self.client = APIClient()

        # Seed admin staff user
        self.admin_user = User.objects.create_user(
            username="admin",
            email="admin@example.com",
            password="adminpassword123",
            is_staff=True
        )

        # Seed test profile
        self.profile = Profile.objects.create(
            name="Ganesh Pachbhai",
            title="Python & Full-Stack Developer",
            location="Nagpur, India",
            email="ganeshpachbhai04@gmail.com",
            bio="Full-stack developer bio."
        )

        # Seed test skill
        self.skill = Skills.objects.create(
            name="Python",
            category="language",
            proficiency=90,
            order=1
        )

        # Seed test project
        self.project = Project.objects.create(
            title="Portfolio App",
            slug="portfolio-app",
            short_description="Developer portfolio app",
            description="Detailed portfolio application description.",
            technologies=["Django", "React"],
            featured=True
        )

        # Seed test experience
        self.experience = Experience.objects.create(
            company="Crescentweb Technology",
            position="Frontend Development Intern",
            start_date=datetime.date(2024, 10, 1),
            end_date=datetime.date(2024, 11, 30),
            description="Frontend intern role"
        )

        # Seed test education
        self.education = Education.objects.create(
            institution="Dr. Babasaheb Ambedkar Technological University",
            degree="B.Tech in Information Technology",
            score="SGPA: 7.2"
        )

        # Seed test achievement
        self.achievement = Achievement.objects.create(
            title="Technical Head",
            organization="TechnorIThm Forum",
            icon="code"
        )

    def test_get_profile(self):
        response = self.client.get(reverse("profile-list"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["name"], "Ganesh Pachbhai")

    def test_get_skills(self):
        response = self.client.get(reverse("skills-list"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["name"], "Python")

    def test_get_projects_list(self):
        response = self.client.get(reverse("projects-list"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["title"], "Portfolio App")

    def test_get_project_detail_by_slug(self):
        response = self.client.get(reverse("projects-detail", kwargs={"pk": "portfolio-app"}))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["title"], "Portfolio App")

    def test_get_project_detail_by_id(self):
        response = self.client.get(reverse("projects-detail", kwargs={"pk": self.project.id}))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["title"], "Portfolio App")

    def test_get_project_detail_not_found(self):
        response = self.client.get(reverse("projects-detail", kwargs={"pk": "non-existent-slug"}))
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_get_experience(self):
        response = self.client.get(reverse("experience-list"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_get_education(self):
        response = self.client.get(reverse("education-list"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_get_achievements(self):
        response = self.client.get(reverse("achievements-list"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_post_contact_valid(self):
        payload = {
            "name": "Jane Doe",
            "email": "janedoe@example.com",
            "subject": "Project Inquiry",
            "message": "Hello Ganesh, I would like to discuss a project with you."
        }
        response = self.client.post(reverse("contact-list"), payload)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(response.data["success"])
        self.assertEqual(ContactMessage.objects.count(), 1)

    def test_post_contact_invalid_name(self):
        payload = {
            "name": "J",
            "email": "janedoe@example.com",
            "subject": "Inquiry",
            "message": "Valid message body text."
        }
        response = self.client.post(reverse("contact-list"), payload)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("name", response.data)

    def test_jwt_auth_login_success(self):
        response = self.client.post(
            reverse("token_obtain_pair"),
            {"username": "admin", "password": "adminpassword123"}
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)
        self.assertIn("refresh", response.data)

    def test_unauthenticated_skill_create_rejected(self):
        payload = {
            "name": "Docker",
            "category": "tools",
            "proficiency": 80,
            "order": 2
        }
        response = self.client.post(reverse("skills-list"), payload)
        self.assertIn(response.status_code, [status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN])

    def test_authenticated_admin_skill_create_success(self):
        token_res = self.client.post(
            reverse("token_obtain_pair"),
            {"username": "admin", "password": "adminpassword123"}
        )
        token = token_res.data["access"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")

        payload = {
            "name": "Docker",
            "category": "tools",
            "proficiency": 80,
            "order": 2
        }
        response = self.client.post(reverse("skills-list"), payload)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Skills.objects.count(), 2)
