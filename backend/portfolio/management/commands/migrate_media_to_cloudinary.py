import os
from django.core.management.base import BaseCommand
from django.conf import settings
from portfolio.models import Profile, Project, Achievement

try:
    import cloudinary
    import cloudinary.uploader
    CLOUDINARY_AVAILABLE = True
except ImportError:
    CLOUDINARY_AVAILABLE = False


class Command(BaseCommand):
    help = "Uploads existing local media files from MEDIA_ROOT to Cloudinary and updates database records."

    def handle(self, *args, **options):
        if not CLOUDINARY_AVAILABLE or not getattr(settings, "CLOUDINARY_CLOUD_NAME", None):
            self.stdout.write(
                self.style.ERROR(
                    "Cloudinary is not configured. Please set CLOUDINARY_CLOUD_NAME, "
                    "CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in your environment or .env file."
                )
            )
            return

        self.stdout.write(self.style.SUCCESS("Starting media migration to Cloudinary..."))

        stats = {
            "uploaded": 0,
            "skipped_already_remote": 0,
            "skipped_not_found": 0,
            "failed": 0,
        }

        # Helper to upload file to Cloudinary
        def process_field(instance, field_name, folder_name, resource_type="auto"):
            field_file = getattr(instance, field_name, None)
            if not field_file or not field_file.name:
                return

            field_val = str(field_file.name)

            # Skip if already a Cloudinary or full HTTP URL
            if field_val.startswith("http://") or field_val.startswith("https://") or "res.cloudinary.com" in field_val:
                self.stdout.write(f"  [SKIP] {instance.__class__.__name__} #{instance.pk} ({field_name}) already remote: {field_val}")
                stats["skipped_already_remote"] += 1
                return

            # Check local file path in MEDIA_ROOT
            local_path = os.path.join(settings.MEDIA_ROOT, field_val)
            if not os.path.exists(local_path):
                # Check relative path directly inside MEDIA_ROOT if prefix exists
                alt_path = os.path.join(settings.MEDIA_ROOT, os.path.basename(field_val))
                if os.path.exists(alt_path):
                    local_path = alt_path
                else:
                    self.stdout.write(
                        self.style.WARNING(
                            f"  [MISSING] Local file not found on disk for {instance.__class__.__name__} #{instance.pk} ({field_name}): {local_path}"
                        )
                    )
                    stats["skipped_not_found"] += 1
                    return

            try:
                self.stdout.write(f"  [UPLOADING] Uploading {local_path} to Cloudinary folder '{folder_name}'...")
                res = cloudinary.uploader.upload(
                    local_path,
                    folder=folder_name,
                    resource_type=resource_type,
                    use_filename=True,
                    unique_filename=True,
                )
                
                # Use public_id or secure_url
                new_url = res.get("secure_url") or res.get("url") or res.get("public_id")
                if new_url:
                    setattr(instance, field_name, new_url)
                    instance.save(update_fields=[field_name])
                    self.stdout.write(
                        self.style.SUCCESS(
                            f"  [SUCCESS] {instance.__class__.__name__} #{instance.pk} ({field_name}) updated to Cloudinary: {new_url}"
                        )
                    )
                    stats["uploaded"] += 1
                else:
                    stats["failed"] += 1
            except Exception as e:
                self.stdout.write(
                    self.style.ERROR(
                        f"  [ERROR] Failed to upload {local_path}: {e}"
                    )
                )
                stats["failed"] += 1

        # 1. Profile records
        profiles = Profile.objects.all()
        self.stdout.write(f"\nProcessing {profiles.count()} Profile records...")
        for prof in profiles:
            if prof.profile_image:
                process_field(prof, "profile_image", "profile", resource_type="image")
            if prof.resume_file:
                process_field(prof, "resume_file", "resume", resource_type="auto")

        # 2. Project records
        projects = Project.objects.all()
        self.stdout.write(f"\nProcessing {projects.count()} Project records...")
        for proj in projects:
            if proj.image:
                process_field(proj, "image", "projects", resource_type="image")

        # 3. Achievement records
        achievements = Achievement.objects.all()
        self.stdout.write(f"\nProcessing {achievements.count()} Achievement records...")
        for ach in achievements:
            if ach.image:
                process_field(ach, "image", "achievements", resource_type="image")

        self.stdout.write("\n" + "=" * 50)
        self.stdout.write(self.style.SUCCESS("Media Migration Summary:"))
        self.stdout.write(f"  - Successfully Uploaded: {stats['uploaded']}")
        self.stdout.write(f"  - Skipped (Already Remote): {stats['skipped_already_remote']}")
        self.stdout.write(f"  - Skipped (File Not Found): {stats['skipped_not_found']}")
        self.stdout.write(f"  - Failed Uploads: {stats['failed']}")
        self.stdout.write("=" * 50 + "\n")
