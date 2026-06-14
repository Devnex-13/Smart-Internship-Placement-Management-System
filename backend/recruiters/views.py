from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsRecruiter
from applications.models import Application
from recruiters.models import Recruiter
from recruiters.serializers import RecruiterProfileSerializer


class RecruiterProfileView(generics.RetrieveUpdateAPIView):
    permission_classes = (IsRecruiter,)
    serializer_class = RecruiterProfileSerializer

    def get_object(self):
        return Recruiter.objects.select_related("user").get(user=self.request.user)


class RecruiterDashboardView(APIView):
    permission_classes = (IsRecruiter,)

    def get(self, request):
        recruiter = Recruiter.objects.get(user=request.user)
        job_ids = recruiter.jobs.values_list("id", flat=True)
        internship_ids = recruiter.internships.values_list("id", flat=True)
        applications = Application.objects.filter(job_id__in=job_ids) | Application.objects.filter(
            internship_id__in=internship_ids
        )
        return Response(
            {
                "active_jobs": recruiter.jobs.filter(is_active=True).count(),
                "active_internships": recruiter.internships.filter(is_active=True).count(),
                "total_applicants": applications.distinct().count(),
            }
        )
