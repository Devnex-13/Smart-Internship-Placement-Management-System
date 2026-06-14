from django.db.models import Q
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsAdminUserRole, IsRecruiter, IsStudent
from accounts.services import notify_user
from applications.models import Application, ApplicationStatus
from applications.serializers import (
    ApplicationFilter,
    ApplicationSerializer,
    ApplicationStatusUpdateSerializer,
)
from recruiters.models import Recruiter
from students.models import Student
from students.serializers import StudentProfileSerializer


class StudentApplicationListCreateView(generics.ListCreateAPIView):
    permission_classes = (IsStudent,)
    serializer_class = ApplicationSerializer
    filterset_class = ApplicationFilter
    search_fields = ("cover_letter", "job__title", "internship__title")
    ordering_fields = ("applied_at", "status")

    def get_queryset(self):
        student = Student.objects.get(user=self.request.user)
        return (
            Application.objects.filter(student=student)
            .select_related("job", "internship", "student__user")
            .prefetch_related(
                "student__student_skills__skill",
                "student__projects",
                "student__certifications",
                "student__education",
                "student__experiences",
            )
        )

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["student"] = Student.objects.get(user=self.request.user)
        return ctx

    def perform_create(self, serializer):
        application = serializer.save()
        target = application.job or application.internship
        recruiter_user = target.recruiter.user
        notify_user(
            recruiter_user,
            "New application received",
            f"{application.student.user.get_full_name()} applied for {target.title}.",
        )


class RecruiterApplicationListView(generics.ListAPIView):
    permission_classes = (IsRecruiter,)
    serializer_class = ApplicationSerializer
    filterset_class = ApplicationFilter
    search_fields = (
        "student__user__first_name",
        "student__user__last_name",
        "student__user__email",
        "job__title",
        "internship__title",
    )
    ordering_fields = ("applied_at", "status")

    def get_queryset(self):
        recruiter = Recruiter.objects.get(user=self.request.user)
        job_ids = recruiter.jobs.values_list("id", flat=True)
        internship_ids = recruiter.internships.values_list("id", flat=True)
        return (
            Application.objects.filter(Q(job_id__in=job_ids) | Q(internship_id__in=internship_ids))
            .select_related("student__user", "job", "internship")
            .prefetch_related(
                "student__student_skills__skill",
                "student__projects",
                "student__certifications",
                "student__education",
                "student__experiences",
            )
            .distinct()
        )


class RecruiterApplicationStatusView(generics.UpdateAPIView):
    permission_classes = (IsRecruiter,)
    serializer_class = ApplicationStatusUpdateSerializer

    def get_queryset(self):
        recruiter = Recruiter.objects.get(user=self.request.user)
        job_ids = recruiter.jobs.values_list("id", flat=True)
        internship_ids = recruiter.internships.values_list("id", flat=True)
        return Application.objects.filter(Q(job_id__in=job_ids) | Q(internship_id__in=internship_ids))

    def perform_update(self, serializer):
        application = serializer.save()
        status_label = application.get_status_display()
        notify_user(
            application.student.user,
            "Application status updated",
            f"Your application status is now: {status_label}.",
        )


class RecruiterBulkActionView(APIView):
    permission_classes = (IsRecruiter,)

    def post(self, request):
        ids = request.data.get("application_ids", [])
        action = request.data.get("action")
        mapping = {
            "shortlist": ApplicationStatus.SHORTLISTED,
            "reject": ApplicationStatus.REJECTED,
            "hire": ApplicationStatus.SELECTED,
            "review": ApplicationStatus.UNDER_REVIEW,
        }
        if action not in mapping:
            return Response({"detail": "Invalid action."}, status=status.HTTP_400_BAD_REQUEST)
        recruiter = Recruiter.objects.get(user=request.user)
        job_ids = list(recruiter.jobs.values_list("id", flat=True))
        internship_ids = list(recruiter.internships.values_list("id", flat=True))
        updated = Application.objects.filter(
            Q(id__in=ids) & (Q(job_id__in=job_ids) | Q(internship_id__in=internship_ids))
        ).update(status=mapping[action])
        return Response({"success": True, "updated": updated})


class RecruiterApplicantProfileView(APIView):
    """Full student profile for recruiters who received an application from that student."""

    permission_classes = (IsRecruiter,)

    def get(self, request, student_id):
        recruiter = Recruiter.objects.get(user=request.user)
        job_ids = recruiter.jobs.values_list("id", flat=True)
        internship_ids = recruiter.internships.values_list("id", flat=True)
        has_applied = Application.objects.filter(student_id=student_id).filter(
            Q(job_id__in=job_ids) | Q(internship_id__in=internship_ids)
        ).exists()
        if not has_applied:
            return Response({"detail": "Applicant not found."}, status=status.HTTP_404_NOT_FOUND)
        student = (
            Student.objects.select_related("user")
            .prefetch_related(
                "student_skills__skill",
                "projects",
                "certifications",
                "education",
                "experiences",
            )
            .get(pk=student_id)
        )
        return Response(StudentProfileSerializer(student, context={"request": request}).data)


class AdminApplicationListView(generics.ListAPIView):
    permission_classes = (IsAdminUserRole,)
    serializer_class = ApplicationSerializer
    queryset = Application.objects.select_related("student__user", "job", "internship").prefetch_related(
        "student__student_skills__skill",
        "student__projects",
        "student__certifications",
        "student__education",
        "student__experiences",
    )
    filterset_class = ApplicationFilter
    search_fields = ("student__user__email", "job__title", "internship__title")


class AdminApplicationDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = (IsAdminUserRole,)
    serializer_class = ApplicationSerializer
    queryset = Application.objects.select_related("student__user", "job", "internship").prefetch_related(
        "student__student_skills__skill",
        "student__projects",
        "student__certifications",
        "student__education",
        "student__experiences",
    )

    def get_serializer_class(self):
        if self.request.method in ("PUT", "PATCH"):
            return ApplicationStatusUpdateSerializer
        return ApplicationSerializer
