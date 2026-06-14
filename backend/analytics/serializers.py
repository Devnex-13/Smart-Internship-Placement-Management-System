from rest_framework import serializers

from accounts.serializers import AdminUserSerializer, UserSerializer
from recruiters.models import Recruiter
from students.models import Student
from students.serializers import StudentProfileSerializer


class AdminRecruiterManageSerializer(serializers.ModelSerializer):
    user = AdminUserSerializer(read_only=True)

    class Meta:
        model = Recruiter
        fields = (
            "id",
            "user",
            "company_name",
            "industry",
            "location",
            "is_verified",
            "created_at",
        )
        read_only_fields = ("id", "user", "company_name", "industry", "location", "created_at")


class AdminStudentListSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    profile_completion = serializers.SerializerMethodField()

    class Meta:
        model = Student
        fields = ("id", "user", "headline", "location", "resume_score", "profile_completion")

    def get_profile_completion(self, obj):
        from students.services import calculate_profile_completion

        return calculate_profile_completion(obj)


class AdminStudentDetailSerializer(StudentProfileSerializer):
    user = AdminUserSerializer(read_only=True)
