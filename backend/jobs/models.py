from django.db import models

from recruiters.models import Recruiter
from students.models import Skill


class JobCategory(models.TextChoices):
    SOFTWARE = "software", "Software Engineering"
    DATA = "data", "Data Science & Analytics"
    DESIGN = "design", "Design & UX"
    MARKETING = "marketing", "Marketing"
    FINANCE = "finance", "Finance"
    OPERATIONS = "operations", "Operations"
    OTHER = "other", "Other"


class WorkMode(models.TextChoices):
    REMOTE = "remote", "Remote"
    HYBRID = "hybrid", "Hybrid"
    ONSITE = "onsite", "On-site"


class Job(models.Model):
    recruiter = models.ForeignKey(Recruiter, on_delete=models.CASCADE, related_name="jobs")
    title = models.CharField(max_length=200)
    description = models.TextField()
    requirements = models.TextField(blank=True)
    category = models.CharField(max_length=30, choices=JobCategory.choices, default=JobCategory.SOFTWARE)
    location = models.CharField(max_length=120)
    work_mode = models.CharField(max_length=20, choices=WorkMode.choices, default=WorkMode.HYBRID)
    salary_min = models.PositiveIntegerField(null=True, blank=True)
    salary_max = models.PositiveIntegerField(null=True, blank=True)
    skills_required = models.ManyToManyField(Skill, blank=True, related_name="jobs")
    is_active = models.BooleanField(default=True)
    posted_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-posted_at"]

    def __str__(self):
        return self.title


class Internship(models.Model):
    recruiter = models.ForeignKey(Recruiter, on_delete=models.CASCADE, related_name="internships")
    title = models.CharField(max_length=200)
    description = models.TextField()
    requirements = models.TextField(blank=True)
    category = models.CharField(max_length=30, choices=JobCategory.choices, default=JobCategory.SOFTWARE)
    location = models.CharField(max_length=120)
    work_mode = models.CharField(max_length=20, choices=WorkMode.choices, default=WorkMode.HYBRID)
    duration_months = models.PositiveSmallIntegerField(default=3)
    stipend = models.PositiveIntegerField(null=True, blank=True)
    skills_required = models.ManyToManyField(Skill, blank=True, related_name="internships")
    is_active = models.BooleanField(default=True)
    posted_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-posted_at"]

    def __str__(self):
        return self.title
