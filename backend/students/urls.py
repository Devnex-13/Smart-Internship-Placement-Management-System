from django.urls import path

from students.views import (
    CertificationDetailView,
    CertificationListCreateView,
    EducationDetailView,
    EducationListCreateView,
    ExperienceDetailView,
    ExperienceListCreateView,
    ProjectDetailView,
    ProjectListCreateView,
    RecommendationsView,
    ResumeScoreView,
    SkillGapView,
    StudentDashboardView,
    StudentProfileView,
    StudentSkillDestroyView,
    StudentSkillListCreateView,
)

urlpatterns = [
    path("profile/", StudentProfileView.as_view(), name="student_profile"),
    path("dashboard/", StudentDashboardView.as_view(), name="student_dashboard"),
    path("skills/", StudentSkillListCreateView.as_view(), name="student_skills"),
    path("skills/<int:pk>/", StudentSkillDestroyView.as_view(), name="student_skill_delete"),
    path("projects/", ProjectListCreateView.as_view(), name="student_projects"),
    path("projects/<int:pk>/", ProjectDetailView.as_view(), name="student_project_detail"),
    path("certifications/", CertificationListCreateView.as_view(), name="student_certifications"),
    path("certifications/<int:pk>/", CertificationDetailView.as_view(), name="student_certification_detail"),
    path("education/", EducationListCreateView.as_view(), name="student_education"),
    path("education/<int:pk>/", EducationDetailView.as_view(), name="student_education_detail"),
    path("experience/", ExperienceListCreateView.as_view(), name="student_experience"),
    path("experience/<int:pk>/", ExperienceDetailView.as_view(), name="student_experience_detail"),
    path("resume-score/", ResumeScoreView.as_view(), name="resume_score"),
    path("skill-gap/", SkillGapView.as_view(), name="skill_gap"),
    path("recommendations/", RecommendationsView.as_view(), name="recommendations"),
]
