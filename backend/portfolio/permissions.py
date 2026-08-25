from rest_framework import permissions

class IsAdminUserOrReadOnly(permissions.BasePermission):
    """
    Custom permission allowing read-only access (GET, HEAD, OPTIONS) for public users,
    public POST for ContactMessage, and requiring is_staff for all write operations.
    """
    def has_permission(self, request, view):
        # Allow read-only requests for any user
        if request.method in permissions.SAFE_METHODS:
            return True

        # Allow unauthenticated POST to contact endpoint
        if getattr(view, "basename", None) == "contact" and request.method == "POST":
            return True

        # Require authenticated staff/admin user for all other write operations
        return bool(
            request.user and
            request.user.is_authenticated and
            request.user.is_staff
        )
