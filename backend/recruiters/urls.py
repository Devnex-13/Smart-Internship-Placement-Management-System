from django.urls import path

from recruiters.views import RecruiterDashboardView, RecruiterProfileView

urlpatterns = [
    path("profile/", RecruiterProfileView.as_view(), name="recruiter_profile"),
    path("dashboard/", RecruiterDashboardView.as_view(), name="recruiter_dashboard"),
]
