from django.urls import path

from applications.views import (
    AdminApplicationDetailView,
    AdminApplicationListView,
    RecruiterApplicantProfileView,
    RecruiterApplicationListView,
    RecruiterApplicationStatusView,
    RecruiterBulkActionView,
    StudentApplicationListCreateView,
)

urlpatterns = [
    path("", StudentApplicationListCreateView.as_view(), name="student_applications"),
    path("recruiter/", RecruiterApplicationListView.as_view(), name="recruiter_applications"),
    path(
        "recruiter/students/<int:student_id>/profile/",
        RecruiterApplicantProfileView.as_view(),
        name="recruiter_applicant_profile",
    ),
    path("recruiter/<int:pk>/status/", RecruiterApplicationStatusView.as_view(), name="recruiter_app_status"),
    path("recruiter/bulk-action/", RecruiterBulkActionView.as_view(), name="recruiter_bulk_action"),
    path("admin/", AdminApplicationListView.as_view(), name="admin_applications"),
    path("admin/<int:pk>/", AdminApplicationDetailView.as_view(), name="admin_application_detail"),
]
