from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase

from accounts.models import User, UserRole


class AuthAPITests(APITestCase):
    def test_student_registration_and_login(self):
        register_url = reverse("register")
        payload = {
            "email": "student@example.com",
            "first_name": "Alex",
            "last_name": "Student",
            "password": "StrongPass123!",
            "password_confirm": "StrongPass123!",
            "role": UserRole.STUDENT,
        }
        response = self.client.post(register_url, payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn("tokens", response.data)

        login_response = self.client.post(
            reverse("login"),
            {"email": "student@example.com", "password": "StrongPass123!"},
            format="json",
        )
        self.assertEqual(login_response.status_code, status.HTTP_200_OK)
        self.assertEqual(login_response.data["user"]["role"], UserRole.STUDENT)

    def test_admin_role_blocked_on_register(self):
        response = self.client.post(
            reverse("register"),
            {
                "email": "admin@example.com",
                "first_name": "A",
                "last_name": "D",
                "password": "StrongPass123!",
                "password_confirm": "StrongPass123!",
                "role": UserRole.ADMIN,
            },
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
