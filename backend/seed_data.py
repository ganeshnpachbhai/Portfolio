import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from portfolio.models import Profile, Skills, Project, Experience, Education, Achievement, ContactMessage

def seed():
    # Remove all seeded portfolio data
    Profile.objects.all().delete()
    Education.objects.all().delete()
    Experience.objects.all().delete()
    Achievement.objects.all().delete()
    Skills.objects.all().delete()
    Project.objects.all().delete()
    ContactMessage.objects.all().delete()
    print("All seeded portfolio data removed successfully.")

if __name__ == "__main__":
    seed()
