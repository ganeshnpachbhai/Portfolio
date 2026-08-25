from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from .views import (
    ProfileViewSet,
    ProjectViewSet,
    EducationViewSet,
    ExperienceViewSet,
    AchievementViewSet,
    SkillViewSet,
    ContactMessageViewSet,
    CurrentUserView,
)

router = DefaultRouter()

router.register("profile", ProfileViewSet, basename="profile")
router.register("skills", SkillViewSet, basename="skills")
router.register("projects", ProjectViewSet, basename="projects")
router.register("experience", ExperienceViewSet, basename="experience")
router.register("education", EducationViewSet, basename="education")
router.register("achievements", AchievementViewSet, basename="achievements")
router.register("contact", ContactMessageViewSet, basename="contact")

urlpatterns = [
    path("auth/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("auth/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("auth/me/", CurrentUserView.as_view(), name="auth_me"),
    path("", include(router.urls)),
]