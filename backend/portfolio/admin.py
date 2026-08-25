from django.contrib import admin

from .models import (
    Profile,
    Skills,
    Project,
    Experience,
    Education,
    Achievement,
    ContactMessage,
)


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ("name", "title", "email", "location", "updated_at")
    search_fields = ("name", "email", "title")


@admin.register(Skills)
class SkillsAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "category",
        "proficiency",
        "order",
    )
    list_filter = ("category",)
    search_fields = ("name",)
    ordering = ("order", "name")


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "featured",
        "order",
        "created_at",
    )
    list_filter = ("featured",)
    search_fields = ("title", "short_description")
    prepopulated_fields = {
        "slug": ("title",)
    }
    ordering = ("order", "-created_at")


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = (
        "company",
        "position",
        "start_date",
        "end_date",
        "order",
    )
    search_fields = ("company", "position")
    ordering = ("-start_date",)


@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    list_display = (
        "institution",
        "degree",
        "score",
        "end_date",
    )
    search_fields = ("institution", "degree")
    ordering = ("-end_date",)


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "organization",
        "date",
        "order",
    )
    search_fields = ("title", "organization")
    ordering = ("order", "-date")


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "email",
        "subject",
        "is_read",
        "created_at",
    )
    list_filter = ("is_read",)
    search_fields = (
        "name",
        "email",
        "subject",
        "message",
    )
    ordering = ("-created_at",)