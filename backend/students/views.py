from rest_framework import generics, status
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permissions import IsStudent
from jobs.models import Internship, Job
from students.models import Certification, Education, Experience, Project, Student, StudentSkill
from students.serializers import (
    CertificationSerializer,
    EducationSerializer,
    ExperienceSerializer,
    ProjectSerializer,
    StudentProfileSerializer,
    StudentProfileUpdateSerializer,
    StudentSkillSerializer,
)
from students.services import analyze_resume_score, recommend_opportunities, skill_gap_analysis


class StudentProfileView(generics.RetrieveUpdateAPIView):
    permission_classes = (IsStudent,)
    parser_classes = (MultiPartParser, FormParser, JSONParser)

    def get_student(self):
        return Student.objects.select_related("user").prefetch_related(
            "student_skills__skill",
            "projects",
            "certifications",
            "education",
            "experiences",
        ).get(user=self.request.user)

    def get_serializer_class(self):
        if self.request.method in ("PUT", "PATCH"):
            return StudentProfileUpdateSerializer
        return StudentProfileSerializer

    def get_object(self):
        return self.get_student()

    def update(self, request, *args, **kwargs):
        response = super().update(request, *args, **kwargs)
        student = self.get_student()
        analyze_resume_score(student)
        return Response(StudentProfileSerializer(student, context=self.get_serializer_context()).data)


class StudentDashboardView(APIView):
    permission_classes = (IsStudent,)

    def get(self, request):
        from applications.models import Application, ApplicationStatus
        from students.services import calculate_profile_completion

        student = Student.objects.get(user=request.user)
        apps = Application.objects.filter(student=student)
        return Response(
            {
                "applications_count": apps.count(),
                "selected_count": apps.filter(status=ApplicationStatus.SELECTED).count(),
                "rejected_count": apps.filter(status=ApplicationStatus.REJECTED).count(),
                "profile_completion": calculate_profile_completion(student),
                "resume_score": student.resume_score,
            }
        )


class StudentSkillListCreateView(generics.ListCreateAPIView):
    permission_classes = (IsStudent,)
    serializer_class = StudentSkillSerializer

    def get_queryset(self):
        student = Student.objects.get(user=self.request.user)
        return StudentSkill.objects.filter(student=student).select_related("skill")

    def perform_create(self, serializer):
        student = Student.objects.get(user=self.request.user)
        serializer.save(student=student)


class StudentSkillDestroyView(generics.DestroyAPIView):
    permission_classes = (IsStudent,)
    serializer_class = StudentSkillSerializer

    def get_queryset(self):
        student = Student.objects.get(user=self.request.user)
        return StudentSkill.objects.filter(student=student)


def _student_owned_viewset(model, serializer):
    class Base(generics.ListCreateAPIView):
        permission_classes = (IsStudent,)
        serializer_class = serializer

        def get_queryset(self):
            student = Student.objects.get(user=self.request.user)
            return model.objects.filter(student=student)

        def perform_create(self, serializer):
            student = Student.objects.get(user=self.request.user)
            serializer.save(student=student)

    class Detail(generics.RetrieveUpdateDestroyAPIView):
        permission_classes = (IsStudent,)
        serializer_class = serializer

        def get_queryset(self):
            student = Student.objects.get(user=self.request.user)
            return model.objects.filter(student=student)

    return Base, Detail


ProjectListCreateView, ProjectDetailView = _student_owned_viewset(Project, ProjectSerializer)
CertificationListCreateView, CertificationDetailView = _student_owned_viewset(
    Certification, CertificationSerializer
)
EducationListCreateView, EducationDetailView = _student_owned_viewset(Education, EducationSerializer)
ExperienceListCreateView, ExperienceDetailView = _student_owned_viewset(Experience, ExperienceSerializer)


class ResumeScoreView(APIView):
    permission_classes = (IsStudent,)

    def get(self, request):
        student = Student.objects.get(user=request.user)
        score = analyze_resume_score(student)
        return Response({"resume_score": score})


class SkillGapView(APIView):
    permission_classes = (IsStudent,)

    def get(self, request):
        student = Student.objects.get(user=request.user)
        job_id = request.query_params.get("job_id")
        internship_id = request.query_params.get("internship_id")
        if job_id:
            target = Job.objects.get(pk=job_id)
        elif internship_id:
            target = Internship.objects.get(pk=internship_id)
        else:
            return Response({"detail": "job_id or internship_id required"}, status=status.HTTP_400_BAD_REQUEST)
        return Response(skill_gap_analysis(student, target))


class RecommendationsView(APIView):
    permission_classes = (IsStudent,)

    def get(self, request):
        student = Student.objects.get(user=request.user)
        recs = recommend_opportunities(student)
        data = [
            {"type": r["type"], "id": r["id"], "title": r["title"], "match_percent": r["match_percent"]}
            for r in recs
        ]
        return Response(data)
