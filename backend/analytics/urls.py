from django.urls import path

from analytics.views import (
    AdminAccountSettingsView,
    AdminDashboardView,
    AdminRecruiterDetailView,
    AdminRecruiterListView,
    AdminStudentDetailView,
    AdminStudentListView,
    AdminUserDetailView,
    AdminUserListView,
)

urlpatterns = [
    path("dashboard/", AdminDashboardView.as_view(), name="admin_dashboard"),
    path("account/", AdminAccountSettingsView.as_view(), name="admin_account"),
    path("users/", AdminUserListView.as_view(), name="admin_users"),
    path("users/<int:pk>/", AdminUserDetailView.as_view(), name="admin_user_detail"),
    path("recruiters/", AdminRecruiterListView.as_view(), name="admin_recruiters"),
    path("recruiters/<int:pk>/", AdminRecruiterDetailView.as_view(), name="admin_recruiter_detail"),
    path("students/", AdminStudentListView.as_view(), name="admin_students"),
    path("students/<int:pk>/", AdminStudentDetailView.as_view(), name="admin_student_detail"),
]
