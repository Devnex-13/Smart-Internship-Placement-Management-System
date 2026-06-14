from rest_framework import serializers

from accounts.serializers import UserSerializer
from students.models import (
    Certification,
    Education,
    Experience,
    Project,
    Skill,
    Student,
    StudentSkill,
)


class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ("id", "name")


class StudentSkillSerializer(serializers.ModelSerializer):
    skill = SkillSerializer(read_only=True)
    skill_name = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = StudentSkill
        fields = ("id", "skill", "skill_name", "proficiency")

    def create(self, validated_data):
        skill_name = validated_data.pop("skill_name", None)
        student = self.context["student"]
        if skill_name:
            skill, _ = Skill.objects.get_or_create(name=skill_name.strip().title())
            validated_data["skill"] = skill
        return StudentSkill.objects.create(student=student, **validated_data)


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = (
            "id",
            "title",
            "description",
            "technologies",
            "project_url",
            "start_date",
            "end_date",
        )


class CertificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Certification
        fields = ("id", "name", "issuer", "issue_date", "credential_url")


class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = ("id", "institution", "degree", "field_of_study", "start_year", "end_year", "grade")


class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = ("id", "company", "role", "description", "start_date", "end_date", "is_current")


class StudentProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    skills = StudentSkillSerializer(source="student_skills", many=True, read_only=True)
    projects = ProjectSerializer(many=True, read_only=True)
    certifications = CertificationSerializer(many=True, read_only=True)
    education = EducationSerializer(many=True, read_only=True)
    experiences = ExperienceSerializer(many=True, read_only=True)
    profile_completion = serializers.SerializerMethodField()

    class Meta:
        model = Student
        fields = (
            "id",
            "user",
            "phone",
            "headline",
            "bio",
            "location",
            "resume",
            "profile_photo",
            "linkedin_url",
            "github_url",
            "resume_score",
            "skills",
            "projects",
            "certifications",
            "education",
            "experiences",
            "profile_completion",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("resume_score", "created_at", "updated_at")

    def get_profile_completion(self, obj):
        from students.services import calculate_profile_completion

        return calculate_profile_completion(obj)

    def to_representation(self, instance):
        data = super().to_representation(instance)
        request = self.context.get("request")
        if request:
            for field in ("resume", "profile_photo"):
                if data.get(field):
                    data[field] = request.build_absolute_uri(data[field])
        return data


class StudentProfileUpdateSerializer(serializers.ModelSerializer):
    linkedin_url = serializers.URLField(required=False, allow_blank=True)
    github_url = serializers.URLField(required=False, allow_blank=True)

    class Meta:
        model = Student
        fields = (
            "phone",
            "headline",
            "bio",
            "location",
            "resume",
            "profile_photo",
            "linkedin_url",
            "github_url",
        )
        extra_kwargs = {
            "phone": {"required": False, "allow_blank": True},
            "headline": {"required": False, "allow_blank": True},
            "bio": {"required": False, "allow_blank": True},
            "location": {"required": False, "allow_blank": True},
        }

    @staticmethod
    def _normalize_optional_url(value):
        if value is None:
            return ""
        text = str(value).strip()
        if not text:
            return ""
        if not text.startswith(("http://", "https://")):
            text = f"https://{text}"
        return text

    def validate_linkedin_url(self, value):
        return self._normalize_optional_url(value)

    def validate_github_url(self, value):
        return self._normalize_optional_url(value)
