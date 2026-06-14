import secrets
from datetime import timedelta

from django.core.mail import send_mail
from django.utils import timezone

from accounts.models import Notification, PasswordResetToken, User, UserRole
from recruiters.models import Recruiter
from students.models import Student


def create_role_profile(user: User):
    if user.role == UserRole.STUDENT:
        Student.objects.get_or_create(user=user)
    elif user.role == UserRole.RECRUITER:
        Recruiter.objects.get_or_create(user=user, defaults={"company_name": f"{user.first_name}'s Company"})


def create_password_reset_token(user: User) -> PasswordResetToken:
    token = secrets.token_urlsafe(32)
    return PasswordResetToken.objects.create(
        user=user,
        token=token,
        expires_at=timezone.now() + timedelta(hours=2),
    )


def send_password_reset_email(user: User, token: str, frontend_url: str):
    reset_link = f"{frontend_url}/reset-password?token={token}"
    send_mail(
        subject="Reset your SIPMS password",
        message=f"Click the link to reset your password: {reset_link}",
        from_email=None,
        recipient_list=[user.email],
        fail_silently=True,
    )


def notify_user(user: User, title: str, message: str):
    Notification.objects.create(user=user, title=title, message=message)
    send_mail(
        subject=title,
        message=message,
        from_email=None,
        recipient_list=[user.email],
        fail_silently=True,
    )
