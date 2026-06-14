import django_filters
from rest_framework import serializers

from applications.models import Application, ApplicationStatus
from jobs.serializers import InternshipSerializer, JobSerializer
from students.serializers import StudentProfileSerializer


class ApplicationSerializer(serializers.ModelSerializer):
    student = StudentProfileSerializer(read_only=True)
    job = JobSerializer(read_only=True)
    internship = InternshipSerializer(read_only=True)
    job_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)
    internship_id = serializers.IntegerField(write_only=True, required=False, allow_null=True)

    class Meta:
        model = Application
        fields = (
            "id",
            "student",
            "job",
            "internship",
            "job_id",
            "internship_id",
            "status",
            "cover_letter",
            "recruiter_notes",
            "applied_at",
            "updated_at",
        )
        read_only_fields = ("student", "status", "recruiter_notes", "applied_at", "updated_at")

    def validate(self, attrs):
        job_id = attrs.get("job_id")
        internship_id = attrs.get("internship_id")
        if bool(job_id) == bool(internship_id):
            raise serializers.ValidationError("Provide exactly one of job_id or internship_id.")
        return attrs

    def create(self, validated_data):
        from jobs.models import Internship, Job

        student = self.context["student"]
        job_id = validated_data.pop("job_id", None)
        internship_id = validated_data.pop("internship_id", None)
        cover_letter = validated_data.get("cover_letter", "")
        if job_id:
            job = Job.objects.get(pk=job_id, is_active=True)
            return Application.objects.create(student=student, job=job, cover_letter=cover_letter)
        internship = Internship.objects.get(pk=internship_id, is_active=True)
        return Application.objects.create(student=student, internship=internship, cover_letter=cover_letter)


class ApplicationStatusUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Application
        fields = ("status", "recruiter_notes")

    def validate_status(self, value):
        allowed = {c[0] for c in ApplicationStatus.choices}
        if value not in allowed:
            raise serializers.ValidationError("Invalid status.")
        return value


class ApplicationFilter(django_filters.FilterSet):
    status = django_filters.CharFilter()
    job = django_filters.NumberFilter(field_name="job_id")
    internship = django_filters.NumberFilter(field_name="internship_id")

    class Meta:
        model = Application
        fields = ("status", "job", "internship")
