from rest_framework import serializers

from accounts.serializers import UserSerializer
from recruiters.models import Recruiter


class RecruiterProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Recruiter
        fields = (
            "id",
            "user",
            "company_name",
            "company_website",
            "company_logo",
            "company_description",
            "industry",
            "location",
            "phone",
            "is_verified",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("is_verified", "created_at", "updated_at")
