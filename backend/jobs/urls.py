from django.urls import path

from jobs.views import (
    AdminInternshipDetailView,
    AdminInternshipListView,
    AdminJobDetailView,
    AdminJobListView,
    InternshipDetailView,
    InternshipListView,
    JobDetailView,
    JobListView,
    RecruiterInternshipDetailView,
    RecruiterInternshipListCreateView,
    RecruiterJobDetailView,
    RecruiterJobListCreateView,
)

urlpatterns = [
    path("jobs/", JobListView.as_view(), name="job_list"),
    path("jobs/<int:pk>/", JobDetailView.as_view(), name="job_detail"),
    path("internships/", InternshipListView.as_view(), name="internship_list"),
    path("internships/<int:pk>/", InternshipDetailView.as_view(), name="internship_detail"),
    path("recruiter/jobs/", RecruiterJobListCreateView.as_view(), name="recruiter_jobs"),
    path("recruiter/jobs/<int:pk>/", RecruiterJobDetailView.as_view(), name="recruiter_job_detail"),
    path("recruiter/internships/", RecruiterInternshipListCreateView.as_view(), name="recruiter_internships"),
    path(
        "recruiter/internships/<int:pk>/",
        RecruiterInternshipDetailView.as_view(),
        name="recruiter_internship_detail",
    ),
    path("admin/jobs/", AdminJobListView.as_view(), name="admin_jobs"),
    path("admin/jobs/<int:pk>/", AdminJobDetailView.as_view(), name="admin_job_detail"),
    path("admin/internships/", AdminInternshipListView.as_view(), name="admin_internships"),
    path("admin/internships/<int:pk>/", AdminInternshipDetailView.as_view(), name="admin_internship_detail"),
]
