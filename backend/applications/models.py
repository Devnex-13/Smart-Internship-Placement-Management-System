from django.core.exceptions import ValidationError
from django.db import models

from jobs.models import Internship, Job
from students.models import Student


class ApplicationStatus(models.TextChoices):
    APPLIED = "applied", "Applied"
    UNDER_REVIEW = "under_review", "Under Review"
    SHORTLISTED = "shortlisted", "Shortlisted"
    SELECTED = "selected", "Selected"
    REJECTED = "rejected", "Rejected"


class Application(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name="applications")
    job = models.ForeignKey(Job, on_delete=models.CASCADE, null=True, blank=True, related_name="applications")
    internship = models.ForeignKey(
        Internship, on_delete=models.CASCADE, null=True, blank=True, related_name="applications"
    )
    status = models.CharField(max_length=20, choices=ApplicationStatus.choices, default=ApplicationStatus.APPLIED)
    cover_letter = models.TextField(blank=True)
    recruiter_notes = models.TextField(blank=True)
    applied_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-applied_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["student", "job"],
                condition=models.Q(job__isnull=False),
                name="unique_student_job_application",
            ),
            models.UniqueConstraint(
                fields=["student", "internship"],
                condition=models.Q(internship__isnull=False),
                name="unique_student_internship_application",
            ),
        ]

    def clean(self):
        if bool(self.job) == bool(self.internship):
            raise ValidationError("Application must reference exactly one job or internship.")

    def save(self, *args, **kwargs):
        self.full_clean()
        return super().save(*args, **kwargs)

    def __str__(self):
        target = self.job or self.internship
        return f"{self.student} -> {target}"
