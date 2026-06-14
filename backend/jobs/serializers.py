import django_filters
from rest_framework import serializers

from jobs.models import Internship, Job
from recruiters.serializers import RecruiterProfileSerializer
from students.serializers import SkillSerializer


class JobSerializer(serializers.ModelSerializer):
    recruiter = RecruiterProfileSerializer(read_only=True)
    skills_required = SkillSerializer(many=True, read_only=True)
    skill_names = serializers.ListField(
        child=serializers.CharField(), write_only=True, required=False, allow_empty=True
    )

    class Meta:
        model = Job
        fields = (
            "id",
            "recruiter",
            "title",
            "description",
            "requirements",
            "category",
            "location",
            "work_mode",
            "salary_min",
            "salary_max",
            "skills_required",
            "skill_names",
            "is_active",
            "posted_at",
            "updated_at",
        )
        read_only_fields = ("recruiter", "posted_at", "updated_at")

    def _set_skills(self, instance, skill_names):
        from students.models import Skill

        if skill_names is None:
            return
        skills = []
        for name in skill_names:
            skill, _ = Skill.objects.get_or_create(name=name.strip().title())
            skills.append(skill)
        instance.skills_required.set(skills)

    def create(self, validated_data):
        skill_names = validated_data.pop("skill_names", [])
        validated_data["recruiter"] = self.context["recruiter"]
        job = Job.objects.create(**validated_data)
        self._set_skills(job, skill_names)
        return job

    def update(self, instance, validated_data):
        skill_names = validated_data.pop("skill_names", None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if skill_names is not None:
            self._set_skills(instance, skill_names)
        return instance


class InternshipSerializer(serializers.ModelSerializer):
    recruiter = RecruiterProfileSerializer(read_only=True)
    skills_required = SkillSerializer(many=True, read_only=True)
    skill_names = serializers.ListField(
        child=serializers.CharField(), write_only=True, required=False, allow_empty=True
    )

    class Meta:
        model = Internship
        fields = (
            "id",
            "recruiter",
            "title",
            "description",
            "requirements",
            "category",
            "location",
            "work_mode",
            "duration_months",
            "stipend",
            "skills_required",
            "skill_names",
            "is_active",
            "posted_at",
            "updated_at",
        )
        read_only_fields = ("recruiter", "posted_at", "updated_at")

    def _set_skills(self, instance, skill_names):
        from students.models import Skill

        if skill_names is None:
            return
        skills = []
        for name in skill_names:
            skill, _ = Skill.objects.get_or_create(name=name.strip().title())
            skills.append(skill)
        instance.skills_required.set(skills)

    def create(self, validated_data):
        skill_names = validated_data.pop("skill_names", [])
        validated_data["recruiter"] = self.context["recruiter"]
        internship = Internship.objects.create(**validated_data)
        self._set_skills(internship, skill_names)
        return internship

    def update(self, instance, validated_data):
        skill_names = validated_data.pop("skill_names", None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if skill_names is not None:
            self._set_skills(instance, skill_names)
        return instance


class JobFilter(django_filters.FilterSet):
    category = django_filters.CharFilter()
    work_mode = django_filters.CharFilter()
    location = django_filters.CharFilter(lookup_expr="icontains")
    is_active = django_filters.BooleanFilter()

    class Meta:
        model = Job
        fields = ("category", "work_mode", "location", "is_active")


class InternshipFilter(django_filters.FilterSet):
    category = django_filters.CharFilter()
    work_mode = django_filters.CharFilter()
    location = django_filters.CharFilter(lookup_expr="icontains")
    is_active = django_filters.BooleanFilter()

    class Meta:
        model = Internship
        fields = ("category", "work_mode", "location", "is_active")
