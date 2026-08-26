from django.db import models

# ---------------------------------------
# Profile 

class Profile(models.Model):
    name = models.CharField(max_length=100)
    title = models.CharField(max_length=200)
    location = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True, default="")
    bio = models.TextField()
    summary = models.TextField(blank=True, default="")

    github_url = models.URLField(blank=True, default="")
    linkedin_url = models.URLField(blank=True, default="")
    website_url = models.URLField(blank=True, default="")
    twitter_url = models.URLField(blank=True, default="")

    profile_image = models.ImageField(
        upload_to="profile/",
        blank=True,
        null=True
    )

    resume_file = models.FileField(
        upload_to="resume/",
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True, null=True)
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
        ("other", "Other"),
    ]

    LEVEL_CHOICES = [
        ("Advanced", "Advanced"),
        ("Intermediate", "Intermediate"),
        ("Working Knowledge", "Working Knowledge"),
        ("Familiar", "Familiar"),
    ]

    name = models.CharField(max_length=100)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default="frontend")
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=100, blank=True)
    proficiency = models.PositiveIntegerField(
        default=70,
        help_text="Enter value between 0 and 100."
    )
    level = models.CharField(
        max_length=30,
        choices=LEVEL_CHOICES,
        blank=True,
        default="",
        help_text="Skill level"
    )
    technologies = models.JSONField(
        default=list,
        blank=True,
        help_text="List of key technologies or concepts"
    )
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order", "name"]

    def __str__(self):
        return self.name

# ---------------------------------------
# Project

class Project(models.Model):
    CATEGORY_CHOICES = [
        ("Full Stack", "Full Stack"),
        ("Frontend", "Frontend"),
        ("Backend", "Backend"),
        ("Mobile", "Mobile"),
        ("Other", "Other"),
    ]

    STATUS_CHOICES = [
        ("Completed", "Completed"),
        ("In Progress", "In Progress"),
        ("Archived", "Archived"),
    ]

    title = models.CharField(max_length=150)
    slug = models.SlugField(unique=True, blank=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default="Full Stack")
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default="Completed")

    short_description = models.CharField(max_length=300)
    description = models.TextField()

    technologies = models.JSONField(default=list, blank=True)
    features = models.JSONField(default=list, blank=True)

    github_url = models.URLField(blank=True, default="")
    live_url = models.URLField(blank=True, default="")

    image = models.ImageField(
        upload_to="projects/",
        blank=True,
        null=True
    )
    gallery_images = models.JSONField(default=list, blank=True, help_text="List of image URLs or file paths")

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
    location = models.CharField(max_length=100, blank=True, default="")
    employment_type = models.CharField(max_length=50, blank=True, default="Full-time")
    company_url = models.URLField(blank=True, default="")

    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True)
    currently_working = models.BooleanField(default=False)

    description = models.TextField()
    technologies = models.JSONField(default=list, blank=True)

    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order", "-start_date"]

    def __str__(self):
        return f"{self.position} - {self.company}"

# ---------------------------------------
# Education 

class Education(models.Model):
    institution = models.CharField(max_length=200)
    degree = models.CharField(max_length=150)
    field_of_study = models.CharField(max_length=150, blank=True, default="")
    location = models.CharField(max_length=100, blank=True, default="")
    certificate_url = models.URLField(blank=True, default="")

    start_date = models.DateField(blank=True, null=True)
    end_date = models.DateField(blank=True, null=True)

    score = models.CharField(max_length=50, blank=True, default="")
    description = models.TextField(blank=True, default="")

    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order", "-end_date"]

    def __str__(self):
        return f"{self.degree} - {self.institution}"

# ---------------------------------------
# Achievement 

class Achievement(models.Model):
    title = models.CharField(max_length=200)
    organization = models.CharField(max_length=200)
    description = models.TextField(blank=True, default="")
    date = models.DateField(blank=True, null=True)
    icon = models.CharField(max_length=100, blank=True, default="")
    certificate_url = models.URLField(blank=True, default="")
    image = models.ImageField(upload_to="achievements/", blank=True, null=True)
    order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True, null=True)
    updated_at = models.DateTimeField(auto_now=True)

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
