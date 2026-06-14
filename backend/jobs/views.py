from rest_framework import generics, permissions

from accounts.permissions import IsAdminUserRole, IsRecruiter
from jobs.models import Internship, Job
from jobs.serializers import InternshipFilter, InternshipSerializer, JobFilter, JobSerializer
from recruiters.models import Recruiter


class JobListView(generics.ListAPIView):
    permission_classes = (permissions.AllowAny,)
    serializer_class = JobSerializer
    filterset_class = JobFilter
    search_fields = ("title", "description", "location", "category")
    ordering_fields = ("posted_at", "title")

    def get_queryset(self):
        qs = Job.objects.select_related("recruiter__user").prefetch_related("skills_required")
        if not self.request.user.is_authenticated or self.request.user.role != "admin":
            qs = qs.filter(is_active=True)
        return qs


class InternshipListView(generics.ListAPIView):
    permission_classes = (permissions.AllowAny,)
    serializer_class = InternshipSerializer
    filterset_class = InternshipFilter
    search_fields = ("title", "description", "location", "category")
    ordering_fields = ("posted_at", "title")

    def get_queryset(self):
        qs = Internship.objects.select_related("recruiter__user").prefetch_related("skills_required")
        if not self.request.user.is_authenticated or getattr(self.request.user, "role", None) != "admin":
            qs = qs.filter(is_active=True)
        return qs


class JobDetailView(generics.RetrieveAPIView):
    permission_classes = (permissions.AllowAny,)
    serializer_class = JobSerializer
    queryset = Job.objects.select_related("recruiter__user").prefetch_related("skills_required")


class InternshipDetailView(generics.RetrieveAPIView):
    permission_classes = (permissions.AllowAny,)
    serializer_class = InternshipSerializer
    queryset = Internship.objects.select_related("recruiter__user").prefetch_related("skills_required")


class RecruiterJobListCreateView(generics.ListCreateAPIView):
    permission_classes = (IsRecruiter,)
    serializer_class = JobSerializer
    filterset_class = JobFilter
    search_fields = ("title", "description")

    def get_queryset(self):
        recruiter = Recruiter.objects.get(user=self.request.user)
        return Job.objects.filter(recruiter=recruiter).prefetch_related("skills_required")

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["recruiter"] = Recruiter.objects.get(user=self.request.user)
        return ctx


class RecruiterJobDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = (IsRecruiter,)
    serializer_class = JobSerializer

    def get_queryset(self):
        recruiter = Recruiter.objects.get(user=self.request.user)
        return Job.objects.filter(recruiter=recruiter).prefetch_related("skills_required")

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["recruiter"] = Recruiter.objects.get(user=self.request.user)
        return ctx


class RecruiterInternshipListCreateView(generics.ListCreateAPIView):
    permission_classes = (IsRecruiter,)
    serializer_class = InternshipSerializer
    filterset_class = InternshipFilter
    search_fields = ("title", "description")

    def get_queryset(self):
        recruiter = Recruiter.objects.get(user=self.request.user)
        return Internship.objects.filter(recruiter=recruiter).prefetch_related("skills_required")

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["recruiter"] = Recruiter.objects.get(user=self.request.user)
        return ctx


class RecruiterInternshipDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = (IsRecruiter,)
    serializer_class = InternshipSerializer

    def get_queryset(self):
        recruiter = Recruiter.objects.get(user=self.request.user)
        return Internship.objects.filter(recruiter=recruiter).prefetch_related("skills_required")

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx["recruiter"] = Recruiter.objects.get(user=self.request.user)
        return ctx


class AdminJobListView(generics.ListAPIView):
    permission_classes = (IsAdminUserRole,)
    serializer_class = JobSerializer
    queryset = Job.objects.select_related("recruiter__user").prefetch_related("skills_required")
    search_fields = ("title", "category", "location")


class AdminInternshipListView(generics.ListAPIView):
    permission_classes = (IsAdminUserRole,)
    serializer_class = InternshipSerializer
    queryset = Internship.objects.select_related("recruiter__user").prefetch_related("skills_required")
    search_fields = ("title", "category", "location")


class AdminJobDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = (IsAdminUserRole,)
    serializer_class = JobSerializer
    queryset = Job.objects.select_related("recruiter__user").prefetch_related("skills_required")

    def perform_destroy(self, instance):
        instance.delete()


class AdminInternshipDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = (IsAdminUserRole,)
    serializer_class = InternshipSerializer
    queryset = Internship.objects.select_related("recruiter__user").prefetch_related("skills_required")
