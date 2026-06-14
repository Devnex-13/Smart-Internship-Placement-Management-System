from datetime import timedelta

from django.db.models import Count
from django.db.models.functions import TruncMonth
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.models import User, UserRole
from accounts.permissions import IsAdminUserRole
from accounts.serializers import AdminAccountSerializer, AdminUserManageSerializer, AdminUserSerializer, UserSerializer
from analytics.serializers import (
    AdminRecruiterManageSerializer,
    AdminStudentDetailSerializer,
    AdminStudentListSerializer,
)
from applications.models import Application
from jobs.models import Internship, Job
from recruiters.models import Recruiter
from students.models import Student


class AdminDashboardView(APIView):
    permission_classes = (IsAdminUserRole,)

    def get(self, request):
        now = timezone.now()
        six_months_ago = now - timedelta(days=180)
        applications_per_month = (
            Application.objects.filter(applied_at__gte=six_months_ago)
            .annotate(month=TruncMonth("applied_at"))
            .values("month")
            .annotate(count=Count("id"))
            .order_by("month")
        )
        job_categories = Job.objects.values("category").annotate(count=Count("id")).order_by("-count")
        placement_stats = Application.objects.values("status").annotate(count=Count("id"))
        user_growth = (
            User.objects.filter(date_joined__gte=six_months_ago)
            .annotate(month=TruncMonth("date_joined"))
            .values("month")
            .annotate(count=Count("id"))
            .order_by("month")
        )
        return Response(
            {
                "totals": {
                    "students": Student.objects.count(),
                    "recruiters": Recruiter.objects.count(),
                    "applications": Application.objects.count(),
                    "jobs": Job.objects.count(),
                    "internships": Internship.objects.count(),
                },
                "applications_per_month": [
                    {"month": row["month"].strftime("%Y-%m") if row["month"] else None, "count": row["count"]}
                    for row in applications_per_month
                ],
                "job_categories": list(job_categories),
                "placement_statistics": list(placement_stats),
                "user_growth": [
                    {"month": row["month"].strftime("%Y-%m") if row["month"] else None, "count": row["count"]}
                    for row in user_growth
                ],
            }
        )


class AdminUserListView(APIView):
    permission_classes = (IsAdminUserRole,)

    def get(self, request):
        role = request.query_params.get("role")
        active = request.query_params.get("is_active")
        qs = User.objects.all().order_by("-date_joined")
        if role:
            qs = qs.filter(role=role)
        if active is not None:
            qs = qs.filter(is_active=active.lower() in ("true", "1", "yes"))
        return Response(AdminUserSerializer(qs[:500], many=True).data)


class AdminUserDetailView(APIView):
    permission_classes = (IsAdminUserRole,)

    def get(self, request, pk):
        user = get_object_or_404(User, pk=pk)
        return Response(AdminUserSerializer(user).data)

    def patch(self, request, pk):
        user = get_object_or_404(User, pk=pk)
        if user.pk == request.user.pk and request.data.get("is_active") is False:
            return Response({"detail": "You cannot deactivate your own account."}, status=status.HTTP_400_BAD_REQUEST)
        serializer = AdminUserManageSerializer(user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(AdminUserSerializer(user).data)

    def delete(self, request, pk):
        user = get_object_or_404(User, pk=pk)
        if user.pk == request.user.pk:
            return Response({"detail": "You cannot delete your own account."}, status=status.HTTP_400_BAD_REQUEST)
        if user.is_superuser and not request.user.is_superuser:
            return Response({"detail": "Cannot delete superuser."}, status=status.HTTP_403_FORBIDDEN)
        user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class AdminRecruiterListView(APIView):
    permission_classes = (IsAdminUserRole,)

    def get(self, request):
        verified = request.query_params.get("is_verified")
        qs = Recruiter.objects.select_related("user").order_by("-created_at")
        if verified is not None:
            qs = qs.filter(is_verified=verified.lower() in ("true", "1", "yes"))
        return Response(AdminRecruiterManageSerializer(qs, many=True).data)


class AdminRecruiterDetailView(APIView):
    permission_classes = (IsAdminUserRole,)

    def patch(self, request, pk):
        recruiter = get_object_or_404(Recruiter.objects.select_related("user"), pk=pk)
        is_verified = request.data.get("is_verified")
        if is_verified is not None:
            recruiter.is_verified = bool(is_verified)
            recruiter.save(update_fields=["is_verified"])
        user_active = request.data.get("user_is_active")
        if user_active is not None:
            if recruiter.user_id == request.user.id and not bool(user_active):
                return Response({"detail": "Cannot deactivate your own account."}, status=status.HTTP_400_BAD_REQUEST)
            recruiter.user.is_active = bool(user_active)
            recruiter.user.save(update_fields=["is_active"])
        return Response(AdminRecruiterManageSerializer(recruiter).data)

    def delete(self, request, pk):
        recruiter = get_object_or_404(Recruiter.objects.select_related("user"), pk=pk)
        if recruiter.user_id == request.user.id:
            return Response({"detail": "Cannot delete your own account."}, status=status.HTTP_400_BAD_REQUEST)
        recruiter.user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class AdminStudentListView(APIView):
    permission_classes = (IsAdminUserRole,)

    def get(self, request):
        qs = (
            Student.objects.select_related("user")
            .prefetch_related("student_skills", "education", "experiences")
            .order_by("-created_at")
        )
        active = request.query_params.get("is_active")
        if active is not None:
            qs = qs.filter(user__is_active=active.lower() in ("true", "1", "yes"))
        return Response(AdminStudentListSerializer(qs[:500], many=True).data)


class AdminStudentDetailView(APIView):
    permission_classes = (IsAdminUserRole,)

    def get(self, request, pk):
        student = get_object_or_404(
            Student.objects.select_related("user").prefetch_related(
                "student_skills__skill",
                "projects",
                "certifications",
                "education",
                "experiences",
            ),
            pk=pk,
        )
        return Response(AdminStudentDetailSerializer(student, context={"request": request}).data)

    def patch(self, request, pk):
        student = get_object_or_404(Student.objects.select_related("user"), pk=pk)
        if "is_active" in request.data:
            student.user.is_active = bool(request.data["is_active"])
            student.user.save(update_fields=["is_active"])
        return Response(AdminStudentListSerializer(student).data)

    def delete(self, request, pk):
        student = get_object_or_404(Student.objects.select_related("user"), pk=pk)
        student.user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class AdminAccountSettingsView(APIView):
    """Admin / superuser: change own email and password."""

    permission_classes = (IsAdminUserRole,)

    def patch(self, request):
        serializer = AdminAccountSerializer(data=request.data, context={"request": request})
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response(
            {
                "success": True,
                "user": UserSerializer(user).data,
                "message": "Account updated. Use new credentials on next login if password changed.",
            }
        )
