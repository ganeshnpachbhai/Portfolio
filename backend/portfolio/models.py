from django.db import models

# Create your models here.
# ---------------------------------------

# Profile 

class Profile(models.Model):
    name = models.CharField(max_length=100)
    title = models.CharField(max_length=200)
    location = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=10, blank=True)
    bio = models.TextField()
    summury = models.TextField(blank=True)

    github_url= models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)

    profile_image= models.ImageField(
        upload_to="profile/",
        blank=True,
        null=True
    )

    resume_file = models.FileField(
        upload_to="resume/",
        blank=True,
        null=True
    )

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name

# ---------------------------------------
# Skills 


class Skills(models.Model):
    CATEGORY_CHOICES = [
        ("language", "Programming Language"),
        ("frontend", "Frontend"),
        ("backend", "Backend"),
        ("database", "Database"),
        ("tools", "Tools"),
    ]

    LEVEL_CHOICES = [
        ("Advanced", "Advanced"),
        ("Intermediate", "Intermediate"),
        ("Working Knowledge", "Working Knowledge"),
        ("Familiar", "Familiar"),
    ]

    name = models.CharField(max_length=100)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=100, blank=True)
    proficiency = models.PositiveIntegerField(
        default=70,
        help_text="Enter the value between 0 to 100."
    )
    level = models.CharField(
        max_length=30,
        choices=LEVEL_CHOICES,
        blank=True,
        default="",
        help_text="Skill level (e.g. Advanced, Intermediate, Working Knowledge, Familiar)"
    )
    technologies = models.JSONField(
        default=list,
        blank=True,
        help_text="List of key technologies or concepts demonstrating this skill"
    )
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "name"]

    def __str__(self):
        return self.name

    
# ---------------------------------------
    
class Project(models.Model):
    title = models.CharField(max_length=150)
    slug = models.SlugField(unique=True)

    short_description = models.CharField(max_length=300)
    description = models.TextField()

    technologies = models.JSONField(default=list)
    features = models.JSONField(default=list)

    github_url = models.URLField(blank=True)
    live_url = models.URLField(blank=True)

    image = models.ImageField(
        upload_to="projects/",
        blank=True,
        null=True
    )

    featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order", "-created_at"]

    def __str__(self):
        return self.title

# ---------------------------------------

# Experience

class Experience(models.Model):
    company = models.CharField(max_length=150)
    position = models.CharField(max_length=150)

    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True)

    description = models.TextField()
    technologies = models.JSONField(default=list)

    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["-start_date","order"]

    def __str__(self):
        return f"{self.position} - {self.company}"

# ---------------------------------------

# Education 

class Education(models.Model):
    institution = models.CharField(max_length=200)
    degree = models.CharField(max_length=150)
    field_of_study = models.CharField(max_length=150,blank=True)

    start_date = models.DateField(blank=True,null=True)
    end_date = models.DateField(blank=True,null=True)

    score = models.CharField(max_length=50,blank=True)
    description = models.TextField(blank=True)

    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["-end_date","order"]

    def __str__(self):
        return f"{self.degree} - {self.institution}"

# ---------------------------------------

# Achievement 

class Achievement(models.Model):
    title = models.CharField(max_length=200)
    organization = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    date = models.DateField(blank=True, null=True)
    icon = models.CharField(max_length=100,blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "-date"]

    def __str__(self):
        return self.title

# ---------------------------------------

# Contact Message

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()

    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} - {self.subject}"

# ---------------------------------------
