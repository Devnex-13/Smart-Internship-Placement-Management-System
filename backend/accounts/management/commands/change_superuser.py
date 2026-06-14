from django.core.management.base import BaseCommand, CommandError
from django.contrib.auth.password_validation import validate_password

from accounts.models import User


class Command(BaseCommand):
    help = "Change superuser email and/or password (for initial setup or recovery)."

    def add_arguments(self, parser):
        parser.add_argument("--email", type=str, help="Current superuser email (to find the account)")
        parser.add_argument("--new-email", type=str, help="New email address")
        parser.add_argument("--password", type=str, help="New password")
        parser.add_argument("--make-superuser", action="store_true", help="Ensure user has superuser/staff flags")

    def handle(self, *args, **options):
        email = options.get("email")
        new_email = options.get("new_email")
        password = options.get("password")

        if not email and not new_email:
            raise CommandError("Provide --email (existing) or create flow via createsuperuser first.")

        if email:
            try:
                user = User.objects.get(email=email)
            except User.DoesNotExist:
                raise CommandError(f"No user with email: {email}")
        else:
            raise CommandError("--email is required to identify the superuser account.")

        if new_email:
            if User.objects.exclude(pk=user.pk).filter(email=new_email).exists():
                raise CommandError("New email is already taken.")
            user.email = new_email
            self.stdout.write(self.style.SUCCESS(f"Email updated to {new_email}"))

        if password:
            validate_password(password, user)
            user.set_password(password)
            self.stdout.write(self.style.SUCCESS("Password updated."))

        if options.get("make_superuser"):
            user.is_staff = True
            user.is_superuser = True
            user.role = "admin"
            self.stdout.write(self.style.SUCCESS("Superuser flags enabled."))

        if not new_email and not password and not options.get("make_superuser"):
            raise CommandError("Nothing to update. Pass --new-email and/or --password.")

        user.save()
        self.stdout.write(self.style.SUCCESS("Superuser account saved."))
